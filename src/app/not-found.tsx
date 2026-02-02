import Link from 'next/link';

/**
 * Custom 404 page
 */
export default function NotFound() {
  return (
    <div className="app" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        textAlign: 'center',
        padding: '40px',
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
        maxWidth: '500px',
      }}>
        <div style={{
          fontSize: '80px',
          fontWeight: '800',
          color: '#667eea',
          marginBottom: '16px',
        }}>
          404
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#334155', marginBottom: '8px' }}>
          Page Not Found
        </h2>
        <p style={{ fontSize: '16px', color: '#64748b', marginBottom: '24px' }}>
          The page you are looking for does not exist.
        </p>
        <Link
          href="/"
          style={{
            display: 'inline-block',
            padding: '12px 24px',
            backgroundColor: '#667eea',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
