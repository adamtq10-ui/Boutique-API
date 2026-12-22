module.exports = (err, req, res, next) => {
  console.error(err);

  if (err.code === 'P2002') {
    return res.status(409).json({ error: 'Cette donnée existe déjà' });
  }
  if (err.code === 'P2025') {
    return res.status(404).json({ error: 'Enregistrement introuvable' });
  }
  if (err.code === 'P2003') {
    return res.status(400).json({ error: 'Référence invalide (clé étrangère introuvable)' });
  }

  res.status(err.status || 500).json({
    error: err.message || 'Erreur interne du serveur',
  });
};
