import React from "react";

const Projects = () => {
  return (
    <section id="projects" className="p-10 bg-black/30">

      <h2 className="text-3xl font-bold text-teal-300 mb-6">Projects</h2>

      <div className="space-y-4">

        <div className="bg-teal-700 p-5 rounded-xl hover:scale-105 transition">
          Pay Parking System
        </div>

        <div className="bg-teal-700 p-5 rounded-xl hover:scale-105 transition">
          Data Analysis Project
        </div>

      </div>

    </section>
  );
};

export default Projects;