import CV from "../../assets/resume.pdf";
import Don from "../../assets/sam.JPG";
import Title from "../layouts/title";
import { useTheme } from '../layouts/themeContext';

const About = () => {
    const { theme } = useTheme();
    const info = [
        { text: "Degree", count: "DataScience & AI" },
        { text: "Completed Projects", count: "5+" },
        { text: "College", count: "Sunway College, in association with BCU" },
    ];

    return (
        <section
            id="about"
            className={`container mx-auto min-h-screen sm:py-20 py-10 ${theme === "dark" ? "bg-[#121212]" : "bg-gradient-to-r from-[#f7f7f7] to-[#e0e0e0]"}`}
        >
            <div className="text-center sm:mt-8 mt-16">
                <Title title="About Me" desc="My introduction" />
                <div className="flex flex-col-reverse lg:flex-row items-center md:gap-6 gap-12 px-10 max-w-6xl mx-auto">
                    <div className="md:mt-0 mt-8 transition-transform transform hover:scale-105">
                        <div
                            className={`flex flex-col px-4 md:px-16 sm:my-4 text-center md:text-left ${theme === "dark" ? "text-gray-300" : "text-black"}`}
                        >
                            <p className="sm:text-lg text-xs text-opacity-90 mb-8 leading-relaxed">
                                I am a First Year BSc (Hons) Computer Science student at Sunway College, specializing in 
                                Artificial Intelligence with a core interest in Frontend Design and bridges the
                                 gap between technical architecture and user-centric aesthetics, focusing on how intuitive design can enhance social initiatives.
                            </p>
                            <p className="sm:text-lg text-xs text-opacity-90 mb-8 leading-relaxed">
                               Alongside academic pursuits, I am a dedicated community leader, actively contributing to volunteer programs such as the 'Menstrual Corner' initiative at Padmakanya School and community 'Haatbazaars.'
                                A skilled communicator with a significant social media presence, I also excels at maintaining a strategic balance between rigorous technical projects and impactful extra-curricular advocacy. 
                               My goal is to leverage AI and design to build accessible, real-world solutions for community development..
                            </p>

                            {/* Information Section with Hover Effects */}
                            <div className="flex mt-10 md:justify-start justify-center gap-7">
                                {info.map((col) => (
                                    <div
                                        key={col.text}
                                        className="text-center cursor-pointer hover:text-[#00e5ff] hover:scale-105 transition-all duration-300 ease-in-out"
                                    >
                                        <h3 className={`md:text-lg text-lg font-semibold ${theme === "dark" ? "text-white" : "text-black"}`}>{col.count}</h3>
                                        <span className="text-gray-500">{col.text}</span>
                                    </div>
                                ))}
                            </div>
                            <br />
                            <a href={CV} download>
                                <button
                                    className={`btn-primary hover:scale-95 sm:mt-5 transition-all duration-300 ease-in-out ${theme === "dark" ? "bg-[#00e5ff]" : "bg-[#0078d4]"} `}
                                >
                                    Download CV
                                </button>
                            </a>
                        </div>
                    </div>

                    <div className="flex-1 flex justify-center lg:pb-32 pb-0 justify-items-center transition-transform transform hover:scale-105">
                        <div className="lg:w-96 h-full relative sm:w-10/12 w-11/12 max-w-sm">
                            <img
                                src={Don}
                                alt="don"
                                className={`w-full rounded-lg shadow-xl ${theme === "dark" ? "border-4 border-[#333]" : "border-4 border-black"}`}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
