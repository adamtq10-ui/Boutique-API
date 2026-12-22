const { Router } = require("express");
const { z } = require("zod");
const { prisma } = require("../lib/prisma");

const router = Router();

const produitSchema = z.object({
  libelle: z.string().min(1),
  prix: z.number().min(0),
  stock: z.number().int().min(0).default(0),
  categorieId: z.number().int(),
});

router.get("/", async (req, res, next) => {
  try {
    const where = {};
    if (req.query.categorieId) where.categorieId = Number(req.query.categorieId);
    const orderBy = req.query.tri === "prix" ? { prix: "asc" } : { id: "asc" };
    const produits = await prisma.produit.findMany({ where, orderBy });
    res.status(200).json(produits);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const produit = await prisma.produit.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!produit) return res.status(404).json({ error: "Produit introuvable" });
    res.status(200).json(produit);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const result = produitSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues });
    const categorie = await prisma.categorie.findUnique({
      where: { id: result.data.categorieId },
    });
    if (!categorie) return res.status(404).json({ error: "Catégorie introuvable" });
    const produit = await prisma.produit.create({ data: result.data });
    res.status(201).json(produit);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const result = produitSchema.partial().safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues });
    const id = Number(req.params.id);
    const existe = await prisma.produit.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ error: "Produit introuvable" });
    if (result.data.categorieId !== undefined) {
      const categorie = await prisma.categorie.findUnique({
        where: { id: result.data.categorieId },
      });
      if (!categorie) return res.status(404).json({ error: "Catégorie introuvable" });
    }
    const produit = await prisma.produit.update({ where: { id }, data: result.data });
    res.status(200).json(produit);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existe = await prisma.produit.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ error: "Produit introuvable" });
    await prisma.produit.delete({ where: { id } });
    res.status(200).json({ message: "Supprimé" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
