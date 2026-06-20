export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#182119] text-[#ffffff] w-full mt-24">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-12 w-full max-w-7xl mx-auto border-t border-white/10">
        
        {/* Brand details and Copyright info */}
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <span className="font-['Libre_Caslon_Text'] text-2xl text-[#ffffff] block mb-2 font-semibold">
            SAVANNAH ELITE
          </span>
          <p className="font-['Hanken_Grotesk'] text-xs text-[#ffffff]/60 uppercase tracking-widest font-sans">
            © {currentYear} Savannah Elite Private Expeditions. All rights reserved.
          </p>
        </div>

        {/* Links lists */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-xs font-sans">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-['Hanken_Grotesk'] text-[11px] uppercase tracking-wider text-[#ffffff]/60 hover:text-[#ffbd62] select-none transition-colors"
          >
            Sustainability Pledge
          </button>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-['Hanken_Grotesk'] text-[11px] uppercase tracking-wider text-[#ffffff]/60 hover:text-[#ffbd62] select-none transition-colors"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-['Hanken_Grotesk'] text-[11px] uppercase tracking-wider text-[#ffffff]/60 hover:text-[#ffbd62] select-none transition-colors"
          >
            Terms of Service
          </button>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-['Hanken_Grotesk'] text-[11px] uppercase tracking-wider text-[#ffffff]/60 hover:text-[#ffbd62] select-none transition-colors"
          >
            Press Kit Desk
          </button>
        </div>

      </div>
    </footer>
  );
}
