const db = require('../db/connection');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const sessionLogger = require('../utils/sessionLogger');
const activityLogger = require('../utils/logger'); // ✅ ADD THIS

const SECRET = "mysecretkey";

// ================= REGISTER =================
exports.register = async (req, res) => {
  const { username, password } = req.body;

  // ✅ VALIDATION
  if (!username || !password) {
    return res.status(400).send("Username and password are required");
  }

  try {
    const hashed = await bcrypt.hash(password, 10);

    db.query(
      'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
      [username, hashed, 'user'],
      (err, result) => {

        if (err) {
          console.error("REGISTER ERROR:", err);

          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).send("Username already exists");
          }

          return res.status(500).send("Database error");
        }

        // ✅ LOG ACTIVITY
        activityLogger.log(result.insertId, `User registered: ${username}`);

        res.json({ message: "User registered successfully" });
      }
    );

  } catch (err) {
    console.error("HASH ERROR:", err);
    res.status(500).send("Error registering user");
  }
};

// ================= LOGIN =================
exports.login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send("Missing credentials");
  }

  db.query(
    'SELECT * FROM users WHERE username = ?',
    [username],
    async (err, results) => {

      if (err) {
        console.error("LOGIN DB ERROR:", err);
        return res.status(500).send("Database error");
      }

      if (results.length === 0) {
        return res.status(400).send("User not found");
      }

      const user = results[0];

      try {
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
          return res.status(400).send("Wrong password");
        }

        // 🔹 previous login
        const previousLogin = user.last_login;

        // 🔹 update last login
        db.query(
          'UPDATE users SET last_login = NOW() WHERE id = ?',
          [user.id]
        );

        // 🔹 capture IP + device
        const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
        const userAgent = req.headers['user-agent'];

        // 🔹 log session
        sessionLogger.logLogin(user.id, ip, userAgent);

        // ✅ LOG ACTIVITY
        activityLogger.log(user.id, `User logged in`);

        const token = jwt.sign(
          {
            id: user.id,
            role: user.role,
            last_login: previousLogin
          },
          SECRET
        );

        res.json({ token });

      } catch (err) {
        console.error("LOGIN ERROR:", err);
        res.status(500).send("Login error");
      }
    }
  );
};