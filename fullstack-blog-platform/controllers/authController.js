
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hash });
    res.redirect('/login');
  } catch (error) {
    console.error(error);
    res.status(500).send('Registration failed');
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const u = await User.findOne({ email });
    if (!u) return res.status(400).send('No user');

    const ok = await bcrypt.compare(password, u.password);
    if (!ok) return res.status(400).send('Bad creds');

    const token = jwt.sign({ id: u._id, name: u.name }, process.env.JWT_SECRET);
    res.cookie('token', token, { httpOnly: true }).redirect('/dashboard');
  } catch (error) {
    console.error(error);
    res.status(500).send('Login failed');
  }
};

exports.logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
};
