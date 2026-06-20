import { ItineraryDay, SwappableActivity } from "../types";
import { motion } from "motion/react";
import { Calendar, Users, Flame, CircleDollarSign, Compass, CheckCircle2, RefreshCw } from "lucide-react";

interface ItinerarySectionProps {
  itinerary: ItineraryDay[];
  onSwapActivity: (dayNum: string, activity: SwappableActivity) => void;
  onInquireClick: () => void;
  totalEstimatedPrice: number;
}

export default function ItinerarySection({
  itinerary,
  onSwapActivity,
  onInquireClick,
  totalEstimatedPrice
}: ItinerarySectionProps) {
  return (
    <section id="itinerary" className="bg-[#fcf9f7] scroll-mt-20 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Itinerary Days */}
          <div className="lg:col-span-8 space-y-20 md:space-y-28">
            <div className="mb-8">
              <span className="font-['Hanken_Grotesk'] text-xs tracking-[0.25em] text-[#7E8C7E] mb-2 block font-bold uppercase">
                THE CUSTOMIZABLE JOURNEY
              </span>
              <h2 className="font-['Libre_Caslon_Text'] text-3xl md:text-5xl text-[#182119] leading-tight font-normal">
                Day-by-Day Itinerary
              </h2>
              <p className="font-['Hanken_Grotesk'] text-[#182119]/70 text-sm mt-3 max-w-xl leading-relaxed">
                Our signature itinerary represents the pinnacle of wilderness immersion. You may interactively tailor each day below by swapping standard excursions with our ultra-private elite experiences.
              </p>
            </div>

            {/* Days Loop */}
            {itinerary.map((day, dIdx) => {
              const activeActivity = day.swappableActivities?.find(
                (act) => act.id === day.selectedActivityId
              ) || day.swappableActivities?.[0];

              const currentTitle = activeActivity ? activeActivity.title : day.title;
              const currentDesc = activeActivity ? activeActivity.description : day.description;
              const currentStandout = activeActivity ? activeActivity.standoutMoment : day.standoutMoment;

              const isCustomized = activeActivity && activeActivity.id !== day.swappableActivities?.[0].id;

              return (
                <div key={day.dayNumber} className="group relative">
                  {/* Subtle decorative dot-line connecting the elements */}
                  {dIdx < itinerary.length - 1 && (
                    <div className="absolute left-6 md:left-[16.6%] bottom-0 top-full w-0.5 bg-gradient-to-b from-[#835400]/20 to-transparent my-10 hidden md:block" />
                  )}

                  {/* Even/Odd reversing items */}
                  <div className={`flex flex-col md:flex-row${dIdx % 2 === 1 ? '-reverse' : ''} gap-8 items-start`}>
                    
                    {/* Visual 4:5 Container with Hotlink */}
                    <div className="w-full md:w-1/3 aspect-[4/5] overflow-hidden relative shadow-md bg-[#dcd9d8]">
                      <img
                        src={day.image}
                        alt={day.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      
                      {isCustomized && (
                        <span className="absolute top-4 left-4 bg-[#835400] text-white text-[10px] font-['Hanken_Grotesk'] tracking-wider uppercase font-semibold px-2.5 py-1 z-10 flex items-center gap-1 shadow-sm">
                          <CheckCircle2 className="w-3 h-3 text-white" />
                          Tailored
                        </span>
                      )}
                    </div>

                    {/* Content Block */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="font-['Hanken_Grotesk'] text-[13px] tracking-widest text-[#835400] font-bold">
                          {day.dayNumber}
                        </span>
                        {isCustomized && (
                          <span className="text-[11px] font-['Hanken_Grotesk'] text-[#835400] italic font-medium">
                            *Custom upgrade
                          </span>
                        )}
                      </div>

                      <h3 className="font-['Libre_Caslon_Text'] text-2xl md:text-3xl text-[#182119] font-normal leading-snug">
                        {currentTitle}
                      </h3>

                      <p className="font-['Hanken_Grotesk'] text-[15px] text-[#444843] leading-relaxed">
                        {currentDesc}
                      </p>

                      {/* Standout Moment Callout Block */}
                      <div className="border-l-2 border-[#ffbd62]/80 bg-[#f6f3f1] pl-5 pr-4 py-3.5 mt-5">
                        <span className="font-['Hanken_Grotesk'] text-[10px] font-bold text-[#835400] block mb-1 uppercase tracking-wider">
                          Standout Moment
                        </span>
                        <p className="font-['Libre_Caslon_Text'] italic text-[16px] text-[#9e9c98] leading-relaxed">
                          &ldquo;{currentStandout}&rdquo;
                        </p>
                      </div>

                      {/* Excursion Customizer Segment */}
                      {day.swappableActivities && day.swappableActivities.length > 1 && (
                        <div className="mt-6 pt-5 border-t border-[#182119]/5">
                          <span className="text-[11px] font-['Hanken_Grotesk'] uppercase tracking-wider font-bold text-[#182119]/50 block mb-2.5">
                            Tailor this Experience
                          </span>
                          <div className="flex flex-col gap-2">
                            {day.swappableActivities.map((act) => {
                              const isSelected = activeActivity?.id === act.id;
                              return (
                                <button
                                  key={act.id}
                                  onClick={() => onSwapActivity(day.dayNumber, act)}
                                  className={`flex items-start justify-between text-left p-2.5 border transition-all duration-300 ${
                                    isSelected
                                      ? "bg-[#182119] border-[#182119] text-[#ffffff]"
                                      : "bg-[#ffffff] border-[#182119]/10 hover:border-[#835400]/40 text-[#182119]"
                                  }`}
                                >
                                  <div>
                                    <span className="font-['Hanken_Grotesk'] text-xs font-semibold block">
                                      {act.title}
                                    </span>
                                    <span className={`font-['Hanken_Grotesk'] text-[11px] block mt-0.5 max-w-lg ${
                                      isSelected ? "text-[#ffffff]/75" : "text-[#444843]/75"
                                    }`}>
                                      {act.description.slice(0, 85)}...
                                    </span>
                                  </div>
                                  <div className="text-right flex flex-col items-end shrink-0 pl-3">
                                    <span className={`font-['Hanken_Grotesk'] text-xs font-bold ${
                                      isSelected ? "text-white" : "text-[#182119]"
                                    }`}>
                                      {act.additionalCost === 0 ? "Included" : `+$${act.additionalCost.toLocaleString()}`}
                                    </span>
                                    {isSelected && (
                                      <span className="text-[9px] bg-[#835400] text-[#ffffff] px-1.5 py-0.5 uppercase tracking-wide font-bold mt-1">
                                        Selected
                                      </span>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Safari Summary Panel */}
          <aside className="lg:col-span-4 lg:pl-4">
            <div className="sticky top-28 space-y-8">
              
              {/* Quick Facts Card */}
              <div className="bg-[#f6f3f1] p-8 border border-[#1A1A1A]/5 shadow-xs">
                <h4 className="font-['Hanken_Grotesk'] text-xs tracking-[0.2em] text-[#182119] font-bold border-b border-[#747873]/20 pb-4 mb-6">
                  QUICK FACTS
                </h4>
                
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <Calendar className="w-5 h-5 text-[#7E8C7E] mt-0.5" />
                    <div>
                      <span className="font-['Hanken_Grotesk'] text-[10px] tracking-wider text-[#444843] uppercase block font-semibold">
                        Duration
                      </span>
                      <span className="font-['Hanken_Grotesk'] text-sm font-semibold text-[#182119]">
                        5 Days / 4 Nights
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <Users className="w-5 h-5 text-[#7E8C7E] mt-0.5" />
                    <div>
                      <span className="font-['Hanken_Grotesk'] text-[10px] tracking-wider text-[#444843] uppercase block font-semibold">
                        Group Size
                      </span>
                      <span className="font-['Hanken_Grotesk'] text-sm font-semibold text-[#182119]">
                        Maximum 6 Guests
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <Flame className="w-5 h-5 text-[#7E8C7E] mt-0.5" />
                    <div>
                      <span className="font-['Hanken_Grotesk'] text-[10px] tracking-wider text-[#444843] uppercase block font-semibold">
                        Activity Level
                      </span>
                      <span className="font-['Hanken_Grotesk'] text-sm font-semibold text-[#182119]">
                        Moderate / Adaptive
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <CircleDollarSign className="w-5 h-5 text-[#7E8C7E] mt-0.5" />
                    <div>
                      <span className="font-['Hanken_Grotesk'] text-[10px] tracking-wider text-[#444843] uppercase block font-semibold">
                        Estimated Custom Price
                      </span>
                      <motion.span 
                        key={totalEstimatedPrice}
                        initial={{ scale: 0.95, opacity: 0.8 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="font-['Hanken_Grotesk'] text-lg font-bold text-[#182119] block"
                      >
                        Starting at ${totalEstimatedPrice.toLocaleString()} / person
                      </motion.span>
                      <span className="text-[10px] text-[#444843]/60 italic block mt-0.5">
                        *Reflects custom itinerary switches
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Immersive CTA Box */}
              <div className="bg-[#182119] p-8 text-[#ffffff] shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#835400]/10 rounded-full blur-2xl -mr-6 -mt-6" />
                
                <h4 className="font-['Libre_Caslon_Text'] text-2xl text-[#ffffff] mb-3 font-normal">
                  Begin Your Journey
                </h4>
                
                <p className="font-['Hanken_Grotesk'] text-[13px] text-[#ffffff]/70 mb-8 leading-relaxed">
                  Spaces for this exclusive private expedition are highly limited. Secure your place on the majestic pulse of the savanna.
                </p>

                <button 
                  onClick={onInquireClick}
                  className="w-full bg-[#835400] text-[#ffffff] font-['Hanken_Grotesk'] text-[12px] uppercase font-bold py-4 tracking-[0.2em] shadow-sm transition-all duration-300 hover:bg-[#ffbd62] hover:text-[#182119]"
                >
                  Inquire Now
                </button>
              </div>

              {/* Offset Carbon Badge */}
              <div className="text-center p-6 border border-dashed border-[#747873]/30">
                <p className="font-['Hanken_Grotesk'] text-[11px] tracking-widest text-[#444843] uppercase italic">
                  All expeditions climate carbon-offset by Savannah Elite
                </p>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}
