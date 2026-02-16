import React from 'react';
import ResumeCard from './resumeCard';
import { motion } from 'framer-motion';
import { useTheme } from '../layouts/themeContext';

const Experience = () => {
    const { theme } = useTheme();
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.5 } }}
            className="py-12 font-titleFont flex gap-20"
        >
            <div className='w-full flex md:flex-row flex-col justify-center gap-2 px-14 sm:px-20 lg:px-14'>
                <div className='flex-1'>
                    <div className="py-12 font-titlefont text-center sm:text-left">
                        <p className="text-sm text-cyan-400 tracking-[4px]">2023 - Present</p>
                        <h2 className={`text-2xl font-bold text-${theme === "dark" ? "white" : "black"}`}>Volunteer Experience</h2>
                    </div>
                    <div className="mt-6 lgl:mt-14 w-full sm:border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10 justify-center">
                        <ResumeCard
                            title="Product Designer"
                            subTitle="Her Power Nepal"
                            result="Jan - Present"
                            des="Participated in establishing a menstrual corner for students at no cost."
                        />
                        <ResumeCard
                            title="Volunteer"
                            subTitle="Fintech Alliance Nepal"
                            result="jan 2025 - jan 2025"
                            des="My role involved distributing tickets efficiently and ensuring smooth entry for attendees. I was also responsible for managing the crowd, maintaining order, and assisting participants throughout the event."
                        />
                    </div>
                </div>
                
            </div>
        </motion.div>
    );
}

export default Experience;
