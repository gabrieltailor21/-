import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateOpeners = async (categoryPrompt: string): Promise<string[]> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Generate 5 ${categoryPrompt} in Chinese (Mandarin) suitable for a dating app or social media context. Keep them casual, modern, and socially calibrated.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    const parsed = JSON.parse(jsonText);
    return parsed.suggestions || [];
  } catch (error) {
    console.error("Error generating openers:", error);
    return ["网络开小差了，请重试...", "可以聊聊最近的电影...", "今天天气不错..."];
  }
};

export const generateReplies = async (incomingMessage: string, style: string): Promise<string[]> => {
  try {
    const model = 'gemini-2.5-flash';
    // Constructing a specific prompt for the reply assistant
    const prompt = `
      The user received this message from a potential romantic interest: "${incomingMessage}".
      Please suggest 3 replies in Chinese (Mandarin) that match this style: ${style}.
      The replies should be natural, conversational, and suitable for WeChat/Tinder/etc.
      Don't be too formal. Use emojis where appropriate.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    const parsed = JSON.parse(jsonText);
    return parsed.suggestions || [];
  } catch (error) {
    console.error("Error generating replies:", error);
    return ["挺有意思的", "哈哈，是吗", "不知道怎么回了"];
  }
};

// Creating a stateful chat session is handled in the component, but we need a function to start it properly
export const createChatSession = () => {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `
        你是一位名为 "LiaoMate" 的恋爱社交教练。
        你的角色是帮助用户练习聊天技巧，或者为用户的情感问题出谋划策。
        你的性格：幽默、自信、高情商、有一点点坏坏的可爱，但绝对尊重女性，三观正。
        你应该用中文（普通话）交流。
        回答要简短有力，像微信聊天一样，不要长篇大论。
        当用户向你咨询如何回复时，给出具体的建议。
        当用户和你模拟聊天时，扮演他们想撩的对象，并在适当的时候给予反馈（例如：“刚才这句有点太油腻了，试着真诚一点”）。
      `,
    },
  });
  return chat;
};
