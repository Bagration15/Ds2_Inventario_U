import React, { useState } from 'react';
import { usuariosService } from '../services/usuariosService';
import type { CreateUserDto } from '../services/usuariosService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';

function CrearUsuarioPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<CreateUserDto>({
    nombre: '',
    email: '',
    password: '',
    role: 'docente',
    numeroCedula: '',
    departamento: '',
    especialidad: '',
    telefono: '',
    activo: true
  });

  // Verificar que solo administradores puedan acceder
  if (user?.role !== 'administrador') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Acceso Denegado</h2>
        <p>Solo los administradores pueden crear docentes.</p>
        <button onClick={() => navigate('/')} className="save-button">
          Volver al Dashboard
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validar campos
      if (!formData.numeroCedula) {
        throw new Error('El número de cédula es requerido');
      }
      if (!/^[0-9]+$/.test(formData.numeroCedula)) {
        throw new Error('El número de cédula debe contener solo números');
      }
      if (formData.numeroCedula.length < 7) {
        throw new Error('El número de cédula debe tener al menos 7 dígitos');
      }
      if (!formData.departamento) {
        throw new Error('Docente requiere: departamento');
      }

      await usuariosService.create(formData);
      setSuccess(true);

      // Limpiar formulario
      setFormData({
        nombre: '',
        email: '',
        password: '',
        role: 'docente',
        numeroCedula: '',
        departamento: '',
        especialidad: '',
        telefono: '',
        activo: true
      });

      setTimeout(() => {
        setSuccess(false);
        navigate('/');
      }, 2000);
    } catch (error: any) {
      setError(error.response?.data?.message || error.message || 'Error al crear usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="table-container">
        <div className="table-header">
          <button
            className="action-button edit-button"
            onClick={() => navigate('/')}
            style={{ marginRight: '1rem' }}
          >
            <ArrowLeft size={16} />
            Volver
          </button>
          <h2>Crear Nuevo Docente</h2>
        </div>

        {error && (
          <div className="error-message" style={{ margin: '1rem', padding: '1rem' }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{ margin: '1rem', padding: '1rem', background: '#4caf50', color: 'white', borderRadius: '4px' }}>
            ✅ Usuario creado exitosamente
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ padding: '2rem' }}>
          <div className="form-group">
            <label>Número de Cédula *</label>
            <input
              type="text"
              value={formData.numeroCedula || ''}
              onChange={(e) => {
                // Solo permitir números
                const value = e.target.value.replace(/[^0-9]/g, '');
                setFormData({ ...formData, numeroCedula: value });
                setError('');
              }}
              required
              minLength={7}
              placeholder="Solo números, mínimo 7 dígitos"
              pattern="[0-9]{7,}"
            />
          </div>
          <div className="form-group">
            <label>Nombre Completo *</label>
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                setError(''); // Limpiar error al cambiar el email
              }}
              required
              placeholder="ejemplo@universidad.edu"
            />
            {error && error.includes('ya está registrado') && (
              <small style={{ color: '#d32f2f', display: 'block', marginTop: '0.25rem' }}>
                ⚠️ Este email ya está en uso
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Contraseña *</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label>Departamento *</label>
            <input
              type="text"
              value={formData.departamento}
              onChange={(e) => setFormData({ ...formData, departamento: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Especialidad</label>
            <input
              type="text"
              value={formData.especialidad}
              onChange={(e) => setFormData({ ...formData, especialidad: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                checked={formData.activo !== undefined ? formData.activo : true}
                onChange={(e) => setFormData({ ...formData, activo: e.target.checked })}
              />
              Usuario activo
            </label>
          </div>

          <div className="form-group">
            <label>Teléfono</label>
            <input
              type="tel"
              value={formData.telefono}
              onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            />
          </div>

          <div className="modal-actions" style={{ marginTop: '2rem' }}>
            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate('/')}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="save-button"
              disabled={loading}
            >
              {loading ? 'Creando...' : 'Crear Docente'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CrearUsuarioPage;

