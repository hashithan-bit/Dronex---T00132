
import Exclude1 from "./assets/Exclude1.png";
import Exclude2 from "./assets/Exclude2.png";
import Exclude3 from "./assets/Exclude3.png";
import Exclude4 from "./assets/Exclude4.png";
import Exclude5 from "./assets/Exclude5.png";
import Exclude6 from "./assets/Exclude6.png";

export default function WhyDronex() {
  return (
    <section className="md:py-16 py-40 bg-white relative overflow-hidden">
      <div className=" max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-4xl lg:text-6xl mb-6 font-cabineBold leading-tight z-10"
            style={{
              background: 'linear-gradient(135deg, #5DCEC5 0%, #41968F 50%, #197F76 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 4px 8px rgba(93, 206, 197, 0.2)'
            }}
          >
            Why DronexAI + Dronex
          </h2>
          <p className="text-black md:text-[20px] mb-1">Smarter. Safer. Stronger.</p>
          <p className="text-black md:text-[20px] mx-auto">
            Dronex uses the power of blockchain AI to unlock a
            new level of drone intelligence – where every task is fast, secure, and automated.
          </p>
        </div>
      </div>

      {/* First Row */}
      <div className="flex flex-row md:flex-nowrap overflow-x-auto md:overflow-visible gap-8 md:gap-10 max-w-[1620px] mx-auto px-4 md:px-0 md:justify-center">
        {/* 1st Image card - No Animation */}
        <div className="relative md:w-[284px] w-[240px] flex-shrink-0 md:mb-8 mb-8 ">
          <div className="relative overflow-hidden rounded-xl">
            <img 
              src={Exclude1} 
              alt="Exclude1" 
              height={266}
              className="w-full h-full object-cover"
            />
            {/* Static Gradient Overlay */}
          
          </div>
          <div className="absolute top-4 left-4 right-4">
            <h3 className="text-white font-cabineBold md:text-[24px] text-[20px] mb-1 px-3 py-1 ">
              Adaptive AI Intelligence
            </h3>
            <p className="text-white font-medium md:text-[15px] text-[12px] px-3 rounded leading-5  py-2">
              Dronex learns from its environment in real-time. With AI-powered learning, each flight becomes smarter and more efficient.
            </p>
          </div>
      
          </div>

        {/* 2nd Image card - Enhanced Float */}
        <div className="flex-shrink-0 mb-8 group">
          <div className="relative md:w-[805px] w-[700px]">
            <img
              src={Exclude2}
              alt="Exclude2"
              width={805}
              height={266}
              className="animate-advanced-float hover:animate-paused transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl"
            />
            {/* Floating Particles */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping-slow"></div>
            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping-slower"></div>
          </div>
        </div>

        {/* 3rd Image card - No Animation */}
        <div className="relative md:w-[284px] w-[240px] flex-shrink-0 mb-8 z-10">
          <div className="relative overflow-hidden rounded-xl">
            <img 
              src={Exclude3} 
              alt="Exclude3" 
              className="w-full rounded"
            />
            {/* Static Gradient Overlay */}
            <div className="absolute inset-0 "></div>
          </div>
          <div className="absolute top-4 right-4 left-4 text-right">
            <h3 className="text-white font-cabineBold md:text-[24px] text-[20px] mb-1 px-3 py-1 ">
              Trustless Autonomy
            </h3>
            <p className="text-white md:text-[15px] text-[12px] px-3 py-2 ">
              No middlemen. Every command and action is verified through blockchain, ensuring fully autonomous and tamper-proof operations.
            </p>
          </div>
         
        </div>
      </div>

      {/* Second Row */}
      <div className="flex flex-row md:flex-nowrap overflow-x-auto md:overflow-visible gap-8 md:gap-10 max-w-[1620px] mx-auto px-4 py-12 md:px-0 md:justify-center -mt-5">
        {/* 4th Image card - Enhanced Float */}
        <div className="flex-shrink-0 mb-20 md:w-[805px] w-[670px] z-10 group">
          <div className="relative">
            <img
              src={Exclude4}
              alt="Exclude4"
              width={805}
              height={266}
              className="animate-advanced-float-delayed hover:animate-paused transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl"
            />
            {/* Floating Particles */}
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping-slow"></div>
            <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping-slower"></div>
          </div>
        </div>

        {/* 5th Image card - No Animation */}
        <div className="relative md:w-[284px] w-[240px] flex-shrink-0 md:mb-20 z-10 ">
          <div className="relative overflow-hidden rounded-xl">
            <img 
              src={Exclude5} 
              alt="Exclude5" 
              height={366}
              className="w-full h-full object-cover"
            />
            {/* Static Gradient Overlay */}
            <div className="absolute inset-0 "></div>
          </div>
          <div className="absolute top-4 left-4 right-4">
            <h3 className="text-white font-cabineBold md:text-[24px] text-[20px] mb-2 px-3 py-2 ">
              Smart Swarm Control
            </h3>
            <p className="text-white md:text-[15px] text-[12px] px-3 py-1 rounded leading-5 ">
              Coordinate multiple drones as one smart unit. BlockAI enables seamless and intelligent teamwork across entire drone fleets.
            </p>
          </div>
          
        </div>

        {/* 6th Image card - Enhanced Float */}
        <div className="flex-shrink-0 md:w-[295px] w-[240px] mb-20 group">
          <div className="relative">
            <img
              src={Exclude6}
              alt="Exclude6"
              width={295}
              height={266}
              className="animate-advanced-float hover:animate-paused transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl"
            />
            {/* Floating Particles */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping-slow"></div>
            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping-slower"></div>
          </div>
        </div>
      </div>

      {/* Global styles for advanced animations */}
      <style>{`
        @keyframes advancedFloat {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg) scale(1);
            filter: drop-shadow(0 10px 25px rgba(93, 206, 197, 0.3));
          }
          20% {
            transform: translateY(-12px) translateX(4px) rotate(0.8deg) scale(1.02);
            filter: drop-shadow(0 15px 35px rgba(93, 206, 197, 0.4));
          }
          40% {
            transform: translateY(-8px) translateX(-3px) rotate(-0.6deg) scale(1.01);
            filter: drop-shadow(0 12px 30px rgba(65, 150, 143, 0.35));
          }
          60% {
            transform: translateY(-15px) translateX(2px) rotate(0.4deg) scale(1.03);
            filter: drop-shadow(0 18px 40px rgba(25, 127, 118, 0.45));
          }
          80% {
            transform: translateY(-5px) translateX(-2px) rotate(-0.3deg) scale(1.01);
            filter: drop-shadow(0 10px 28px rgba(93, 206, 197, 0.35));
          }
        }

        @keyframes advancedFloatDelayed {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg) scale(1);
            filter: drop-shadow(0 10px 25px rgba(107, 101, 113, 0.3));
          }
          25% {
            transform: translateY(-10px) translateX(-4px) rotate(-0.7deg) scale(1.02);
            filter: drop-shadow(0 15px 35px rgba(4, 93, 32, 0.4));
          }
          50% {
            transform: translateY(-14px) translateX(3px) rotate(0.5deg) scale(1.03);
            filter: drop-shadow(0 18px 38px rgba(91, 91, 97, 0.45));
          }
          75% {
            transform: translateY(-6px) translateX(2px) rotate(-0.4deg) scale(1.01);
            filter: drop-shadow(0 12px 32px rgba(147, 51, 234, 0.35));
          }
        }

        @keyframes pingSlow {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          75%, 100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }

        @keyframes pingSlower {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          75%, 100% {
            transform: scale(3);
            opacity: 0;
          }
        }

        .animate-advanced-float {
          animation: advancedFloat 8s ease-in-out infinite;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-advanced-float-delayed {
          animation: advancedFloatDelayed 9s ease-in-out infinite;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-ping-slow {
          animation: pingSlow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-ping-slower {
          animation: pingSlower 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .hover\:animate-paused:hover {
          animation-play-state: paused;
        }
      `}</style>

     

    </section>

       
      
  );
}