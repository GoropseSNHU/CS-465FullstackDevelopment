// Bring in DB connection
const Mongoose = require("./db");
const Trip = require("./travlr");

// Read seed data
var fs = require("fs");
var trips = JSON.parse(fs.readFileSync("./data/trips.json", "utf8"));

// delete existing recors
const seedDB = async () => {
    await Trip.deleteMany({});
    await Trip.insertmany(trips);
};

//close Mongo
seedDB().then(async () => {
    await Mongoose.connection.close();
    process.exit(0);
});