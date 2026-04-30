
const Post = require('../models/Post');

exports.list = async (req, res) => {
  const search = (req.query.search || '').trim();
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = 5;
  const query = {};

  if (search) {
    query.$or = [
      { title: new RegExp(search, 'i') },
      { content: new RegExp(search, 'i') }
    ];
  }

  const total = await Post.countDocuments(query);
  const pages = Math.max(1, Math.ceil(total / limit));
  const posts = await Post.find(query)
    .populate('author')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.render('pages/dashboard', {
    posts,
    user: req.user,
    search,
    page,
    pages,
    total
  });
};

exports.create = async (req, res) => {
  await Post.create({ ...req.body, author: req.user.id });
  res.redirect('/dashboard');
};

exports.single = async (req, res) => {
  const post = await Post.findById(req.params.id)
    .populate('author')
    .populate('comments.author');

  if (!post) return res.status(404).send('Post not found');

  const likedByUser = post.likes.some((id) => id.toString() === req.user.id);

  res.render('pages/post', { post, user: req.user, likedByUser });
};

exports.delete = async (req, res) => {
  await Post.deleteOne({ _id: req.params.id, author: req.user.id });
  res.redirect('/dashboard');
};

exports.toggleLike = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).send('Post not found');

  const userId = req.user.id;
  const alreadyLiked = post.likes.some((id) => id.toString() === userId);

  if (alreadyLiked) {
    post.likes.pull(userId);
  } else {
    post.likes.push(userId);
  }

  await post.save();
  res.redirect(req.get('referer') || '/dashboard');
};

exports.addComment = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).send('Post not found');

  const content = (req.body.content || '').trim();
  if (!content) return res.redirect(`/posts/${req.params.id}`);

  post.comments.push({ author: req.user.id, content });
  await post.save();

  res.redirect(`/posts/${req.params.id}`);
};
