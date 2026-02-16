import React from 'react';

const ProjectCard = ({ src, name, link }) => {
  const handleGoToGitHub = () => {
    window.open(link, '_blank');
  };

  return (
    <div className='w-full max-w-lg bg-black hover:bg-gray-800 shadow-lg rounded-lg transition duration-300 ease-in-out hover:scale-105 cursor-pointer'>
      <img
        src={src}
        alt={name}
        className='w-full h-64 object-cover rounded-t-lg'
      />
      <div className='py-6 px-6'>
        <h2 className='text-2xl font-bold text-center text-white'>{name}</h2>
        <div className='flex justify-center mt-4'>
          <button
            className='w-32 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded text-lg font-semibold transition duration-200'
            onClick={handleGoToGitHub}
          >
            Go to
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
