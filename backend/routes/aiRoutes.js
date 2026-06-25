const express = require("express");
const router = express.Router();

const {
  summarizeNotice,
  generateFlashcards,
  generateQuiz,
} = require("../controllers/aiController");

router.post("/summarize", summarizeNotice);
router.post("/flashcards", generateFlashcards);
router.post("/quiz", generateQuiz);

module.exports = router;