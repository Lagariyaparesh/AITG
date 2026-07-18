const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const festivalSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1599408225852-670f5e7f1e62?q=80&w=2070&auto=format&fit=crop"
        },
        filename: {
            type: String,
            default: "festival-default"
        }
    },
    location: {
        type: String,
        required: true,
    },
    dates: {
        type: String,
        required: true,
    }
});

const Festival = mongoose.model("Festival", festivalSchema);
module.exports = Festival;
