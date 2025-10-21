import { useInView } from "react-intersection-observer";
import Logo from "./assets/Logo.png";
import Main1 from "./assets/Main1.png";
import TelegramIcon from "./assets/telegram.png";
import TwitterIcon from "./assets/twitter.png";
import DiscordIcon from "./assets/discord.png";
import MediumIcon from "./assets/medium.png";


export default function ScalableSolutions() {
  // Intersection Observer hooks for scroll animations
  const [titleRef, titleInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const [descriptionRef, descriptionInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const [buttonsRef, buttonsInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const [cardRef, cardInView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  return (
    <section className=" relative w-full  flex flex-col items-center justify-center -py-2 md:py-12 lg:py-5 px-4  overflow-hidden ">
      {/* Background Ellipse with animation */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[50px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] opacity-20 animate-pulse-slow">
        <div className="w-full h-full "></div>
      </div>

      {/* Background Image */}
      <div className=" absolute md:top-[2%] top-20  w-[400px] h-[350px] md:w-[500px] md:h-[580px] lg:w-[651px] lg:h-[757px]  opacity-60 z-10 ">
        <img
          src={Main1}
          alt="Main Background Ellipse"
          className="w-full h-full object-contain blur-[5px]"

        />
      </div>

      {/* Top Section - Title and Buttons */}
      <div className="text-center w-full max-w-[1200px] xl:max-w-[1680px] relative z-10 px-4 py-10  h-auto md:h-[450px] flex flex-col items-center justify-center ">
        {/* Animated Title */}
        <h2
          ref={titleRef}
          className={`text-[36px] md:mt-100  sm:text-3xl md:text-4xl lg:text-6xl mb-4 md:mb-6 font-cabineBold leading-tight transition-all duration-1000 ${titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          style={{
            background: 'linear-gradient(to right, #5DCEC5, #41968F, #197F76)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Scalable Solutions, Powered by Dronex
        </h2>

        {/* Animated Description */}
        <p
          ref={descriptionRef}
          className={`text-gray-700 leading-relaxed text-base sm:text-lg md:text-[20px] mb-6 md:mb-8 w-full max-w-[1200px] mx-auto transition-all duration-1000 delay-300 ${descriptionInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
          Transform drone operations with fast, secure, and intelligent blockchain tools designed for real-world impact.
          <br className="hidden md:block" />
          From delivery networks to smart patrols, Dronex delivers reliable automation, seamless control, and trusted data — all on one powerful platform.
        </p>

        {/* Animated Buttons */}
        <div
          ref={buttonsRef}
          className={`flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-none mb-14 transition-all duration-1000 delay-500  ${buttonsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
          <button className="bg-[#1DA28A] hover:bg-[#156862] text-white font-semibold px-8 sm:px-12 md:px-20 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm sm:text-base transform hover:-translate-y-1">
            ACCEPT APP
          </button>
          <button className="bg-[#1DA28A] hover:bg-[#156862] text-white font-semibold px-6 sm:px-10 md:px-18 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm sm:text-base transform hover:-translate-y-1">
            DOCUMENTATION
          </button>
        </div>
      </div>

      {/* Bottom Section - Dark Card */}
      <div
        ref={cardRef}
        className={`relative z-10 md:mt-50 -mt-15 w-full max-w-[1200px] xl:max-w-[1680px] mx-auto px-4 transition-all duration-1000 delay-300  ${cardInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
      >
        <div className="bg-gradient-to-br from-[#203938] to-[#1E5049] rounded-3xl p-6 md:p-8 lg:p-12 xl:p-16 flex flex-col justify-between h-full transform hover:shadow-2xl transition-all duration-500">

          {/* Logo and Title */}
          <div>
            <div className="flex justify-center md:justify-start items-center gap-4 mb-4 md:mb-6">
              <img
                src={Logo}
                alt="Dronex Logo"
                className="w-[145px] h-[62px] md:w-[183px] md:h-[54px] lg:w-[240px] lg:h-[91px] transform hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Main Heading */}
            <h3 className="text-[36px] sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-cabineBold mb-6 md:mb-8 leading-tight text-center md:text-left bg-gradient-to-r from-[#5DCEC5] via-[#41968F] to-[#197F76] bg-clip-text text-transparent">
              Dronex — Own the Future of
              <br />
              Autonomous Blockchain
            </h3>

            {/* Email Input and Button */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 lg:gap-10 mb-8 md:mb-10">
              <button className="bg-[#1DA28A] hover:bg-[#156862] text-white font-semibold px-8 sm:px-12 md:px-16 lg:px-22 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm sm:text-base order-2 sm:order-1 transform hover:-translate-y-1">
                TRY NOW
              </button>

              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border border-[#197F76] text-white placeholder-gray-300 px-4 md:px-6 py-3 rounded-full focus:outline-none focus:border-[#7DDFD3] transition-all duration-300 text-sm sm:text-base order-1 sm:order-2 transform hover:scale-105 focus:scale-105 
                w-full lg:w-[609px]"
              />
            </div>
        </div>


            {/* Footer Navigation (centered bottom section) */}
            <div className="flex flex-col items-center md:items-end justify-center gap-6 pt-6 md:pt-8 border-t border-[#197F76]/30 mt-6 md:mt-auto">

              {/* Links */}
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-15 text-sm md:text-base text-gray-300">
                {['About', 'Features', 'Tools', 'Why Dronex Ai', 'Solutions'].map((item, index) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="hover:text-[#7DDFD3] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {item}
                  </a>
                ))}
              </div>

              {/* Social Media Icons */}
              <div className="flex justify-center gap-3 md:gap-4">
                {[
                  { href: "#telegram", icon: TelegramIcon, alt: "Telegram" },
                  { href: "#twitter", icon: TwitterIcon, alt: "Twitter" },
                  { href: "#discord", icon: DiscordIcon, alt: "Discord" },
                  { href: "#medium", icon: MediumIcon, alt: "Medium" }
                ].map((social, index) => (
                  <a
                    key={social.alt}
                    href={social.href}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#1DA28A] hover:bg-[#156862] flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <img src={social.icon} alt={social.alt} className="w-5 h-5 md:w-6 md:h-6" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Copyright Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 mt-4 text-sm md:text-[16px] text-black">
            <div className="flex gap-3 md:gap-4 order-2 sm:order-1">
              <a href="#terms" className="hover:text-[#7DDFD3] transition-colors transform hover:scale-105">
                Term of service
              </a>
              <span className="hidden sm:inline">|</span>
              <a href="#policy" className="hover:text-[#7DDFD3] transition-colors transform hover:scale-105">
                Policy service
              </a>
            </div>
            <div className="order-1 sm:order-2 text-center sm:text-left">
              © 2025 <span className="text-black font-cabineBold"> Dronex.</span> All rights reserved.
            </div>
          </div>
        </div>


    </section>
  );
}