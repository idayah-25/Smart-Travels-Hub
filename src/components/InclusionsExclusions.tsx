import { CheckCircle2, XCircle } from "lucide-react";
import { INCLUSIONS, EXCLUSIONS } from "../data";

export default function InclusionsExclusions() {
  return (
    <section id="inclusions" className="bg-[#f0edeb] px-6 md:px-16 py-20 md:py-24 border-t border-[#182119]/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          
          {/* Inclusions Block */}
          <div className="space-y-10">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="w-8 h-8 text-[#7E8C7E]" />
              <h3 className="font-['Libre_Caslon_Text'] text-2xl md:text-3.5xl text-[#182119] font-normal font-sans tracking-tight">
                What’s Included
              </h3>
            </div>
            
            <ul className="space-y-6">
              {INCLUSIONS.map((item, index) => (
                <li key={index} className="flex items-center gap-4 group">
                  <div className="h-px w-6 bg-[#835400] transition-all duration-300 group-hover:w-10 shrink-0" />
                  <span className="font-['Hanken_Grotesk'] text-sm md:text-[15px] text-[#444843] leading-relaxed font-sans font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Exclusions Block */}
          <div className="space-y-10">
            <div className="flex items-center gap-4">
              <XCircle className="w-8 h-8 text-[#747873]/60" />
              <h3 className="font-['Libre_Caslon_Text'] text-2xl md:text-3.5xl text-[#182119] font-normal tracking-tight">
                What’s Excluded
              </h3>
            </div>
            
            <ul className="space-y-6">
              {EXCLUSIONS.map((item, index) => (
                <li key={index} className="flex items-center gap-4 group">
                  <div className="h-px w-6 bg-[#747873]/30 transition-all duration-300 group-hover:w-10 shrink-0" />
                  <span className="font-['Hanken_Grotesk'] text-sm md:text-[15px] text-[#444843] leading-relaxed font-sans font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
