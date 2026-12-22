const express = require('express');
const { z } = require('zod');
const prisma = require('../src/prisma');

const router = express.Router();

const createClientSchema = z.object({
  nom: z.string().min(2).max(100),
  email: z.string().email().max(100),
  ville: z.string().max(100).optional(),
});

const updateClientSchema = createClientSchema.partial();

// GET /clients (مع filtrage اختياري بالسمية أو المدينة)
router.get('/', async (req, res, next) => {
  try {
    const { nom, ville } = req.query;
    const where = {};
    if (nom) where.nom = { contains: nom, mode: 'insensitive' };
    if (ville) where.ville = { contains: ville, mode: 'insensitive' };

    const clients = await prisma.client.findMany({
      where,
      orderBy: { id: 'desc' },
    });

    res.status(200).json(clients);
  } catch (err) {
    next(err);
  }
});

// GET /clients/:id
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    const client = await prisma.client.findUnique({
      where: { id },
      include: { commande: true },
    });

    if (!client) return res.status(404).json({ error: 'Client introuvable' });

    res.status(200).json(client);
  } catch (err) {
    next(err);
  }
});

// POST /clients
router.post('/', async (req, res, next) => {
  try {
    const parsed = createClientSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Données invalides',
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const client = await prisma.client.create({
      data: parsed.data,
    });

    res.status(201).json(client);
  } catch (err) {
    next(err);
  }
});

// PATCH /clients/:id
router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    const parsed = updateClientSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Données invalides',
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const client = await prisma.client.update({
      where: { id },
      data: parsed.data,
    });

    res.status(200).json(client);
  } catch (err) {
    next(err);
  }
});

// DELETE /clients/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    await prisma.client.delete({ where: { id } });

    res.status(200).json({ message: 'Client supprimé avec succès' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
