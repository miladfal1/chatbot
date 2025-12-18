const fs = require("fs");
const path = require("path");

function loadList(file) {
  const filePath = path.join(__dirname, "../data", file);
  if (!fs.existsSync(filePath)) {
    console.error("⚠️ File not found:", filePath);
    return [];
  }
  return fs
    .readFileSync(filePath, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

const greetingsSimple = loadList("greetings_simple.txt");
const greetingsCondition = loadList("greetings_condition.txt");

const repliesSimple = loadList("replies_simple.txt");
const repliesCondition = loadList("replies_condition.txt");

function detectIntent(message) {
  const msg = message.toLowerCase().trim();

  if (greetingsSimple.some((g) => msg.includes(g.toLowerCase()))) {
    if (greetingsCondition.some((g) => msg.includes(g.toLowerCase()))) {
      return { intent: "greeting.condition" };
    }
    return { intent: "greeting.simple" };
  }

  if (greetingsCondition.some((g) => msg.includes(g.toLowerCase()))) {
    return { intent: "greeting.condition" };
  }

  return { intent: "unknown" };
}

function getReply(intent) {
  if (intent === "greeting.simple") {
    return repliesSimple[Math.floor(Math.random() * repliesSimple.length)];
  }
  if (intent === "greeting.condition") {
    return repliesCondition[Math.floor(Math.random() * repliesCondition.length)];
  }
  return "متوجه منظورتون نشدم. لطفاً واضح‌تر بپرسید.";
}

module.exports = { detectIntent, getReply };
