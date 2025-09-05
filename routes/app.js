const express = require('express');
const sequelize = require('./config/database');

// Importation des modèles
const { User, Post, Comment } = require('./models');

// Importation des routes
const usersRoutes = require('./routes/user.routes');
const postsRoutes = require('./routes/posts.routes');
const commentsRoutes = require('./routes/comment.routes');

const app = express();

// Middleware pour parser les requêtes JSON
app.use(express.json());

// Définition des routes
app.use('/api/users', usersRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/comments', commentsRoutes);

// Route temporaire pour peupler la base de données avec des données de test
app.get('/api', async (req, res) => {
  try {
    const user = await User.create({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    });

    const post = await Post.create({
      title: 'Mon premier article',
      content: 'Ceci est le contenu de mon premier article de blog.',
      userId: user.id
    });

    const comment = await Comment.create({
      content: 'Super article !',
      postId: post.id,
      userId: user.id
    });

    res.json({ success: true, message: 'Données de test créées' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Synchronisation de la base de données puis lancement du serveur
const PORT = process.env.PORT || 3000;

sequelize.sync({ force: false })
  .then(() => {
    console.log('Database synchronized');
    app.listen(PORT, () => {
      console.log(`Server running on port: http://localhost:${PORT}`);
    });
  })
  .catch(error => {
    console.error('Unable to sync database:', error);
  });

module.exports = app;
