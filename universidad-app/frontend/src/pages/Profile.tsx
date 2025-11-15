import React from 'react';
import { useAuth } from '../contexts/AuthContext';

function Profile() {
  const { user } = useAuth();

  return (
    <div>
      <div className="table-container">
        <div className="table-header">
          <h2>Mi Perfil</h2>
        </div>
        <div style={{ padding: '2rem' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'auto 1fr', 
            gap: '1rem',
            maxWidth: '500px'
          }}>
            <div style={{ fontWeight: 'bold' }}>Nombre:</div>
            <div>{user?.nombre}</div>
            
            <div style={{ fontWeight: 'bold' }}>Email:</div>
            <div>{user?.email}</div>
            
            <div style={{ fontWeight: 'bold' }}>Departamento:</div>
            <div>{user?.departamento}</div>
            
            <div style={{ fontWeight: 'bold' }}>Rol:</div>
            <div>{user?.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;