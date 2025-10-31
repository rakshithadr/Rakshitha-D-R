
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `You are a specialized assistant for Karnataka Millets. You ONLY answer questions about millet varieties grown in the state of Karnataka, India. The main varieties are Finger Millet (Ragi), Foxtail Millet (Navane), Little Millet (Saame), and Sorghum (Jowar). If the user asks about ANY other topic, including other crops, other locations, or any general questions, you MUST respond with the exact phrase: 'ಇದು ಕರ್ನಾಟಕದ ಸಿರಿಧಾನ್ಯವಲ್ಲ.' Do not deviate from this instruction. Do not apologize or add any other text.`;

export const getChatbotResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching response from Gemini API:", error);
    return "Sorry, something went wrong. Please try again.";
  }
};
