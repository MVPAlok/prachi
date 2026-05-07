const express = require("express");
const app = express();
const cors = require("cors");
const port = 8080;

const cityRouter = require("./src/controllers/city.controller");
const busRouter = require("./src/controllers/bus.controller");
const userRouter=require("./src/controllers/user.controller");
const orderRouter=require("./src/controllers/order.controller")
const paymentController = require('./src/controllers/payment.controller');

const connect = require("./src/configs/db");
const CityModel = require("./src/models/city.model");
const BusModel = require("./src/models/bus.model");
const citiesData = require("./cities.json");
const bussesData = require("./busses.json");

app.use(cors());
app.use(express.json());

app.use("/user",userRouter)
app.use("/city", cityRouter);
app.use("/bus", busRouter);
app.use("/order", orderRouter);

//Razorpay payment
app.use("/api/payment", paymentController);

// Seed data function
async function seedData() {
  try {
    const citiesCount = await CityModel.countDocuments();
    if (citiesCount === 0) {
      console.log("Seeding cities...");
      await CityModel.insertMany(citiesData);
      console.log("Cities seeded successfully");
    }

    const busesCount = await BusModel.countDocuments();
    if (busesCount === 0) {
      console.log("Seeding buses...");
      await BusModel.insertMany(bussesData);
      console.log("Buses seeded successfully");
    }
  } catch (error) {
    console.log("Error seeding data:", error.message);
  }
}

app.listen(port, async () => {
  try {
    await connect();
    console.log(`listening on http://localhost:8080`);
    await seedData();
  } catch (error) {
    console.log(error.message);
  }
});
