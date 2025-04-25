// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");
// const initData = require('./data'); // data.js exports an array
// const Owner = initData.map((obj) => ({
//   ...obj,
//   owner: "67f96ffde2e65f4c55d93d5b"
// }));


// const MONGO_URL  = "mongodb://127.0.0.1:27017/wanderlust";

// main()
// .then( () => {
//     console.log("connected to DB");
// })
// .catch((err) => {
//     console.log(err);
// });

// async function main (){
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async() => {
//    await Listing.deleteMany({});
//    initData.data = initData.data.map((obj) => ({...obj, owner:"67f96ffde2e65f4c55d93d5b"}));
//    await Listing.insertMany(initData.data);
//    console.log("data was initisilized")
// };
// initDB();



const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js"); // Make sure this exports an array

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log("Connection error:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    console.log("Old listings removed");

    const listingsWithOwner = initData.map((obj) => ({
      ...obj,
      owner: "67f96ffde2e65f4c55d93d5b", // replace with valid user ID
    }));

    await Listing.insertMany(listingsWithOwner);
    console.log("New listings inserted");
  } catch (err) {
    console.error("Error initializing DB:", err);
  } finally {
    mongoose.connection.close();
  }
};

initDB();
