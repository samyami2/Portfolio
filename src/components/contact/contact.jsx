import React, { useState } from "react";
import Title from "../layouts/title";
import { useTheme } from "../layouts/themeContext";

const Contact = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submissionStatus, setSubmissionStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionStatus("Sending...");

    try {
      const response = await fetch("https://formspree.io/f/xbjvzkky", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmissionStatus("Message Sent!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmissionStatus("Submission Failed");
      }
    } catch (error) {
      setSubmissionStatus("Error sending data.");
      console.error(error);
    }

    setTimeout(() => setSubmissionStatus(""), 3000);
  };

  return (
    <section
      id="contact"
      className={`container mx-auto min-h-screen flex flex-col justify-center py-16 px-5 ${
        theme === "dark"
          ? "text-white bg-[#1c1c1c]"
          : "text-black bg-[#f7f7f7]"
      } transition-colors duration-300 ease-in-out`}
    >
      {/* Title */}
      <div className="text-center mb-12">
        <Title title="Contact Me" desc="Get in touch" />
      </div>

      {/* Status Message */}
      {submissionStatus && (
        <div className="max-w-xl mx-auto bg-[#00e5ff] text-black p-3 rounded-lg mb-6 text-center font-medium">
          {submissionStatus}
        </div>
      )}

      {/* Centered Form */}
      <div className="flex justify-center">
        <form
          className="w-full max-w-xl flex flex-col gap-5 bg-[#121212] shadow-2xl rounded-lg p-8"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white border border-[#444444] focus:ring-2 focus:ring-[#00e5ff] focus:outline-none transition-all"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email Address"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white border border-[#444444] focus:ring-2 focus:ring-[#00e5ff] focus:outline-none transition-all"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={6}
            value={formData.message}
            onChange={handleInputChange}
            required
            className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white border border-[#444444] focus:ring-2 focus:ring-[#00e5ff] focus:outline-none transition-all"
          />

          <button
            type="submit"
            className="w-full py-3 text-lg font-semibold rounded-lg bg-[#00e5ff] hover:bg-[#00bcd4] text-black shadow-lg transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
