import React from 'react';
import { useParams, Link, Outlet } from 'react-router-dom';

function Dashboard() {
  const { nama } = useParams();

  const navLinkStyle = { 
    textDecoration: 'none', 
    color: 'white', 
    fontWeight: 'bold', 
    padding: '8px 15px',
    transition: 'color 0.2s'
  };

  return (
    <div style={{ padding: '30px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <h2 style={{ color: '#343a40' }}>Selamat datang, {nama}!</h2>
      
      <nav style={{ display: 'flex', gap: '5px', padding: '15px', margin: '20px 0', backgroundColor: '#343a40', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <Link to="jadwal" style={navLinkStyle}>Jadwal Kuliah</Link>
        <Link to="nilai" style={navLinkStyle}>Nilai</Link>
        <Link to="profil" style={navLinkStyle}>Profil</Link>
      </nav>

      <div style={{ border: '1px solid #ddd', padding: '30px', backgroundColor: 'white', borderRadius: '8px', minHeight: '400px' }}>
        <h3>Konten Detail</h3>
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;