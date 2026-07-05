import React from 'react'

function Education() {
  return (
    <div style={{  backgroundColor: '#0F172A', padding: '20px', minHeight: '100vh' }}>
        <h1 style={{ color: '#38BDF8', textAlign: 'center', fontSize:'45px' }}>My Education</h1>
        <p style={{ color: 'white', textAlign: 'center', marginBottom: '50px' }}>
            My Academic Journey.</p>
            <div style={{ backgroundColor: '#1E293B', padding: '30px', color: 'white',
            width: '70%', margin: '20px auto', gap: '10px',
                 borderRadius: '12px', display: 'flex', 
                 boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.4)', flexDirection: 'column', gap: '20px'}}>
                <h2 style={{ color: "#38BDF8" }}>
            Bachelor of Technology (B.Tech)
          </h2>

          <h3>Computer Science Engineering</h3>

          <p>SRMCEM</p>

          <p>Uttar Pradesh, India</p>

          <p>2024 - Present</p>

          <p>CGPA : 8.5</p>
        </div>
        <div style={{ backgroundColor: '#1E293B', padding: '30px', color: 'white',
            width: '70%', margin: '20px auto', padding: '20px',
                 borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '10px',
                 boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.4)'}}>
           <h2 style={{ color: "#38BDF8" }}>
            Class XII
          </h2>

          <h3>ISC Board</h3>

          <p>LPS</p>

          <p> 2023</p>

          <p>Percentage : 84%</p>

        </div>
        <div style={{ backgroundColor: '#1E293B', padding: '20px', color: 'white',
            width: '70%', margin: '20px auto', gap: '10px',
                 borderRadius: '12px', display: 'flex', 
                 boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.4)', flexDirection: 'column', gap: '10px'}}>
            <h2 style={{ color: "#38BDF8" }}>
            Class X
          </h2>

          <h3>ICSE Board</h3>

          <p>LPS</p>

          <p>2021</p>

          <p> Percentage : 94%</p>

        </div>

                
            
    </div>
  )
}

export default Education