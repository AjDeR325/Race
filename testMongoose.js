const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');


var Item = require('./models/item.js').Item


var item = new Item({
    title: "Гонщик",
    nick: "driver"
})

item.save();