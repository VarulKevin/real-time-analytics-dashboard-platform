const db = require('../db/connection');
const activityLogger = require('../utils/logger');

// ================= GET =================
exports.getItems = (req, res) => {

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const offset = (page - 1) * limit;

  let baseQuery = `
    SELECT items.*, users.username
    FROM items
    LEFT JOIN users ON items.user_id = users.id
  `;

  let countQuery = `SELECT COUNT(*) AS total FROM items`;

  const params = [];

  if (req.user.role !== "admin") {
    baseQuery += " WHERE items.user_id = ?";
    countQuery += " WHERE user_id = ?";
    params.push(req.user.id);
  }

  baseQuery += " ORDER BY items.created_at DESC LIMIT ? OFFSET ?";
  params.push(limit, offset);

  db.query(baseQuery, params, (err, results) => {
    if (err) return res.status(500).send(err);

    db.query(countQuery, req.user.role !== "admin" ? [req.user.id] : [], (err2, countRes) => {
      if (err2) return res.status(500).send(err2);

      res.json({
        items: results,
        total: countRes[0].total,
        page,
        totalPages: Math.ceil(countRes[0].total / limit)
      });
    });
  });
};

// ================= CREATE =================
exports.createItem = (req, res) => {
  const { name } = req.body;

  if (!name) return res.status(400).send("Item name required");

  db.query(
    'INSERT INTO items (name, user_id) VALUES (?, ?)',
    [name, req.user.id],
    (err, result) => {
      if (err) return res.status(500).send(err);

      activityLogger.log(req.user.id, `Created item: ${name}`);

      // 🔥 SOCKET EMIT
      const io = req.app.get("io");
      io.emit("itemCreated", { id: result.insertId, name });

      res.json({ message: "Item created" });
    }
  );
};

// ================= UPDATE =================
exports.updateItem = (req, res) => {
  const { name } = req.body;
  const { id } = req.params;

  if (!name) return res.status(400).send("Name required");

  db.query(
    'UPDATE items SET name = ? WHERE id = ?',
    [name, id],
    (err) => {
      if (err) return res.status(500).send(err);

      activityLogger.log(req.user.id, `Updated item ID ${id} to "${name}"`);

      // 🔥 SOCKET EMIT
      const io = req.app.get("io");
      io.emit("itemUpdated", { id, name });

      res.send("Item updated");
    }
  );
};

// ================= DELETE =================
exports.deleteItem = (req, res) => {
  db.query(
    'DELETE FROM items WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id],
    () => {
      activityLogger.log(req.user.id, `Deleted item ID ${req.params.id}`);

      // 🔥 SOCKET EMIT
      const io = req.app.get("io");
      io.emit("itemDeleted", { id: req.params.id });

      res.json({ message: "Deleted" });
    }
  );
};