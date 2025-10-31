import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { fileToBase64 } from "../utils/fileUtils";

const model = 'gemini-2.5-flash-image';
const NUMBER_OF_VARIATIONS = 4;

async function generateSingleImage(
  ai: GoogleGenAI,
  productImageBase64: string,
  styleImageBase64: string,
  prompt: string,
  productMimeType: string,
  styleMimeType: string
): Promise<string> {
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: model,
    contents: {
      parts: [
        { text: prompt },
        { inlineData: { data: productImageBase64, mimeType: productMimeType } },
        { inlineData: { data: styleImageBase64, mimeType: styleMimeType } },
      ],
    },
    config: {
        responseModalities: [Modality.IMAGE],
    },
  });

  const candidate = response.candidates?.[0];
  const firstPart = candidate?.content?.parts?.[0];
  
  if (firstPart && 'inlineData' in firstPart && firstPart.inlineData) {
    const base64ImageBytes = firstPart.inlineData.data;
    const mimeType = firstPart.inlineData.mimeType;
    return `data:${mimeType};base64,${base64ImageBytes}`;
  } else {
    // Construct a detailed, user-friendly error message
    let errorMessage = "Image generation from the API failed.";
    if (candidate?.finishReason && candidate.finishReason !== 'STOP') {
        errorMessage += ` Finish reason: ${candidate.finishReason}.`;
    }
    if (response.promptFeedback?.blockReason) {
        errorMessage += ` Block reason: ${response.promptFeedback.blockReason}.`;
    }
    console.error("Gemini API Error Details:", JSON.stringify(response, null, 2));
    throw new Error(errorMessage);
  }
}

export async function generateImageVariations(
  productImage: File,
  styleImage: File,
  prompt: string
): Promise<string[]> {
  const API_KEY = process.env.API_KEY;
  if (!API_KEY) {
    throw new Error("API Key is not configured. Cannot proceed.");
  }
  // Initialize the AI client here to ensure API_KEY is available.
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const [productImageBase64, styleImageBase64] = await Promise.all([
    fileToBase64(productImage),
    fileToBase64(styleImage)
  ]);

  const generationPromises = Array(NUMBER_OF_VARIATIONS).fill(0).map(() =>
    generateSingleImage(
        ai,
        productImageBase64, 
        styleImageBase64, 
        prompt, 
        productImage.type, 
        styleImage.type
    )
  );

  const results = await Promise.all(generationPromises);
  return results;
}
