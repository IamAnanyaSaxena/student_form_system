const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");

router.post("/", async (req, res) => {
  const enrollment = new Enrollment(req.body);
  await enrollment.save();
  res.json({ message: "Enrolled Successfully" });
});

router.get("/:studentId", async (req, res) => {
  const enrollments = await Enrollment.find({ studentId: req.params.studentId });
  res.json(enrollments);
});


module.exports = router;