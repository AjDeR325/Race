var express = require('express');
var router = express.Router();

/* Главная страница */
router.get('/', function(req, res, next) {
  res.cookie('greeting', 'Hi!!!').render('index', { title: 'Race' });
});

module.exports = router;