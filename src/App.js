import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "") {
      alert("Please enter your email!");
    } else {
      alert("Message sent successfully!");
    }
  };

  return (
    <div className="font-sans bg-gradient-to-br from-gray-900 via-teal-900 to-black min-h-screen text-white">

      <Navbar />

      <Home />

      <AboutMe />

      <Skills />

      <Projects />

      <Contact email={email} setEmail={setEmail} handleSubmit={handleSubmit} />

    </div>
  );
}

export default App;