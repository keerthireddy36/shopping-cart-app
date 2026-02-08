
const router = require("express").Router();
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const auth = require("../middleware/auth");

router.post("/", auth, async (req,res)=>{
  const cart = await Cart.findOne({user:req.user._id});
  if(!cart) return res.status(400).send("Cart empty");

  const order = await Order.create({user:req.user._id,items:cart.items});
  cart.items = [];
  await cart.save();

  res.send(order);
});

router.get("/", auth, async (req,res)=>{
  const orders = await Order.find({user:req.user._id}).populate("items");
  res.send(orders);
});

module.exports = router;
