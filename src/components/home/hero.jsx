import Lottie, { LottieRefCurrentProps } from "lottie-react";
import animate from "../../assets/hello4.json"; // Your Lottie animation JSON file
import React, { useRef, useEffect } from "react";
import { useTypewriter } from "react-simple-typewriter";
import { useTheme } from '../layouts/themeContext';

const Hero = () => {
    const { theme } = useTheme();
    const phoneRef = useRef<LottieRefCurrentProps | null>(null); // Lottie reference to control the animation

    // Typewriter effect text
    const [text] = useTypewriter({
        words: ["Student", "Learner", "Disciple"],
        loop: true,
        typeSpeed: 80,
        deleteSpeed: 80,
        delaySpeed: 2000,
    });

    // Start the animation manually once the component mounts
    useEffect(() => {
        if (phoneRef.current) {
            phoneRef.current.play(); // Manually start the animation (optional)
        }
    }, []);

    return (
        <section 
            id="home" 
            className={`container mx-auto min-h-screen flex lg:flex-row sm:py-20 py-10 flex-col sm:px-11 px-8 items-center justify-between text-${theme === "dark" ? "white" : "light"}`}>
            
            {/* Lottie animation shifted to the right and set to loop */}
            <div className="flex-1 sm:pt-2 pt-8 flex justify-center">
                <Lottie
                    lottieRef={phoneRef} // Ref to control the animation
                    loop={true} // Set to true for continuous loop
                    autoplay={true} // Ensure autoplay is enabled
                    animationData={animate} // Animation data (your JSON file)
                    style={{ width: '85%', maxWidth: '85%', transform: "translateX(20px)" }} // Decreased animation size to 80%
                />
            </div>

            {/* Text and Typewriter effect */}
            <div className="flex-1 text-center">
                <div className="py-5 md:text-6xl text-3xl">
                    <h1>I am Samyami Sangroula</h1>
                </div>
                <div className="py-5 sm:text-3xl text-xl">
                    A <span className="text-[inherit]">{text}</span>
                </div>
            </div>
        </section>
    );
};

export default Hero;
