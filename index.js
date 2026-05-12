require('dotenv').config();

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= RATE LIMITING =================

// GLOBAL LIMITER
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 100,
  message: {
    error: "Too many requests. Please try again later."
  }
});

// AUTH LIMITER (STRICTER)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    error: "Too many login attempts. Try again later."
  }
});

// APPLY GLOBAL LIMITER
app.use(apiLimiter);

// ================= SWAGGER =================
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ================= ROUTES =================

// AUTH ROUTES
const authRoutes = require('./routes/auth');
app.use('/auth', authLimiter, authRoutes);

// ITEMS
const itemRoutes = require('./routes/items');
app.use('/items', itemRoutes);

// USERS
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);

// ACTIVITY
const activityRoutes = require('./routes/activity');
app.use('/activity', activityRoutes);

// SESSIONS
const sessionRoutes = require('./routes/sessions');
app.use('/sessions', sessionRoutes);

// DASHBOARD
app.use('/dashboard', require('./routes/dashboard'));

// ================= ROOT =================
app.get('/', (req, res) => {
  res.send('API is running...');
});

// ================= SERVER =================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});