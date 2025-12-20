import { GoogleGenAI, Chat } from "@google/genai";

/**
 * Safely retrieves the API key from the environment.
 * Prevents "process is not defined" errors in browser environments.
 */
const getApiKey = (): string => {
  try {
    // Check if process and process.env exist before accessing
    if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
      return process.env.API_KEY;
    }
  } catch (e) {
    // Silent catch for environments where process might be restricted
  }
  return '';
};

const getClient = () => {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("Gemini API Key is missing. AI features will be disabled.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const rewriteContent = async (text: string, context: string): Promise<string> => {
  const client = getClient();
  if (!client) {
    return text; // Return original text if no client
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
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

  try {
    return client.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemInstruction,
      },
    });
  } catch (error) {
    console.error("Failed to create chat:", error);
    return null;
  }
};

/**
 * Utility to check if AI features are available
 */
export const isAiAvailable = (): boolean => {
  return !!getApiKey();
};
