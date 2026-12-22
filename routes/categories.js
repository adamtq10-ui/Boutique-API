const { Router } = require("express");
const { z } = require("zod");
const { prisma } = require("../lib/prisma");

const router = Router();

const categorieSchema = z.object({
  libelle: z.string().min(1),
});

router.get("/", async (req, res, next) => {
  try {
    const categories = await prisma.categorie.findMany();
    res.status(200).json(categories);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const categorie = await prisma.categorie.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!categorie) return res.status(404).json({ error: "Catégorie introuvable" });
    res.status(200).json(categorie);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const result = categorieSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues });
    const categorie = await prisma.categorie.create({ data: result.data });
    res.status(201).json(categorie);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const result = categorieSchema.partial().safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues });
    const id = Number(req.params.id);
    const existe = await prisma.categorie.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ error: "Catégorie introuvable" });
    const categorie = await prisma.categorie.update({ where: { id }, data: result.data });
    res.status(200).json(categorie);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existe = await prisma.categorie.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ error: "Catégorie introuvable" });
    await prisma.categorie.delete({ where: { id } });
    res.status(200).json({ message: "Supprimée" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
