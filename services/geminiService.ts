
import { GoogleGenAI, Modality, Part } from "@google/genai";
import { type UploadedImage, type GeneratedData } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY 環境變數未設定。");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateProfessionalPortrait(
  images: UploadedImage[],
  prompt: string
): Promise<GeneratedData> {
  if (images.length === 0) {
    throw new Error("必須提供至少一張圖片。");
  }

  const imageParts: Part[] = images.map((image) => ({
    inlineData: {
      data: image.base64.split(',')[1], // Remove the "data:image/jpeg;base64," prefix
      mimeType: image.mimeType,
    },
  }));

  const textPart: Part = {
    text: prompt,
  };

  const allParts: Part[] = [...imageParts, textPart];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: allParts,
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let imageBase64: string | null = null;
    let text: string | null = null;

    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType;
          imageBase64 = `data:${mimeType};base64,${base64ImageBytes}`;
        } else if (part.text) {
          text = part.text;
        }
      }
    }
    
    if (!imageBase64) {
      throw new Error("AI模型未能成功生成圖片。請嘗試調整您的提示或更換圖片。");
    }

    return { imageBase64, text };

  } catch (error) {
    console.error("Gemini API 請求失敗:", error);
    // You can add more specific error handling here based on error types from the SDK
    throw new Error("與 AI 服務通訊時發生錯誤。請稍後再試。");
  }
}
