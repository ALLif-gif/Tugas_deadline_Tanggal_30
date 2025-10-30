import React from 'react';

function Jadwal() {
  const mataKuliah = [
    { nama: 'Algoritma dan Struktur Data', hari: 'Senin', jam: '08:00 - 10:30' },
    { nama: 'Pemrograman Web Lanjut', hari: 'Rabu', jam: '13:00 - 15:30' },
    { nama: 'Basis Data Terdistribusi', hari: 'Jumat', jam: '10:00 - 12:30' },
  ];

  const tableStyle = { width: '100%', borderCollapse: 'collapse', marginTop: '15px' };
  const thTdStyle = { border: '1px solid #c3e6cb', padding: '12px', textAlign: 'left' };

  return (
    <div style={{ backgroundColor: '#e6ffe6', padding: '20px', borderRadius: '8px' }}>
      <h4>Jadwal Kuliah</h4>
      
      <table style={tableStyle}>
        <thead>
          <tr style={{ backgroundColor: '#d4edda' }}>
            <th style={thTdStyle}>Nama MK</th>
            <th style={thTdStyle}>Hari</th>
            <th style={thTdStyle}>Jam</th>
          </tr>
        </thead>
        <tbody>
          {mataKuliah.map((mk, index) => (
            <tr key={index}>
              <td style={thTdStyle}>{mk.nama}</td>
              <td style={thTdStyle}>{mk.hari}</td>
              <td style={thTdStyle}>{mk.jam}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Jadwal;