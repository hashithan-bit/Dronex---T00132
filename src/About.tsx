import img1 from './assets/img1.png';
import img2 from './assets/img2.png';
import img3 from './assets/img3.png';
import img4 from './assets/img4.png';

export default function About() {
  return (
    <>
      <div className="bg-white py-20 px-4">
        <div className="max-w-[1680px] mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16 px-2 md:px-6">
            <h1 className="text-[36px] sm:text-4xl md:text-5xl lg:text-6xl font-cabineBold text-[#41968F] md:mb-4">
              Why Dronex?
            </h1>
            <span className="text-[36px] sm:text-4xl md:text-5xl lg:text-6xl font-cabineBold mb-6 bg-gradient-to-r from-[#5DCEC5] via-[#41968F] to-[#197F76] bg-clip-text text-transparent block">
              It's Smarter, Safer, and Built for the Real World
            </span>
            <p className="text-black text-sm sm:text-base md:text-[20px] max-w-[1900px] mx-auto font-cabine leading-relaxed mt-8 text-center px-4">
              Dronex brings together AI, blockchain, and automation to power the next generation of connected systems. Whether flying, analyzing, or processing, Dronex makes every action faster, more secure, and fully decentralized – giving you full control in real-time.
            </p>
          </div>

          {/* Cards Section */}
          <div className="relative">
            {/* Scroll container for mobile */}
            <div className="overflow-x-auto scrollbar-hide px-2 sm:px-4">
              <div className="flex gap-4 sm:gap-6 justify-center md:grid md:grid-cols-2 lg:grid-cols-4 md:justify-items-center items-end">

                {/* Card 1 */}
                <div className="card-liquid relative rounded-t-full bg-[#67F0CE] flex-shrink-0 snap-start flex items-center justify-center text-center p-4 sm:p-6 w-[240px] sm:w-[280px] md:w-full max-w-[402px] h-[340px] sm:h-[400px] md:h-[520px] overflow-hidden group hover:scale-105 transition-transform duration-700">
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center liquid-bg z-10"
                    style={{ backgroundImage: `url(${img1})` }}
                  />
                  <div className="liquid-shape"></div>
                  <div className="liquid-shape liquid-shape-2"></div>
                  <div className="p-4 sm:p-6 rounded-xl font-cabine relative z-10">
                    <h3 className="text-base sm:text-lg md:text-2xl font-cabineBold text-gray-900 mb-2 sm:mb-3 animate-text-rise">
                      Instant Execution
                    </h3>
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed animate-text-fade">
                      Execute operations with near-zero delay. Dronex enables ultra-fast responses for time-sensitive environments.
                    </p>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="card-liquid relative rounded-t-full flex-shrink-0 snap-start flex items-center justify-center text-center p-4 sm:p-6 w-[240px] sm:w-[280px] md:w-full max-w-[402px] h-[300px] sm:h-[360px] md:h-[396px] overflow-hidden group hover:scale-105 transition-transform duration-700">
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center liquid-bg z-10"
                    style={{ backgroundImage: `url(${img2})` }}
                  />
                  <div className="liquid-shape"></div>
                  <div className="liquid-shape liquid-shape-2"></div>
                  <div className="absolute inset-0 bg-gradient-to-b from-[#A7FEE0] to-[#00B09F] opacity-50 rounded-t-full pointer-events-none"></div>
                  <div className="p-4 sm:p-6 rounded-xl font-cabine relative z-10">
                    <h3 className="text-base sm:text-lg md:text-2xl font-cabineBold text-gray-900 mb-2 sm:mb-3 animate-text-rise">
                      Trusted Security
                    </h3>
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed animate-text-fade">
                      Backed by blockchain, every transaction and action is recorded, encrypted, and protected from manipulation.
                    </p>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="card-liquid relative rounded-t-full flex-shrink-0 snap-start flex items-center justify-center text-center p-4 sm:p-6 w-[240px] sm:w-[280px] md:w-full max-w-[402px] h-[360px] sm:h-[460px] md:h-[586px] overflow-hidden group hover:scale-105 transition-transform duration-700">
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center liquid-bg z-10"
                    style={{ backgroundImage: `url(${img3})` }}
                  />
                  <div className="liquid-shape"></div>
                  <div className="liquid-shape liquid-shape-2"></div>
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#A7FEE0] to-[#00B09F] opacity-40 rounded-t-full pointer-events-none"></div>
                  <div className="p-4 sm:p-6 rounded-xl font-cabine relative z-10">
                    <h3 className="text-base sm:text-lg md:text-2xl font-cabineBold text-gray-900 mb-2 sm:mb-3 animate-text-rise">
                      Seamless Integration
                    </h3>
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed animate-text-fade">
                      Easily connect with systems across industries. Dronex adapts to logistics, agriculture, defense, and more.
                    </p>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="card-liquid relative rounded-t-full flex-shrink-0 snap-start flex items-center justify-center text-center p-4 sm:p-6 w-[240px] sm:w-[280px] md:w-full max-w-[402px] h-[280px] sm:h-[320px] md:h-[326px] overflow-hidden group hover:scale-105 transition-transform duration-700">
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center liquid-bg z-10"
                    style={{ backgroundImage: `url(${img4})` }}
                  />
                  <div className="liquid-shape"></div>
                  <div className="liquid-shape liquid-shape-2"></div>
                  <div className="absolute inset-0 bg-gradient-to-b from-[#59EBCF] to-[#4BE9CB] opacity-50 rounded-t-full pointer-events-none"></div>
                  <div className="p-4 sm:p-6 rounded-xl font-cabine relative z-10">
                    <h3 className="text-base sm:text-lg md:text-2xl font-cabineBold text-gray-900 mb-2 sm:mb-3 animate-text-rise">
                      Intelligent Processing
                    </h3>
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed animate-text-fade">
                      AI-driven performance ensures smarter decisions, optimized efficiency, and continuous learning over time.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Animation Styles */}
      <style>{`
        /* Hide scrollbar */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        /* Enhanced Liquid Morph Effect */
        .card-liquid {
          position: relative;
          overflow: hidden;
          transition: all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .liquid-bg {
          animation: liquidMorph 8s ease-in-out infinite;
          transition: all 0.5s ease;
        }
        
        .card-liquid:hover .liquid-bg {
          animation-duration: 4s;
          filter: brightness(1.1) contrast(1.1);
        }

        .liquid-shape {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 300%;
          height: 300%;
          background: radial-gradient(circle, rgba(167, 254, 224, 0.4) 0%, transparent 70%);
          animation: liquidFlow 12s ease-in-out infinite;
          border-radius: 40%;
          pointer-events: none;
          mix-blend-mode: overlay;
        }

        .liquid-shape-2 {
          animation: liquidFlowReverse 10s ease-in-out infinite;
          background: radial-gradient(circle, rgba(93, 206, 197, 0.3) 0%, transparent 70%);
          top: -30%;
          left: -30%;
          width: 200%;
          height: 200%;
        }

        /* Text Animations */
        .animate-text-rise {
          animation: textRise 1.2s ease-out forwards;
          opacity: 0;
          transform: translateY(30px);
          animation-delay: 0.3s;
        }

        .animate-text-fade {
          animation: textFade 1.5s ease-out forwards;
          opacity: 0;
          animation-delay: 0.6s;
        }

        .card-liquid:hover .animate-text-rise {
          animation: textHover 0.8s ease-out infinite alternate;
        }

        .card-liquid:hover .animate-text-fade {
          animation: textHoverSoft 0.8s ease-out infinite alternate;
          animation-delay: 0.2s;
        }

        /* Keyframes */
        @keyframes liquidMorph {
          0%, 100% { 
            transform: scale(1) rotate(0deg);
            border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          }
          25% { 
            transform: scale(1.08) rotate(3deg);
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          }
          50% { 
            transform: scale(1.05) rotate(-2deg);
            border-radius: 70% 30% 50% 50% / 30% 70% 50% 70%;
          }
          75% { 
            transform: scale(1.1) rotate(2deg);
            border-radius: 50% 60% 40% 60% / 60% 40% 60% 40%;
          }
        }

        @keyframes liquidFlow {
          0%, 100% { 
            transform: rotate(0deg) scale(1);
          }
          33% { 
            transform: rotate(120deg) scale(1.1);
          }
          66% { 
            transform: rotate(240deg) scale(1.2);
          }
        }

        @keyframes liquidFlowReverse {
          0%, 100% { 
            transform: rotate(0deg) scale(1);
          }
          33% { 
            transform: rotate(-90deg) scale(1.15);
          }
          66% { 
            transform: rotate(-180deg) scale(1.05);
          }
        }

        @keyframes textRise {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes textFade {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes textHover {
          0% {
            transform: translateY(0) scale(1);
          }
          100% {
            transform: translateY(-5px) scale(1.02);
          }
        }

        @keyframes textHoverSoft {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.03);
          }
        }

        /* Staggered animation for cards */
        .card-liquid:nth-child(1) { animation-delay: 0.1s; }
        .card-liquid:nth-child(2) { animation-delay: 0.2s; }
        .card-liquid:nth-child(3) { animation-delay: 0.3s; }
        .card-liquid:nth-child(4) { animation-delay: 0.4s; }

        /* Enhanced hover effects */
        .card-liquid::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
          transform: translateX(-100%);
          transition: transform 0.6s;
          z-index: 15;
        }

        .card-liquid:hover::before {
          transform: translateX(100%);
        }
      `}</style>
    </>
  );
}