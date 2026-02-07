const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const bodyParser = require('body-parser');
const router = require('./routes/index.js');

dotenv.config();
const app = express();

/* View engine */
app.set('view engine', 'ejs');

/* Middleware */
app.use(bodyParser.urlencoded({ extended: true }));

/* Static files */
app.use('/css', express.static('css'));
app.use('/js', express.static('js'));
app.use('/images', express.static('images'));
app.use(express.static(path.join(__dirname, 'public')));

/* Routes */
app.use('/', router);

/* Export app untuk bin/www */
module.exports = app;
