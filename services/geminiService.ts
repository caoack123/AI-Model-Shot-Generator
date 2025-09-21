import { GoogleGenAI, Modality, Type } from "@google/genai";
import type { ProductCopy } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface GenerateParams {
    imageData: string;
    mimeType: string;
    prompt: string;
}

const generateSingleImage = async ({ imageData, mimeType, prompt }: GenerateParams): Promise<string> => {
    const imagePart = {
        inlineData: {
            data: imageData.split(',')[1], // remove the "data:image/jpeg;base64," part
            mimeType: mimeType,
        },
    };

    const textPart = {
        text: prompt,
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: [imagePart, textPart],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });
    
    const imageParts = response.candidates?.[0]?.content?.parts.filter(part => part.inlineData);

    if (!imageParts || imageParts.length === 0 || !imageParts[0].inlineData) {
        throw new Error("API did not return an image. The prompt might have been blocked.");
    }

    const base64ImageBytes = imageParts[0].inlineData.data;
    return `data:${imageParts[0].inlineData.mimeType};base64,${base64ImageBytes}`;
};

export const generateModelShots = async (params: GenerateParams): Promise<string[]> => {
    // We want 4 images, so we'll make 4 parallel requests
    const promises = [
        generateSingleImage(params),
        generateSingleImage(params),
        generateSingleImage(params),
        generateSingleImage(params),
    ];

    const results = await Promise.all(promises);
    return results;
};


interface GenerateCopyParams {
    imageData: string;
    mimeType: string;
}

export const generateProductCopy = async ({ imageData, mimeType }: GenerateCopyParams): Promise<ProductCopy[]> => {
    const imagePart = {
        inlineData: {
            data: imageData.split(',')[1],
            mimeType,
        },
    };
    
    const textPart = {
        text: `Analyze the apparel in this image. Generate 4 unique versions of a product title and description. The output must be optimized for Shopify and Google Merchant Center best practices. Ensure titles are concise, SEO-friendly, and include key attributes. Descriptions should be engaging, informative, and well-structured. The output must be a JSON array.`
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        title: {
                            type: Type.STRING,
                            description: "The product title, optimized for SEO and e-commerce platforms."
                        },
                        description: {
                            type: Type.STRING,
                            description: "The product description, detailed and engaging for customers."
                        }
                    },
                    required: ["title", "description"],
                }
            }
        }
    });

    try {
        const jsonString = response.text.trim();
        const parsedJson = JSON.parse(jsonString);
        return parsedJson as ProductCopy[];
    } catch(e) {
        console.error("Failed to parse JSON response:", response.text);
        throw new Error("The model returned an invalid format. Please try again.");
    }
};
