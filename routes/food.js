const express = require("express");
const router = express.Router();

const { addFood, getFood, getFoodByUser } = require("../controllers/foodController"); // ✅ added getFoodByUser

router.post("/add", addFood);
router.get("/all", getFood);
router.get("/list/:userId", getFoodByUser); // ✅ new route

module.exports = router;