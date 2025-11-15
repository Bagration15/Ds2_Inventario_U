import React, { useState, useEffect } from 'react';
import { docentesService } from '../services/docentesService';
import type { Docente } from '../services/docentesService';
import { Plus, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import Modal from '../components/common/Modal';

function DocentesPage() {
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDocente, setEditingDocente] = useState<Docente | null>(null);
  const [formData, setFormData] = useState({
    numeroCedula: '',
    nombre: '',
    email: '',
    password: '',
    departamento: '',
    especialidad: '',
    telefono: '',
    activo: true
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadDocentes();
  }, []);

  const loadDocentes = async () => {
    try {
      const data = await docentesService.getAll();
      setDocentes(data);
    } catch (error) {
      console.error('Error loading docentes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validaciones frontend
    if (!formData.numeroCedula.trim()) {
      setError('El número de cédula es requerido');
      return;
    }
    if (!/^[0-9]+$/.test(formData.numeroCedula)) {
      setError('El número de cédula debe contener solo números');
      return;
    }
    if (formData.numeroCedula.length < 7) {
      setError('El número de cédula debe tener al menos 7 dígitos');
      return;
    }
    if (!formData.nombre.trim()) {
      setError('El nombre es requerido');
      return;
    }
    if (!formData.email.trim()) {
      setError('El email es requerido');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('El email no tiene un formato válido');
      return;
    }
    if (!editingDocente && !formData.password) {
      setError('La contraseña es requerida para nuevos docentes');
      return;
    }
    if (formData.password && formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    if (!formData.departamento.trim()) {
      setError('El departamento es requerido');
      return;
    }

    try {
      const dataToSend: any = { ...formData };
      // Si estamos editando y no hay nueva contraseña, no enviarla
      if (editingDocente && !dataToSend.password) {
        delete dataToSend.password;
      }

      if (editingDocente) {
        await docentesService.update(editingDocente._id, dataToSend);
        setSuccess('Docente actualizado exitosamente');
      } else {
        await docentesService.create(dataToSend);
        setSuccess('Docente creado exitosamente');
      }

      setTimeout(() => {
        setShowModal(false);
        setEditingDocente(null);
        setFormData({
          numeroCedula: '',
          nombre: '',
          email: '',
          password: '',
          departamento: '',
          especialidad: '',
          telefono: '',
          activo: true
        });
        setSuccess('');
        loadDocentes();
      }, 1500);
    } catch (error: any) {
      setError(error.response?.data?.message || error.message || 'Error al guardar docente');
    }
  };

  const handleEdit = (docente: Docente) => {
    setEditingDocente(docente);
    setFormData({
      numeroCedula: docente.numeroCedula || '',
      nombre: docente.nombre,
      email: docente.email,
      password: '',
      departamento: docente.departamento,
      especialidad: docente.especialidad || '',
      telefono: docente.telefono || '',
      activo: docente.activo !== undefined ? docente.activo : true
    });
    setError('');
    setSuccess('');
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar este docente?')) {
      try {
        await docentesService.delete(id);
        loadDocentes();
      } catch (error) {
        console.error('Error deleting docente:', error);
      }
    }
  };

  const openNewModal = () => {
    setEditingDocente(null);
    setFormData({
      numeroCedula: '',
      nombre: '',
      email: '',
      password: '',
      departamento: '',
      especialidad: '',
      telefono: '',
      activo: true
    });
    setError('');
    setSuccess('');
    setShowModal(true);
  };

  const toggleActivo = async (docente: Docente) => {
    try {
      const nuevoEstado = docente.activo === false ? true : false;
      await docentesService.update(docente._id, { activo: nuevoEstado });
      loadDocentes();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Error al cambiar estado');
    }
  };

  if (loading) {
    return <div className="loading">Cargando docentes...</div>;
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
              <th>Teléfono</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {docentes.map((docente) => {
              const isActivo = docente.activo !== false;
              return (
                <tr key={docente._id} style={{ opacity: isActivo ? 1 : 0.6 }}>
                  <td>{docente.numeroCedula || '-'}</td>
                  <td>{docente.nombre}</td>
                  <td>{docente.email}</td>
                  <td>{docente.departamento}</td>
                  <td>{docente.especialidad || '-'}</td>
                  <td>{docente.telefono || '-'}</td>
                  <td>
                    <button
                      onClick={() => toggleActivo(docente)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: isActivo ? '#4caf50' : '#999'
                      }}
                      title={isActivo ? 'Desactivar' : 'Activar'}
                    >
                      {isActivo ? (
                        <>
                          <CheckCircle size={16} />
                          <span>Activo</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={16} />
                          <span>Inactivo</span>
                        </>
                      )}
                    </button>
                  </td>
                  <td className="actions">
                    <button
                      className="action-button edit-button"
                      onClick={() => handleEdit(docente)}
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      className="action-button delete-button"
                      onClick={() => handleDelete(docente._id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {docentes.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
            No hay docentes registrados
          </div>
        )}
      </div>

      {showModal && (
        <Modal onClose={() => { setShowModal(false); setError(''); setSuccess(''); }}>
          <h2>{editingDocente ? 'Editar Docente' : 'Nuevo Docente'}</h2>

          {error && (
            <div className="error-message" style={{ marginBottom: '1rem', padding: '0.75rem' }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{ marginBottom: '1rem', padding: '0.75rem', background: '#4caf50', color: 'white', borderRadius: '4px' }}>
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Número de Cédula *</label>
              <input
                type="text"
                value={formData.numeroCedula}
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
              <label>Nombre *</label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => {
                  setFormData({ ...formData, nombre: e.target.value });
                  setError('');
                }}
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
                  setError('');
                }}
                required
              />
            </div>
            <div className="form-group">
              <label>
                {editingDocente ? 'Nueva Contraseña (dejar vacío para no cambiar)' : 'Contraseña *'}
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  setError('');
                }}
                required={!editingDocente}
                minLength={6}
                placeholder={editingDocente ? "Solo si desea cambiar la contraseña" : ""}
              />
            </div>
            <div className="form-group">
              <label>Departamento *</label>
              <input
                type="text"
                value={formData.departamento}
                onChange={(e) => {
                  setFormData({ ...formData, departamento: e.target.value });
                  setError('');
                }}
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
              <label>Teléfono</label>
              <input
                type="tel"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={formData.activo}
                  onChange={(e) => setFormData({ ...formData, activo: e.target.checked })}
                />
                Usuario activo
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => { setShowModal(false); setError(''); setSuccess(''); }}
              >
                Cancelar
              </button>
              <button type="submit" className="save-button">
                {editingDocente ? 'Actualizar' : 'Crear'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default DocentesPage;