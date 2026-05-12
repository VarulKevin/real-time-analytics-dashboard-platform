const db = require('../db/connection');

// GET USERS (with search)
exports.getUsers = (req, res) => {

  if (req.user.role !== 'admin') {
    return res.status(403).send("Access denied");
  }

  db.query(
    'SELECT id, username, role, last_login FROM users',
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
};

// DELETE USER (prevent self-delete)
exports.deleteUser = (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).send("Forbidden");
  }

  if (parseInt(req.params.id) === req.user.id) {
    return res.status(400).send("Cannot delete yourself");
  }

  db.query(
    'DELETE FROM users WHERE id = ?',
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "User deleted" });
    }
  );
};