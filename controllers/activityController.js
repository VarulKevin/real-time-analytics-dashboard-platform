const db = require('../db/connection');

exports.getLogs = (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).send("Forbidden");
  }

  db.query(
    `SELECT activity_logs.*, users.username
     FROM activity_logs
     LEFT JOIN users ON activity_logs.user_id = users.id
     ORDER BY activity_logs.created_at DESC
     LIMIT 20`,
    (err, results) => res.json(results)
  );
};

exports.getActivity = (req, res) => {

  let query = '';

  if (req.user.role === 'admin') {
    query = `
      SELECT logs.*, users.username
      FROM activity_logs logs
      JOIN users ON logs.user_id = users.id
      ORDER BY logs.created_at DESC
    `;
  } else {
    query = `
      SELECT * FROM activity_logs
      WHERE user_id = ?
      ORDER BY created_at DESC
    `;
  }

  db.query(query, req.user.role === 'admin' ? [] : [req.user.id], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};