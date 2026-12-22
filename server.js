require('dotenv').config();
const express = require('express');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware باش يقرا JSON من الـ Body ديال Postman
app.use(express.json());

// Routes ديال الـ ressources
app.use('/clients', require('./routes/clients'));
app.use('/commandes', require('./routes/commandes'));
app.use('/lignes-commande', require('./routes/lignes-commandes'));


// Route ديال التجريب (Test)
app.get('/', (req, res) => {
  res.json({ message: 'API Boutique khdama!' });
});

// Middlewares ديال الأخطاء (خاصهم يكونو فالآخر ديما)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
