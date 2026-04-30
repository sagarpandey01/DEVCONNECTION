const r = require('express').Router();
const a = require('../middlewares/auth');
const c = require('../controllers/postController');

r.get('/dashboard', a, c.list);
r.post('/posts', a, c.create);
r.get('/posts/:id', a, c.single);
r.post('/posts/:id/like', a, c.toggleLike);
r.post('/posts/:id/comments', a, c.addComment);
r.post('/posts/:id/delete', a, c.delete);

module.exports = r;