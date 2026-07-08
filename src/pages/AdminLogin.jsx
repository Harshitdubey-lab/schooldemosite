import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Mock authentication
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('sdsahss_admin_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password. (Hint: admin / admin123)');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-background rounded-bl-full -z-10"></div>
        
        <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center text-accent mx-auto mb-6">
          <Lock size={32} />
        </div>
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-serif font-bold text-primary mb-2">Admin Portal</h2>
          <p className="text-muted text-sm">Sign in to manage website data</p>
        </div>

        {error && <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-text mb-2">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field bg-background"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-text mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field bg-background"
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full py-3">
            Sign In
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <a href="/" className="text-sm text-primary font-bold hover:text-accent transition-colors">
            &larr; Back to Website
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
