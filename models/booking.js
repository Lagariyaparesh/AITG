const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookingSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: "User" },
    package: { type: Schema.Types.ObjectId, ref: "Package" },
    name: { type: String, required: true },
    email: { type: String, required: true },
    bookingDate: { type: Date, required: true },
    numberOfPeople: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);
