import { useRef, useEffect, useState } from 'react';
import Frame102_1 from './assets/Frame102_1.png'; // Top left
import Frame102_2 from './assets/Frame102_2.png'; // Top center
import Frame102_3 from './assets/Frame102_3.png'; // Top right
import Frame102_4 from './assets/Frame102_4.png'; // Middle left
import Frame102_5 from './assets/Frame102_5.png'; // Middle center
import Frame102_6 from './assets/Frame102_6.png'; // Middle right
import Frame102_7 from './assets/Frame102_7.png'; // Bottom left
import Frame102_8 from './assets/Frame102_8.png'; // Bottom center
import Frame102_9 from './assets/Frame102_9.png'; // Bottom right
import Img5 from './assets/Img5.png';

export default function DronexHero() {
  const features = [
    {
      title: "Real-Time API Control",
      description: "Instantly connect to and manage drone functions. Fast, reliable, and ready for real-world automation."
    },
    {
      title: "Blockchain Security Layer",
      description: "Every task and command is secured by blockchain, ensuring trust, transparency, and protection."
    },
    {
      title: "Smart Automation Kit",
      description: "Easily build custom flight patterns, delivery paths, or patrols using our visual logic tools — no coding needed."
    }
  ];

  const gridRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => {
      if (gridRef.current) {
        observer.unobserve(gridRef.current);
      }
    };
  }, []);

  const getAnimationDirection = (rowIndex: number, colIndex: number) => {
    // Corner images come from corners
    if (rowIndex === 0 && colIndex === 0) return 'slideFromTopLeft'; // Top Left
    if (rowIndex === 0 && colIndex === 2) return 'slideFromTopRight'; // Top Right
    if (rowIndex === 2 && colIndex === 0) return 'slideFromBottomLeft'; // Bottom Left
    if (rowIndex === 2 && colIndex === 2) return 'slideFromBottomRight'; // Bottom Right
    
    // Edge images come from their respective sides
    if (rowIndex === 0) return 'slideFromTop'; // Top edge
    if (rowIndex === 2) return 'slideFromBottom'; // Bottom edge
    if (colIndex === 0) return 'slideFromLeft'; // Left edge
    if (colIndex === 2) return 'slideFromRight'; // Right edge
    
    // Center image comes with scale effect
    return 'scaleIn';
  };

  const getAnimationDelay = (rowIndex: number, colIndex: number) => {
    // Center first, then edges, then corners
    const distanceFromCenter = Math.abs(rowIndex - 1) + Math.abs(colIndex - 1);
    return `${distanceFromCenter * 0.2}s`;
  };

  const getAnimationStyle = (rowIndex: number, colIndex: number) => {
    if (!isVisible) {
      const direction = getAnimationDirection(rowIndex, colIndex);
      let initialStyle: { opacity: number; transform?: string } = { opacity: 0 };
      
      switch(direction) {
        case 'slideFromTopLeft':
          initialStyle.transform = 'translate(-50px, -50px)';
          break;
        case 'slideFromTopRight':
          initialStyle.transform = 'translate(50px, -50px)';
          break;
        case 'slideFromBottomLeft':
          initialStyle.transform = 'translate(-50px, 50px)';
          break;
        case 'slideFromBottomRight':
          initialStyle.transform = 'translate(50px, 50px)';
          break;
        case 'slideFromTop':
          initialStyle.transform = 'translateY(-50px)';
          break;
        case 'slideFromBottom':
          initialStyle.transform = 'translateY(50px)';
          break;
        case 'slideFromLeft':
          initialStyle.transform = 'translateX(-50px)';
          break;
        case 'slideFromRight':
          initialStyle.transform = 'translateX(50px)';
          break;
        case 'scaleIn':
          initialStyle.transform = 'scale(0.5)';
          break;
      }
      
      return initialStyle;
    }

    return {
      animation: `${getAnimationDirection(rowIndex, colIndex)} 0.8s ease-out forwards`,
      animationDelay: getAnimationDelay(rowIndex, colIndex),
      opacity: 1,
      transform: 'translate(0, 0) scale(1)'
    };
  };

  const images = [
    [Frame102_1, Frame102_2, Frame102_3], // Row 1
    [Frame102_4, Frame102_5, Frame102_6], // Row 2
    [Frame102_7, Frame102_8, Frame102_9]  // Row 3
  ];

  return (
    <div className="bg-white relative overflow-hidden z-0">
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-[#41968F] to-[#197F76] rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatParticle ${15 + i * 2}s infinite ease-in-out ${i * 0.5}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-16 relative z-10">
        {/* Animated Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-cabineBold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-[#41968F] via-[#41968F] to-[#197F76] bg-clip-text text-transparent animate-text-glow">
              Build Smarter,
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#3DBEB5] via-[#41968F] to-[#197F76] bg-clip-text text-transparent animate-text-wave">
              Safer, and Faster with Dronex
            </span>
          </h1>
          <p className="text-black text-base md:text-xl text-sm  mx-auto leading-relaxed animate-fade-in-up">
            The Dronex toolkit helps you develop, test, and manage drone-based systems with ease.
            From automation to integration, everything you need is just a few clicks away.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 md:gap-1 items-center mx-auto">
          {/* Left - Enhanced 3x3 Image Grid */}
          <div 
            ref={gridRef}
            className="relative flex justify-center items-center"
          >
            {/* Pulsing glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#98FAF28A] to-[#98FAF28A] rounded-full blur-xl opacity-20 animate-pulse-gentle"></div>

            <div className="grid grid-cols-3 gap-2 sm:gap-4 relative w-full max-w-[500px] sm:max-w-[600px] mx-auto">
              {images.map((row, rowIndex) =>
                row.map((img, colIndex) => (
                  <div 
                    key={`${rowIndex}-${colIndex}`}
                    className="hover:scale-110 transition-all duration-500 group relative overflow-hidden rounded-lg"
                    style={getAnimationStyle(rowIndex, colIndex)}
                  >
                    <img 
                      src={img} 
                      alt={`Dronex Technology ${rowIndex * 3 + colIndex + 1}`} 
                      className="w-full h-auto transition-all duration-700 group-hover:scale-125"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#41968F]/20 to-[#197F76]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right - Enhanced Features */}
          <div className="flex flex-col gap-12 md:gap-12 order-first lg:order-last">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="flex items-start gap-4 sm:gap-6 md:gap-6 group hover:translate-x-2 transition-transform duration-500"
                style={{
                  animation: `fadeInRight ${0.8 + index * 0.2}s ease-out forwards`,
                  opacity: 0,
                  transform: 'translateX(-30px)'
                }}
              >
                {/* Enhanced Icon and line */}
                <div className="relative flex flex-col items-center">
                  <div className="relative">
                    <img
                      src={Img5}
                      alt="Feature Icon"
                      className="w-8 h-8 sm:w-10 sm:h-10 object-contain animate-spin-slow group-hover:animate-bounce transition-all duration-300"
                    />
                    {/* Pulsing ring */}
                    <div className="absolute inset-0 border-2 border-[#41968F] rounded-full animate-ping-slow opacity-0 group-hover:opacity-100"></div>
                  </div>
                  {index < features.length - 1 && (
                    <div className="border-l-2 border-dashed border-teal-500 h-16 sm:h-20 mt-6 animate-pulse-border"></div>
                  )}
                </div>

                {/* Enhanced Text */}
                <div className="flex-1 pt-2 group-hover:scale-105 transition-transform duration-300">
                  <h3 className="text-lg sm:text-xl font-cabineBold text-teal-600 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#41968F] group-hover:to-[#197F76] group-hover:bg-clip-text transition-all duration-500">
                    {feature.title}
                  </h3> 
                  <p className="text-[#394242] text-sm sm:text-base leading-relaxed max-w-[95%] sm:max-w-[500px] md:max-w-[900px]  group-hover:text-gray-800 transition-colors duration-500">
                    {feature.description}
                  </p>
                  
                  {/* Underline animation */}
                  <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-[#41968F] to-[#197F76] transition-all duration-700 mt-2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Animation Styles */}
      <style>{`
        @keyframes floatParticle {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0.3;
          }
          33% {
            transform: translateY(-20px) translateX(10px) rotate(120deg);
            opacity: 0.6;
          }
          66% {
            transform: translateY(10px) translateX(-15px) rotate(240deg);
            opacity: 0.4;
          }
        }

        /* New directional animations */
        @keyframes slideFromTopLeft {
          from {
            opacity: 0;
            transform: translate(-50px, -50px);
          }
          to {
            opacity: 1;
            transform: translate(0, 0);
          }
        }

        @keyframes slideFromTopRight {
          from {
            opacity: 0;
            transform: translate(50px, -50px);
          }
          to {
            opacity: 1;
            transform: translate(0, 0);
          }
        }

        @keyframes slideFromBottomLeft {
          from {
            opacity: 0;
            transform: translate(-50px, 50px);
          }
          to {
            opacity: 1;
            transform: translate(0, 0);
          }
        }

        @keyframes slideFromBottomRight {
          from {
            opacity: 0;
            transform: translate(50px, 50px);
          }
          to {
            opacity: 1;
            transform: translate(0, 0);
          }
        }

        @keyframes slideFromTop {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideFromBottom {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideFromLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideFromRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeInRight {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes textGlow {
          0%, 100% {
            filter: drop-shadow(0 0 10px rgba(65, 150, 143, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 20px rgba(65, 150, 143, 0.6));
          }
        }

        @keyframes textWave {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes rotateSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulseGentle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.3;
            transform: scale(1.05);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.02);
          }
        }

        @keyframes pulseBorder {
          0%, 100% {
            border-color: rgba(65, 150, 143, 0.5);
          }
          50% {
            border-color: rgba(65, 150, 143, 1);
          }
        }

        /* Animation classes */
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-text-glow {
          animation: textGlow 3s ease-in-out infinite;
        }

        .animate-text-wave {
          animation: textWave 4s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
          opacity: 0;
          transform: translateY(30px);
        }

        .animate-rotate-slow {
          animation: rotateSlow 20s linear infinite;
        }

        .animate-pulse-gentle {
          animation: pulseGentle 4s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: ping 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-pulse-border {
          animation: pulseBorder 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }

        /* Custom ping animation */
        @keyframes ping {
          75%, 100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}