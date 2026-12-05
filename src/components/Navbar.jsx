import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header
      style={{
        backgroundColor: 'var(--color-bosque)',
        color: 'var(--color-blanco)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Link
        to="/"
        style={{
          color: 'var(--color-blanco)',
          textDecoration: 'none',
          fontSize: '1.5rem',
          fontWeight: 700,
        }}
      >
        RedTEA
      </Link>

      <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--color-crema)', textDecoration: 'none' }}>
          Inicio
        </Link>
        <Link to="/recursos" style={{ color: 'var(--color-crema)', textDecoration: 'none' }}>
          Recursos
        </Link>

        {isAuthenticated ? (
          <>
            <Link to="/admin" style={{ color: 'var(--color-salvia)', textDecoration: 'none', fontWeight: 500 }}>
              Panel Admin
            </Link>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: 'var(--color-terracota)',
                color: 'var(--color-blanco)',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
              }}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{
              backgroundColor: 'var(--color-terracota)',
              color: 'var(--color-blanco)',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Acceso
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Navbar;