import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="page-card">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your student portal.</p>
        </div>
        <div>
          <button onClick={() => navigate('/students')} style={{ marginBottom: '10px' }}>
            Student Directory
          </button>
          <button onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div className="dashboard-box">
        <h2>Hello, {user.name}!</h2>
        <p>
          This dashboard page shows your saved student profile and allows you to
          logout safely. You are logged in with the email:
        </p>
        <p style={{ marginTop: '12px', fontWeight: 700 }}>{user.email}</p>
      </div>
    </div>
  );
}

export default Dashboard;
