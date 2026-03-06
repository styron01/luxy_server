const mongoose = require("mongoose");


console.log("calling db")

const connectWithDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://anujvns28:JoPACfDkWD5O2cxb@cluster0.xa5fmt5.mongodb.net/"
    );

    console.log("DB connected successfully");
  } catch (error) {
    console.log(error);
  }
};


module.exports = connectWithDB;