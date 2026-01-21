const Student = require("../models/student.model");

// Get all students
const getStudents = async (req, res) => {
  try {
    const students = await Student.getAllStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single student
const getStudent = async (req, res) => {
  try {
    const student = await Student.getStudentById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add new student
const addStudent = async (req, res) => {
  try {
    const result = await Student.addStudent(req.body);
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update student info
const updateStudent = async (req, res) => {
  try {
    await Student.updateStudent(req.params.id, req.body);
    res.json({ message: "Student updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update status only
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    await Student.updateStudentStatus(req.params.id, status);
    res.json({ message: "Student status updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete student
const deleteStudent = async (req, res) => {
  try {
    await Student.deleteStudent(req.params.id);
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getStudents,
  getStudent,
  addStudent,
  updateStudent,
  updateStatus,
  deleteStudent,
};
