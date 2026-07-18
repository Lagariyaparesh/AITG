const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const placeSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: {
      type: String,
      default: "default-image"
    },
    url: {
      type: String,
      default: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
    }
  },
  location: String,
  state: String,
  category: {
    type: String,
    enum: ["Temple", "Nature", "Beach", "City"],
    required: true
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: "User"
  },
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },
  rejectionReason: String,
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review"
    }
  ],
  hotels: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel"
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Place = mongoose.model("Place", placeSchema);
module.exports = Place;


