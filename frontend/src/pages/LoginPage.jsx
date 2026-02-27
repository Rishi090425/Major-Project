import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import './AuthPages.css';

const LoginPage = () => {
  const { token } = useAuth();

  if (token) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="auth-page">
      <LoginForm />
    </div>
  );
};

export default LoginPage;
