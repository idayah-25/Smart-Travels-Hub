import { Compass, Leaf, Landmark } from "lucide-react";

export default function EthosSection() {
  return (
    <section id="ethos" className="bg-[#182119] text-[#ffffff] px-6 md:px-16 py-20 md:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="max-w-2xl mb-16">
          <span className="font-['Hanken_Grotesk'] text-xs tracking-[0.25em] text-[#7E8C7E] mb-2 block font-bold uppercase">
            OUR SUSTAINABLE ETHOS
          </span>
          <h2 className="font-['Libre_Caslon_Text'] text-3xl md:text-5xl text-[#ffffff] font-normal leading-tight">
            Preserving is the True Luxury
          </h2>
          <p className="font-['Hanken_Grotesk'] text-[#ffffff]/75 text-sm mt-3 leading-relaxed">
            True refinement cannot exist without a deep sense of responsibility. We operate in active partnership with communities and rangers to ensure the wild remains wild, indefinitely.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-[#ffffff]">
          
          <div className="p-8 bg-[#fbfaee]/5 border border-white/5 space-y-4 hover:border-[#835400]/40 transition-colors">
            <span className="text-[11px] font-['Hanken_Grotesk'] tracking-widest text-[#835400] font-bold block uppercase">
              01 / Anti-Poaching Guard
            </span>
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-[#835400]" />
              <h3 className="font-['Libre_Caslon_Text'] text-lg md:text-xl text-[#ffffff]">
                Safeguarding endangered rhinos
              </h3>
            </div>
            <p className="font-['Hanken_Grotesk'] text-xs text-[#ffffff]/70 leading-relaxed font-sans font-medium">
              We directly fund daily anti-poaching patrols and infrared drone monitoring in our partnered conservation corridors, maintaining a direct line of safety.
            </p>
          </div>

          <div className="p-8 bg-[#fbfaee]/5 border border-white/5 space-y-4 hover:border-[#835400]/40 transition-colors">
            <span className="text-[11px] font-['Hanken_Grotesk'] tracking-widest text-[#835400] font-bold block uppercase">
              02 / Absolute Carbon Offset
            </span>
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-[#835400]" />
              <h3 className="font-['Libre_Caslon_Text'] text-lg md:text-xl text-[#ffffff]">
                Double carbon-negative footprints
              </h3>
            </div>
            <p className="font-['Hanken_Grotesk'] text-xs text-[#ffffff]/70 leading-relaxed font-sans font-medium">
              Every detail—including private aviation fuel, generator usage, and culinary sourcing is tracked and offset by 200% via gold-standard certified forestry projects.
            </p>
          </div>

          <div className="p-8 bg-[#fbfaee]/5 border border-white/5 space-y-4 hover:border-[#835400]/40 transition-colors">
            <span className="text-[11px] font-['Hanken_Grotesk'] tracking-widest text-[#835400] font-bold block uppercase">
              03 / Sovereignty & Exchange
            </span>
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#835400]" />
              <h3 className="font-['Libre_Caslon_Text'] text-lg md:text-xl text-[#ffffff]">
                Empowering the first guardians
              </h3>
            </div>
            <p className="font-['Hanken_Grotesk'] text-xs text-[#ffffff]/70 leading-relaxed font-sans font-medium">
              Our cultural connections are built on terms of respect and economic sovereignty, with 70% of land fees returning directly to indigenous trust councils.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
