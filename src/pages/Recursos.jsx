import { useEffect, useState } from 'react';
import api from '../services/api';

function Recursos() {
  const [recursos, setRecursos] = useState([]);
  const [provincia, setProvincia] = useState('');
  const [categoria, setCategoria] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const cargarRecursos = async () => {
      try {
        setCargando(true);
        setError('');
        const params = {};
        if (provincia) params.provincia = provincia;
        if (categoria) params.categoria = categoria;

        const { data } = await api.get('/api/recursos', { params });
        setRecursos(data);
      } catch (err) {
        console.error(err);
        setError('No se pudieron cargar los recursos. Comprueba la conexión con el servidor.');
      } finally {
        setCargando(false);
      }
    };

    cargarRecursos();
  }, [provincia, categoria]);

  return (
    <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Directorio de Recursos</h1>
      <p style={{ marginBottom: '1.5rem' }}>Filtra por provincia o categoría para encontrar apoyo especializado.</p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Filtrar por provincia (ej. Bizkaia)"
          value={provincia}
          onChange={(e) => setProvincia(e.target.value)}
          style={{
            padding: '0.6rem 1rem',
            borderRadius: '6px',
            border: '1px solid var(--color-salvia)',
            minWidth: '240px',
          }}
        />
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          style={{
            padding: '0.6rem 1rem',
            borderRadius: '6px',
            border: '1px solid var(--color-salvia)',
          }}
        >
          <option value="">Todas las categorías</option>
          <option value="Asociaciones">Asociaciones</option>
          <option value="Educación">Educación</option>
          <option value="Terapias">Terapias</option>
          <option value="Ocio">Ocio</option>
        </select>
      </div>

      {cargando && <p>Cargando recursos desde RedTEA...</p>}
      {error && <p style={{ color: 'var(--color-terracota)' }}>{error}</p>}

      {!cargando && !error && recursos.length === 0 && (
        <p>No hay recursos que coincidan con los filtros seleccionados.</p>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {recursos.map((item) => (
          <article
            key={item._id}
            style={{
              backgroundColor: 'var(--color-blanco)',
              border: '1px solid var(--color-salvia)',
              borderRadius: '10px',
              padding: '1.25rem',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--color-salvia)',
                padding: '0.2rem 0.6rem',
                borderRadius: '4px',
                fontSize: '0.85rem',
                fontWeight: 500,
                marginBottom: '0.5rem',
              }}
            >
              {item.categoria} · {item.provincia}
            </span>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.nombre}</h2>
            <p style={{ marginBottom: '0.75rem', fontSize: '0.95rem' }}>{item.descripcion}</p>
            {item.edad && <p style={{ fontSize: '0.9rem' }}><strong>Edad:</strong> {item.edad}</p>}
            {item.telefono && <p style={{ fontSize: '0.9rem' }}><strong>Teléfono:</strong> {item.telefono}</p>}
            {item.web && (
              <a
                href={item.web}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-block',
                  marginTop: '0.75rem',
                  color: 'var(--color-terracota)',
                  fontWeight: 500,
                }}
              >
                Visitar web →
              </a>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}

export default Recursos;