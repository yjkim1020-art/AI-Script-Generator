import { useState } from 'react';
import Modal from './Modal';

function Features() {
    const [selectedFeature, setSelectedFeature] = useState(null);

    const features = [
        {
            icon: '⚡',
            title: '즉시 생성',
            description: '몇 초만에 프로페셔널한 스크립트 완성',
            details: {
                overview: 'AI 기술을 활용하여 몇 초 만에 고품질 스크립트를 자동 생성합니다.',
                benefits: [
                    '⏰ 시간 절약: 수동 작성 대비 95% 시간 단축',
                    '🎯 즉시 사용: 별도 수정 없이 바로 활용 가능',
                    '💡 아이디어 확장: 여러 버전을 빠르게 생성하여 최적의 스크립트 선택'
                ],
                example: '예시: "부산 여행" 주제 입력 → 3초 후 완성된 5분 분량 스크립트 생성'
            }
        },
        {
            icon: '🎯',
            title: '플랫폼 최적화',
            description: '유튜브, 틱톡, 인스타 각 플랫폼에 맞춤',
            details: {
                overview: '각 플랫폼의 알고리즘과 사용자 특성에 최적화된 스크립트를 제공합니다.',
                benefits: [
                    '📱 틱톡: 15-60초, 빠른 템포, 트렌디한 표현',
                    '🎬 유튜브 쇼츠: 60초 이내, 후킹 강화, 구독 유도',
                    '📺 유튜브 롱폼: 5-15분, 깊이 있는 내용, SEO 최적화',
                    '📸 인스타 릴스: 30초 이내, 비주얼 중심, 해시태그 전략'
                ],
                example: '동일 주제도 플랫폼별 맞춤 스크립트로 조회수 3배 증가'
            }
        },
        {
            icon: '💎',
            title: '고품질 콘텐츠',
            description: '후킹, 구조, SEO 모두 고려한 스크립트',
            details: {
                overview: '전문 작가 수준의 구조화된 스크립트로 시청자를 사로잡습니다.',
                benefits: [
                    '🪝 강력한 후킹: 처음 3초 이내 관심 유발',
                    '📊 명확한 구조: 인트로 → 본문 → 클로징 체계적 구성',
                    '🔍 SEO 최적화: 검색 노출을 위한 키워드 자연스럽게 배치',
                    '💬 참여 유도: 댓글, 좋아요, 구독 유도 문구 포함'
                ],
                example: '평균 시청 지속 시간 40% 증가, 이탈률 35% 감소'
            }
        },
        {
            icon: '🚀',
            title: '수익화 지원',
            description: '조회수와 참여율을 높이는 전략 포함',
            details: {
                overview: '수익 창출을 위한 실전 전략이 포함된 스크립트를 제공합니다.',
                benefits: [
                    '💰 광고 수익 최적화: 8분 이상 영상용 광고 배치 가이드',
                    '📈 클릭률 증대: 썸네일 연계 오프닝 전략',
                    '🎁 제휴 마케팅: 자연스러운 제품 소개 스크립트',
                    '👥 커뮤니티 구축: 시청자와의 소통 강화 멘트'
                ],
                example: 'CPM 2배 증가, 월 수익 평균 150만원 달성 사례 다수'
            }
        }
    ];

    const handleFeatureClick = (feature) => {
        setSelectedFeature(feature);
    };

    const closeModal = () => {
        setSelectedFeature(null);
    };

    return (
        <>
            <section className="features">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="feature-card"
                        onClick={() => handleFeatureClick(feature)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="feature-icon">{feature.icon}</div>
                        <h3 className="feature-title">{feature.title}</h3>
                        <p className="feature-description">{feature.description}</p>
                        <span className="feature-learn-more">자세히 보기 →</span>
                    </div>
                ))}
            </section>

            <Modal
                isOpen={!!selectedFeature}
                onClose={closeModal}
                title={selectedFeature ? `${selectedFeature.icon} ${selectedFeature.title}` : ''}
            >
                {selectedFeature && (
                    <div className="feature-details">
                        <p className="detail-overview">{selectedFeature.details.overview}</p>

                        <h4>✨ 주요 기능</h4>
                        <ul className="detail-benefits">
                            {selectedFeature.details.benefits.map((benefit, idx) => (
                                <li key={idx}>{benefit}</li>
                            ))}
                        </ul>

                        <div className="detail-example">
                            <strong>💡 실전 예시</strong>
                            <p>{selectedFeature.details.example}</p>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
}

export default Features;

