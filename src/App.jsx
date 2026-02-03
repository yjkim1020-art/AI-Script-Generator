import { useState } from 'react';
import './index.css';
import Header from './components/Header';
import ScriptForm from './components/ScriptForm';
import ScriptResult from './components/ScriptResult';
import Features from './components/Features';

function App() {
  const [script, setScript] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerateScript = async (formData) => {
    setLoading(true);

    try {
      // Gemini API 호출
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `당신은 전문 영상 스크립트 작가입니다. 다음 정보를 바탕으로 고품질 영상 스크립트를 작성해주세요.

[영상 정보]
- 유형: ${formData.type}
- 주제: ${formData.topic}
- 타겟 시청자: ${formData.audience}
- 톤앤매너: ${formData.tone}
- 영상 길이: ${formData.duration}

[요구사항]
1. 강력한 후킹 오프닝 (처음 3초가 중요)
2. 명확한 구조 (인트로 → 본문 → 아웃트로)
3. 시청자 참여 유도 문구 포함
4. SEO를 고려한 키워드 자연스럽게 배치
5. ${formData.type}에 최적화된 스크립트

스크립트를 작성해주세요.`
              }]
            }]
          })
        }
      );

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('API Response:', data);

      if (data.candidates && data.candidates[0]) {
        const generatedScript = data.candidates[0].content.parts[0].text;
        setScript(generatedScript);
      } else if (data.error) {
        console.error('API Error:', data.error);
        setScript(`API 에러: ${data.error.message || '알 수 없는 오류'}`);
      } else {
        console.error('Unexpected response:', data);
        setScript('스크립트 생성에 실패했습니다. 콘솔을 확인해주세요.');
      }
    } catch (error) {
      console.error('Fetch Error:', error);
      setScript(`오류: ${error.message}. API 키를 확인하고 다시 시도해주세요.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <Header />

      <main>
        <section className="hero">
          <div className="container">
            <h1 className="hero-title">AI 영상 스크립트 생성기</h1>
            <p className="hero-subtitle">
              몇 가지 정보만 입력하면 AI가 프로페셔널한 영상 스크립트를 즉시 생성합니다.
              유튜브, 틱톡, 인스타 릴스 등 모든 플랫폼에 최적화된 스크립트를 만들어보세요.
            </p>
          </div>
        </section>

        <div className="container">
          <ScriptForm
            onSubmit={handleGenerateScript}
            loading={loading}
          />

          {script && (
            <ScriptResult
              script={script}
              onClear={() => setScript('')}
            />
          )}

          <Features />
        </div>
      </main>
    </div>
  );
}

export default App;
