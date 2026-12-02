const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const Car = mongoose.model('Car', { name: String });

const car = new Car({ name: 'Молния' });
car.save().then(() => console.log('Сохранено'));