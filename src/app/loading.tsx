/**
 * Loading component - Shown during page load and Suspense boundaries
 * Prevents CLS by reserving space for content
 */
export default function Loading() {
  return (
    <div className="app">
      {/* Navigation skeleton */}
      <nav className="app-nav">
        <div className="loading-skeleton" style={{ width: '180px', height: '48px', borderRadius: '12px' }} />
        <div className="loading-skeleton" style={{ width: '180px', height: '48px', borderRadius: '12px' }} />
      </nav>

      {/* Board skeleton */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div className="loading-skeleton" style={{ width: '200px', height: '40px', margin: '0 auto 8px' }} />
        <div className="loading-skeleton" style={{ width: '150px', height: '20px', margin: '0 auto' }} />
      </div>

      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="loading-skeleton" style={{ width: '280px', height: '300px', borderRadius: '8px' }} />
        ))}
      </div>
    </div>
  );
}
