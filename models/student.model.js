const db = require("../config/db");

// Get all students
const getAllStudents = async () => {
  const [rows] = await db.query("SELECT * FROM tbl_student");
  return rows;
};

// Get single student by ID
const getStudentById = async (id) => {
  const [rows] = await db.query("SELECT * FROM tbl_student WHERE id = ?", [id]);
  return rows[0];
};

// Add new student
const addStudent = async ({ firstname, lastname, gender, age, course_id, department_id, status }) => {
  const [result] = await db.query(
    `INSERT INTO tbl_student (firstname, lastname, gender, age, course_id, department_id, status)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [firstname, lastname, gender, age, course_id, department_id, status]
  );
  return result;
};

// Update student info
const updateStudent = async (id, { firstname, lastname, gender, age, course_id, department_id, status }) => {
  const [result] = await db.query(
    `UPDATE tbl_student 
     SET firstname = ?, lastname = ?, gender = ?, age = ?, course_id = ?, department_id = ?, status = ?
     WHERE id = ?`,
    [firstname, lastname, gender, age, course_id, department_id, status, id]
  );
  return result;
};

// Update status only
const updateStudentStatus = async (id, status) => {
  const [result] = await db.query(
    `UPDATE tbl_student SET status = ? WHERE id = ?`,
    [status, id]
  );
  return result;
};

// Delete student
const deleteStudent = async (id) => {
  const [result] = await db.query(`DELETE FROM tbl_student WHERE id = ?`, [id]);
  return result;
};

module.exports = {
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
  updateStudentStatus,
  deleteStudent,
};
