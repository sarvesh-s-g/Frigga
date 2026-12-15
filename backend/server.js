require('dotenv').config();
const cors = require('cors');
const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));
app.use('/api/tasks', taskRoutes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => console.log(`TaskFlow API listening on port ${port}.`));
  })
  .catch((error) => {
    console.error(`Unable to start TaskFlow API: ${error.message}`);
    process.exitCode = 1;
  });
