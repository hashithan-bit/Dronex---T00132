
import backgroundimg2 from "./assets/backgroundimg2.png";
import Ellipse5 from "./assets/Ellipse5.png";
import img6 from "./assets/img6.png";
import img7 from "./assets/img7.png";
import img8 from "./assets/img8.png";
import Leftimage from "./assets/Leftimage.png";
import Rightimage from "./assets/Rightimage.png";

export default function Solutions1() {
  const cards = [
    {
      id: 1,
      title: "AI That Learns & Adapts",
      desc: "DronexAI lets Dronex drones learn from real-time environments, improving performance with every flight.",
      img: img6,
      position: "start",
      width: "279px",
      textAlign: "center",
      animation: "animate-float-card1",
    },
    {
      id: 2,
      title: "Decentralized Decision-Making",
      desc: "No central control. Dronex uses blockchain AI to make instant, secure, and smart decisions.",
      img: img7,
      position: "center",
      width: "418px",
      textAlign: "center",
      animation: "animate-float-card2",
    },
    {
      id: 3,
      title: "Autonomous Swarm Coordination",
      desc: "Control fleets in perfect sync. Dronex + DronexAI allows safe and intelligent swarm operations anywhere.",
      img: img8,
      position: "end",
      width: "351px",
      textAlign: "center",
      animation: "animate-float-card3",
    },
  ];

  return (
    <section className="relative w-full  flex flex-col items-center justify-center py-20 px-4 bg-white z-0">
      {/* Ellipse5 Background */}
      <div className=" absolute top-25 left-1/2 -translate-x-1/2 z-0 hidden md:block">
        <img
          src={Ellipse5}
          alt="Ellipse Background"
          className="w-[1530px] h-[422px] object-cover"
        />
      </div>

      {/* Left Image */}
      <div className="absolute left-0 bottom-0 w-[220px] lg:w-[427px] h-auto pointer-events-none opacity-36 md:-top-300 -top-400 z-0">
        <img
          src={Leftimage}
          alt="Left Decoration"
          className="w-full h-full object-contain"
        />
      </div>
        
      {/* right Image mobile only */}
      <div className="absolute right-0 bottom-0 w-[220px] lg:w-[427px] h-auto pointer-events-none opacity-36 md:-top-300 -top-750 z-0  block md:hidden">
        <img
          src={Rightimage}
          alt="Left Decoration"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full opacity-100 items-end justify-center flex z-0 md:-top-20 -top-10">
        <img
          src={backgroundimg2}
          alt="Background"
          className="md:w-[926px] md:h-[397px] object-cover"
        />
      </div>

      {/* Section Text */}
      <div className="text-center mb-16 max-w-[1680px] mx-auto relative z-10 px-4">
        <h2
            className="text-4xl md:text-4xl lg:text-6xl mb-6 font-cabineBold leading-tight z-10"
            style={{
              background: 'linear-gradient(135deg, #5DCEC5 0%, #41968F 50%, #197F76 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
             
            }}
      >
          Powering the Future with <br />
          <span className="text-[#197F76]">Dronex + DronexAI</span>
        </h2>
        <p className="text-black md:text-xl text-sm leading-relaxed text-base md:text-lg">
          Unlock smarter automation, trustless systems, and secure drone
          intelligence — all backed by blockchain AI. Dronex combines AI with
          decentralized networks to deliver speed, transparency, and <br /> autonomous
          power to every drone mission. It's not just advanced. It's the future
          of autonomous systems.
        </p>
      </div>

      {/* Cards */}
      <div
        className="
          flex md:flex-wrap md:justify-center 
          gap-6 relative z-10 max-w-7xl mx-auto 
          overflow-x-auto md:overflow-visible 
          snap-x snap-mandatory scrollbar-hide
          w-full pb-6
        "
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="
              relative overflow-hidden backdrop-blur-sm bg-[#197F76]/15 border border-[#197F76] rounded-3xl top-6
              flex-shrink-0 snap-center 
              w-[289px] sm:w-[320px] md:w-[400px] lg:w-[420px] xl:w-[410px]
              h-[347px] md:h-[512px]
              flex flex-col justify-center p-8 shadow-lg hover:shadow-xl 
              transition-shadow duration-300
            "
          >
            {/* Floating Image */}
            <div
              className={`absolute top-28 flex ${
                card.position === "start"
                  ? "left-0 justify-start"
                  : card.position === "center"
                  ? "left-1/2 -translate-x-1/2 justify-center"
                  : "right-0 justify-end"
              } ${card.animation}`}
              style={{ width: card.width }}
            >
              <img
                src={card.img}
                alt={card.title}
                className="object-contain opacity-100"
              />
            </div>

            {/* Card Content */}
            <div className={`relative z-10 text-${card.textAlign}`}>
              <h3 className="text-xl md:text-2xl font-cabineBold text-black mb-3">
                {card.title}
              </h3>
              <p className="text-black text-sm md:text-base leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes floatCard1 {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-15px) rotate(-1deg);
          }
          66% {
            transform: translateY(-8px) rotate(1deg);
          }
        }
        .animate-float-card1 {
          animation: floatCard1 4s ease-in-out infinite;
        }

        @keyframes floatCard2 {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-12px) scale(1.05);
          }
        }
        .animate-float-card2 {
          animation: floatCard2 2s ease-in-out infinite;
          animation-delay: 0.5s;
        }

        @keyframes floatCard3 {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-10px) translateX(3px);
          }
          50% {
            transform: translateY(-15px) translateX(0px);
          }
          75% {
            transform: translateY(-10px) translateX(-3px);
          }
        }
        .animate-float-card3 {
          animation: floatCard3 5s ease-in-out infinite;
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}
