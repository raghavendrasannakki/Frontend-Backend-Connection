import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchStudents } from '../api/auth';
import LoadingSpinner from '../components/LoadingSpinner';
import MessageBox from '../components/MessageBox';

function Students({ user, onLogout }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const token = localStorage.getItem('studentToken');
    if (!token) {
      navigate('/login');
      return;
    }

    const loadStudents = async () => {
      setLoading(true);
      const result = await fetchStudents(token);
      setLoading(false);

      if (result.students) {
        setStudents(result.students);
      } else {
        setMessageType('error');
        setMessage(result.message || 'Unable to load student list.');
      }
    };

    loadStudents();
  }, [user, navigate]);

  return (
    <div className="page-card">
      <div className="dashboard-header">
        <div>
          <h1>Student Directory</h1>
          <p>View the list of registered students.</p>
        </div>
        <div>
          <button onClick={() => navigate('/dashboard')} style={{ marginBottom: '10px' }}>
            Dashboard
          </button>
          <button onClick={onLogout}>Logout</button>
        </div>
      </div>

      <MessageBox message={message} type={messageType} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="dashboard-box">
          {students.length === 0 && <p>No students found yet.</p>}
          {students.map((student) => (
            <div key={student.email} style={{ marginBottom: '16px' }}>
              <h3 style={{ marginBottom: '6px' }}>{student.name}</h3>
              <p style={{ opacity: 0.85 }}>{student.email}</p>
            </div>
          ))}
          <p className="small-text">
            Back to <Link to="/dashboard">Dashboard</Link>
          </p>
        </div>
      )}
    </div>
  );
}

export default Students;
