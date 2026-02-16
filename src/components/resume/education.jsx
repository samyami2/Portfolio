import React from "react";
import ResumeCard from "./resumeCard";
import { motion } from "framer-motion";
import { useTheme } from "../layouts/themeContext";

const Education = () => {
  const { theme } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lg:flex-row gap-10 lg:gap-20"
    >
      <div className="w-full flex flex-col justify-center gap-10 px-14 sm:px-20 lg:px-14">
        <div>
          <div className="py-12 font-titlefont text-center sm:text-left">
            <p className="text-sm text-cyan-400 tracking-[4px]">2010-2025</p>
            <h2
              className={`text-2xl font-bold text-${theme === "dark" ? "white" : "black"}`}
            >
              Education Quality
            </h2>
          </div>
          <div className="mt-6 lg:mt-14 w-full sm:border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-6 sm:gap-10">
            <ResumeCard
              title="BSc (Hons) in Computer Science with Artificial Intelligence"
              subTitle="Sunway College Kathmandu, in association with Birmingham City University (Mar 2025 - Mar 2029)"
              result="--"
              des="Currently pursuing a BSc (Hons) in Computer Science, specializing in Artificial Intelligence, to enhance technical skills and explore AI applications."
            />
            <ResumeCard
              title="Higher Secondary Education (Management Stream)"
              subTitle="Little Angels School (2022 - 2024)"
              result="3.63 GPA"
              des="Specialized in Computer Science as part of the Management stream. Gained comprehensive knowledge of core computer science concepts."
            />
            <ResumeCard
              title="Secondary School Education (SEE)"
              subTitle="Pragya English Secondary School (2010 - 2022)"
              result="3.55 GPA"
              des="Completed 10th grade with strong academic performance ."
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Education;
