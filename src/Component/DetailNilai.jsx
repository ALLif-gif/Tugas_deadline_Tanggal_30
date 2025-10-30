import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function DetailNilai() {
  const { matkul } = useParams();
  const navigate = useNavigate();

  const detailData = {
    'algoritma': { nama: 'Algoritma dan Struktur Data', tugas: 85, uts: 75, uas: 88, akhir: 83.4 },
    'web-lanjut': { nama: 'Pemrograman Web Lanjut', tugas: 90, uts: 80, uas: 92, akhir: 87.8 },
    'basis-data': { nama: 'Basis Data Terdistribusi', tugas: 78, uts: 70, uas: 85, akhir: 79.4 },
  };

  const data = detailData[matkul];
  const handleKembali = () => { navigate(-1); };

  const buttonStyle = { 
    padding: '10px 20px', 
    backgroundColor: '#6c757d', 
    color: 'white', 
    border: 'none', 
    borderRadius: '4px', 
    cursor: 'pointer',
    marginTop: '20px'
  };

  if (!data) {
    return(
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Data Nilai mata Kuliah "{matkul}" tidak ditemukan </h2>
        <button onClick={handleKembali} style={buttonStyle}>Kembali</button>
      </div>
    );
  }

  return(
    <div style={{ padding: '30px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
      <h3>Detail Nilai: {data.nama}</h3>
      <ul style={{ listStyle: 'none', padding: '0', fontSize: '1.1em' }}>
        <li style={{ padding: '5px 0' }}>Nilai Tugas: {data.tugas}</li>
        <li style={{ padding: '5px 0' }}>Nilai UTS: {data.uts}</li>
        <li style={{ padding: '5px 0' }}>Nilai UAS: {data.uas}</li>
        <li style={{ padding: '10px 0', fontWeight: 'bold', borderTop: '1px solid #ccc', marginTop: '10px' }}>
          Nilai Akhir: {data.akhir}
        </li>
      </ul>
      <button onClick={handleKembali} style={buttonStyle}>
        Kembali
      </button>
    </div>
  );
}

export default DetailNilai;