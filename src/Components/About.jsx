import React from "react";
import image from "../assets/tech.jpg";

export default function About() {
  return (
    <div>
      <h1 style={{ color: "#38BDF8",
        textAlign: "center",
        marginBottom: "40px",
        fontSize: "45px",
      }}>About Me</h1>

      <div
        style={{
          backgroundColor: "#0F172A",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "30px",
        }}
      >
        {/* Left Part */}
        <div
          style={{
            width: "45%",
            padding: "20px",
            height: "450px",
            backgroundColor: "#1E293B",
            borderRadius: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "30px",
            margin: "20px",
            boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.5)",
          }}
        >
          <img
            src={image}
            alt="tech"
            style={{
              width: "90%",
              height: "320px",
              borderRadius: "15px",
              objectFit: "cover",
            }}
          />

          <h3 style={{ color: "#38BDF8",
            fontSize: "20px",
            margin: "8px 0",
           }}>Anshika Shukla</h3>
           <p style={{color: 'white', fontSize: '16px', margin: '5px 0', }}>Computer Science Engineering Student</p>
        </div>

        {/* Right Part */}
        <div
          style={{
            width: "45%",
            height: "450px",
            backgroundColor: "#1E293B",
            borderRadius: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "40px",
            boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.5)",
          }}
        >
          <p
            style={{
              padding: "20px",
              color: "#E2E8F0",
              textAlign: "justify",
              lineHeight: "1.8",
            }}
          >
            Hi, I'm Anshika, a passionate Computer Science Engineering student with a strong interest in web development and software engineering. I enjoy building responsive and user-friendly websites using HTML, CSS, JavaScript, React, and Node.js.
I am continuously improving my problem-solving skills through coding practice and enjoy learning new technologies. My goal is to become a Full Stack Developer and build innovative applications that solve real-world problems.
Apart from coding, I enjoy exploring new technologies and working on personal projects to enhance my development skills.
          </p>
        </div>
      </div>
    </div>
  );
}