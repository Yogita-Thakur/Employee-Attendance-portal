const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { Attendance } = require("../models");

router.post("/checkin", auth, role(["Employee", "Manager"]), async (req, res) => {
  const record = await Attendance.create({
    userId: req.user.id,
    date: new Date(),
    checkInTime: new Date()
  });
  res.json(record);
});

router.post("/checkout", auth, role(["Employee", "Manager"]), async (req, res) => {
  const record = await Attendance.findOne({ where: { userId: req.user.id, date: new Date() } });
  if (!record) return res.status(400).json({ error: "No check-in found" });

  record.checkOutTime = new Date();
  record.totalHours = (record.checkOutTime - record.checkInTime) / (1000 * 60 * 60);
  await record.save();
  res.json(record);
});

router.get("/me", auth, async (req, res) => {
  const records = await Attendance.findAll({ where: { userId: req.user.id } });
  res.json(records);
});

module.exports = router;
