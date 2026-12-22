const express = require('express');
const { z } = require('zod');
const prisma = require('../src/prisma');

const router = express.Router();

const createCommandeSchema = z.object({
  client_id: z.number().int().positive(),
  statut: z.string().min(2).max(20).optional(),
});

const updateCommandeSchema = z.object({
  client_id: z.number().int().positive().optional(),
  statut: z.string().min(2).max(20).optional(),
});

// GET /commandes (مع filtrage اختياري بالـ statut أو client_id)
router.get('/', async (req, res, next) => {
  try {
    const { statut, client_id } = req.query;
    const where = {};
    if (statut) where.statut = { equals: statut, mode: 'insensitive' };
    if (client_id && !isNaN(Number(client_id))) {
      where.client_id = Number(client_id);
    }

    const commandes = await prisma.commande.findMany({
      where,
      include: {
        client: true,
        ligne_commande: { include: { produit: true } },
      },
      orderBy: { id: 'desc' },
    });

    res.status(200).json(commandes);
  } catch (err) {
    next(err);
  }
});

// GET /commandes/:id
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    const commande = await prisma.commande.findUnique({
      where: { id },
      include: {
        client: true,
        ligne_commande: { include: { produit: true } },
      },
    });

    if (!commande) return res.status(404).json({ error: 'Commande introuvable' });

    res.status(200).json(commande);
  } catch (err) {
    next(err);
  }
});

// POST /commandes
router.post('/', async (req, res, next) => {
  try {
    const parsed = createCommandeSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Données invalides',
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const commande = await prisma.commande.create({
      data: parsed.data,
    });

    res.status(201).json(commande);
  } catch (err) {
    next(err);
  }
});

// PATCH /commandes/:id
router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    const parsed = updateCommandeSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Données invalides',
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const commande = await prisma.commande.update({
      where: { id },
      data: parsed.data,
    });

    res.status(200).json(commande);
  } catch (err) {
    next(err);
  }
});

// DELETE /commandes/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    await prisma.commande.delete({ where: { id } });

    res.status(200).json({ message: 'Commande supprimée avec succès' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
