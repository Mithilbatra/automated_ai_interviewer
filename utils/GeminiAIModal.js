import {
  GoogleGenerativeAI,
  HarmBlockThreshold,
  HarmCategory,
} from "@google/generative-ai";

const model = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
).getGenerativeModel({ model: "gemini-3.5-flash-lite" });

const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE,
  },
];

// One call per prompt, no shared chat: earlier answers must not influence the next one.
export const generateJson = async (prompt) => {
  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: "application/json" },
    safetySettings,
  });
  return result.response.text();
};

export const transcribe = async (audio) => {
  // Browsers report "audio/webm;codecs=opus", and Safari "audio/mp4", which Gemini calls m4a.
  const mimeType = audio.type.split(";")[0].replace("audio/mp4", "audio/m4a");
  const data = Buffer.from(await audio.arrayBuffer()).toString("base64");
  const result = await model.generateContent([
    "Transcribe the following audio. Reply with only the words spoken:",
    { inlineData: { data, mimeType } },
  ]);
  return result.response.text().trim();
};
