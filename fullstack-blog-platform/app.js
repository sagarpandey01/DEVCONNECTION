
const express = require('express');
const cookieParser = require('cookie-parser');
const auth = require('./middlewares/auth');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

app.get('/', (req, res) => res.redirect('/login'));
app.get('/login', (req, res) => res.render('pages/login'));
app.get('/register', (req, res) => res.render('pages/register'));
app.get('/create', auth, (req, res) => res.render('pages/createPost'));

app.use(require('./routes/authRoutes'));
app.use(require('./routes/postRoutes'));

module.exports = app;
