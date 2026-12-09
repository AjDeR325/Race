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

/* POST login/registration page. */
router.post('/logreg', function(req, res, next) {
  var username = req.body.username
  var password = req.body.password
  console.log(username)
  console.log(password)
  res.send("<h1>Данные получены</h1>")
});

module.exports = router;