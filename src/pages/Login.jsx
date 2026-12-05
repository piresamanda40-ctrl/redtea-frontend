import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const { data } = await api.post('/api/auth/login', { email, password });
      login(data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Credenciales incorrectas o error en el servidor.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <main
      style={{
        maxWidth: '420px',
        margin: '3rem auto',
        padding: '2rem',
        backgroundColor: 'var(--color-blanco)',
        borderRadius: '10px',
        border: '1px solid var(--color-salvia)',
      }}
    >
      <h1 style={{ marginBottom: '0.5rem' }}>Iniciar sesión</h1>
      <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
        Acceso para administración de recursos de RedTEA.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '0.7rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '0.7rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
        />

        {error && <p style={{ color: 'var(--color-terracota)', fontSize: '0.9rem' }}>{error}</p>}

        <button
          type="submit"
          disabled={cargando}
          style={{
            backgroundColor: 'var(--color-bosque)',
            color: 'var(--color-blanco)',
            border: 'none',
            padding: '0.8rem',
            borderRadius: '6px',
          }}
        >
          {cargando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </main>
  );
}

export default Login;