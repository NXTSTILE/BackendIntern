import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminService, authService } from '../services/api';
import '../styles/AdminStats.css';

function AdminStats({ user, onLogout }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/dashboard');
      return;
    }
    fetchStats();
  }, [user, navigate]);

  const fetchStats = async () => {
    try {
      const response = await adminService.getStats();
      setStats(response.data);
    } catch (err) {
      setError('Failed to load admin statistics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    onLogout();
    navigate('/login');
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="header-content">
          <h1>📊 Admin Dashboard</h1>
          <div className="user-info">
            <span>{user.username} (Admin)</span>
            <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
              ← Back to Tasks
            </button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <main className="admin-content">
        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading statistics...</div>
        ) : stats ? (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <h3>Total Users</h3>
              <p className="stat-value">{stats.total_users}</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📋</div>
              <h3>Total Tasks</h3>
              <p className="stat-value">{stats.total_tasks}</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⏳</div>
              <h3>Pending Tasks</h3>
              <p className="stat-value">{stats.pending_tasks}</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <h3>Completed Tasks</h3>
              <p className="stat-value">{stats.completed_tasks}</p>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <p>No statistics available</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminStats;
