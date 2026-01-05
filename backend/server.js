const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const blogRoutes = require('./routes/blogRoutes');
const eventRoutes = require('./routes/eventRoutes');

// Import models to ensure associations are defined before sync
require('./models/User');
require('./models/Profile');
require('./models/Expense');
require('./models/Blog');
require('./models/Event');

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/events', eventRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Sync Database and Start Server
sequelize.sync()
  .then(() => {
    console.log('Database connected & synced');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Database connection error:', err);
  });
