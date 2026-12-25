import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getHomeRoute } from '../utils/constants';

const NotFound = () => {
  const { user } = useAuth();

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-heading">
          <h1>404</h1>
          <p>The page you are looking for does not exist.</p>
        </div>

        <Link to={getHomeRoute(user)} className="primary-button">
          {user ? 'Back to Dashboard' : 'Go to Sign In'}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
