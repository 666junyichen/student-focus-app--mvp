export function StatusBar({ time = '9:41', transparent }) {
  return (
    <div className={`status-bar${transparent ? ' transparent' : ''}`}>
      <span className="num">{time}</span>
      <span className="status-icons">
        <svg width="17" height="11" viewBox="0 0 17 11"><path d="M0 8h2v3H0zM4 5h2v6H4zM8 2h2v9H8zM12 0h2v11h-2z" fill="currentColor"/></svg>
        <svg width="16" height="11" viewBox="0 0 16 11"><path d="M8 3a8 8 0 015.5 2L15 3.5A10 10 0 008 1 10 10 0 001 3.5L2.5 5A8 8 0 018 3zM8 6a5 5 0 013 1L12.5 5.5A7 7 0 008 4a7 7 0 00-4.5 1.5L5 7a5 5 0 013-1zm0 3a2 2 0 011 .3l1-1a3.5 3.5 0 00-4 0l1 1A2 2 0 018 9z" fill="currentColor"/></svg>
        <svg width="25" height="11" viewBox="0 0 25 11"><rect x="0.5" y="0.5" width="21" height="10" rx="2.5" fill="none" stroke="currentColor" opacity="0.4"/><rect x="2" y="2" width="18" height="7" rx="1.2" fill="currentColor"/><path d="M23 4v3" stroke="currentColor" opacity="0.4"/></svg>
      </span>
    </div>
  );
}
