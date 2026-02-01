const express = require("express");
const cors = require("cors");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
require("./db");

const Session = require("./models/Session");

const app = express();
app.use(cors());
app.use(express.json());

// Helper function to normalize answers for comparison
function normalizeAnswer(answer) {
  // Convert to lowercase for case-insensitive comparison
  let normalized = String(answer).toLowerCase().trim();
  
  // Convert number words to digits
  const numberWords = {
    "zero": "0", "one": "1", "two": "2", "three": "3", "four": "4",
    "five": "5", "six": "6", "seven": "7", "eight": "8", "nine": "9",
    "ten": "10", "eleven": "11", "twelve": "12", "thirteen": "13",
    "fourteen": "14", "fifteen": "15", "sixteen": "16", "seventeen": "17",
    "eighteen": "18", "nineteen": "19", "twenty": "20"
  };
  
  // Check if the answer is a number word and convert it
  if (numberWords[normalized]) {
    normalized = numberWords[normalized];
  }
  
  return normalized;
}

// Helper function to compare two answers with normalization
function answersMatch(answer1, answer2) {
  return normalizeAnswer(answer1) === normalizeAnswer(answer2);
}

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../frontend")));

// Serve index.html for root path
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// create session
app.post("/start", async (req, res) => {
  const sessionId = uuidv4();
  await Session.create({ sessionId });
  res.json({ sessionId });
});

// save first person answers
app.post("/first/:id", async (req, res) => {
  await Session.findOneAndUpdate(
    { sessionId: req.params.id },
    {
      firstRole: req.body.role,
      firstAnswers: req.body.answers
    }
  );
  res.json({ success: true });
});

// save second person answers + calculate score
app.post("/second/:id", async (req, res) => {
  const session = await Session.findOne({ sessionId: req.params.id });

  let score = 0;
  const total = Object.keys(session.firstAnswers).length * 10;

  for (let key in session.firstAnswers) {
    if (answersMatch(session.firstAnswers[key], req.body.answers[key])) {
      score += 10;
    }
  }

  session.secondAnswers = req.body.answers;
  session.score = Math.round((score / total) * 100);
  await session.save();

  res.json({ success: true });
});

// get result
app.get("/result/:id", async (req, res) => {
  const session = await Session.findOne({ sessionId: req.params.id });
  res.json({ score: session.score });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});