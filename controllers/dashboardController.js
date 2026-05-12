const db = require('../db/connection');

exports.getStats = (req, res) => {

  const queries = {
    items: 'SELECT COUNT(*) AS count FROM items',
    users: 'SELECT COUNT(*) AS count FROM users',
    sessions: 'SELECT COUNT(*) AS count FROM sessions',
    activity: 'SELECT COUNT(*) AS count FROM activity_logs'
  };

  const results = {};

  db.query(queries.items, (e1, r1) => {
    if (e1) return res.status(500).send(e1);
    results.items = r1[0].count;

    db.query(queries.users, (e2, r2) => {
      if (e2) return res.status(500).send(e2);
      results.users = r2[0].count;

      db.query(queries.sessions, (e3, r3) => {
        if (e3) return res.status(500).send(e3);
        results.sessions = r3[0].count;

        db.query(queries.activity, (e4, r4) => {
          if (e4) return res.status(500).send(e4);
          results.activity = r4[0].count;

          res.json(results);
        });
      });
    });
  });
};