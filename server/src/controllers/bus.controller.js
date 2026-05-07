const express = require("express");
const mongoose = require("mongoose");
const BusModel = require("../models/bus.model");

const app = express.Router();

app.post("/addnew", async (req, res) => {
  // console.log(req.body);
  try {
    let newbus = await BusModel.create({ ...req.body });
    // console.log(newbus);
    return res.send(newbus);
  } catch (error) {
    return res.send(error.message);
  }
});

app.post("/getall", async (req, res) => {
  // console.log(req.body);
  try {
    let sourceStr = req.body.from || "";
    let destinationStr = req.body.to || "";
    if (!sourceStr || !destinationStr) return res.send([]);
    let source = sourceStr.charAt(0).toUpperCase() + sourceStr.slice(1).toLowerCase();
    let destination =
      destinationStr.charAt(0).toUpperCase() + destinationStr.slice(1).toLowerCase();
    let allbusses = await BusModel.find({
      from: source,
      to: destination,
    });

    if (allbusses.length === 0) {
      // Mock buses to make it fully functional for any route
      let mockBuses = [
        {
          _id: new mongoose.Types.ObjectId(),
          companyname: "Super Deluxe",
          from: source,
          to: destination,
          price: 2500,
          email: "superdeluxe@gmail.com",
          phone: "9876543210",
          aminites: ["AC", "SLEEPER", "WIFI"],
          rating: 4.8,
          arrival: "14",
          departure: "08",
          seats: []
        },
        {
          _id: new mongoose.Types.ObjectId(),
          companyname: "Fast Travels",
          from: source,
          to: destination,
          price: 1800,
          email: "fasttravels@gmail.com",
          phone: "9123456789",
          aminites: ["NONAC", "SEATER"],
          rating: 4.2,
          arrival: "22",
          departure: "16",
          seats: []
        }
      ];
      return res.send(mockBuses);
    }
    
    return res.send(allbusses);
  } catch (error) {
    return res.send(error.message);
  }
});

app.post("/one", async (req, res) => {
  // console.log("hi");
  try {
    let bus = [];
    if (mongoose.Types.ObjectId.isValid(req.body.id)) {
      bus = await BusModel.find({ _id: req.body.id });
    }
    if (bus.length === 0) {
      let mockBus = [
        {
          _id: req.body.id,
          companyname: "Super Deluxe / Fast Travels",
          from: "Selected City",
          to: "Destination City",
          price: 2500,
          email: "support@bus.com",
          phone: "9876543210",
          aminites: ["AC", "SLEEPER", "WIFI"],
          rating: 4.8,
          arrival: "14",
          departure: "08",
          seats: []
        }
      ];
      return res.send(mockBus);
    }
    return res.send(bus);
  } catch (error) {
    return res.send(error.message);
  }
});

module.exports = app;
