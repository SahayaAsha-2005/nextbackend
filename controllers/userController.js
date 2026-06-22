const UserModel = require('../models/userModel');

class UserController {
    static async getAllStudents(req, res) {
        try {
            const students = await UserModel.getAllStudents();
            res.status(200).json({
                success: true,
                data: students
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching students',
                error: error.message
            });
        }
    }

    static async getStudentById(req, res) {
        try {
            const { id } = req.params;
            const student = await UserModel.getStudentById(id);
            if (!student) {
                return res.status(404).json({
                    success: false,
                    message: 'Student not found'
                });
            }
            res.status(200).json({
                success: true,
                data: student
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching student',
                error: error.message
            });
        }
    }

    static async createStudent(req, res) {
        try {
            console.log('📥 Received data:', req.body); // Debug log
            
            const { name, email, phone, course, year, avatar, photo } = req.body;
            
            // Validate required fields
            if (!name || !email || !phone || !course || !year) {
                return res.status(400).json({
                    success: false,
                    message: 'All fields are required'
                });
            }

            // Validate email
            const emailRegex = /\S+@\S+\.\S+/;
            if (!emailRegex.test(email)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid email format'
                });
            }

            // Validate phone
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(phone)) {
                return res.status(400).json({
                    success: false,
                    message: 'Phone number must be 10 digits'
                });
            }

            // Generate avatar if not provided
            let finalAvatar = avatar;
            if (!finalAvatar) {
                finalAvatar = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
            }

            // Handle photo - convert null or empty string to null
            const finalPhoto = photo && photo !== 'null' ? photo : null;

            const studentData = {
                name,
                email,
                phone,
                course,
                year,
                avatar: finalAvatar,
                photo: finalPhoto
            };

            console.log('📤 Creating student:', studentData); // Debug log

            const newStudent = await UserModel.createStudent(studentData);

            res.status(201).json({
                success: true,
                message: 'Student created successfully',
                data: newStudent
            });
        } catch (error) {
            console.error('❌ Create error:', error);
            res.status(500).json({
                success: false,
                message: 'Error creating student',
                error: error.message
            });
        }
    }

    static async updateStudent(req, res) {
        try {
            console.log('📥 Updating student ID:', req.params.id); // Debug log
            console.log('📥 Update data:', req.body); // Debug log
            
            const { id } = req.params;
            const { name, email, phone, course, year, avatar, photo } = req.body;

            // Check if student exists
            const existingStudent = await UserModel.getStudentById(id);
            if (!existingStudent) {
                return res.status(404).json({
                    success: false,
                    message: 'Student not found'
                });
            }

            // Validate required fields
            if (!name || !email || !phone || !course || !year) {
                return res.status(400).json({
                    success: false,
                    message: 'All fields are required'
                });
            }

            // Validate email
            const emailRegex = /\S+@\S+\.\S+/;
            if (!emailRegex.test(email)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid email format'
                });
            }

            // Validate phone
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(phone)) {
                return res.status(400).json({
                    success: false,
                    message: 'Phone number must be 10 digits'
                });
            }

            // Generate avatar if not provided
            let finalAvatar = avatar;
            if (!finalAvatar) {
                finalAvatar = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
            }

            // Handle photo - convert null or empty string to null
            const finalPhoto = photo && photo !== 'null' ? photo : null;

            const studentData = {
                name,
                email,
                phone,
                course,
                year,
                avatar: finalAvatar,
                photo: finalPhoto
            };

            console.log('📤 Updating with:', studentData); // Debug log

            const updatedStudent = await UserModel.updateStudent(id, studentData);

            res.status(200).json({
                success: true,
                message: 'Student updated successfully',
                data: updatedStudent
            });
        } catch (error) {
            console.error('❌ Update error:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating student',
                error: error.message
            });
        }
    }

    static async deleteStudent(req, res) {
        try {
            const { id } = req.params;

            const existingStudent = await UserModel.getStudentById(id);
            if (!existingStudent) {
                return res.status(404).json({
                    success: false,
                    message: 'Student not found'
                });
            }

            await UserModel.deleteStudent(id);

            res.status(200).json({
                success: true,
                message: 'Student deleted successfully'
            });
        } catch (error) {
            console.error('❌ Delete error:', error);
            res.status(500).json({
                success: false,
                message: 'Error deleting student',
                error: error.message
            });
        }
    }

    static async searchStudents(req, res) {
        try {
            const { query } = req.query;
            if (!query) {
                return res.status(400).json({
                    success: false,
                    message: 'Search query is required'
                });
            }
            const students = await UserModel.searchStudents(query);
            res.status(200).json({
                success: true,
                data: students
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error searching students',
                error: error.message
            });
        }
    }

    static async getStats(req, res) {
        try {
            const stats = await UserModel.getStats();
            res.status(200).json({
                success: true,
                data: stats
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching statistics',
                error: error.message
            });
        }
    }
}

module.exports = UserController;