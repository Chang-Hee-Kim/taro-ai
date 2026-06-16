import { GoogleGenAI } from '@google/genai';
import { GoogleAuth } from 'google-auth-library';

process.env.GOOGLE_APPLICATION_CREDENTIALS = 'C:/Access_key/driven-vortex-498405-a7-62df7552ce05.json';

async function main() {
  try {
    const auth = new GoogleAuth({
      scopes: ['https://www.googleapis.com/auth/cloud-platform']
    });
    const client = await auth.getClient();
    const projectId = await auth.getProjectId();
    console.log('Successfully authenticated as service account.');
    console.log('Project ID from auth:', projectId);

    const ai = new GoogleGenAI({
      vertexai: { project: projectId, location: 'us-central1' }
    });

    console.log('Testing generateContent with gemini-1.5-flash...');
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: 'Hello!'
    });
    console.log('SUCCESS:', response.text);
  } catch (e) {
    console.error('ERROR:', e.message || e);
  }
}
main();
