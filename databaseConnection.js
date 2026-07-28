const mongoose = require("mongoose");

function connectDB() {
    const DB_URL = process.env.MONGO_URI;

    mongoose.connect(DB_URL);
   
    const db = mongoose.connection;
    db.on('error', console.error.bind(console, 'MongoDB connection error:'));
    db.once('open', function() {
        console.log('Connected to MongoDB');
    });
}

module.exports = connectDB;