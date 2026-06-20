import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Landmark, Compass, Scroll, HelpCircle, Briefcase } from "lucide-react";

interface HeaderProps {
  onInquireClick: () => void;
  onSavedInquiriesClick: () => void;
  savedCount: number;
}

export default function Header({ onInquireClick, onSavedInquiriesClick, savedCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#fcf9f7]/90 backdrop-blur-md border-b border-[#182119]/5 transition-all duration-300">
        <div className="flex justify-between items-center px-6 md:px-16 py-5 w-full max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span className="font-['Libre_Caslon_Text'] text-2xl md:text-3xl tracking-tighter text-[#182119] font-bold">
              SAVANNAH ELITE
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase font-['Hanken_Grotesk'] text-[#835400] font-semibold -mt-1">
              Private Expeditions
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            <button
              onClick={() => scrollToSection("itinerary")}
              className="font-['Hanken_Grotesk'] text-sm tracking-[0.15em] uppercase text-[#182119]/80 hover:text-[#182119] select-none transition-colors border-b-2 border-transparent hover:border-[#835400] pb-1"
            >
              Expeditions
            </button>
            <button
              onClick={() => scrollToSection("lodges")}
              className="font-['Hanken_Grotesk'] text-sm tracking-[0.15em] uppercase text-[#182119]/80 hover:text-[#182119] select-none transition-colors border-b-2 border-transparent hover:border-[#835400] pb-1"
            >
              Lodges
            </button>
            <button
              onClick={() => scrollToSection("ethos")}
              className="font-['Hanken_Grotesk'] text-sm tracking-[0.15em] uppercase text-[#182119]/80 hover:text-[#182119] select-none transition-colors border-b-2 border-transparent hover:border-[#835400] pb-1"
            >
              Our Ethos
            </button>
            <button
              onClick={() => scrollToSection("inclusions")}
              className="font-['Hanken_Grotesk'] text-sm tracking-[0.15em] uppercase text-[#182119]/80 hover:text-[#182119] select-none transition-colors border-b-2 border-transparent hover:border-[#835400] pb-1"
            >
              Inclusions
            </button>

            {/* Saved Trips Binder */}
            <button
              onClick={onSavedInquiriesClick}
              className="relative p-2.5 text-[#182119]/80 hover:text-[#182119] transition-colors rounded-full hover:bg-[#182119]/5 flex items-center gap-1.5 font-['Hanken_Grotesk'] text-xs uppercase tracking-wider"
              title="View my planned drafts"
            >
              <Briefcase className="w-4 h-4 text-[#835400]" />
              <span className="hidden lg:inline text-[11px] font-medium text-[#182119]/75">My Workspace</span>
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#835400] text-[#ffffff] font-['Hanken_Grotesk'] text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-sm">
                  {savedCount}
                </span>
              )}
            </button>

            {/* CTA */}
            <button
              onClick={onInquireClick}
              className="bg-[#182119] text-[#ffffff] font-['Hanken_Grotesk'] text-xs uppercase tracking-[0.15em] font-semibold px-7 py-3 transition-opacity duration-300 hover:opacity-85"
            >
              Inquire Now
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex md:hidden items-center space-x-4">
            {/* Mobile Workspace Badge */}
            <button
              onClick={onSavedInquiriesClick}
              className="relative p-2 text-[#182119]"
            >
              <Briefcase className="w-5 h-5 text-[#835400]" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#835400] text-[#ffffff] text-[8px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-bold">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-[#182119] hover:opacity-80 transition-opacity"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Backdrop & Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[70px] left-0 right-0 z-40 bg-[#fcf9f7] border-b border-[#182119]/10 shadow-lg px-6 py-8 md:hidden flex flex-col space-y-6"
          >
            <button
              onClick={() => scrollToSection("itinerary")}
              className="flex items-center space-x-3 text-left py-2 border-b border-[#182119]/5"
            >
              <Compass className="w-5 h-5 text-[#835400]" />
              <span className="font-['Hanken_Grotesk'] text-[15px] font-medium tracking-wider text-[#182119]">Expeditions Itinerary</span>
            </button>

            <button
              onClick={() => scrollToSection("lodges")}
              className="flex items-center space-x-3 text-left py-2 border-b border-[#182119]/5"
            >
              <Landmark className="w-5 h-5 text-[#835400]" />
              <span className="font-['Hanken_Grotesk'] text-[15px] font-medium tracking-wider text-[#182119]">Boutique Lodges</span>
            </button>

            <button
              onClick={() => scrollToSection("ethos")}
              className="flex items-center space-x-3 text-left py-2 border-b border-[#182119]/5"
            >
              <Scroll className="w-5 h-5 text-[#835400]" />
              <span className="font-['Hanken_Grotesk'] text-[15px] font-medium tracking-wider text-[#182119]">Our Ethos</span>
            </button>

            <button
              onClick={() => scrollToSection("inclusions")}
              className="flex items-center space-x-3 text-left py-2 border-b border-[#182119]/5"
            >
              <HelpCircle className="w-5 h-5 text-[#835400]" />
              <span className="font-['Hanken_Grotesk'] text-[15px] font-medium tracking-wider text-[#182119]">Inclusions & Exclusions</span>
            </button>

            <div className="pt-4 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onInquireClick();
                }}
                className="w-full bg-[#182119] text-[#ffffff] font-['Hanken_Grotesk'] text-center tracking-widest uppercase font-semibold py-4.5"
              >
                Inquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
