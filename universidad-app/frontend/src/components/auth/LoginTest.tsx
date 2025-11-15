import React from 'react';

// Componente de prueba simple para verificar que React funciona
export default function LoginTest() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', color: '#333' }}>
          Sistema Universitario
        </h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
          Iniciar Sesión
        </p>
        <div style={{ 
          padding: '1rem', 
          background: '#e3f2fd', 
          borderRadius: '5px',
          marginBottom: '1rem'
        }}>
          <strong>⚠️ Componente de Prueba</strong>
          <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Si ves este mensaje, React está funcionando correctamente.
            El problema está en el componente Login original.
          </p>
        </div>
        <form>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#333' }}>
              Email
            </label>
            <input
              type="email"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '1rem',
                boxSizing: 'border-box'
              }}
              placeholder="admin@universidad.edu"
            />
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#333' }}>
              Contraseña
            </label>
            <input
              type="password"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '1rem',
                boxSizing: 'border-box'
              }}
              placeholder="admin123"
            />
          </div>
          <button
            type="button"
            style={{
              width: '100%',
              padding: '0.75rem',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
}

