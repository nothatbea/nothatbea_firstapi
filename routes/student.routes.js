const express = require("express");
const router = express.Router();
const {
  getStudents,
  getStudent,
  addStudent,
  updateStudent,
  updateStatus,
  deleteStudent,
} = require("../controllers/student.controller");

// Routes
router.get("/", getStudents);
router.get("/:id", getStudent);
router.post("/", addStudent);
router.put("/:id", updateStudent);
router.patch("/:id/status", updateStatus);
router.delete("/:id", deleteStudent);

module.exports = router;
