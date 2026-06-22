const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

// GET all students
router.get('/students', UserController.getAllStudents);

// GET student by ID
router.get('/students/:id', UserController.getStudentById);

// POST create new student
router.post('/students', UserController.createStudent);

// PUT update student
router.put('/students/:id', UserController.updateStudent);

// DELETE student
router.delete('/students/:id', UserController.deleteStudent);

// GET search students
router.get('/students/search', UserController.searchStudents);

// GET statistics
router.get('/stats', UserController.getStats);

module.exports = router;