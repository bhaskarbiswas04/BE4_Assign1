const mongoose = require("mongoose");
require("dotenv").config();

const mongoUri = process.env.MONGODB;

async function initializeDatabase () {
    await mongoose
      .connect(mongoUri)
      .then(() => console.log("Database Connected Successfully BE4_Assignment."))
      .catch((error) => console.log("Failed Connecting to database", error));
}

module.exports = {initializeDatabase};