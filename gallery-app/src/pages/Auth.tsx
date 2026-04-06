import React, { useState } from 'react';
import { saveUser } from '../storage';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Auth() {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const login = () => {
    if (!name.trim()) return;
    saveUser({ name });
    navigate('/');
  };

  return (
    <div className="auth-container">
      <h1>Добро пожаловать!</h1>
      <input
        placeholder="Введите имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={login}>Войти</button>
    </div>
  );
}