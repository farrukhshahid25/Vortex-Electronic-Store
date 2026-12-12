const mongoose = require('mongoose');

const mongoURL = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vortex';
const db = mongoose.connection;

db.on('connected', () => {
    console.log('MongoDB is connected');
});

db.on('error', () => {
    console.log('MongoDB connection error');
});

db.on('disconnected', () => {
    console.log('MongoDB is disconnected');
});

async function connectDatabase() {
    await mongoose.connect(mongoURL);
}

module.exports = connectDatabase;
