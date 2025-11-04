// Example STT service using OpenAI Whisper REST API
export const transcribeSpeech = async (audioFile: File) => {
  const formData = new FormData();
  formData.append("file", audioFile);
  formData.append("model", "whisper-1");

  const response = await fetch("http://localhost:5000/v1/audio/transcriptions", {
    method: "POST",
    body: formData,
  });
  const data = await response.json();
  return data.text; // Transcribed text
};
