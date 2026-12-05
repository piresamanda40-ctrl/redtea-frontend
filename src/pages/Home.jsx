import { Link } from 'react-router-dom';

function Home() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '4rem 1.5rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        La red de apoyo para familias con autismo
      </h1>
      <p style={{ fontSize: '1.15rem', maxWidth: '650px', margin: '0 auto 2rem' }}>
        Encuentra asociaciones, centros educativos, terapias y recursos especializados cerca de ti de forma clara y accesible.
      </p>
      <Link
        to="/recursos"
        style={{
          display: 'inline-block',
          backgroundColor: 'var(--color-terracota)',
          color: 'var(--color-blanco)',
          padding: '0.85rem 1.75rem',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: 500,
        }}
      >
        Explorar recursos
      </Link>
    </main>
  );
}

export default Home;