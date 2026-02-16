import React from 'react';
import Title from '../layouts/title';
import ProjectCard from './projectCard';
import img1 from '../../assets/T.png';
import img2 from '../../assets/HTMLCSS.jpg';
import img3 from '../../assets/Autism.jpg';

const Project = () => {
  const projects = [
    { 
      src: img1, 
      name: 'Smart Window Using Tinkercad', 
      link: 'https://www.tinkercad.com/things/gDlzdrnCC5F-smart-window?sharecode=q3e-LIsMFxhCtAnG3cLXlsOpkoM-gPJKiEaZHPNeNeU' 
    },
    { 
      src: img2, 
      name: 'Jewellery Page using HTML,CSS', 
      link: 'https://github.com/samyami2/HTmlcss' 
    },
    { 
      src: img3, 
      name: 'Expression Learning for Autistic Children', 
      link: 'https://github.com/samyami2/myinnovation' 
    },
  ];

  return (
    <section id="projects" className="container mx-auto min-h-screen sm:py-20 py-10 text-white px-10 sm:px-12 lg:px-14">
      <div className="text-center sm:mt-8 mt-16">
        <Title title="Projects" desc="Some projects done by me" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 px-2 sm:px-10">
          {projects.map((project, index) => (
            <ProjectCard key={index} src={project.src} name={project.name} link={project.link} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
