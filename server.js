import "dotenv/config";
import express from "express";
import categoriesRouter from "./routes/categories.js";
import produitsRouter from "./routes/produits.js";
import avisRouter from "./routes/avis.js";
import { notFound, errorHandler } from "./middlewares/errors.js";

const app = express();
app.use(express.json());

app.use("/categories", categoriesRouter);
app.use("/produits", produitsRouter);
app.use("/avis", avisRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API lancée sur http://localhost:${PORT}`);
});
