import React, { useState } from 'react';
import Popup from '../blog/popup';
import { useTheme } from './themeContext';

const Bot = () => {
    const { theme, toggleTheme } = useTheme();
    const [isPopupVisible, setPopupVisible] = useState(false);
    const [selectedBlog, setSelectedBlog] = useState(null);

    const openPopup = () => {
        setSelectedBlog(null);
        setPopupVisible(true);
    };

    const closePopup = () => {
        setPopupVisible(false);
    };

    const handleGoToClick = (url) => {
        window.location.href = url;
    };

    return (
        <div className={`fixed flex flex-col gap-6 items-center justify-left bottom-[48px] sm:left-8 left-4 z-[999] sm:text-2xl text-xl`}>
            <div className={`fixed flex flex-col gap-6 items-center justify-left bottom-[48px] sm:left-8 left-4 z-[999] text-${theme === "dark" ? "white" : "black"} sm:text-2xl text-xl `}>
                
                <div 
                    className="cursor-pointer transition duration-300 ease-in-out hover:scale-125" 
                    onClick={() => window.open('https://www.linkedin.com/in/samyami-sangraula-7a8030379/', '_blank')}
                >
                    <ion-icon name="logo-linkedin"></ion-icon>
                </div>
                <div 
                    className="cursor-pointer transition duration-300 ease-in-out hover:scale-125" 
                    onClick={() => window.open('https://github.com/samyami2', '_blank')}
                >
                    <ion-icon name="logo-github"></ion-icon>
                </div>
                <div 
                    className="cursor-pointer transition duration-300 ease-in-out hover:scale-125" 
                    onClick={() => window.open('https://www.instagram.com/_samyami_/', '_blank')}
                >
                    <ion-icon name="logo-instagram"></ion-icon>
                </div>
            </div>
            
        </div>
    );
};

export default Bot;
