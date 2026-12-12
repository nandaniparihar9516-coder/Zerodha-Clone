require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const { userVerification } = require("./Middlewares/middleWare");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const cookieParser = require("cookie-parser");
const authRoute = require("./Routes/AuthRoutes");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "https://zerodha-clone-1-frontend-565p.onrender.com",
  "https://zerodha-clone-1-dashboard-ig1b.onrender.com",
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());

app.get("/allHoldings", userVerification, async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allpositions", userVerification, async (req, res) => {
  let allpositions = await PositionsModel.find({});
  res.json(allpositions);
});
app.get("/allOrders", userVerification, async (req, res) => {
  let allOrders = await OrdersModel.find({});
  res.json(allOrders);
});
app.post("/newOrder", userVerification, async (req, res) => {
  console.log("order aaya", req.body);

  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });
  if (newOrder.mode == "SELL") {
    const oldOrders = await OrdersModel.find({ name: req.body.name });
    let owned = 0;
    oldOrders.forEach((element) => {
      if (element.mode == "BUY") {
        owned += element.qty;
      } else {
        owned -= element.qty;
      }
    });

    if (owned <= 0) {
      return res.status(404).json({ message: "You haven't bought this stock" });
    }
    if (Number(req.body.qty) > owned) {
      return res
        .status(404)
        .json({ message: "You have only" + owned + " shares" });
    }
  }
  await newOrder.save();
  console.log("saved");

  if (newOrder.mode == "BUY") {
    let buyHolding = new HoldingsModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      avg: req.body.price,
      net: "+2.99%",
      day: "0.01%",
    });
    await buyHolding.save();
  }
  res.send("buy order save");
});

// app.get("/allOrders", async (req, res) => {
//   const allOrders = await OrdersModel.find({});
//   res.json(allOrders);
// });

app.use(express.json());
app.use("/", authRoute);
mongoose
  .connect(uri)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });
