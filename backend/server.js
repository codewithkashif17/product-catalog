require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors')

const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');
const supplierRoutes = require('./routes/suppliers');
const dashboardRoutes = require('./routes/dashboard');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors())
app.use(express.json());

// Serve the frontend folder as the website
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// API routes
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Error handling (must come last)
app.use('/api', notFound);
app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
