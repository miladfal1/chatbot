const express = require("express");
const router = express.Router();


router.get("/gold", (req, res) => {
    console.log("gold api called")

  res.json({
    type: "18K",
    price: "13,450,000"
  });
})

module.exports = router;
