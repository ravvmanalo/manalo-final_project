import React from "react";

const Skills = () => {
  return (
    <section id="skills" className="p-10">

      <h2 className="text-3xl font-bold text-teal-300 mb-6">Skills</h2>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-teal-600 p-5 rounded-xl shadow-lg hover:scale-105 transition">
          HTML / CSS / JS
        </div>

        <div className="bg-teal-600 p-5 rounded-xl shadow-lg hover:scale-105 transition">
          React JS
        </div>

        <div className="bg-teal-600 p-5 rounded-xl shadow-lg hover:scale-105 transition">
          Problem Solving
        </div>

      </div>

    </section>
  );
};

export default Skills;