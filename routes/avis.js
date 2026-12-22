const { Router } = require("express");
const { z } = require("zod");
const { prisma } = require("../lib/prisma");

const router = Router();

const avisSchema = z.object({
  note: z.number().int().min(1).max(5),
  commentaire: z.string().optional(),
  clientId: z.number().int(),
  produitId: z.number().int(),
});

router.get("/", async (req, res, next) => {
  try {
    const where = {};
    if (req.query.produitId) where.produitId = Number(req.query.produitId);
    const avis = await prisma.avis.findMany({ where, orderBy: { createdAt: "desc" } });
    res.status(200).json(avis);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const avis = await prisma.avis.findUnique({ where: { id: Number(req.params.id) } });
    if (!avis) return res.status(404).json({ error: "Avis introuvable" });
    res.status(200).json(avis);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const result = avisSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues });
    const client = await prisma.client.findUnique({ where: { id: result.data.clientId } });
    if (!client) return res.status(404).json({ error: "Client introuvable" });
    const produit = await prisma.produit.findUnique({ where: { id: result.data.produitId } });
    if (!produit) return res.status(404).json({ error: "Produit introuvable" });
    const avis = await prisma.avis.create({ data: result.data });
    res.status(201).json(avis);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const result = avisSchema.pick({ note: true, commentaire: true }).partial().safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues });
    const id = Number(req.params.id);
    const existe = await prisma.avis.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ error: "Avis introuvable" });
    const avis = await prisma.avis.update({ where: { id }, data: result.data });
    res.status(200).json(avis);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existe = await prisma.avis.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ error: "Avis introuvable" });
    await prisma.avis.delete({ where: { id } });
    res.status(200).json({ message: "Supprimé" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
