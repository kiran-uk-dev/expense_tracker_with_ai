const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ALLOWED_CATEGORIES = [
    'Food',
    'Petrol',
    'Shopping',
    'Movie',
    'Travel',
    'Other'
];

async function suggestCategory(description) {
  const prompt = `
    Categorize the following expense description into exactly ONE of these categories: ${ALLOWED_CATEGORIES.join(', ')}.
    Return ONLY the category name, with no extra punctuation or explanation.
    
    Expense description: "${description}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });
   const rawText = (response.text || '').trim();
    console.log('Raw AI response:', rawText);
    const matched = ALLOWED_CATEGORIES.find(
      (cat) => cat.toLowerCase() === rawText.replace(/[^a-zA-Z]/g, '').toLowerCase());
      return matched || 'Other';
      
  } catch (error) {
    console.error('AI Category Suggestion Error:', error);
    return 'Other'; 
  }
}

module.exports = { suggestCategory };
