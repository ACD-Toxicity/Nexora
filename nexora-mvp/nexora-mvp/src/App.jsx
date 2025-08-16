import React, { useEffect, useState } from 'react';

/**
 * NexoraApp — MVP (Stripe-only demo) • Crash-safe
 * ---------------------------------------------------------
 * This is a static demo (no network calls).
 */

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('Nexora ErrorBoundary caught:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ background: '#1a1a1a', color: '#fff', minHeight: '100vh', padding: 16 }}>
          <h2 style={{ color: '#ffeb3b' }}>Something went wrong.</h2>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{String(this.state.error)}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function clampCentsFromSparks(amount) {
  if (!Number.isFinite(amount)) return 0;
  return Math.max(0, Math.trunc(amount));
}

export default function NexoraApp() {
  const [page, setPage] = useState('home');
  const [sparks, setSparks] = useState(0);
  const [notice, setNotice] = useState('');

  const getPriceForSparks = (amount) => {
    switch (amount) {
      case 100: return 100;   // $1.00
      case 500: return 500;   // $5.00
      case 1000: return 1000; // $10.00
      case 5000: return 5000; // $50.00
      default: return clampCentsFromSparks(amount);
    }
  };

  const handleBuySparks = (amount) => {
    const cents = getPriceForSparks(amount);
    console.info(`[Demo Purchase] Sparks=${amount}, Cents=${cents}`);
    setNotice('Demo purchase complete.');
    setSparks((s) => s + amount);
  };

  const NavBar = () => (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#111', color: '#fff', alignItems: 'center' }}>
      <div
        style={{ fontWeight: 'bold', cursor: 'pointer', userSelect: 'none', letterSpacing: '0.5px' }}
        onClick={() => setPage('home')}
        title="Go to homepage"
        aria-label="Nexora logo — Home"
        role="button"
      >
        NEXORA
      </div>
      <nav style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setPage('categories')}>Browse Categories</span>
        <span style={{ cursor: 'pointer' }} onClick={() => setPage('creators')}>Browse Creators</span>
        <span style={{ cursor: 'pointer' }} onClick={() => setPage('videos')}>Browse Videos</span>
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span>Sparks: {sparks}</span>
        <button
          style={{ background: 'yellow', color: '#000', padding: '6px 10px', borderRadius: 6, border: 'none', cursor: 'pointer' }}
          onClick={() => handleBuySparks(100)}
          aria-label="Buy 100 Sparks"
        >
          Buy Sparks
        </button>
        <div style={{ marginLeft: '8px' }}>My Profile</div>
      </div>
    </header>
  );

  const HomePage = () => (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to Nexora</h1>
      <h2>Rising Creators</h2>
      <div>/* Mock rising creators feed here */</div>
    </div>
  );

  const CategoriesPage = () => (
    <div style={{ padding: '20px' }}>
      <h2>Categories</h2>
      <input placeholder="Search categories..." aria-label="Search categories" />
      <ul>
        <li>Gaming (152 live)</li>
        <li>Music (87 live)</li>
        <li>Art (45 live)</li>
        <li>IRL (29 live)</li>
      </ul>
      <button>Explore More</button>
    </div>
  );

  const CreatorsPage = () => (
    <div style={{ padding: '20px' }}>
      <h2>Creators</h2>
      <input placeholder="Search creators..." aria-label="Search creators" />
      <div>
        <label><input type="checkbox" /> Only Live Now</label>
        <select aria-label="Filter creators by category">
          <option>All Categories</option>
          <option>Gaming</option>
          <option>Music</option>
          <option>Art</option>
        </select>
      </div>
      <ul>
        <li>@GamerPro (Live: Elden Ring)</li>
        <li>@LoFiArtist (Live: Chill Beats)</li>
        <li>@PainterGal (Offline)</li>
      </ul>
    </div>
  );

  const VideosPage = () => (
    <div style={{ padding: '20px' }}>
      <h2>Videos</h2>
      <input placeholder="Search videos..." aria-label="Search videos" />
      <div>
        <select aria-label="Sort videos">
          <option>Sort by Recent</option>
          <option>Most Viewed</option>
        </select>
        <select aria-label="Filter videos by category">
          <option>All Categories</option>
          <option>Gaming</option>
          <option>Music</option>
          <option>Art</option>
        </select>
      </div>
      <ul>
        <li>[Gaming] Speedrun Highlights - 12k views</li>
        <li>[Music] Live Performance - 8k views</li>
        <li>[Art] Digital Painting Timelapse - 5k views</li>
      </ul>
    </div>
  );

  const [tests, setTests] = useState([]);
  useEffect(() => {
    try {
      const priceMapOK = (
        getPriceForSparks(100) === 100 &&
        getPriceForSparks(500) === 500 &&
        getPriceForSparks(1000) === 1000 &&
        getPriceForSparks(5000) === 5000 &&
        getPriceForSparks(-25) === 0
      );
      setTests([{ name: 'getPriceForSparks tier mapping', pass: priceMapOK }]);
      console.info('Nexora self-tests:', { priceMapOK });
    } catch (e) {
      console.error('Self-tests failed:', e);
      setTests([{ name: 'self-tests crashed', pass: false }]);
    }
  }, []);

  const TestPanel = () => (
    <details style={{ margin: '10px 0', background: '#0f0f0f', padding: '8px 10px', borderRadius: 8 }}>
      <summary>Developer Self-Tests</summary>
      <ul>
        {tests.map((t, idx) => (
          <li key={idx} style={{ color: t.pass ? '#7CFC00' : '#FF6B6B' }}>
            {t.pass ? '✅' : '❌'} {t.name}{t.details ? ` — ${t.details}` : ''}
          </li>
        ))}
      </ul>
    </details>
  );

  return (
    <ErrorBoundary>
      <div style={{ fontFamily: 'sans-serif', background: '#000', color: '#fff', minHeight: '100vh' }}>
        <NavBar />
        {notice && <div style={{ background: '#222', padding: '5px 10px' }}>{notice}</div>}
        <TestPanel />
        {page === 'home' && <HomePage />}
        {page === 'categories' && <CategoriesPage />}
        {page === 'creators' && <CreatorsPage />}
        {page === 'videos' && <VideosPage />}
      </div>
    </ErrorBoundary>
  );
}
