const mongoose = require("mongoose");
const initData = require("./data.js");
const Place = require("../models/place.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/aitg";

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Place.deleteMany({});
    await Place.insertMany(initData.data);
    console.log("data was initialized");
};

main().then(async () => {
    console.log("connected to db");  
    await initDB();
    mongoose.connection.close();
}).catch((err) => {
    console.log(err);
});

