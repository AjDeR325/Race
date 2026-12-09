var express = require('express');
var router = express.Router();

/* Главная страница */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
  res.render('index', { title: 'Race', counter: req.session.counter });
});

module.exports = router;