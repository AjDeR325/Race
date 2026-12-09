var express = require('express');
var router = express.Router();
var Item = require('../models/item').Item;
var checkAuth = require("../middlewares/checkAuth.js");

/* Страница объекта */
router.get("/:nick", checkAuth, async function(req, res, next) {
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