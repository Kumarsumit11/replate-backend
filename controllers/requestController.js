const db = require("../db");

// 🤝 NGO requests food
exports.createRequest = (req, res) => {
  const { food_id, requester_id } = req.body;

  if (!food_id || !requester_id) {
    return res.status(400).json({ error: "Missing fields" });
  }

  db.run(
    `INSERT INTO requests (food_id, requester_id)
     VALUES (?, ?)`,
    [food_id, requester_id],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Request sent successfully", requestId: this.lastID });
    }
  );
};

// 📋 Restaurant sees requests
exports.getRequestsForRestaurant = (req, res) => {
  const restaurant_id = req.params.user_id;

  db.all(
    `SELECT requests.*, food.food_name, users.name AS requester_name
     FROM requests
     JOIN food ON requests.food_id = food.id
     JOIN users ON requests.requester_id = users.id
     WHERE food.user_id = ?`,
    [restaurant_id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

// ✅ NEW: NGO sees their own requests
exports.getRequestsByNgo = (req, res) => {
  const { userId } = req.params;

  db.all(
    `SELECT requests.*, food.food_name, food.quantity, users.name AS restaurant_name
     FROM requests
     JOIN food ON requests.food_id = food.id
     JOIN users ON food.user_id = users.id
     WHERE requests.requester_id = ?
     ORDER BY requests.id DESC`,
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows || []);
    }
  );
};