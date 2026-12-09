var mongoose = require("mongoose")
var User = require("./models/user.js").User

async function run() {
  await mongoose.connect("mongodb://127.0.0.1:27017/race2026")

  var first_user = new User({
    username: "Vasya",
    password: "qwerty"
  })
  await first_user.save()

  console.log("Пользователь сохранён:", first_user.username)
  console.log("salt:", first_user.salt)
  console.log("hashedPassword:", first_user.hashedPassword)

  await mongoose.disconnect()
}

run().catch(function(err) {
  console.error(err)
  process.exit(1)
})