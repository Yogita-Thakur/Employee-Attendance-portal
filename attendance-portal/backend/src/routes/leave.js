const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { LeaveRequest } = require("../models");

router.post("/apply", auth, role(["Employee", "Manager"]), async (req, res) => {
  const { leaveTypeId, startDate, endDate, reason } = req.body;
  const request = await LeaveRequest.create({
    userId: req.user.id,
    leaveTypeId,
    startDate,
    endDate,
    reason,
    status: "Pending"
  });
  res.json(request);
});

router.put("/:id/approve", auth, role(["Manager"]), async (req, res) => {
  const request = await LeaveRequest.findByPk(req.params.id);
  request.status = "Approved";
  request.remark = req.body.remark;
  request.managerId = req.user.id;
  await request.save();
  res.json(request);
});

router.put("/:id/reject", auth, role(["Manager"]), async (req, res) => {
  const request = await LeaveRequest.findByPk(req.params.id);
  request.status = "Rejected";
  request.remark = req.body.remark;
  request.managerId = req.user.id;
  await request.save();
  res.json(request);
});

module.exports = router;
