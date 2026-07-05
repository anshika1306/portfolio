import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div>
    
      <ul style={{ listStyleType: 'none', padding: '10px', justifyContent: 'space-around',
         display: 'flex', gap: '40px', cursor: 'pointer'}}>
        <Link to='/'>
        <li style={{ color: 'white', cursor: 'pointer', fontSize: '18px', fontWeight: '500' }}> Details</li>
        </Link>
        <Link to='/education'>
          <li style={{ color: 'white', cursor: 'pointer', fontSize: '18px', fontWeight: '500' }}>Education</li>
        </Link>
        <Link to='/projects'>
          <li style={{ color: 'white', cursor: 'pointer', fontSize: '18px', fontWeight: '500' }}>Projects</li>
        </Link>
        <Link to='/certificates'>
          <li style={{ color: 'white', cursor: 'pointer', fontSize: '18px', fontWeight: '500' }}>Certificates</li>
        </Link>
      </ul>
      </div>
    
  );
}

export default Header;