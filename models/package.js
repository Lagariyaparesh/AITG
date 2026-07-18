const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const defaultPackageImage = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80";

const packageSchema = new Schema({
    title: { type: String, required: true },
    description: String,
    image: {
        url: {
            type: String,
            default: defaultPackageImage
        },
        filename: {
            type: String,
            default: "default-package-image"
        }
    },
    duration: String,
    price: Number,
    category: {
        type: String,
        enum: ["Nature", "Cultural", "Adventure", "Religious"]
    },
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    },
    itinerary: [
        {
            day: Number,
            title: String,
            description: String
        }
    ],
    places: {
        type: [String],
        default: []
    },
    location: String,
    coordinates: {
        lat: Number,
        lng: Number
    }
});

module.exports = mongoose.model("Package", packageSchema);
