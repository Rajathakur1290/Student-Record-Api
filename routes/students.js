const express = require("express");
const Student = require("../models/Student");
const router = express.Router();

// =====================
// GET - Fetch all
// =====================
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =====================
// POST - Add new
// =====================
router.post("/", async (req, res) => {
  try {
    const { name, course, age, city } = req.body;

    if (!name || !course) {
      return res.status(400).json({ error: "Name and course are required" });
    }

    const newStudent = new Student({
      name,
      course,
      age,
      city
    });

    await newStudent.save();

    res.json(newStudent);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =====================
// PUT - Update student info
// =====================
router.put("/:id", async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: "Student not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =====================
// DELETE - Delete student
// =====================
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ error: "Student not found" });

    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
