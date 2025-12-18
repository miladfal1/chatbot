const express = require("express");
const router = express.Router();


router.get("/dollar", (req, res) => {
  console.log("dollar api called")
  res.json({
    currency: "USD",
    price: "131,500"
  });
});

module.exports = router;
