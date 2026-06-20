import { useState } from "react";
import { Lodge } from "../types";
import { LUXURY_LODGES } from "../data";
import { MapPin, Sparkles, Check } from "lucide-react";

export default function LodgesShowcase() {
  const [selectedLodge, setSelectedLodge] = useState<Lodge>(LUXURY_LODGES[0]);

  return (
    <section id="lodges" className="bg-[#fbfaee]/40 py-16 md:py-24 border-t border-[#182119]/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        
        {/* Title */}
        <div className="max-w-2xl mb-12">
          <span className="font-['Hanken_Grotesk'] text-xs tracking-[0.25em] text-[#7E8C7E] mb-2 block font-bold uppercase">
            ESTATE COLLECTION
          </span>
          <h2 className="font-['Libre_Caslon_Text'] text-3xl md:text-5xl text-[#182119] font-normal">
            Boutique Lodges & Sanctuaries
          </h2>
          <p className="font-['Hanken_Grotesk'] text-[#182119]/70 text-sm mt-3 leading-relaxed">
            Every night of your expedition is spent inside hand-selected, highly exclusive sanctuaries mimicking old-world luxury with flawless eco-integrity.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-[#182119]/10 gap-6 overflow-x-auto pb-4 mb-10 select-none scrollbar-thin">
          {LUXURY_LODGES.map((l) => (
            <button
              key={l.id}
              onClick={() => setSelectedLodge(l)}
              className={`font-['Hanken_Grotesk'] text-[13px] uppercase tracking-widest pb-2 text-left font-bold transition-all duration-300 ${
                selectedLodge.id === l.id
                  ? "text-[#835400] border-b-2 border-[#835400]"
                  : "text-[#182119]/50 hover:text-[#182119] border-b-2 border-transparent"
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>

        {/* Display Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Lodge Image and Location Tag */}
          <div className="lg:col-span-7 h-[350px] md:h-[450px] overflow-hidden relative shadow-lg bg-[#dcd9d8]">
            <img
              src={selectedLodge.image}
              alt={selectedLodge.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-1000 scale-[1.02] hover:scale-100"
            />
            <div className="absolute top-4 right-4 bg-[#182119]/90 backdrop-blur-xs text-[#ffffff] px-4 py-2 font-['Hanken_Grotesk'] text-xs tracking-wider uppercase font-semibold flex items-center gap-1.5 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#835400]" />
              {selectedLodge.location}
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#835400] text-shadow-sm" />
              <span className="font-['Hanken_Grotesk'] text-xs uppercase tracking-widest font-bold text-[#835400]">
                Private Suite Exclusivity
              </span>
            </div>

            <h3 className="font-['Libre_Caslon_Text'] text-3xl md:text-4xl text-[#182119] font-normal leading-tight">
              {selectedLodge.name}
            </h3>

            <p className="font-['Libre_Caslon_Text'] text-lg italic text-[#835400]/80">
              &ldquo;{selectedLodge.tagline}&rdquo;
            </p>

            <p className="font-['Hanken_Grotesk'] text-sm text-[#444843] leading-relaxed">
              {selectedLodge.description}
            </p>

            {/* Amenities block */}
            <div className="pt-6 border-t border-[#182119]/5 space-y-3">
              <span className="font-['Hanken_Grotesk'] text-xs font-bold text-[#182119]/50 uppercase tracking-widest block">
                Sanctuary Inclusions & Comforts
              </span>
              
              <div className="grid grid-cols-2 gap-3 pt-1">
                {selectedLodge.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#835400] shrink-0" />
                    <span className="font-['Hanken_Grotesk'] text-[13px] text-[#444843] font-medium font-sans">
                      {amenity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
