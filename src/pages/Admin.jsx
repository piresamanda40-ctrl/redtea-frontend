import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function Admin() {
  const { isAuthenticated } = useAuth();
  const [recursos, setRecursos] = useState([]);
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    categoria: 'Asociaciones',
    provincia: '',
    edad: '',
    web: '',
    telefono: '',
  });
  const [mensaje, setMensaje] = useState('');

  const cargarRecursos = async () => {
    try {
      const { data } = await api.get('/api/recursos');
      setRecursos(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isAuthenticated) cargarRecursos();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCrear = async (e) => {
    e.preventDefault();
    setMensaje('');
    try {
      await api.post('/api/recursos', form);
      setForm({
        nombre: '',
        descripcion: '',
        categoria: 'Asociaciones',
        provincia: '',
        edad: '',
        web: '',
        telefono: '',
      });
      setMensaje('Recurso añadido correctamente.');
      cargarRecursos();
    } catch (err) {
      setMensaje(err.response?.data?.mensaje || 'Error al crear el recurso.');
    }
  };

  const handleEliminar = async (id) => {
    try {
      await api.delete(`/api/recursos/${id}`);
      cargarRecursos();
    } catch (err) {
      console.error(err);
      setMensaje('Error al eliminar el recurso.');
    }
  };

  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Panel de Administración</h1>

      <section
        style={{
          backgroundColor: 'var(--color-blanco)',
          padding: '1.5rem',
          borderRadius: '10px',
          border: '1px solid var(--color-salvia)',
          marginBottom: '2.5rem',
        }}
      >
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Añadir nuevo recurso</h2>
        <form onSubmit={handleCrear} style={{ display: 'grid', gap: '0.85rem' }}>
          <input
            name="nombre"
            placeholder="Nombre del recurso *"
            value={form.nombre}
            onChange={handleChange}
            required
            style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
          />
          <textarea
            name="descripcion"
            placeholder="Descripción *"
            value={form.descripcion}
            onChange={handleChange}
            required
            rows={3}
            style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
            <select
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
            >
              <option value="Asociaciones">Asociaciones</option>
              <option value="Educación">Educación</option>
              <option value="Terapias">Terapias</option>
              <option value="Ocio">Ocio</option>
            </select>
            <input
              name="provincia"
              placeholder="Provincia (ej. Bizkaia) *"
              value={form.provincia}
              onChange={handleChange}
              required
              style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.85rem' }}>
            <input
              name="edad"
              placeholder="Edad (ej. Todas las edades)"
              value={form.edad}
              onChange={handleChange}
              style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
            />
            <input
              name="telefono"
              placeholder="Teléfono"
              value={form.telefono}
              onChange={handleChange}
              style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
            />
            <input
              name="web"
              placeholder="Web (https://...)"
              value={form.web}
              onChange={handleChange}
              style={{ padding: '0.65rem', borderRadius: '6px', border: '1px solid var(--color-salvia)' }}
            />
          </div>

          {mensaje && <p style={{ color: 'var(--color-terracota)', fontWeight: 500 }}>{mensaje}</p>}

          <button
            type="submit"
            style={{
              backgroundColor: 'var(--color-terracota)',
              color: 'var(--color-blanco)',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              justifySelf: 'start',
            }}
          >
            Guardar recurso
          </button>
        </form>
      </section>

      <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
        Recursos publicados ({recursos.length})
      </h2>
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        {recursos.map((item) => (
          <div
            key={item._id}
            style={{
              backgroundColor: 'var(--color-blanco)',
              padding: '1rem 1.25rem',
              borderRadius: '8px',
              border: '1px solid var(--color-salvia)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div>
              <strong>{item.nombre}</strong> — {item.categoria} ({item.provincia})
            </div>
            <button
              onClick={() => handleEliminar(item._id)}
              style={{
                backgroundColor: '#b9382c',
                color: 'var(--color-blanco)',
                border: 'none',
                padding: '0.45rem 0.9rem',
                borderRadius: '6px',
              }}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Admin;