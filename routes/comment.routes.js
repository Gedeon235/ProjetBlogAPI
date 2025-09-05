const express = require('express');
const router = express.Router();
const { Comment, Post, User } = require('../models');

// GET /api/comments — Liste de tous les commentaires
router.get('/', async (req, res) => {
  try {
    const comments = await Comment.findAll({
      include: [
        { association: 'user', attributes: ['id', 'username'] },
        { association: 'post', attributes: ['id', 'title'] }
      ]
    });
    res.json(comments);
  } catch (error) {
    console.error("Erreur lors de la récupération :", error);
    res.status(500).json({ error: 'Erreur lors de la récupération des commentaires' });
  }
});

// POST /api/comments — Créer un commentaire
router.post('/', async (req, res) => {
  try {
    const { content, postId, userId } = req.body;
    const newComment = await Comment.create({ content, postId, userId });
    res.status(201).json(newComment);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création du commentaire' });
  }
});

module.exports = router;
