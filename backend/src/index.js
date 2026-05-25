require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const passport = require('passport');
const sequelize = require('./config/db');

const app = express();

// Passport config
require('./config/passport')(passport);

// Middleware
app.use(express.json());
app.use(cors());
app.use(passport.initialize());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to AuthSystem API (MySQL Edition)' });
});

// Database Connection & Sync
sequelize.sync()
  .then(() => {
    console.log('✅ MySQL Database Synchronized');
    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database Sync Error:', err);
  });
