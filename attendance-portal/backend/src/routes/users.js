const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { User } = require("../models");

router.post("/create", auth, role(["HR"]), async (req, res) => {
  const { username, password, role: userRole, managerId } = req.body;
  const bcrypt = require("bcryptjs");
  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({ username, passwordHash: hash, role: userRole, managerId });
  res.json(user);
});

router.put("/:id/deactivate", auth, role(["HR"]), async (req, res) => {
  const user = await User.findByPk(req.params.id);
  user.isActive = false;
  await user.save();
  res.json(user);
});

module.exports = router;
