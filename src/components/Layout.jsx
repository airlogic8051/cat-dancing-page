import './Layout.css';

export default function Layout({ children }) {
  return (
    <main className="layout">
      <div className="card">
        <h1 className="title">🐱 댄싱 캣</h1>
        <div className="stars" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={`star star-${i + 1}`}>✦</span>
          ))}
        </div>
        {children}
      </div>
    </main>
  );
}
