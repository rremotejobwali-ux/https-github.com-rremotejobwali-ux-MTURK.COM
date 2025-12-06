import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTaskDescription = async (title: string, category: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert task manager for a micro-tasking platform (like Amazon MTurk). 
      Write a clear, professional, and concise description for a task titled "${title}" in the category "${category}".
      Include bullet points for requirements and specific instructions on what constitutes a successful submission.
      Keep it under 200 words. Do not include a preamble.`,
    });

    return response.text || "Could not generate description. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating description. Please ensure your API key is valid or try writing it manually.";
  }
};