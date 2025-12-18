const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const cors = require("cors");

const chatRoute = require("./src/routes/chat.route");
const dollarRoute = require("./src/routes/dollar.route");
const goldRoute = require("./src/routes/gold.route");
const ticketRoutes = require("./src/routes/ticket.route");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

app.use(express.static(path.join(__dirname, "src", "public")));

app.use(
  cors({
    origin: "*", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(bodyParser.json());

app.use("/api/chat", chatRoute);
app.use("/api", dollarRoute);
app.use("/api", goldRoute);
app.use("/api", ticketRoutes);
const tutorialRoute = require("./src/routes/tutorial.route");

app.use("/", tutorialRoute);
const contactRoute = require("./src/routes/contact.route");

app.use("/", contactRoute);


app.get("/", (req, res) => {
  res.render("chat", { title: "chat bot" });
});

const PORT = 3000;
app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});

