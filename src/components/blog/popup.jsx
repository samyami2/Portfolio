import React from "react";
import img1 from "../../assets/T.png";
import img2 from "../../assets/HTMLCSS.jpg";
import img3 from "../../assets/Autism.jpg";
import { IoClose } from "react-icons/io5"; // Import close icon
import { useTheme } from '../layouts/themeContext'; // Assuming you have a theme context

const Popup = ({ onClose, onGoToClick }) => {
  const { theme } = useTheme(); // Use the theme from context

  const blogs = [
    {
      name: "Smart Window Using Tinkercad",
      image: img1,
      url: "https://www.tinkercad.com/things/gDlzdrnCC5F-smart-window?sharecode=q3e-LIsMFxhCtAnG3cLXlsOpkoM-gPJKiEaZHPNeNeU",
    },
    {
      name: "Jewellery Page using HTML,CSS",
      image: img2,
      url: "https://github.com/samyami2/HTmlcss",
    },
    {
      name: "Expression Learning for Autistic Children",
      image: img3,
      url: "https://github.com/samyami2/myinnovation",
    },
  ];

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-60 backdrop-blur-sm animate-fadeIn ${
        theme === "dark" ? "bg-[#121212]" : "bg-[#f0f0f0]"
      }`}
    >
      <div
        className={`w-11/12 md:w-3/5 max-h-[80vh] p-6 rounded-lg shadow-xl overflow-y-auto ${
          theme === "dark" ? "bg-[#1f1f1f]" : "bg-white"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-white w-full text-center">
            Projects
          </h2>
          <button
            className="text-white hover:text-gray-300 text-3xl absolute top-4 right-4"
            onClick={onClose}
          >
            <IoClose />
          </button>
        </div>

        {/* Blog Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 px-2 ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          {blogs.map((blog, index) => (
            <div
              key={index}
              className={`text-center rounded-lg p-4 shadow-lg transform hover:scale-105 transition ${
                theme === "dark" ? "bg-gray-800" : "bg-gray-200"
              }`}
            >
              <img
                src={blog.image}
                alt={blog.name}
                className="w-full h-40 object-cover rounded-lg shadow-md"
              />
              <h3 className="mt-3 text-md font-semibold break-words">
                {blog.name}
              </h3>
              <button
                className={`mt-3 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md transition-all ${
                  theme === "dark" ? "bg-[#00e5ff]" : "bg-[#0078d4]"
                }`}
                onClick={() => onGoToClick(blog.url)}
              >
                Go to
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Popup;
