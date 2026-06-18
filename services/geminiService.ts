
import { GoogleGenAI } from "@google/genai";
import { Transaction, UserState } from "../types";

const IS_PROD = process.env.NODE_ENV === 'production';

/**
 * Generates a cinematic financial narrative using Gemini with Google Search grounding.
 */
export const generateFinancialLore = async (state: UserState) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const recentHistory = state.transactions.slice(0, 5).map(t => `${t.description}: $${t.amount}`).join(', ');
  
  const prompt = `
    You are the TIGGYBANK Lore Narrator.
    Status: ${IS_PROD ? 'LIVE PRODUCTION RAIL' : 'SIMULATED NEXUS PRIME'}.
    User Balance: $${state.balance.toLocaleString()}
    Modern Treasury Node: ${IS_PROD ? 'PRODUCTION-ACTIVE' : 'SANDBOX-SIMULATED'}
    
    Verified Modern Treasury Manifest Nodes:
    - Creator: Juan Fidel Moreno
    - Organization ID: 05ff81ef-2942-40ab-ac97-f6ff04f76040
    
    Context: The user is moving capital through ${IS_PROD ? 'real' : 'simulated'} institutional rails. 
    If LIVE, narrate the weight of real-world impact. If SIMULATED, narrate the training for the upcoming nexus shift.
    
    Recent events: ${recentHistory}
    
    Tasks:
    1. Narrate the user's financial status as an intense cinematic saga.
    2. Reference the specific Org ID as the anchor of the global liquidity web.
    3. Keep it under 80 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        temperature: 0.9,
        tools: [{ googleSearch: {} }]
      },
    });
    
    // Always use .text property to get the response string
    const text = response.text || "Synchronizing manifest...";
    
    // Extract grounding chunks for website URLs as required
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title || 'Source',
        uri: chunk.web.uri || '#'
      }));

    return { 
      text, 
      sources
    };
  } catch (error) {
    console.error("Lore generation failed", error);
    return { text: "Reconciliation engine re-authenticating.", sources: [] };
  }
};

/**
 * Generates a cinematic visual oracle image based on the lore text using the nano banana series models.
 */
export const generateVisualOracle = async (lore: string) => {
  // Use the API_KEY from environment variables to initialize the client
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Create a cinematic, high-contrast, professional digital art representation of the following financial saga: "${lore}". 
  Style: Cyberpunk banking, gold and obsidian textures, intricate circuitry, intense lighting. No text.`;

  try {
    // Call generateContent for image generation with nano banana series models
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    // Iterate through all parts to find the image part
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64EncodeString}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Oracle visualization failed", error);
    return null;
  }
};
