const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  description: String,
  location: String,
  contact: String
});

module.exports = mongoose.model("Hotel", hotelSchema);