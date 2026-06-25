const {
  summarize,
  flashcards,
  quiz,
} = require("../services/groqService");

const summarizeNotice = async (req, res) => {
  try {
    const { notice } = req.body;

    if (!notice || notice.trim() === "") {
      return res.status(400).json({
        error: "Notice is required."
      });
    }

    const summary = await summarize(notice);

    res.json(summary);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to summarize notice."
    });
  }
};

const generateFlashcards = async (req, res) => {
  try {
    const { notes } = req.body;

    if (!notes || notes.trim() === "") {
      return res.status(400).json({
        error: "Notes are required."
      });
    }

    const cards = await flashcards(notes);

    res.json(cards);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to generate flashcards."
    });
  }
};

const generateQuiz = async (req, res) => {
  try {
    const { notes } = req.body;

    if (!notes || notes.trim() === "") {
      return res.status(400).json({
        success: false,
        error: "Notes are required."
      });
    }

    const quizData = await quiz(notes);

    res.json({
      success: true,
      data: quizData
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      error: "Failed to generate quiz."
    });
  }
};

module.exports = {
  summarizeNotice,
  generateFlashcards,
  generateQuiz,
};