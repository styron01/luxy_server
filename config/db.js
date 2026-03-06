const mongoose = require("mongoose");


console.log("calling db")

const connectWithDB = async () => {
  try {
    await mongoose.connect(
      "mongodb://localhost:27017/"
    );

    console.log("DB connected successfully");
  } catch (error) {
    console.log(error);
  }
};


module.exports = connectWithDB;