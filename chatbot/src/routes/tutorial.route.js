const express = require("express");
const router = express.Router();

router.get("/tutorial", (req, res) => {
  res.render("tutorial", {
    title: "ویدیو آموزشی",
  });
});

module.exports = router;
