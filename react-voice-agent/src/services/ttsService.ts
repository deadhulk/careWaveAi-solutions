// Example TTS service using Coqui TTS REST API
export const synthesizeSpeech = async (text: string) => {
  const response = await fetch("http://localhost:5002/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      speaker_id: "p239", // Example speaker
      language_id: "en"   // Example language
    }),
  });
  const data = await response.json();
  return data.audio_url; // URL to the generated audio file
};
