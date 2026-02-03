import { useState } from 'react';

function ScriptForm({ onSubmit, loading }) {
    const [formData, setFormData] = useState({
        type: 'youtube-long',
        topic: '',
        audience: '',
        tone: 'professional',
        duration: '5-10분'
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="card">
            <h2 className="result-title" style={{ marginBottom: 'var(--spacing-md)' }}>
                스크립트 정보 입력
            </h2>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">영상 유형</label>
                    <select
                        className="form-select"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                    >
                        <option value="youtube-long">유튜브 롱폼 (10분 이상)</option>
                        <option value="youtube-short">유튜브 쇼츠 (60초 이내)</option>
                        <option value="tiktok">틱톡/릴스 (30-60초)</option>
                        <option value="ad">광고/홍보 영상</option>
                        <option value="education">교육/강의 영상</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">영상 주제</label>
                    <textarea
                        className="form-textarea"
                        name="topic"
                        value={formData.topic}
                        onChange={handleChange}
                        placeholder="예: AI를 활용한 부업으로 월 100만원 버는 방법"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">타겟 시청자</label>
                    <input
                        type="text"
                        className="form-input"
                        name="audience"
                        value={formData.audience}
                        onChange={handleChange}
                        placeholder="예: 20-30대 직장인, 부업에 관심 있는 사람"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">톤앤매너</label>
                    <select
                        className="form-select"
                        name="tone"
                        value={formData.tone}
                        onChange={handleChange}
                        required
                    >
                        <option value="professional">전문적/비즈니스</option>
                        <option value="friendly">친근한/대화형</option>
                        <option value="energetic">열정적/동기부여</option>
                        <option value="calm">차분한/교육적</option>
                        <option value="humorous">유머러스/재미있는</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">예상 길이</label>
                    <select
                        className="form-select"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        required
                    >
                        <option value="30초">30초 이내</option>
                        <option value="1분">1분</option>
                        <option value="3-5분">3-5분</option>
                        <option value="5-10분">5-10분</option>
                        <option value="10-20분">10-20분</option>
                        <option value="20분 이상">20분 이상</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                    style={{ width: '100%' }}
                >
                    {loading ? (
                        <>
                            <span className="loading"></span>
                            생성 중...
                        </>
                    ) : (
                        <>
                            ✨ AI 스크립트 생성
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}

export default ScriptForm;
