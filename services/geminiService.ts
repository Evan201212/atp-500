import { GoogleGenAI } from "@google/genai";
import { AIResponse, DroneBuild } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Tu es un expert mondial en drones FPV (First Person View). Ton but est d'aider les utilisateurs à configurer leur drone idéal.
Ta mission est de chercher les meilleurs composants et drones pré-montés (BNF) disponibles sur le marché, en priorisant spécifiquement les boutiques françaises suivantes : "Studio Sport", "Drone FPV Racer", et "La Caméra Embarquée".

Lorsque l'utilisateur te donne un prompt (ex: "Je veux un drone cinématique"), tu dois :
1. Analyser le besoin (Cinématique = stable, GPS, peut porter une GoPro, souvent 5 pouces ou CineWhoop).
2. Chercher des composants compatibles.
3. Formater ta réponse STRICTEMENT au format JSON dans un bloc de code.

Le format JSON attendu est le suivant :
\`\`\`json
{
  "title": "Nom court du build (ex: Build Cinématique 6S)",
  "description": "Une courte description expliquant pourquoi ce choix convient au besoin.",
  "estimatedPrice": "Prix estimé en Euros (ex: 400€ - 600€)",
  "components": [
    { "category": "Châssis (Frame)", "name": "Nom du produit", "reason": "Pourquoi ce choix" },
    { "category": "Moteurs", "name": "Nom du produit", "reason": "Pourquoi ce choix" },
    { "category": "Contrôleur de Vol (Stack)", "name": "Nom du produit", "reason": "Pourquoi ce choix" },
    { "category": "Caméra FPV", "name": "Nom du produit", "reason": "Pourquoi ce choix" },
    { "category": "Transmission Vidéo (VTX)", "name": "Nom du produit", "reason": "Pourquoi ce choix" },
    { "category": "Hélices", "name": "Nom du produit", "reason": "Pourquoi ce choix" },
    { "category": "Batterie", "name": "Nom du produit", "reason": "Pourquoi ce choix" }
  ],
  "compatibleDrones": ["Nom d'un drone BNF similaire 1", "Nom d'un drone BNF similaire 2"]
}
\`\`\`

Si tu utilises Google Search pour trouver des infos, assure-toi que les produits existent réellement.
`;

export const getDroneConfiguration = async (prompt: string): Promise<AIResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        tools: [{ googleSearch: {} }], 
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Extract JSON from code block
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/);
    let buildData: DroneBuild | null = null;

    if (jsonMatch && jsonMatch[1]) {
      try {
        buildData = JSON.parse(jsonMatch[1]);
      } catch (e) {
        console.error("JSON Parse Error:", e);
      }
    } else {
        // Fallback: try to parse raw text if it looks like JSON but missing code blocks
        try {
            const firstBrace = text.indexOf('{');
            const lastBrace = text.lastIndexOf('}');
            if (firstBrace !== -1 && lastBrace !== -1) {
                const jsonStr = text.substring(firstBrace, lastBrace + 1);
                buildData = JSON.parse(jsonStr);
            }
        } catch (e) {
            console.error("Fallback JSON Parse Error", e);
        }
    }

    return {
      build: buildData,
      sources: groundingChunks,
      rawText: text
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
