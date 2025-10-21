import { useEffect, useRef } from 'react';
import Heroimage from './assets/Background.png';
import Leftimage from './assets/Leftimage.png';
import Rightimage from './assets/Rightimage.png';
import Middleimage from './assets/Middleimage.png';
import Ellipse2 from './assets/Ellipse2.png';
import Ellips4 from './assets/Ellipse4.png';
import Ellips5 from './assets/Ellipse5.png';
import Responcive from "./assets/Responcive.png";

const Hero = () => {
    const leftImageRef = useRef(null);
    const rightImageRef = useRef(null);

    useEffect(() => {
        console.log('Hero component mounted');
        return () => {
            console.log('Hero component unmounted');
        };
    }, []);

    return (
        <section
            className="w-full h-[1000px] md:h-[900px]  relative flex items-center justify-center overflow-hidden bg-cover bg-center px-4 sm:px-6 lg:px-8"
            style={{
                backgroundImage: `url(${Heroimage})`,
                maxWidth: '1920px',
                margin: '0 auto',
            }}
        >
            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full opacity-20"
                        style={{
                            width: `${Math.random() * 6 + 3}px`,
                            height: `${Math.random() * 6 + 3}px`,
                            background: `linear-gradient(45deg, #41968F, #197F76)`,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animation: `floatParticle ${18 + i * 2}s infinite ease-in-out ${i * 0.5}s`,
                        }}
                    />
                ))}
            </div>

            {/* ---------- Desktop View (md and up) ---------- */}
            {/* Left ellipse */}
            <div className="hidden md:block absolute left-0 bottom-10 w-[450px] lg:w-[580px] h-auto pointer-events-none z-0">
                <img
                    src={Ellipse2}
                    alt="Left Ellipse"
                    className="w-full h-full object-contain opacity-100 animate-float-slow"
                />
            </div>

            {/* Enhanced Left Image */}
            <div 
                ref={leftImageRef}
                className="hidden md:block absolute left-0 bottom-0 w-[300px] lg:w-[22.20vw] h-auto pointer-events-none group "
            >
                <img
                    src={Leftimage}
                    alt="Left Decoration"
                    className="w-full h-full object-contain animate-float-left hover:scale-110 transition-transform duration-700"
                />
            </div>

            {/* Right ellipse */}
            <div className="hidden md:block absolute right-0 bottom-10 w-[450px] lg:w-[580px] h-auto pointer-events-none z-0">
                <img
                    src={Ellips4}
                    alt="Right Ellipse"
                    className="w-full h-full object-contain opacity-100 animate-float-slow"
                    style={{ animationDelay: '1.5s' }}
                />
            </div>

            {/* Enhanced Right Image */}
            <div 
                ref={rightImageRef}
                className="hidden md:block absolute right-0 bottom-0 w-[300px] lg:w-[22.20vw] h-auto pointer-events-none group "
            >
                <img
                    src={Rightimage}
                    alt="Right Decoration"
                    className="w-full h-full object-contain animate-float-right hover:scale-110 transition-transform duration-700"
                />
               
            </div>

            {/* Middle Ellipse 5 */}
            <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[889px] h-[658px] pointer-events-none opacity-100 z-10">
                <img
                    src={Ellips5}
                    alt="Middle Ellipse"
                    className="w-full h-full object-contain animate-pulse-soft"
                />
            </div>

            {/* Middle Background Image with Enhanced Spin Animation */}
            <div className="absolute top-90 md:top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[390px] sm:w-[400px] lg:w-[29.844vw] h-auto pointer-events-none opacity-100 z-10">
                <img
                    src={Middleimage}
                    alt="Middle Decoration"
                    className="w-full h-full object-contain animate-spin"
                    style={{ animationDuration: '25s' }}
                />
            </div>

            {/* ---------- Mobile / Responsive View Only ---------- */}
            <div className="block md:hidden absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full flex justify-center top-140 z-0">
                <img
                    src={Responcive}
                    alt="Responsive View"
                    className="w-[90%] max-w-[280px] h-auto object-contain animate-fade-in-up   hover:scale-110 transition-transform duration-700"
                />
            </div>

            {/* ---------- Hero Content ---------- */}
            <div className="relative z-20 w-full max-w-4xl mx-auto text-center -mt-70 md:mt-20 sm:mt-32 md:mt-40">
                <h1 className="text-[36px] sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-2 font-cabineBold leading-tight px-2">
                    <span className="text-[#41968F]">Your Key to the</span>
                    <br />
                    <span className="text-[#41968F]">AI-Driven Utility Ecosystem</span>
                </h1>

                <p className="text-black font-cabine text-sm sm:text-base md:text-[20px] mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
                    "Dronex bridges the physical and digital worlds,
                    <br className="hidden sm:block font-cabine" />
                    using advanced tech to create seamless, user-controlled interactions."
                </p>

                <button
                    className="bg-[#1DA28A] hover:bg-teal-700 text-white font-cabine-medium py-2.5 px-38 sm:px-24 md:px-18 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-cabine text-sm sm:text-base w-auto sm:w-auto md:w-auto"
                    style={{
                        boxShadow: '0 5px 10px rgba(0, 0, 0, 0.4)',
                    }}
                >
                    Get Started
                </button>

                <div
                    className="mt-6 sm:mt-16 backdrop-blur-sm rounded-2xl p-5 sm:p-6 md:p-8 shadow-xl max-w-2xl mx-auto"
                    style={{
                        background: 'linear-gradient(135deg, #FFFFFF 0%, #C0E6E2 50%, #ADF6F0 100%)',
                        boxShadow: '0 5px 10px rgba(0, 0, 0, 0.4)',
                    }}
                >
                    <h2 className="text-[#399A92] text-lg sm:text-xl md:text-2xl font-cabineBold mb-3 sm:mb-4 text-start font-cabine-Medium">
                        Smart Utility, Instant Power
                    </h2>
                    <p className="text-[#394242] text-sm md:text-[20px] leading-relaxed text-start font-cabine">
                        Experience real-time transactions, unmatched scalability, and cutting-edge blockchain innovation – all driven by the intelligence of Dronex.
                    </p>
                </div>
            </div>

            
        </section>
    );
};

export default Hero;