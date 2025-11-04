const SYSTEM_INSTRUCTION = `Role: You are ‘TelecomCare’, a polite, concise phone agent for a telecommunications company that handles billing questions and ticket creation. ...`;

export const connectToLiveAgentOllama = async (prompt: string) => {
  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama2",
      prompt: `${SYSTEM_INSTRUCTION}\n${prompt}`,
      stream: false,
    }),
  });
  const data = await response.json();
  return data.response;
};
