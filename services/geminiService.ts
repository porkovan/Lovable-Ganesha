import { GoogleGenAI } from "@google/genai";
import type { TemplateStyle } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBlessing = async (name: string): Promise<string> => {
  const prompt = `Create a short, warm, and loving Ganesh Chaturthi greeting for '${name} & Family'. Mention blessings of joy, prosperity, and wisdom. Keep it to one or two sentences.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      temperature: 0.8,
    }
  });

  return response.text.trim();
};

export const generateGreetingCard = async (name: string, style: TemplateStyle): Promise<string> => {
  const prompt = `Create a beautiful, vibrant, high-resolution Ganesh Chaturthi greeting card.
Style: ${style}, artistic, and visually stunning.
Content: Feature a beautiful idol of Lord Ganesha as the centerpiece.
Text: Elegantly write the words "Happy Ganesh Chaturthi" and "${name} & Family" on the card.
Atmosphere: Festive, divine, auspicious, decorated with elements like marigold flowers, glowing diyas (oil lamps), and lotus flowers.
Do not include any other text, URLs or logos.`;
  
  const response = await ai.models.generateImages({
    model: 'imagen-3.0-generate-002',
    prompt: prompt,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/jpeg',
      aspectRatio: '1:1',
    },
  });

  if (response.generatedImages.length === 0) {
    throw new Error("Image generation failed. No images were returned.");
  }
  
  const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
  return `data:image/jpeg;base64,${base64ImageBytes}`;
};
