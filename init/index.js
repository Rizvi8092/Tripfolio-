const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});

  const USER_ID = "6909073a12a3a4de659253aa"; // paste actual ID you get

initData.data = initData.data.map(obj => ({
  ...obj,
  owner: USER_ID,
}));


  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
