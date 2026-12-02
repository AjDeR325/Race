var express = require('express');
var router = express.Router();

/* Главная страница */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Race' });
});

/* Страница автомобиля */
router.get('/car', function(req, res, next) {
  res.send("<h1>Страница автомобиля</h1>");
});

/* Страница гонщика */
router.get('/driver', function(req, res, next) {
  res.send("<h1>Страница гонщика</h1>");
});

/* Страница гоночной трассы */
router.get('/track', function(req, res, next) {
  res.send("<h1>Страница гоночной трассы</h1>");
});

module.exports = router;