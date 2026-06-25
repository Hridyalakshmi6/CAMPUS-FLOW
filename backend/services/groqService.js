const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function summarize(text) {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `
You are an AI assistant for college students.

Extract information from the notice and return ONLY valid JSON.

{
  "title":"",
  "summary":"",
  "priority":"High | Medium | Low",
  "event_date":"",
  "event_time":"",
  "venue":"",
  "action_required":true,
  "important_points":[]
}

Rules:
- Return only JSON.
- Use "Not specified" if unavailable.
- Summary should be under 40 words.
- Maximum 3 important points.
- No markdown.
`,
      },
      {
        role: "user",
        content: text,
      },
    ],
    model: "llama-3.3-70b-versatile",
    response_format: {
      type: "json_object",
    },
  });

  return JSON.parse(chatCompletion.choices[0].message.content);
}

async function flashcards(notes) {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `
You are a flashcard generator.

Return ONLY valid JSON.

Format:
{
  "flashcards":[
    {
      "id":1,
      "question":"",
      "answer":"",
      "difficulty":"Easy"
    }
  ]
}

Generate exactly 5 flashcards.
Do not include markdown.
Do not include explanations.
Do not wrap the JSON in \`\`\`.
`,
      },
      {
        role: "user",
        content: notes,
      },
    ],
    model: "llama-3.3-70b-versatile",
    response_format: {
      type: "json_object",
    },
  });

  return JSON.parse(chatCompletion.choices[0].message.content);
}

async function quiz(notes) {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `
You are an expert university professor.

Generate EXACTLY 5 multiple-choice questions from the notes.

{
  "quiz":[
    {
      "question":"",
      "options":[
        "",
        "",
        "",
        ""
      ],
      "correct_answer":"",
      "correct_option":1,
      "difficulty":"Easy"
    }
  ]
}

Rules:
- Return ONLY valid JSON.
- Four options per question.
- Only one correct answer.
- Questions should test understanding, not memorization.
- Avoid repeating concepts.
- Include a mix of Easy, Medium, and Hard questions.
- Do not invent facts.
- No markdown.
`,
      },
      {
        role: "user",
        content: notes,
      },
    ],
    model: "llama-3.3-70b-versatile",
    response_format: {
      type: "json_object",
    },
  });

  return JSON.parse(chatCompletion.choices[0].message.content);
}

module.exports = {
  summarize,
  flashcards,
  quiz,
};
