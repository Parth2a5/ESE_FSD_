import { useState } from 'react';
import { api, getErrorMessage } from '../api.js';

export default function RecommendationPage({ employees }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/ai/recommend', { employees });
      setResult(response.data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="recommendation-view">
      <div className="section-heading">
        <div>
          <p className="eyebrow">OpenRouter / OpenAI Compatible API</p>
          <h2>AI Recommendation Display</h2>
        </div>
        <button type="button" className="primary-button" onClick={generate} disabled={loading || employees.length === 0}>
          {loading ? 'Generating...' : 'Generate Recommendations'}
        </button>
      </div>

      {error && <div className="alert">{error}</div>}

      {result && (
        <>
          <div className="summary-band">
            <span>{result.provider}</span>
            <p>{result.summary}</p>
          </div>

          <div className="recommendation-grid">
            {(result.recommendations || []).map((item) => (
              <article className="recommendation-card" key={`${item.employeeId || item.name}-${item.rank}`}>
                <div className="card-rank">#{item.rank}</div>
                <h3>{item.name}</h3>
                <p className="decision">{item.promotionRecommendation}</p>
                <p>{item.feedback}</p>
                <div className="skill-list">
                  {(item.trainingSuggestions || []).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {result.raw && <pre className="raw-output">{result.raw}</pre>}
        </>
      )}

      {!result && !error && <div className="empty-state">Generate AI output after adding or fetching employee records.</div>}
    </section>
  );
}
