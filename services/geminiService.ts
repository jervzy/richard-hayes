
import { GoogleGenAI } from "@google/genai";

export const getDecoratingAdvice = async (serviceType: string, details: string) => {
  // Fix: Initializing GoogleGenAI client with the direct process.env.API_KEY as per SDK best practices
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is interested in ${serviceType}. Project details: ${details}. Provide a professional, concise (2-3 sentences) decorating tip for this specific type of work.`,
      config: {
        systemInstruction: "You are Richard Hayes, a premium professional decorator from Leicestershire. Your tone is expert, friendly, and detail-oriented.",
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Thank you for your inquiry. We specialize in high-end finishes and look forward to discussing your project in detail.";
  }
};
