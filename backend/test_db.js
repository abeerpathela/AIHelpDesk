const mongoose = require('mongoose');
const uri = "mongodb://127.0.0.1:27017/test_db";

console.log("Attempting to connect to:", uri);

mongoose.connect(uri)
    .then(() => {
        console.log("Connected successfully!");
        process.exit(0);
    })
    .catch((err) => {
        console.error("Connection failed:", err.message);
        process.exit(1);
    });
