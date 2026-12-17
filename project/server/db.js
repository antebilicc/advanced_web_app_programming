
const mongoose = require("mongoose");

function connectDatabase() {
    const uri = process.env.MONGO_URI;

    return mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000
    });
}

module.exports = { connectDatabase };
