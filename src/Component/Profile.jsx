import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function Profil() {
  const { nama } = useParams();
  const navigate = useNavigate();

  const dataProfil = {
    nim: '241130501',
    jurusan: 'Teknologi informasi',
    semester: 'Semester 3'
  };

  const handleLogout = () => { navigate('/'); };
  
  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#dc3545', 
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '20px'
  };

  return (
    <div style={{ padding: '30px', backgroundColor: '#fff3cd', border: '1px solid #ffeeba', borderRadius: '8px' }}>
      <h3>Halaman Profil Mahasiswa</h3>
      <hr />

      <p><strong>Nama:</strong> {nama ? nama.toUpperCase() : 'Nama Tidak Ditemukan'} </p>
      <p><strong>NIM:</strong> {dataProfil.nim}</p>
      <p><strong>Jurusan:</strong> {dataProfil.jurusan}</p>
      <p><strong>Semester:</strong> {dataProfil.semester}</p>
      
      <hr />

      <button onClick={handleLogout} style={buttonStyle}>
        Logout
      </button>
    </div>
  );
}

export default Profil;