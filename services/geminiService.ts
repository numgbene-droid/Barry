
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const analyzeChart = async (imageFile: File): Promise<AnalysisResult> => {
  // Assume process.env.API_KEY is available in the environment
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = await fileToGenerativePart(imageFile);

  const prompt = `
    You are an expert Forex market analyst specializing in technical chart patterns. 
    Analyze the provided forex chart image and identify the primary chart pattern.
    Based on the pattern, predict the probable next price movement (Bullish/Bearish/Neutral) and provide a confidence level as a percentage.
    Also, suggest potential entry, stop-loss, and take-profit price levels.
    The price levels should be plausible values inferred from the chart image. If specific prices are not visible, provide them in relation to key levels shown on the chart.
    Return the analysis in a structured JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        { parts: [
            { text: prompt },
            imagePart
        ]}
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pattern: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Name of the identified chart pattern (e.g., 'Head and Shoulders', 'Bullish Flag')." },
                description: { type: Type.STRING, description: "A brief explanation of the pattern." },
              },
            },
            prediction: {
              type: Type.OBJECT,
              properties: {
                direction: { type: Type.STRING, enum: ['Bullish', 'Bearish', 'Neutral'], description: "The predicted market direction." },
                confidence: { type: Type.INTEGER, description: "Confidence level of the prediction from 0 to 100." },
                summary: { type: Type.STRING, description: "A concise summary of the analysis and prediction." },
              },
            },
            levels: {
              type: Type.OBJECT,
              properties: {
                entry: { type: Type.STRING, description: "Suggested entry price level." },
                stopLoss: { type: Type.STRING, description: "Suggested stop-loss price level." },
                takeProfit: { type: Type.STRING, description: "Suggested take-profit price level." },
              },
            },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as AnalysisResult;
  } catch (error) {
    console.error("Error analyzing chart with Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get analysis from AI: ${error.message}`);
    }
    throw new Error("An unknown error occurred during AI analysis.");
  }
};
