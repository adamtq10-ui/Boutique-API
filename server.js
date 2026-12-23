require('dotenv').config();
const path = require('path');
const express = require('express');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware باش يقرا JSON من الـ Body
app.use(express.json());

// باش يخدم الـ Front-end (Dashboard) من مجلد public/
app.use(express.static(path.join(__dirname, 'public')));

// Routes ديال Adam
app.use('/clients', require('./routes/clients'));
app.use('/commandes', require('./routes/commandes'));
app.use('/lignes-commande', require('./routes/lignes-commandes'));

// Routes ديال Aboubker (Catalogue)
app.use('/categories', require('./routes/categories'));
app.use('/produits', require('./routes/produits'));
app.use('/avis', require('./routes/avis'));

// Middlewares ديال الأخطاء (خاصهم يكونو فالآخر ديما)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API lancée sur http://localhost:${PORT}`);
});
