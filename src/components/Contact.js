import React from "react";

const Contact = ({ email, setEmail, handleSubmit }) => {
  return (
    <section id="contact" className="p-10 text-center">

      <h2 className="text-3xl font-bold text-teal-300 mb-4">Contact</h2>

      <p>Email: jhonrhanymanalo@gmail.com</p>
      <p>Facebook: Jhonravemanalo</p>
      <p>Github: github.com/jhonrave213</p>

      <form onSubmit={handleSubmit} className="mt-5">

        <input
          type="email"
          placeholder="Enter email"
          className="p-2 rounded text-black"
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />

        <button
          className="mt-4 bg-teal-500 px-5 py-2 rounded-full hover:scale-105 transition"
        >
          Send
        </button>

      </form>

    </section>
  );
};

export default Contact;