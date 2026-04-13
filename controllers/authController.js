const db = require("../db");

// REGISTER
exports.register = (req, res) => {
  const { name, email, phone, password, role } = req.body;
  console.log("REQ BODY:", req.body);

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "All fields required" });
  }

  db.run(
    `INSERT INTO users (name, email, phone, password, role)
     VALUES (?, ?, ?, ?, ?)`,
    [name, email, phone, password, role],
    function (err) {
      if (err) {
        return res.status(400).json({ error: "User already exists" });
      }
      res.json({
        message: "User registered successfully",
        userId: this.lastID,
      });
    }
  );
};

// LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.get(
    `SELECT * FROM users WHERE email = ? AND password = ?`,
    [email, password],
    (err, user) => {
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      res.json({
        message: "Login successful",
        user,
      });
    }
  );
};