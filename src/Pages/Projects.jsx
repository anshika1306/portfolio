import React from "react";

export default function Projects() {
  const cardStyle = {
    width: "300px",
    backgroundColor: "#1E293B",
    borderRadius: "15px",
    padding: "20px",
    color: "white",
    textAlign: "center",
    boxShadow: "0px 5px 15px rgba(0,0,0,0.4)",
  };

  

  return (
    <div
      style={{
        backgroundColor: "#0F172A",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h1
        style={{
          color: "#38BDF8",
          textAlign: "center",
          fontSize: "45px",
        }}
      >
        My Projects
      </h1>

      <p
        style={{
          color: "white",
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        Some of my recent work
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        {/* Project 1 */}
        <div style={cardStyle}>
          
          

          <h2 style={{ color: "#38BDF8" }}>Portfolio Website</h2>

          <p>
            Personal portfolio developed using React and modern UI design.
          </p>

         
        </div>

        {/* Project 2 */}
        <div style={cardStyle}>
          

          <h2 style={{ color: "#38BDF8" }}>Weather App</h2>

          <p>
            Weather application using React and Weather API.
          </p>

          
        </div>

        {/* Project 3 */}
        <div style={cardStyle}>
          

          <h2 style={{ color: "#38BDF8" }}>To-Do App</h2>

          <p>
            Task management application built with React.
          </p>

          
      </div>
    </div>
    </div>
  );
}