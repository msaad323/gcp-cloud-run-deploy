require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// Mock Data
const featuresData = [
    { title: 'Server-Side Rendering', description: 'Faster initial load times and better SEO with EJS templating.' },
    { title: 'Modular Architecture', description: 'Clean separation of concerns with partials and reusable layouts.' },
    { title: 'Modern Styling', description: 'Glassmorphism and fluid animations using vanilla CSS.' },
    { title: 'Cloud Ready', description: 'Optimized for deployment on Google Cloud Run and other serverless platforms.' }
];

// Helper to render view within layout
const renderWithLayout = (res, view, data) => {
    res.render(view, data, (err, html) => {
        if (err) return res.status(500).send(err.message);
        res.render('layout', { ...data, body: html });
    });
};

// Routes
app.get('/', (req, res) => {
    renderWithLayout(res, 'index', { title: 'Home', currentPage: 'home' });
});

app.get('/features', (req, res) => {
    renderWithLayout(res, 'features', { 
        title: 'Features', 
        currentPage: 'features',
        features: featuresData 
    });
});

app.get('/about', (req, res) => {
    renderWithLayout(res, 'about', { title: 'About Us', currentPage: 'about' });
});

// API Routes
app.get('/api/status', (req, res) => {
    res.json({ status: 'OK', message: 'Backend is running smoothly with EJS.' });
});

app.get('/api/features', (req, res) => {
    res.json(featuresData);
});

// Fallback route
app.get(/.*/, (req, res) => {
    renderWithLayout(res, 'index', { title: 'Home', currentPage: 'home' });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
