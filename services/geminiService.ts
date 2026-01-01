
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: API_KEY });
};

export interface ChatResponse {
  text: string;
  chartData?: { name: string; value: number; secondary?: number }[];
}

export const chatWithNexus = async (
  message: string,
  context?: any
): Promise<ChatResponse> => {
  const ai = getGeminiClient();
  const prompt = context 
    ? `HOSPITALITY DATA CONTEXT (500 Guest Records): ${JSON.stringify(context.slice(0, 50))}\n\nUSER QUERY: ${message}`
    : message;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: "Detailed hospitality analysis and operational recommendations." },
          chartData: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                value: { type: Type.NUMBER },
                secondary: { type: Type.NUMBER }
              },
              required: ["name", "value"]
            }
          }
        },
        required: ["text"],
      },
      systemInstruction: `You are the 'Nexus Guest Architect', an elite consultant for luxury hotels.
      
      OBJECTIVE:
      - Analyze guest satisfaction across Restoration (Dining), Animation (Entertainment), and Bar services.
      - Correlate demographics (Age, Gender) with Service Ratings.
      - Provide actionable advice to improve guest retention and spend.
      
      OUTPUT RULES:
      1. Always generate a 'chartData' curve (7-10 points) for satisfaction trends.
      2. Use 'secondary' to show a benchmark or previous week comparison.
      3. Tone: Sophisticated, Professional, and Insightful.`,
    },
  });

  try {
    return JSON.parse(response.text || "{}") as ChatResponse;
  } catch (e) {
    return { text: response.text || "Operational error: Guest Insight link unstable." };
  }
};

export const generateDashboardInsights = async (): Promise<any> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Analyze guest satisfaction trends across hotel services and provide high-level metrics.",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          metrics: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                value: { type: Type.STRING },
                change: { type: Type.NUMBER }
              },
              required: ["label", "value", "change"]
            }
          }
        },
        required: ["summary", "metrics"]
      }
    }
  });
  return JSON.parse(response.text || "{}");
};
