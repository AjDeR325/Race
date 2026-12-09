var express = require('express');
var router = express.Router();

/* Главная страница */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
  res.render('index', { title: 'Race', counter: req.session.counter });
});

/* Страница входа и регистрации */
router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход' });
});

module.exports = router;