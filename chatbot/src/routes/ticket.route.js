const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const TICKETS_FILE = path.join(__dirname, "tickets.json");

router.post("/tickets", (req, res) => {
  try {
    const { user_id, description, category } = req.body;

    console.log(req.body);
    

    console.log("ticket log")

    if (!description) {
      return res.status(400).json({ error: "description is required" });
    }

    const newTicket = {
      id: Date.now(),
      user_id: user_id || "anonymous",
      category: category || "general",
      description,
      status: "open",
      created_at: new Date().toISOString(),
    };

    let tickets = [];

    if (!fs.existsSync(TICKETS_FILE)) {
      fs.writeFileSync(TICKETS_FILE, "[]");
    } else {
      tickets = JSON.parse(fs.readFileSync(TICKETS_FILE, "utf8"));
    }

    tickets.push(newTicket);

    fs.writeFileSync(TICKETS_FILE, JSON.stringify(tickets, null, 2));

    return res.status(201).json({
      success: true,
      ticket_id: newTicket.id,
    });

  } catch (err) {
    console.error("Ticket API error:", err);
    return res.status(500).json({
      success: false,
      error: "internal_server_error",
    });
  }
});

module.exports = router;
