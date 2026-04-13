const db = require("../db");

// 🍴 ADD FOOD
exports.addFood = (req, res) => {
  const { user_id, food_name, quantity, location } = req.body;

  if (!user_id || !food_name || !quantity) {
    return res.status(400).json({ error: "Missing fields" });
  }

  db.run(
    `INSERT INTO food (user_id, food_name, quantity, location)
     VALUES (?, ?, ?, ?)`,
    [user_id, food_name, quantity, location],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Food added successfully", foodId: this.lastID });
    }
  );
};

// 📋 GET ALL FOOD (NGO view)
exports.getFood = (req, res) => {
  db.all(
    `SELECT food.*, users.name AS restaurant_name
     FROM food
     JOIN users ON food.user_id = users.id
     ORDER BY food.id DESC`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

// ✅ NEW: GET FOOD BY USER (Restaurant dashboard)
exports.getFoodByUser = (req, res) => {
  const { userId } = req.params;

  db.all(
    `SELECT * FROM food WHERE user_id = ? ORDER BY id DESC`,
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows || []);
    }
  );
};