const express = require("express");
const router = express.Router();

const {
  createRequest,
  getRequestsForRestaurant,
  getRequestsByNgo           // ✅ added
} = require("../controllers/requestController");

router.post("/create", createRequest);
router.get("/restaurant/:user_id", getRequestsForRestaurant);
router.get("/ngo/:userId", getRequestsByNgo);  // ✅ added

module.exports = router;