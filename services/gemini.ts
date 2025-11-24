import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateHealthAdvice = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    return "AI Service is currently unavailable (Missing API Key).";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful, professional medical receptionist assistant for 'DocCare'. Your goal is to help users identify potential medical specialists they should see based on their described symptoms, or answer general questions about medical appointments. Always include a disclaimer that you are an AI and not a real doctor. Keep responses concise (under 100 words) and friendly.",
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });
    
    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the service right now.";
  }
};