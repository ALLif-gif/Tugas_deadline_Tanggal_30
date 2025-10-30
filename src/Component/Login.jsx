import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [nama, setNama] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (nama.trim()) {
      navigate(`/dashboard/${nama}`); 
    } else {
      alert('Masukkan nama mahasiswa terlebih dahulu!');
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#e9ecef', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ maxWidth: '400px', padding: '30px', border: '1px solid #ccc', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', backgroundColor: 'white' }}>
        <h2>Halaman Login</h2>
        <input
          type="text"
          placeholder="Input nama mahasiswa"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          style={{ padding: '12px', margin: '20px 0', width: '100%', boxSizing: 'border-box', border: '1px solid #ddd', borderRadius: '6px' }}
        />
        <button 
          onClick={handleLogin}
          style={{ 
            padding: '12px 25px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '6px', 
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.2s'
          }}
        >
          Masuk
        </button>
      </div>
    </div>
  );
}

export default Login;