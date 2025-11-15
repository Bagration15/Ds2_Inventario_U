import React, { useState, useEffect } from 'react';
import { usuariosService } from '../services/usuariosService';
import type { CreateUserDto } from '../services/usuariosService';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2 } from 'lucide-react';
import Modal from '../components/common/Modal';

type UserRole = 'docente';

interface User {
  _id: string;
  nombre: string;
  email: string;
  role: string;
  [key: string]: any;
}

function GestionUsuariosPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedRole] = useState<UserRole>('docente');
  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<Partial<CreateUserDto>>({});
  const [error, setError] = useState('');

  // Verificar que solo administradores puedan acceder
  if (user?.role !== 'administrador') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Acceso Denegado</h2>
        <p>Solo los administradores pueden gestionar docentes.</p>
        <button onClick={() => navigate('/')} className="save-button">
          Volver al Dashboard
        </button>
      </div>
    );
  }

  useEffect(() => {
    loadUsuarios();
  }, [selectedRole]);

  const loadUsuarios = async () => {
    try {
      setLoading(true);
      const data = await usuariosService.getAllByRole(selectedRole);
      setUsuarios(data);
    } catch (error) {
      console.error('Error loading usuarios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (usuario: User) => {
    setEditingUser(usuario);
    setFormData({
      nombre: usuario.nombre,
      email: usuario.email,
      numeroCedula: usuario.numeroCedula || '',
      departamento: usuario.departamento || '',
      especialidad: usuario.especialidad || '',
      cargo: usuario.cargo || '',
      telefono: usuario.telefono || '',
      matricula: usuario.matricula || '',
      carrera: usuario.carrera || '',
      semestre: usuario.semestre || 1,
    });
    setShowModal(true);
    setError('');
  };

  const handleDelete = async (usuario: User) => {
    if (window.confirm(`¿Está seguro de que desea eliminar a ${usuario.nombre}?`)) {
      try {
        await usuariosService.delete(usuario.role as UserRole, usuario._id);
        loadUsuarios();
      } catch (error: any) {
        alert(error.response?.data?.message || 'Error al eliminar usuario');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (editingUser) {
        // Actualizar usuario
        await usuariosService.update(selectedRole, editingUser._id, formData);
        setShowModal(false);
        setEditingUser(null);
        loadUsuarios();
      }
    } catch (error: any) {
      setError(error.response?.data?.message || error.message || 'Error al actualizar usuario');
    }
  };

  const openNewModal = () => {
    navigate('/crear-usuario');
  };


  if (loading) {
    return <div className="loading">Cargando usuarios...</div>;
  }

  return (
    <div>
      <div className="table-container">
        <div className="table-header">
          <h2>Gestión de Docentes</h2>
          <button className="add-button" onClick={openNewModal}>
            <Plus size={16} />
            Nuevo Docente
          </button>
        </div>


        <table>
          <thead>
            <tr>
              <th>Cédula</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Departamento</th>
              <th>Especialidad</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario._id} style={{ opacity: usuario.activo === false ? 0.6 : 1 }}>
                <td>{usuario.numeroCedula || '-'}</td>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
                <td>{usuario.departamento || '-'}</td>
                <td>{usuario.especialidad || '-'}</td>
                <td>
                  {usuario.activo !== false ? (
                    <span style={{ color: '#4caf50' }}>Activo</span>
                  ) : (
                    <span style={{ color: '#999' }}>Inactivo</span>
                  )}
                </td>
                <td className="actions">
                  <button
                    className="action-button edit-button"
                    onClick={() => handleEdit(usuario)}
                  >
                    <Edit size={14} />
                  </button>
                  <button
                    className="action-button delete-button"
                    onClick={() => handleDelete(usuario)}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {usuarios.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
            No hay docentes registrados
          </div>
        )}
      </div>

      {/* Modal de edición */}
      {showModal && editingUser && (
        <Modal onClose={() => { setShowModal(false); setEditingUser(null); setError(''); }}>
          <h2>Editar Usuario</h2>
          {error && (
            <div className="error-message" style={{ marginBottom: '1rem', padding: '0.75rem' }}>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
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
                value={formData.nombre || ''}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  setError('');
                }}
                required
              />
            </div>

            <div className="form-group">
              <label>Nueva Contraseña (dejar vacío para no cambiar)</label>
              <input
                type="password"
                value={formData.password || ''}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                minLength={6}
                placeholder="Solo si desea cambiar la contraseña"
              />
            </div>

            <div className="form-group">
              <label>Departamento *</label>
              <input
                type="text"
                value={formData.departamento || ''}
                onChange={(e) => setFormData({ ...formData, departamento: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Especialidad</label>
              <input
                type="text"
                value={formData.especialidad || ''}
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
                value={formData.telefono || ''}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              />
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => { setShowModal(false); setEditingUser(null); setError(''); }}
              >
                Cancelar
              </button>
              <button type="submit" className="save-button">
                Actualizar
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default GestionUsuariosPage;

