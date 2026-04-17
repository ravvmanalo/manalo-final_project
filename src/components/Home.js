import React from "react";

const Home = () => {
  return (
    <section id="home" className="text-center py-20">

      <img
        src="https://via.placeholder.com/150"
        className="mx-auto w-40 rounded-full border-4 border-teal-400 shadow-lg"
        alt="profile"
      />

      <h1 className="text-5xl font-bold mt-6 text-teal-300">
        Hi I'm Jhon Rhany P. Manalo
      </h1>

      <p className="mt-3 text-lg text-gray-300">
        Aspiring Web Developer | Designer | Student
      </p>

      <button
        onClick={() => alert("Welcome to my portfolio!")}
        className="mt-6 bg-teal-500 px-6 py-2 rounded-full hover:scale-105 transition"
      >
        View My Work
      </button>

    </section>
  );
};

export default Home;