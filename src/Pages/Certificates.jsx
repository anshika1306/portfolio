import React from "react";
import Certificate1 from "../assets/certificate1.jpg"; 
import Certificate2 from "../assets/certificate2.jpg";

export default function Certificates() {

  const cardStyle = {
    width: "300px",
    backgroundColor: "#1E293B",
    color: "white",
    borderRadius: "15px",
    padding: "20px",
    textAlign: "center",
    boxShadow: "0px 5px 15px rgba(0,0,0,0.4)"
  };

  const buttonStyle = {
    backgroundColor: "#38BDF8",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "15px"
  };

  return (
    <div
      style={{
        backgroundColor: "#0F172A",
        minHeight: "100vh",
        padding: "40px"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#38BDF8",
          fontSize: "45px"
        }}
      >
        My Certificates
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "white",
          marginBottom: "40px"
        }}
      >
        Certifications and Achievements
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}
      >
        {/* Certificate 1 */}
        <div style={cardStyle}>

            
          

          <h2 style={{ color: "#38BDF8" }}>Certificate 1</h2>

          <p>For participating in HackBeyond1.0 hackathon</p>

          <button style={buttonStyle}
          onClick={() => window.open(Certificate1, "_blank")}>
            View Certificate
          </button>
        </div>

        {/* Certificate 2 */}
        <div style={cardStyle}>
          

          <h2 style={{ color: "#38BDF8" }}>Certificate 2</h2>

          <p>For completing the training program on Development Fundamentals-Full Stack with python</p>

          <button style={buttonStyle}
          onClick={() => window.open(Certificate2, "_blank")}>
            View Certificate
          </button>
        </div>

        
      </div>
    </div>
  );
}