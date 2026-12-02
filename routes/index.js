var express = require('express');
var router = express.Router();

/* Главная страница */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Race' });
});

/* Страница автомобиля */
router.get('/car', function(req, res, next) {
  res.render('car', {
    title: 'Гоночный автомобиль',
    picture: '/images/car.png',
    desc: 'Мощный автомобиль для участия в гонках.'
  });
});

/* Страница гонщика */
router.get('/driver', function(req, res, next) {
  res.render('car', {
    title: 'Гонщик',
    picture: '/images/driver.png',
    desc: 'Профессиональный гонщик, участвующий в соревнованиях.'
  });
});

/* Страница гоночной трассы */
router.get('/track', function(req, res, next) {
  res.render('car', {
    title: 'Гоночная трасса',
    picture: '/images/track.png',
    desc: 'Трасса для автомобильных соревнований.'
  });
});

module.exports = router;