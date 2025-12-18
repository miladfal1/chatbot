const express = require("express");
const router = express.Router();

router.get("/contact", (req, res) => {
  res.render("contact", {
    title: "تماس با ما",
  });
});

module.exports = router;
