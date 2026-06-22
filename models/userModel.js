const pool = require('../config/db');

class UserModel {
    static async getAllStudents() {
        try {
            const [rows] = await pool.query('SELECT * FROM students ORDER BY id DESC');
            return rows;
        } catch (error) {
            throw error;
        }
    }

    static async getStudentById(id) {
        try {
            const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
            return rows[0];
        } catch (error) {
            throw error;
        }
    }

    static async createStudent(studentData) {
        const { name, email, phone, course, year, avatar, photo } = studentData;
        try {
            const [result] = await pool.query(
                'INSERT INTO students (name, email, phone, course, year, avatar, photo) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [name, email, phone, course, year, avatar, photo || null]
            );
            return { id: result.insertId, ...studentData };
        } catch (error) {
            throw error;
        }
    }

    static async updateStudent(id, studentData) {
        const { name, email, phone, course, year, avatar, photo } = studentData;
        try {
            await pool.query(
                'UPDATE students SET name = ?, email = ?, phone = ?, course = ?, year = ?, avatar = ?, photo = ? WHERE id = ?',
                [name, email, phone, course, year, avatar, photo || null, id]
            );
            return { id, ...studentData };
        } catch (error) {
            throw error;
        }
    }

    static async deleteStudent(id) {
        try {
            const [result] = await pool.query('DELETE FROM students WHERE id = ?', [id]);
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }

    static async searchStudents(query) {
        try {
            const [rows] = await pool.query(
                `SELECT * FROM students WHERE 
                name LIKE ? OR 
                email LIKE ? OR 
                course LIKE ?`,
                [`%${query}%`, `%${query}%`, `%${query}%`]
            );
            return rows;
        } catch (error) {
            throw error;
        }
    }

    static async getStats() {
        try {
            const [total] = await pool.query('SELECT COUNT(*) as total FROM students');
            const [courses] = await pool.query('SELECT COUNT(DISTINCT course) as courses FROM students');
            const [years] = await pool.query('SELECT COUNT(DISTINCT year) as years FROM students');
            
            return {
                totalStudents: total[0].total,
                totalCourses: courses[0].courses,
                totalYears: years[0].years
            };
        } catch (error) {
            throw error;
        }
    }
}

module.exports = UserModel;