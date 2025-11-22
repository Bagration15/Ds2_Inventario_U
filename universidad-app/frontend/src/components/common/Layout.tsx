import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  User,
  LogOut,
  UserPlus,
  UserCog,
  Mail
} from 'lucide-react';

interface MenuItem {
  path: string;
  label: string;
  icon: React.ComponentType<any>;
}

function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems: MenuItem[] = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    ...(user?.role === 'administrador'
      ? [
        { path: '/docentes', label: 'Docentes', icon: Users },
        { path: '/gestion-usuarios', label: 'Gestionar Docentes', icon: UserCog },
        { path: '/crear-usuario', label: 'Crear Docente', icon: UserPlus },
        { path: '/historial-notificaciones', label: 'Historial Notificaciones', icon: Mail }
      ]
      : user?.role === 'docente'
        ? [
          { path: '/mis-notificaciones', label: 'Mis Notificaciones', icon: Mail }
        ]
        : []
    ),
    { path: '/perfil', label: 'Perfil', icon: User },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Sistema Universitario</h2>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <li key={item.path}>
                  <a
                    href={item.path}
                    className={isActive ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                  >
                    <Icon />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <h1>
            {menuItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}
          </h1>
          <div className="user-info">
            <span>Bienvenido, {user?.nombre}</span>
            <button className="logout-button" onClick={handleLogout}>
              <LogOut size={16} />
              Cerrar Sesión
            </button>
          </div>
        </header>

        <div className="content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;