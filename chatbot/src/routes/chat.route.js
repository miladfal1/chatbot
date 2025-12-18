const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/", async (req, res) => {
  const { message, userId } = req.body;

  try {
    const rasaResponse = await axios.post("http://localhost:5005/webhooks/rest/webhook", {
      sender: userId || "web-user",
      message,
    });

    const replies = rasaResponse.data.map((r) => r.text);
    res.json({ success: true, replies });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: "خطا در ارتباط با ربات" });
  }
});

module.exports = router;
