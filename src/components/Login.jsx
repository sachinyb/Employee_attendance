import { useState, useEffect } from 'react';
import { getEmployeeByCredential, employees } from '../data/dummyData';
import { saveSession, initializeAttendanceData } from '../utils/localStorage';

const Login = ({ onLogin }) => {
  const [loginType, setLoginType] = useState('employee'); // 'employee' or 'admin'
  const [credential, setCredential] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Initialize attendance data on component mount
  useEffect(() => {
    initializeAttendanceData(employees);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!credential || !password) {
      setError('Please enter both Employee ID/Email and Password');
      return;
    }

    const employee = getEmployeeByCredential(credential, password);

    if (!employee) {
      setError('Invalid credentials. Please try again.');
      return;
    }

    // Check role match
    if (loginType === 'admin' && employee.role !== 'admin') {
      setError('You do not have admin access.');
      return;
    }

    if (loginType === 'employee' && employee.role === 'admin') {
      // Allow admin to login as employee too
    }

    // Save session and notify parent
    saveSession(employee);
    onLogin(employee);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 px-4">
      <div className="max-w-md w-full">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Younicorn</h1>
          <p className="text-primary-100 text-lg">Employee Attendance System</p>
        </div>

        {/* Login Card */}
        <div className="card bg-white shadow-2xl">
          {/* Login Type Toggle */}
          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button
              type="button"
              onClick={() => {
                setLoginType('employee');
                setError('');
              }}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                loginType === 'employee'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Employee Login
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginType('admin');
                setError('');
              }}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                loginType === 'admin'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Admin Login
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="credential" className="block text-sm font-medium text-gray-700 mb-1">
                {loginType === 'admin' ? 'Admin ID / Email' : 'Employee ID / Email'}
              </label>
              <input
                id="credential"
                type="text"
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
                placeholder={loginType === 'admin' ? 'EMP001 or admin@younicorn.com' : 'EMP001 or john.smith@younicorn.com'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                autoComplete="username"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                autoComplete="current-password"
              />
              <p className="mt-1 text-xs text-gray-500">Default password: password123</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full py-3 text-lg"
            >
              Sign In
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center mb-2">Demo Credentials:</p>
            <div className="text-xs text-gray-600 space-y-1">
              <p><strong>Admin:</strong> EMP001 / admin@younicorn.com</p>
              <p><strong>Employee:</strong> EMP002 / jane.johnson@younicorn.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

