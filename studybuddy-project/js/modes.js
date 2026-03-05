// ============================================
//  StudyBuddy AI — Mode Definitions
//  js/modes.js
//
//  Each mode has: icon, title, button text,
//  placeholder, output labels, and AI prompt
// ============================================

const MODES = {
  explain: {
    icon:       '💡',
    title:      'Explain a Concept',
    btnIcon:    '⚡',
    btnText:    'Explain It',
    placeholder:'e.g. Explain photosynthesis in simple terms, or: What is quantum entanglement?',
    outIcon:    '✨',
    outTitle:   'Explanation',
    inputLabel: 'Enter a topic to explain',
    prompt: (t) => `<s>[INST] You are a friendly, expert tutor. Explain the following topic in simple, clear language that a high school student can understand. Use an analogy if helpful. Be concise but thorough (150-250 words).

Topic: ${t} [/INST]`
  },

  summarize: {
    icon:       '📝',
    title:      'Summarize Notes',
    btnIcon:    '📋',
    btnText:    'Summarize',
    placeholder:'Paste your lecture notes, textbook paragraphs, or any study material here...',
    outIcon:    '📋',
    outTitle:   'Summary',
    inputLabel: 'Paste your notes or text to summarize',
    prompt: (t) => `<s>[INST] You are a study assistant. Read the following notes and produce:
1. A concise 3-5 sentence summary
2. 5 key bullet points (most important facts)
3. 2-3 keywords to remember

Notes:
${t} [/INST]`
  },

  quiz: {
    icon:       '🎯',
    title:      'Generate Quiz',
    btnIcon:    '🎯',
    btnText:    'Make Quiz',
    placeholder:'e.g. The water cycle, or paste notes about World War II...',
    outIcon:    '🎯',
    outTitle:   'Quiz Questions',
    inputLabel: 'Topic or notes to quiz yourself on',
    prompt: (t) => `<s>[INST] Create a quiz with exactly 5 questions based on the following topic. 
Format STRICTLY as JSON array with this structure:
[{"q": "question text", "a": "answer text"}, ...]
Only output the JSON array, nothing else.

Topic: ${t} [/INST]`
  },

  flashcard: {
    icon:       '🃏',
    title:      'Create Flashcards',
    btnIcon:    '🃏',
    btnText:    'Make Flashcards',
    placeholder:'e.g. Biology: Cell Division, or paste your vocabulary list...',
    outIcon:    '🃏',
    outTitle:   'Flashcards (click to flip!)',
    inputLabel: 'Topic or terms to create flashcards for',
    prompt: (t) => `<s>[INST] Create exactly 6 flashcards for studying the following topic.
Format STRICTLY as JSON array:
[{"term": "short term or concept", "definition": "clear, concise definition in 1-2 sentences"}, ...]
Only output the JSON array, nothing else.

Topic: ${t} [/INST]`
  }
};
