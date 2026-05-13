const express = require("express");
const User = require("../models/User");
const Request = require("../models/Request");

const router = express.Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (
    username === process.env.ADMIN_USER &&
    password === process.env.ADMIN_PASS
  ) {
    return res.json({ success: true });
  }

  res.status(401).json({ msg: "Invalid admin credentials" });
});

router.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.get("/requests", async (req, res) => {
  const requests = await Request.find().sort({ createdAt: -1 });
  res.json(requests);
});

module.exports = router;
