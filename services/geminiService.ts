
import { GoogleGenAI } from "@google/genai";
import { Signal } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

function createPrompt(signal: Signal): string {
    const { symbol, action, price, stopLoss, takeProfit, confidence, features } = signal;

    const formattedFeatures = Object.entries(features)
        .map(([key, value]) => `- ${key.replace(/_/g, ' ')}: ${value}`)
        .join('\n');

    return `
You are a professional, analytical AI Trading Advisor for the Indian stock market (NSE/BSE).
Your task is to provide a clear, concise, and neutral explanation for a trading signal.
The explanation should be easy for a retail investor to understand.
Do not give financial advice or guarantee outcomes. Explain the potential reasoning based on the provided technical and market features.

**Signal Details:**
- **Stock:** ${symbol}
- **Action:** ${action}
- **Entry Price:** ${price ? `₹${price.toFixed(2)}` : 'N/A'}
- **Stop Loss:** ${stopLoss ? `₹${stopLoss.toFixed(2)}` : 'N/A'}
- **Take Profit:** ${takeProfit ? `₹${takeProfit.toFixed(2)}` : 'N/A'}
- **AI Confidence:** ${(confidence * 100).toFixed(1)}%

**Key Technical Features Influencing this Signal:**
${formattedFeatures}

**Instructions:**
Based on the data above, generate a brief explanation (2-3 paragraphs) covering:
1.  A summary of the signal and what it suggests.
2.  An interpretation of the key technical features that likely led to this signal.
3.  A concluding sentence about risk management, mentioning the provided stop-loss and take-profit levels.

Generate the explanation now.
`;
}


export async function generateSignalExplanation(signal: Signal): Promise<string> {
  if (!API_KEY) {
    return Promise.resolve("API key is not configured. Please set the API_KEY environment variable to use AI features.");
  }

  try {
    const prompt = createPrompt(signal);
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}
