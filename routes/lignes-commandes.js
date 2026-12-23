const express = require('express');
const { z } = require('zod');
const prisma = require('../src/prisma');

const router = express.Router();

const createLigneSchema = z.object({
  quantite: z.number().int().positive(),
  prix_unitaire: z.number().positive(),
  commande_id: z.number().int().positive(),
  produit_id: z.number().int().positive(),
});

const updateLigneSchema = z.object({
  quantite: z.number().int().positive().optional(),
  prix_unitaire: z.number().positive().optional(),
});

// GET /lignes-commande (مع filtrage اختياري بـ commande_id)
router.get('/', async (req, res, next) => {
  try {
    const { commande_id } = req.query;
    const where = {};
    if (commande_id && !isNaN(Number(commande_id))) {
      where.commande_id = Number(commande_id);
    }

        const lignes = await prisma.ligne_commande.findMany({
      where,
      include: {
        commande: true,
      },
      orderBy: { id: 'desc' },
    });


    res.status(200).json(lignes);
  } catch (err) {
    next(err);
  }
});

// GET /lignes-commande/:id
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    const ligne = await prisma.ligne_commande.findUnique({
      where: { id },
      include: { commande: true, produit: true },
    });

    if (!ligne) return res.status(404).json({ error: 'Ligne de commande introuvable' });

    res.status(200).json(ligne);
  } catch (err) {
    next(err);
  }
});

// POST /lignes-commande
router.post('/', async (req, res, next) => {
  try {
    const parsed = createLigneSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Données invalides',
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const ligne = await prisma.ligne_commande.create({
      data: parsed.data,
    });

    res.status(201).json(ligne);
  } catch (err) {
    next(err);
  }
});

// PATCH /lignes-commande/:id
router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    const parsed = updateLigneSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Données invalides',
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const ligne = await prisma.ligne_commande.update({
      where: { id },
      data: parsed.data,
    });

    res.status(200).json(ligne);
  } catch (err) {
    next(err);
  }
});

// DELETE /lignes-commande/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

    await prisma.ligne_commande.delete({ where: { id } });

    res.status(200).json({ message: 'Ligne de commande supprimée avec succès' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
