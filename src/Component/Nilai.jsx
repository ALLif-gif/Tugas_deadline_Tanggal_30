import React from 'react';
import { Link } from 'react-router-dom';

function Nilai() {
  const dataNilai = [
    { nama: 'Algoritma dan Struktur Data', matkulId: 'algoritma' },
    { nama: 'Pemrograman Web Lanjut', matkulId: 'web-lanjut' },
    { nama: 'Basis Data Terdistribusi', matkulId: 'basis-data' },
  ];

  const linkStyle = { textDecoration: 'none', color: '#007bff', fontWeight: 'bold' };
  const listItemStyle = { padding: '10px 0', borderBottom: '1px dashed #b2ebf2' };

  return (
    <div style={{ backgroundColor: '#e0f7fa', padding: '20px', borderRadius: '8px' }}>
      <h4> Daftar Nilai Mata Kuliah</h4>
      <p>Klik nama mata kuliah untuk melihat detail nilai:</p>

      <ul style={{ paddingLeft: '0' }}>
        {dataNilai.map((nilai, index) => (
          <li key={index} style={listItemStyle}>
            <Link to={`/nilai/${nilai.matkulId}`} style={linkStyle}>
              {nilai.nama}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Nilai;