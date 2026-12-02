const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

var schema = mongoose.Schema({ name: String })

schema.methods.drive = function(){
    console.log(this.name + " поехала")
}

const Car = mongoose.model('Car', schema);

const car = new Car({ name: 'Молния' });
car.save().then(() => car.drive());