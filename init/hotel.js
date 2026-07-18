const mongoose = require("mongoose");
const Hotel = require("../models/hotel.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/aitg";

async function main() {
  await mongoose.connect(MONGO_URL);
}

const hotels = [
  {
    name: "Somnath Hotel",
    price: 2000,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    description: "Near temple",
    location: "Somnath"
  },
  {
    name: "Dwarka Stay",
    price: 1500,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    description: "Near temple",
    location: "Dwarka"
  }
];



const initDB = async () => {
  await Hotel.deleteMany({});
  await Hotel.insertMany(hotels);
  console.log("hotels initialized");
}

main()
  .then(async () => {
    console.log("connected to DB");
    await initDB();
    mongoose.connection.close();
  })
  .catch((err) => {
    console.log(err);
  });