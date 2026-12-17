const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    categoryId: {
        type: String,
        required: true
    }
}, {
    versionKey: false
});

module.exports = mongoose.model("Car", carSchema);