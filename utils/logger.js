const db = require('../db/connection');

exports.log = (userId, action) => {
  db.query(
    'INSERT INTO activity_logs (user_id, action) VALUES (?, ?)',
    [userId, action],
    (err) => {
      if (err) {
        console.error("Activity log error:", err);
      }
    }
  );
};