import React from 'react';
import { FileText } from 'lucide-react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const AuthPage = ({ 
  showRegister, 
  setShowRegister, 
  loginForm, 
  registerForm, 
  handleLoginChange, 
  handleRegisterChange, 
  handleLogin, 
  handleRegister, 
  showPassword, 
  setShowPassword, 
  showConfirmPassword, 
  setShowConfirmPassword 
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Kegiatan KP</h1>
          <p className="text-gray-600 mt-2">Jurnal Kegiatan Kerja Praktek</p>
        </div>

        {/* Login/Register Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {!showRegister ? (
            <LoginForm 
              loginForm={loginForm}
              handleLoginChange={handleLoginChange}
              handleLogin={handleLogin}
              setShowRegister={setShowRegister}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
            />
          ) : (
            <RegisterForm 
              registerForm={registerForm}
              handleRegisterChange={handleRegisterChange}
              handleRegister={handleRegister}
              setShowRegister={setShowRegister}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              showConfirmPassword={showConfirmPassword}
              setShowConfirmPassword={setShowConfirmPassword}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage; 