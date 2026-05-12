const db = require('../db/connection');

exports.getSessions = (req, res) => {

  let query;

  if (req.user.role === 'admin') {
    query = `
      SELECT sessions.*, users.username
      FROM sessions
      JOIN users ON sessions.user_id = users.id
      ORDER BY sessions.created_at DESC
    `;
  } else {
    query = `
      SELECT * FROM sessions
      WHERE user_id = ?
      ORDER BY created_at DESC
    `;
  }

  db.query(
    query,
    req.user.role === 'admin' ? [] : [req.user.id],
    (err, results) => {
      if (err) {
        console.error("SESSION FETCH ERROR:", err);
        return res.status(500).send(err);
      }

      console.log("SESSIONS DATA:", results); // 🔥 DEBUG

      res.json(results);
    }
  );
};