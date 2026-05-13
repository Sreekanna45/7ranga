const express = require("express");
const auth = require("../middleware/auth");
const Request = require("../models/Request");
const User = require("../models/User");

const router = express.Router();

router.get("/balance", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ balance: user.balance });
});

router.post("/deposit", auth, async (req, res) => {
  const { amount } = req.body;

  const request = new Request({
    user: req.user.username,
    type: "deposit",
    amount
  });

  await request.save();

  res.json({ success: true });
});

router.post("/withdraw", auth, async (req, res) => {
  const { amount } = req.body;

  const request = new Request({
    user: req.user.username,
    type: "withdraw",
    amount
  });

  await request.save();

  res.json({ success: true });
});

module.exports = router;
