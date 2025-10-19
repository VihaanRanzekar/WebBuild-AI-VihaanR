
import { GoogleGenAI, Type } from "@google/genai";
import type { UserPreferences, GeneratedCode } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function generateWebsiteCode(preferences: UserPreferences): Promise<GeneratedCode | null> {
  const { description, designStyle, colorPalette } = preferences;

  const prompt = `
    You are an expert web developer and designer. Your task is to generate a complete, single-file HTML website based on the user's request.
    The generated HTML must use Tailwind CSS for all styling. Do not use any inline styles or <style> tags.
    The Tailwind CSS CDN link is already included in the <head>, so you can use all of its classes freely.
    Ensure the website is responsive and looks good on all screen sizes.
    Include relevant placeholder images from https://picsum.photos/ if needed.
    The final output MUST be a valid JSON object.

    User's Website Description: "${description}"
    Requested Design Style: "${designStyle}"
    Requested Color Palette: "${colorPalette}"

    Generate the HTML code now.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            html: {
              type: Type.STRING,
              description: "The complete HTML code for the website, including a <head> with a title and meta tags, and a <body> with the page structure using Tailwind CSS classes. It should be a full, ready-to-use HTML document."
            }
          },
          required: ["html"],
        },
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);
    
    // Basic validation
    if (parsedJson && typeof parsedJson.html === 'string') {
      return parsedJson as GeneratedCode;
    }
    
    return null;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate code from Gemini API.");
  }
}
