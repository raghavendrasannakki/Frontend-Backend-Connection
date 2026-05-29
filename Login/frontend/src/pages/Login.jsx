import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import LoadingSpinner from '../components/LoadingSpinner';
import MessageBox from '../components/MessageBox';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    if (!email || !password) {
      setMessageType('error');
      setMessage('Please enter both email and password.');
      return;
    }

    setLoading(true);
    const result = await loginUser({ email, password });
    setLoading(false);

    if (result.token) {
      localStorage.setItem('studentToken', result.token);
      localStorage.setItem('studentUser', JSON.stringify(result.user));
      onLogin(result.user);
      setMessageType('success');
      setMessage(result.message);
      navigate('/dashboard');
    } else {
      setMessageType('error');
      setMessage(result.message || 'Unable to login.');
    }
  };

  return (
    <div className="page-card">
      <h1>Welcome back</h1>
      <p>Login to access your student dashboard.</p>

      <MessageBox message={message} type={messageType} />

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hello@student.com"
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>

        <button type="submit">Login</button>
      </form>

      {loading && <LoadingSpinner />}

      <p className="small-text">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </div>
  );
}

export default Login;
