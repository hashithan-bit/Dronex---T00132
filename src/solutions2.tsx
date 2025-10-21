
import Frame84 from "./assets/Frame84.png";
import Leftimage from './assets/Leftimage.png';
import Rightimage from './assets/Rightimage.png';
import Ellipse5 from "./assets/Ellipse5.png";

export default function Solutions2() {
  return (
    <section className="relative w-full flex flex-col items-center justify-center py-30 sm:py-16 md:py-30 px-4 bg-white to-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 w-full h-full opacity-30">
        <div className="absolute top-10 left-10 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-[#197F76] rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-[#197F76] rounded-full blur-3xl opacity-20 animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${Math.random() * 6 + 3}px`,
              height: `${Math.random() * 6 + 3}px`,
              background: `linear-gradient(45deg, #5DCEC5, #197F76)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatParticle ${18 + i * 2}s infinite ease-in-out ${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Section Title */}
      <div className="text-center mb-8 sm:mb-10 md:mb-12 max-w-5xl mx-auto relative z-10 px-4">
        <h2 className="text-[36px] sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 font-cabineBold leading-tight animate-text-reveal"
          style={{
            background: 'linear-gradient(to right, #5DCEC5, #41968F, #197F76)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
          Powering Possibilities with Dronex
        </h2>

        <p className="text-black leading-relaxed text-sm sm:text-base md:text-lg lg:text-[20px] mx-auto px-2 animate-text-glow">
          Unlock real-time drone finance, AI precision, and decentralized freedom — all from one powerful token.
        </p>
      </div>

      {/* Ellipse5 Background - Behind Title */}
      <div className="absolute top-20 sm:top-40 md:top-65 left-1/2 -translate-x-1/2 z-0 w-full max-w-[530px] px-4">
        <img
          src={Ellipse5}
          alt="Ellipse Background"
          className="w-full h-auto object-contain animate-rotate-slow"
        />
      </div>

      {/* Left Image */}
      <div className="absolute left-0 opacity-40 bottom-0 w-[150px] lg:w-[410px] md:w-[1300px] h-auto pointer-events-none top-60 md:-top-40">
        <img
          src={Leftimage}
          alt="Left Decoration"
          className="w-full h-full object-contain animate-float-left"
        />
      </div>

      {/* Right Image */}
      <div className="absolute right-0 opacity-40 bottom-0 w-[150px] lg:w-[410px] md:w-[300px] h-auto pointer-events-none top-60 md:-top-40">
        <img
          src={Rightimage}
          alt="Right Decoration"
          className="w-full h-full object-contain animate-float-right"
        />
      </div>

      {/* Main Image */}
      <div className="relative z-10 w-[390px] md:w-[1143px] mx-auto px-1 sm:px-6 lg:px-8 group">
        <img
          src={Frame84}
          alt="Dronex Swap Interface"
          className="w-full h-auto object-contain animate-image-float group-hover:scale-105 transition-transform duration-700"
        />
        {/* Hover glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#5DCEC5] to-[#197F76] opacity-0 group-hover:opacity-10 blur-xl rounded-2xl transition-opacity duration-500 pointer-events-none"></div>
      </div>

      {/* Enhanced Animation Styles */}
      <style>{`
        @keyframes floatParticle {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0.2;
          }
          33% {
            transform: translateY(-20px) translateX(10px) rotate(120deg);
            opacity: 0.4;
          }
          66% {
            transform: translateY(10px) translateX(-15px) rotate(240deg);
            opacity: 0.3;
          }
        }

        @keyframes textReveal {
          0% {
            opacity: 0;
            transform: translateY(40px) scale(0.9);
            filter: blur(10px);
          }
          60% {
            transform: translateY(-5px) scale(1.02);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @keyframes textGlow {
          0%, 100% {
            opacity: 0.8;
            transform: translateY(0);
            text-shadow: 0 0 0px rgba(65, 150, 143, 0);
          }
          50% {
            opacity: 1;
            transform: translateY(-2px);
            text-shadow: 0 0 15px rgba(65, 150, 143, 0.4);
          }
        }

        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes floatLeft {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-15px) translateX(5px) rotate(1deg);
          }
          66% {
            transform: translateY(10px) translateX(-3px) rotate(-1deg);
          }
        }

        @keyframes floatRight {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-12px) translateX(-4px) rotate(-1deg);
          }
          66% {
            transform: translateY(8px) translateX(2px) rotate(1deg);
          }
        }

        @keyframes imageFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes rotateSlow {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.3;
            transform: scale(1.1);
          }
        }

        @keyframes typewriter {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        @keyframes blinkCursor {
          0%, 100% {
            border-color: transparent;
          }
          50% {
            border-color: #41968F;
          }
        }

        /* Animation Classes */
        .animate-text-reveal {
          animation: textReveal 1.5s ease-out forwards;
          opacity: 0;
          background-size: 200% 200%;
          animation: textReveal 1.5s ease-out forwards, gradientShift 6s ease-in-out infinite;
        }

        .animate-text-glow {
          animation: textGlow 4s ease-in-out infinite;
          animation-delay: 1s;
          opacity: 0;
          animation-fill-mode: both;
        }

        .animate-float-left {
          animation: floatLeft 8s ease-in-out infinite;
        }

        .animate-float-right {
          animation: floatRight 8s ease-in-out infinite;
          animation-delay: 1s;
        }

        .animate-image-float {
          animation: imageFloat 6s ease-in-out infinite;
        }

        .animate-rotate-slow {
          animation: rotateSlow 25s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulseSlow 4s ease-in-out infinite;
        }

        /* Gradient text animation */
        .animate-gradient-text {
          background: linear-gradient(-45deg, #5DCEC5, #41968F, #197F76, #5DCEC5);
          background-size: 400% 400%;
          animation: gradientShift 8s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Staggered letter animation */
        .animate-letters span {
          display: inline-block;
          opacity: 0;
          transform: translateY(20px);
          animation: letterReveal 0.6s ease-out forwards;
        }

        @keyframes letterReveal {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Create staggered animation for letters */
        .animate-letters span:nth-child(1) { animation-delay: 0.1s; }
        .animate-letters span:nth-child(2) { animation-delay: 0.2s; }
        .animate-letters span:nth-child(3) { animation-delay: 0.3s; }
        .animate-letters span:nth-child(4) { animation-delay: 0.4s; }
        .animate-letters span:nth-child(5) { animation-delay: 0.5s; }
        .animate-letters span:nth-child(6) { animation-delay: 0.6s; }
        .animate-letters span:nth-child(7) { animation-delay: 0.7s; }
        .animate-letters span:nth-child(8) { animation-delay: 0.8s; }
        .animate-letters span:nth-child(9) { animation-delay: 0.9s; }
        .animate-letters span:nth-child(10) { animation-delay: 1.0s; }
        /* Add more as needed for longer text */
      `}</style>
    </section>
  );
}