import { Navigate } from 'react-router-dom';

function PrivateRoute({ children, user, adminOnly = false }) {
  if (!user) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default PrivateRoute;
