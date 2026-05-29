
import { GoogleGenAI, Type } from "@google/genai";
import { PlantAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePlantImage = async (base64Image: string, location?: { lat: number, lng: number }): Promise<PlantAnalysis> => {
  const model = "gemini-3-flash-preview";

  const prompt = `
    Act as an expert agricultural scientist and plant pathologist. 
    Analyze this leaf image for the "FloraGuard AI" smart farming system.
    
    Location Context: ${location ? `Lat ${location.lat}, Lng ${location.lng}` : 'Unknown'}.
    
    Requirements:
    1. Identify species and classify health (Healthy, Diseased, Stressed).
    2. Estimate severity level (Low to Critical).
    3. Infer "Soil Context": Based on leaf coloration (e.g., yellowing for Nitrogen deficiency), estimate pH, N-P-K levels, and provide a soil fix.
    4. Infer "Weather Context": Based on visual cues (dew, leaf burn, fungal growth), estimate recent humidity and temp impact.
    5. Provide a regenerative 3-step treatment plan.
    6. Return in the specified JSON format.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { text: prompt },
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(",")[1],
          },
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          species: { type: Type.STRING },
          status: { type: Type.STRING },
          diseaseName: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          severity: { type: Type.STRING },
          description: { type: Type.STRING },
          bioSentinelScore: { type: Type.NUMBER },
          environmentalFactors: {
            type: Type.OBJECT,
            properties: {
              moisture: { type: Type.STRING },
              temperatureRisk: { type: Type.STRING },
              spreadRisk: { type: Type.STRING },
            },
            required: ["moisture", "temperatureRisk", "spreadRisk"]
          },
          soilContext: {
            type: Type.OBJECT,
            properties: {
              ph: { type: Type.STRING },
              nitrogen: { type: Type.STRING },
              phosphorus: { type: Type.STRING },
              potassium: { type: Type.STRING },
              recommendation: { type: Type.STRING }
            },
            required: ["ph", "nitrogen", "phosphorus", "potassium", "recommendation"]
          },
          weatherContext: {
            type: Type.OBJECT,
            properties: {
              condition: { type: Type.STRING },
              temp: { type: Type.STRING },
              humidity: { type: Type.STRING },
              impact: { type: Type.STRING }
            },
            required: ["condition", "temp", "humidity", "impact"]
          },
          treatmentPlan: {
            type: Type.OBJECT,
            properties: {
              immediate: { type: Type.ARRAY, items: { type: Type.STRING } },
              preventative: { type: Type.ARRAY, items: { type: Type.STRING } },
              recovery: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["immediate", "preventative", "recovery"]
          },
          regenerativePath: { type: Type.STRING }
        },
        required: ["species", "status", "confidence", "severity", "description", "bioSentinelScore", "soilContext", "weatherContext", "treatmentPlan", "regenerativePath"]
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("No analysis returned from AI");
  
  return JSON.parse(text) as PlantAnalysis;
};
