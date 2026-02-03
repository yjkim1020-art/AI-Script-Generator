import { useState } from 'react';

function ScriptResult({ script, onClear }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(script);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <div className="result-section">
            <div className="card">
                <div className="result-header">
                    <h2 className="result-title">생성된 스크립트</h2>
                    <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                        <button
                            className="btn btn-secondary"
                            onClick={handleCopy}
                        >
                            {copied ? '✅ 복사됨!' : '📋 복사하기'}
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={onClear}
                        >
                            🗑️ 지우기
                        </button>
                    </div>
                </div>

                <div className="result-content">
                    {script}
                </div>
            </div>
        </div>
    );
}

export default ScriptResult;
