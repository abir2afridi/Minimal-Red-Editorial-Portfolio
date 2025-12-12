import { GoogleGenAI, Chat } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const rewriteContent = async (text: string, context: string): Promise<string> => {
  const client = getClient();
  if (!client) {
    console.warn("No API Key found, returning original text.");
    return text;
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an elite design editor for a high-end architectural and graphic design magazine. 
      Rewrite the following text to sound more "editorial", sophisticated, minimalist, and impactful. 
      Keep it roughly the same length but improve the vocabulary.
      
      Context: ${context}
      
      Text to rewrite: "${text}"`,
    });

    return response.text || text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return text;
  }
};

export const createPortfolioChat = (systemInstruction: string): Chat | null => {
  const client = getClient();
  if (!client) return null;

  return client.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
};