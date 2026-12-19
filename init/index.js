const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/lisitng.js");
const { init } = require("../models/review.js");

const MONGO_URL ="mongodb://127.0.0.1:27017/livInn";

main().then(() => {
    console.log("connected to DB");
}).catch ((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj , owner: "6b1a48ac68612146d7ca4043"}))
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();