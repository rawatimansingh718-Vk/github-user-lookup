
import { useState } from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function searchUser(e) {
    e.preventDefault();

    if (!username.trim()) {
      setError('Please enter a GitHub username.');
      return;
    }

    setLoading(true);
    setError('');
    setUser(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username.trim())}`
      );

      if (response.status === 404) {
        throw new Error('GitHub user not found.');
      }

      if (!response.ok) {
        throw new Error('Unable to fetch user. Please try again.');
      }

      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <section className="container">
        <header>
          <div className="github-icon">⌘</div>
          <h1>GitHub User Finder</h1>
          <p>Discover GitHub developers around the world.</p>
        </header>

        <form onSubmit={searchUser} className="search-form">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username..."
          />
          <button disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}
        {loading && <div className="loading">Finding developer...</div>}

        {user && (
          <div className="profile">
            <img src={user.avatar_url} alt={`${user.login}'s avatar`} />
            <h2>{user.name || user.login}</h2>
            <p className="username">@{user.login}</p>
            <p className="bio">
              {user.bio || 'No bio available.'}
            </p>

            {user.location && (
              <p className="location">📍 {user.location}</p>
            )}

            <div className="stats">
              <div>
                <strong>{user.followers}</strong>
                <span>Followers</span>
              </div>
              <div>
                <strong>{user.following}</strong>
                <span>Following</span>
              </div>
              <div>
                <strong>{user.public_repos}</strong>
                <span>Repositories</span>
              </div>
            </div>

            <a href={user.html_url} target="_blank" rel="noreferrer">
              View GitHub Profile ↗
            </a>
          </div>
        )}

        <footer>Powered by GitHub REST API</footer>
      </section>
    </main>
  );
}

export default App;

