/* Get connection string */
require("dotenv").config()
const mongodbURI = process.env.MONGODB

/* DB connection setup */
const mongoose = require("mongoose")
async function connectWithDB() {
  await mongoose
    .connect(mongodbURI)
    .then(() => {
      console.log("Connection Successful")
    })
    .catch((error) => {
      console.log("Connection Failed ", error)
    })
}

module.exports = connectWithDB
