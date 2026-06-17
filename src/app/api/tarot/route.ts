import { GoogleGenAI, HarmCategory, HarmBlockThreshold } from '@google/genai';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import os from 'os';

export async function POST(req: Request) {
  try {
    const project = process.env.GOOGLE_CLOUD_PROJECT;
    const location = process.env.GOOGLE_CLOUD_LOCATION || 'global';

    if (!project || project === 'your-gcp-project-id') {
      return NextResponse.json({ error: 'Vertex AI 설정이 완료되지 않았습니다. .env.local 파일을 확인해주세요!' }, { status: 500 });
    }

    // Vercel(서버리스) 환경을 위한 인증 키 동적 생성 로직
    if (process.env.GOOGLE_CREDENTIALS_JSON) {
      try {
        const tmpFilePath = path.join(os.tmpdir(), 'gcp-credentials.json');
        fs.writeFileSync(tmpFilePath, process.env.GOOGLE_CREDENTIALS_JSON, { encoding: 'utf8' });
        process.env.GOOGLE_APPLICATION_CREDENTIALS = tmpFilePath;
        console.log('Successfully wrote GCP credentials to temp file for Vercel.');
      } catch (err) {
        console.error('Failed to write GCP credentials to temp file:', err);
      }
    }

    // @ts-ignore
    const ai = new GoogleGenAI({ vertexai: { project, location } } as any);

    const body = await req.json();
    const { question, cards } = body;

    if (!cards || cards.length === 0) {
      return NextResponse.json({ error: 'No cards provided for reading.' }, { status: 400 });
    }

    const cardDetails = cards.map((c: { name: string, isReversed: boolean, meaning_rev: string, meaning_up: string }) => 
      `${c.name} (${c.isReversed ? '역방향' : '정방향'}) - 의미: ${c.isReversed ? c.meaning_rev : c.meaning_up}`
    ).join('\n');

    const prompt = `
당신은 재미있고 통찰력 있는 카드 해석 전문가 '잼민이'입니다.
사용자가 카드를 뽑았습니다. 다음 정보를 바탕으로 사용자에게 재미있는 카드 해석을 제공해주세요.

[중요 지침]
1. 반드시 "자연스러운 한국어"로만 답변해주세요. 이상한 기호나 외계어, 프로그래밍 코드는 절대 사용하지 마세요.
2. 말투는 친근하고 장난스러우면서도 핵심을 찌르는 스타일로 해주세요. 반말을 사용해도 좋습니다.

[사용자의 질문]
${question ? question : '(질문 없음 - 전반적인 현재 상황에 대해 이야기해주세요)'}

[뽑은 카드]
${cardDetails}

다음 구조로 답변을 작성해주세요:
1. 카드의 전체적인 분위기 요약 (2-3문장)
2. 뽑힌 카드 각각의 의미와 현재 상황/질문과의 연관성
3. 잼민이의 최종 조언 및 응원 메시지
    `;

    const modelName = 'gemini-3.5-flash';
    console.log('Using model:', modelName, '| project:', project, '| location:', location);

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        maxOutputTokens: 65535,
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT' as HarmCategory, threshold: 'OFF' as HarmBlockThreshold },
          { category: 'HARM_CATEGORY_HATE_SPEECH' as HarmCategory, threshold: 'OFF' as HarmBlockThreshold },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT' as HarmCategory, threshold: 'OFF' as HarmBlockThreshold },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT' as HarmCategory, threshold: 'OFF' as HarmBlockThreshold },
        ],
      }
    });

    // 응답 디버깅
    console.log('Response candidates:', JSON.stringify(response.candidates?.map(c => ({
      finishReason: c.finishReason,
      safetyRatings: c.safetyRatings,
      hasContent: !!c.content,
      textLength: c.content?.parts?.map(p => p.text?.length).join(',')
    }))));

    let text = response.text || '';

    // response.text가 비어있으면 candidates에서 직접 추출 시도
    if (!text && response.candidates && response.candidates.length > 0) {
      const candidate = response.candidates[0];
      if (candidate.content?.parts) {
        text = candidate.content.parts
          .map(part => part.text || '')
          .join('');
      }
      if (!text) {
        console.error('Blocked by safety filter. Finish reason:', candidate.finishReason);
      }
    }
    
    // 외계어(생각 과정 등) 태그 제거
    if (text) {
      text = text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
      text = text.replace(/<thought>[\s\S]*?<\/thought>/gi, '').trim();
    }
    
    if (!text) {
      console.error('Empty response. Full:', JSON.stringify(response).substring(0, 1000));
      return NextResponse.json({ 
        reading: '🔮 잼민이 마스터가 잠시 명상 중이에요... 다시 한번 카드를 뽑아보세요!' 
      });
    }

    console.log('SUCCESS! Generated', text.length, 'characters');
    return NextResponse.json({ reading: text });
  } catch (error) {
    console.error('Error generating tarot reading:', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
