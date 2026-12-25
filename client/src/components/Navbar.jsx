import { useNavigate } from 'react-router-dom';
import { LogOut, Headset } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || '?';

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Headset size={25} />
        <span>DevDesk</span>
      </div>

      <div className="navbar-right">
        <div className="navbar-user">
          <div className="user-avatar" aria-hidden="true">
            {userInitial}
          </div>

          <div className="user-info">
            <span className="user-name">{user?.name || 'Account'}</span>
            <span className="user-role">
              {user?.role === 'admin' ? 'Administrator' : 'User'}
            </span>
          </div>
        </div>

        <button type="button" className="logout-button" onClick={handleLogout}>
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
