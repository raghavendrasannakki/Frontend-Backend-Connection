import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth';
import LoadingSpinner from '../components/LoadingSpinner';
import MessageBox from '../components/MessageBox';

function Signup({ onSignup }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    if (!name || !email || !password) {
      setMessageType('error');
      setMessage('Please complete all fields.');
      return;
    }

    if (password.length < 6) {
      setMessageType('error');
      setMessage('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    const result = await registerUser({ name, email, password });
    setLoading(false);

    if (result.token) {
      localStorage.setItem('studentToken', result.token);
      localStorage.setItem('studentUser', JSON.stringify(result.user));
      onSignup(result.user);
      setMessageType('success');
      setMessage(result.message);
      navigate('/dashboard');
    } else {
      setMessageType('error');
      setMessage(result.message || 'Registration failed.');
    }
  };

  return (
    <div className="page-card">
      <h1>Create your account</h1>
      <p>Sign up to join the student dashboard.</p>

      <MessageBox message={message} type={messageType} />

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="name">Full name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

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
            placeholder="Enter a secure password"
          />
        </div>

        <button type="submit">Sign Up</button>
      </form>

      {loading && <LoadingSpinner />}

      <p className="small-text">
        Already registered? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}

export default Signup;
