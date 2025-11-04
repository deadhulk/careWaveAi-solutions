
import OpenAI from "openai";

const SYSTEM_INSTRUCTION = `Role: You are ‘TelecomCare’, a polite, concise phone agent for a telecommunications company that handles billing questions and ticket creation. ...`;

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const connectToLiveAgentOpenAI = async (prompt: string) => {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: SYSTEM_INSTRUCTION },
      { role: "user", content: prompt },
    ],
    max_tokens: 512,
  });
  return response.choices[0].message?.content;
};
