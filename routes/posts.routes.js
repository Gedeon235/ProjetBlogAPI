const express = require('express');
const router = express.Router();
const { Post } = require('../models');

// GET tous les posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Erreur récupération posts' });
  }
});

// POST nouveau post
router.post('/', async (req, res) => {
  try {
    const { title, content, userId } = req.body;
    if (!title || !content || !userId) {
      return res.status(400).json({ error: 'Champs requis : title, content, userId' });
    }
    const post = await Post.create({ title, content, userId });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Erreur création post' });
  }
});

module.exports = router;
