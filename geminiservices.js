// =====================================================
// Gemini AI Service
// Paste your Gemini API Key below
// Get it from: https://aistudio.google.com/app/apikey
// =====================================================
import { getExpenses } from "./storage";
const GEMINI_API_KEY = "AQ.Ab8RN6JpwvlOHFZGD3n1JvgqQymnYnK46w9OYz5nvv_lrXB0dA";

const API_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export async function getAIInsights() {

  // Read expenses from AsyncStorage
  const expenses = await getExpenses();

  if (expenses.length === 0) {
    return {
      score: 0,
      summary: "No expenses added yet.",
      biggestExpense: "None",
      tips: [
        "Add your first expense.",
        "Track your spending regularly.",
        "AI insights will appear automatically."
      ]
    };
  }

  const budget = 10000;

  // 👇 NEW CODE
  const expenseList = expenses
    .map(
      (e) =>
        `${e.category}: ₹${e.amount} (${e.payment}) ${e.note || ""}`
    )
    .join("\n");

  const prompt = `
You are an expert AI Financial Advisor.

The user's monthly budget is ₹${budget}.

Expenses:
${expenseList}

Analyze these expenses.

Return ONLY valid JSON.

{
  "score":82,
  "summary":"...",
  "biggestExpense":"...",
  "tips":[
    "...",
    "...",
    "..."
  ]
}
`;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }),
    });

    const data = await response.json();

    if (data.error) {
      return "❌ " + data.error.message;
    }

    let text =
data.candidates?.[0]?.content?.parts?.[0]?.text || "";

text = text
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim(); 

const result = JSON.parse(text);

return {
  score: result.score ?? 75,
  summary: result.summary ?? "No summary available.",
  biggestExpense: result.biggestExpense ?? "Not available",
  tips: Array.isArray(result.tips)
    ? result.tips
    : [
        "Track your expenses regularly.",
        "Stay within your monthly budget.",
        "Review your spending every week."
      ],
};
  } catch (error) {
    return "Network Error: " + error.message;
  }
}