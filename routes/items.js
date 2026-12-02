var express = require('express');
var router = express.Router();
var Item = require('../models/item').Item;

/* GET items listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с items');
});

/* Страница объекта */
router.get("/:nick", async function(req, res, next) {
  var items = await Item.find({nick: req.params.nick});
  console.log(items)
  if (!items.length) return next(new Error("Нет такого объекта в проекте Race"))
  var item = items[0];
  res.render('car', {
    title: item.title,
    picture: item.avatar,
    desc: item.desc
  })
});

module.exports = router;