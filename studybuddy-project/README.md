# 📚 StudyBuddy AI

An AI-powered study assistant built with HTML, CSS, JavaScript and the Hugging Face Inference API.

---

## 🗂️ Project Structure

```
StudyBuddy/
│
├── index.html          ← Main application (open this in browser)
├── README.md           ← Project documentation
│
├── js/
│   └── config.js       ← API key & model configuration
│
└── assets/
    └── screenshot.png  ← App screenshot (optional)
```

---

## ✨ Features

| Mode | Description |
|------|-------------|
| 💡 Explain Concept | Explains any topic in simple, student-friendly language |
| 📝 Summarize Notes | Converts long notes into bullet points & key takeaways |
| 🎯 Generate Quiz | Creates 5 interactive Q&A questions on any topic |
| 🃏 Flashcards | Generates 6 flip-able flashcards for quick revision |

---

## 🚀 How to Run

1. Download / unzip the project folder
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. No installation or internet server required — runs locally!

> ⚠️ Requires an active internet connection to call the Hugging Face API.

---

## 🔑 API Configuration

The API key is stored in `js/config.js`:

```js
const CONFIG = {
  API_KEY: 'hf_...',         // ← Replace if expired
  MODEL:   'mistralai/Mistral-7B-Instruct-v0.3',
  ...
};
```

To get a new free API key:
1. Go to https://huggingface.co/join (free signup)
2. Visit https://huggingface.co/settings/tokens
3. Click **New Token** → select **Read** → Copy token
4. Replace the `API_KEY` value in `js/config.js`

---

## 🛠️ Technologies Used

- **HTML5** — Structure
- **CSS3** — Styling (custom properties, animations, grid layout)
- **Vanilla JavaScript** — Logic & API calls
- **Hugging Face Inference API** — AI text generation
- **Mistral-7B-Instruct** — Open-source LLM (free tier)
- **Google Fonts** — Syne + DM Mono typography

---

## 👨‍💻 Developer

**Prradyum Gupta**  
AI-Powered Study Buddy — Student Project  
Built with Hugging Face Free API

---

## 📋 Problem Statement

Students often struggle to understand complex concepts while studying. Searching online gives long or irrelevant results, and teachers may not always be available. This tool explains topics in simple terms, summarizes study notes, and generates quizzes or flashcards on demand using AI.
