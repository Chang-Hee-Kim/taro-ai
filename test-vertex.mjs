import { GoogleGenAI } from '@google/genai';

process.env.GOOGLE_APPLICATION_CREDENTIALS = 'C:\\Access_key\\driven-vortex-498405-a7-62df7552ce05.json';

const ai = new GoogleGenAI({
  vertexai: { project: 'driven-vortex-498405-a7', location: 'us-central1' }
});

async function main() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: 'Hello, what model are you?',
    });
    console.log('SUCCESS:', response.text);
  } catch (err) {
    console.error('ERROR:', err);
  }
}

main();
