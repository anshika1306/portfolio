import React from 'react';

function Footer() {
  return (
    <div style={{ backgroundColor: '#111827', padding: '25px', marginTop: '50px',}}>
      <ul style={{ listStyleType: 'none', display: 'flex', gap: '40px', justifyContent: 'space-around',  alignItems: 'center', 
        padding: '0', margin:'0',
       }}>
        <li style={{ color: 'white', cursor: 'pointer', fontSize: '18px', fontWeight: '500' }}>Github</li>
        <li style={{ color: 'white', cursor: 'pointer', fontSize: '18px', fontWeight: '500' }}>LinkedIn</li>
        <li style={{ color: 'white', cursor: 'pointer', fontSize: '18px', fontWeight: '500' }}>Email</li>
        <li style={{ color: 'white', cursor: 'pointer', fontSize: '18px', fontWeight: '500' }}>ContactNo.</li>
      </ul>
    </div>
  );
}

export default Footer;