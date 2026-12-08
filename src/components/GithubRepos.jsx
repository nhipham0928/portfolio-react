import { useState, useEffect, useCallback } from 'react';
import { Star } from 'lucide-react';
import { loadRepos } from '../utils/repos';

export default function GithubRepos({ username = 'nhipham0928' }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRepos = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await loadRepos(username);
      setRepos(data);
    } catch (err) {
      setError('Không tải được: ' + err.message);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  return (
    <div className="github-repos-wrapper">
      <h3 className="github-repos-title">Recent GitHub Repositories</h3>

      {loading && <p className="repos-state">Đang tải…</p>}

      {!loading && error && (
        <div className="repos-state">
          <span>{error}</span>
          <button type="button" className="button" onClick={fetchRepos}>
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && repos.length === 0 && (
        <p className="repos-state">Chưa có repo công khai.</p>
      )}

      {!loading && !error && repos.length > 0 && (
        <ul className="repo-list">
          {repos.map((r) => (
            <li className="repo-item" key={r.id}>
              <a href={r.url} target="_blank" rel="noopener noreferrer">
                {r.name}
              </a>
              <p className="repo-meta">
                <Star size={14} fill="currentColor" />
                <span>{r.stars} · {r.desc}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}