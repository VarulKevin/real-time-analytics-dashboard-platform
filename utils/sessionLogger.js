const db = require('../db/connection');

exports.logLogin = (userId, ip, userAgent) => {

  db.query(
    'INSERT INTO sessions (user_id, ip_address, user_agent) VALUES (?, ?, ?)',
    [userId, ip, userAgent],
    (err) => {
      if (err) {
        console.error("SESSION LOG ERROR:", err);
      } else {
        console.log("Session saved"); // 🔥 DEBUG
      }
    }
  );
};