import React from "react";
import { Routes, Route, BrowserRouter} from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import About from "./Components/About";
import SkillList from "./Components/SkillList";
import Projects from "./Pages/Projects";
import Education from "./Pages/Education";
import Certificates from "./Pages/Certificates";
import Details from "./Pages/Details";


function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/skilllist" element={<SkillList />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/education" element={<Education />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/details" element={<Details />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App