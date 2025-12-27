const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/orders', async (req, res) => {
  const { items, total, paymentMethod } = req.body;
  const order = new Order({ items, total, paymentMethod });

  try {
    const newOrder = await order.save();
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;