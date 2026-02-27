import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SignupForm from '../components/auth/SignupForm';
import './AuthPages.css';

const SignupPage = () => {
  const { token } = useAuth();

  if (token) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="auth-page">
      <SignupForm />
    </div>
  );
};

export default SignupPage;
