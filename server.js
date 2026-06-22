const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── MIDDLEWARE ───
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));

// ─── ROUTES ───
app.use('/api', userRoutes);

// ─── TEST ROUTE ───
app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: 'API is working!',
        timestamp: new Date().toISOString()
    });
});

// ─── ROOT ROUTE ───
app.get('/api', (req, res) => {
    res.json({
        success: true,
        message: 'Student Management API',
        endpoints: {
            students: 'GET /api/students',
            studentById: 'GET /api/students/:id',
            create: 'POST /api/students',
            update: 'PUT /api/students/:id',
            delete: 'DELETE /api/students/:id',
            search: 'GET /api/students/search?query=keyword',
            stats: 'GET /api/stats'
        }
    });
});

// ─── 404 HANDLER ───
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.originalUrl
    });
});

// ─── ERROR HANDLER ───
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: err.message
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api`);
    console.log(`Test endpoint: http://localhost:${PORT}/api/test`);
});