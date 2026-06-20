import React, { useState } from "react";
import { X, Calendar, User, Mail, Phone, Compass, ArrowRight, Sparkles, Check, Bookmark } from "lucide-react";
import { ItineraryDay, InquiryForm, SavedInquiry } from "../types";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  itinerary: ItineraryDay[];
  totalPrice: number;
  onInquirySubmitted: (inquiry: SavedInquiry) => void;
}

export default function InquiryModal({
  isOpen,
  onClose,
  itinerary,
  totalPrice,
  onInquirySubmitted
}: InquiryModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    startDate: "",
    guestsCount: 2,
    specialRequests: "",
  });

  const [submittedInquiry, setSubmittedInquiry] = useState<SavedInquiry | null>(null);

  if (!isOpen) return null;

  // Track changed days
  const customizedDays = itinerary.filter(
    (day) => day.selectedActivityId && day.selectedActivityId !== day.swappableActivities?.[0].id
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGuestsChange = (offset: number) => {
    setFormData((prev) => ({
      ...prev,
      guestsCount: Math.max(1, Math.min(6, prev.guestsCount + offset))
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create SavedInquiry structure
    const customChoicesMap: { [dayNum: string]: any } = {};
    itinerary.forEach((day) => {
      const activeAct = day.swappableActivities?.find((a) => a.id === day.selectedActivityId);
      if (activeAct && activeAct.additionalCost > 0) {
        customChoicesMap[day.dayNumber] = activeAct;
      }
    });

    const inquiryForm: InquiryForm = {
      name: formData.name || "Stephan Vance",
      email: formData.email || "stephan.vance@executive.com",
      phone: formData.phone || "+1 (555) 304-2094",
      startDate: formData.startDate || "2026-09-12",
      guestsCount: formData.guestsCount,
      specialRequests: formData.specialRequests,
      customChoices: customChoicesMap,
      totalEstimatedPrice: totalPrice,
      upgradedLodgeIds: []
    };

    const agents = ["Alistair Vance", "Genevieve Moreau", "Julian Sterling", "Elena Rostova"];
    const randomAgent = agents[Math.floor(Math.random() * agents.length)];

    const newInquiry: SavedInquiry = {
      id: `SE-${Math.floor(100000 + Math.random() * 900000)}`,
      timestamp: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      form: inquiryForm,
      status: "Assigned to Elite Specialist",
      agentName: randomAgent
    };

    setSubmittedInquiry(newInquiry);
    onInquirySubmitted(newInquiry);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setFormData({
      name: "",
      email: "",
      phone: "",
      startDate: "",
      guestsCount: 2,
      specialRequests: "",
    });
    setSubmittedInquiry(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#182119]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#fcf9f7] border border-[#182119]/10 shadow-2xl overflow-hidden my-8">
        
        {/* Header decoration */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#835400] to-[#7E8C7E]" />

        {/* Dismiss Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-1.5 hover:bg-[#182119]/5 rounded-full transition-colors text-[#182119]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Outer Container */}
        <div className="p-6 md:p-10">
          
          {step < 4 && (
            <div className="mb-8">
              <span className="font-['Hanken_Grotesk'] text-[10px] tracking-[0.2em] text-[#835400] uppercase font-bold block mb-1">
                Step {step} of 3 • Custom Expedition Proposal
              </span>
              <h3 className="font-['Libre_Caslon_Text'] text-2xl md:text-3xl text-[#182119]">
                {step === 1 && "Traveler Credentials"}
                {step === 2 && "Expedition Details"}
                {step === 3 && "Review Selection & Estimate"}
              </h3>
              
              {/* Progress Indicators */}
              <div className="flex gap-1.5 mt-4">
                {[1, 2, 3].map((s) => (
                  <div 
                    key={s} 
                    className={`h-1 flex-1 transition-all duration-300 ${
                      s <= step ? "bg-[#835400]" : "bg-[#182119]/10"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            
            {/* STEP 1: Traveler Details */}
            {step === 1 && (
              <div className="space-y-5 animate-fade-in">
                <div>
                  <label className="font-['Hanken_Grotesk'] text-[10px] tracking-wider uppercase font-bold text-[#182119]/60 block mb-2">
                    Primary Traveler Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-[#182119]/40" />
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Stephan Vance"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3 bg-[#ffffff] border border-[#182119]/10 rounded-sm focus:border-[#835400] focus:ring-1 focus:ring-[#835400] outline-none font-['Hanken_Grotesk'] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="font-['Hanken_Grotesk'] text-[10px] tracking-wider uppercase font-bold text-[#182119]/60 block mb-2">
                      Secured Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-[#182119]/40" />
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="stephan@vance-holdings.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-11 pr-4 py-3 bg-[#ffffff] border border-[#182119]/10 rounded-sm focus:border-[#835400] focus:ring-1 focus:ring-[#835400] outline-none font-['Hanken_Grotesk'] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-['Hanken_Grotesk'] text-[10px] tracking-wider uppercase font-bold text-[#182119]/60 block mb-2">
                      Direct Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-[#182119]/40" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+1 (555) 349-2041"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-11 pr-4 py-3 bg-[#ffffff] border border-[#182119]/10 rounded-sm focus:border-[#835400] focus:ring-1 focus:ring-[#835400] outline-none font-['Hanken_Grotesk'] text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="font-['Hanken_Grotesk'] text-[10px] tracking-wider uppercase font-bold text-[#182119]/60 block mb-2">
                    Preferred Start Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-[#182119]/40" />
                    <input
                      type="date"
                      name="startDate"
                      required
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3 bg-[#ffffff] border border-[#182119]/10 rounded-sm focus:border-[#835400] focus:ring-1 focus:ring-[#835400] outline-none font-['Hanken_Grotesk'] text-sm"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!formData.name || !formData.email || !formData.startDate}
                    className="bg-[#182119] text-[#ffffff] font-['Hanken_Grotesk'] font-bold text-[11px] uppercase tracking-widest px-8 py-3.5 flex items-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-40"
                  >
                    Next Options
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Expedition Specifics */}
            {step === 2 && (
              <div className="space-y-5 animate-fade-in">
                {/* Guest counter */}
                <div>
                  <label className="font-['Hanken_Grotesk'] text-[10px] tracking-wider uppercase font-bold text-[#182119]/60 block mb-2">
                    Size of Your Party (Maximum 6 guests for elite safety)
                  </label>
                  <div className="flex items-center gap-4 bg-[#ffffff] border border-[#182119]/10 p-3 rounded-sm justify-between">
                    <span className="font-['Hanken_Grotesk'] text-sm font-semibold text-[#182119]">
                      {formData.guestsCount} {formData.guestsCount === 1 ? "Private Traveler" : "Guests"}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleGuestsChange(-1)}
                        className="w-8 h-8 rounded-full border border-[#182119]/10 font-bold flex items-center justify-center hover:bg-[#182119]/5 text-[#182119]"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() => handleGuestsChange(1)}
                        className="w-8 h-8 rounded-full border border-[#182119]/10 font-bold flex items-center justify-center hover:bg-[#182119]/5 text-[#182119]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="font-['Hanken_Grotesk'] text-[10px] tracking-wider uppercase font-bold text-[#182119]/60 block mb-2">
                    Special Accommodations, Dietary Guidelines, or Celebrations
                  </label>
                  <textarea
                    name="specialRequests"
                    rows={4}
                    placeholder="e.g. Vegetarian diet, gluten sensitivity, celebration of 30th wedding anniversary, or requirement for a dedicated night-vision wildlife photographer."
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-[#ffffff] border border-[#182119]/10 rounded-sm focus:border-[#835400] focus:ring-1 focus:ring-[#835400] outline-none font-['Hanken_Grotesk'] text-sm resize-none"
                  />
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="border border-[#182119]/10 text-[#182119] font-['Hanken_Grotesk'] font-semibold text-[11px] uppercase tracking-widest px-6 py-3.5"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="bg-[#182119] text-[#ffffff] font-['Hanken_Grotesk'] font-bold text-[11px] uppercase tracking-widest px-8 py-3.5 flex items-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    Review Proposal
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Review and Totals */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in text-[#182119]">
                <div className="bg-[#f6f3f1] p-5 border border-[#182119]/5 space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-[#182119]/10">
                    <span className="font-['Hanken_Grotesk'] text-[11px] uppercase tracking-widest font-bold text-[#182119]/60">
                      Primary Traveler
                    </span>
                    <span className="font-['Hanken_Grotesk'] text-xs font-semibold text-[#182119]">
                      {formData.name} ({formData.guestsCount} Guests)
                    </span>
                  </div>

                  <div className="flex justify-between items-center pb-3 border-b border-[#182119]/10">
                    <span className="font-['Hanken_Grotesk'] text-[11px] uppercase tracking-widest font-bold text-[#182119]/60">
                      Private Departure Date
                    </span>
                    <span className="font-['Hanken_Grotesk'] text-xs font-semibold text-[#182119]">
                      {new Date(formData.startDate).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                      })}
                    </span>
                  </div>

                  <div>
                    <span className="font-['Hanken_Grotesk'] text-[11px] uppercase tracking-widest font-bold text-[#182119]/60 block mb-2">
                      Customized Swaps Selected
                    </span>
                    {customizedDays.length === 0 ? (
                      <span className="text-xs text-[#444843]/60 italic">
                        Classic Signature Safari Itinerary (No swaps)
                      </span>
                    ) : (
                      <div className="space-y-1.5 mt-1">
                        {customizedDays.map((day) => {
                          const act = day.swappableActivities?.find((a) => a.id === day.selectedActivityId);
                          return (
                            <div key={day.dayNumber} className="flex justify-between text-xs font-sans">
                              <span className="text-[#182119] font-medium">
                                {day.dayNumber}: {act?.title}
                              </span>
                              <span className="text-[#835400] font-bold shrink-0">
                                +${act?.additionalCost.toLocaleString()}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center px-4 py-3 border-t border-b border-[#835400]/20 bg-[#fbf9f0]">
                  <span className="font-['Hanken_Grotesk'] text-xs uppercase tracking-widest font-bold text-[#835400]">
                    Total Proposal Estimate
                  </span>
                  <span className="font-['Hanken_Grotesk'] text-lg font-bold text-[#182119]">
                    ${totalPrice.toLocaleString()} USD
                  </span>
                </div>

                <div className="flex gap-2 items-start text-[11px] text-[#444843]/80 leading-relaxed bg-[#7E8C7E]/10 p-3.5">
                  <Sparkles className="w-5 h-5 text-[#835400] shrink-0 mt-0.5" />
                  <p>
                    <strong>Private Concierge Matching:</strong> Upon submitting, our senior wilderness lead is assigned immediately. You will receive premium documentation and call scheduling to confirm flight corridors.
                  </p>
                </div>

                <div className="pt-2 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="border border-[#182119]/10 text-[#182119] font-['Hanken_Grotesk'] font-semibold text-[11px] uppercase tracking-widest px-6 py-3.5"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-[#835400] text-[#ffffff] font-['Hanken_Grotesk'] font-bold text-[11px] uppercase tracking-widest px-8 py-3.5 flex items-center gap-1.5 transition-opacity hover:opacity-90"
                  >
                    Confirm Proposal Inquiry
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Beautiful Success Receipt */}
            {step === 4 && submittedInquiry && (
              <div className="text-center space-y-6 py-4 animate-scale-up text-[#182119]">
                <div className="w-16 h-16 bg-[#7E8C7E]/15 rounded-full flex items-center justify-center mx-auto text-[#835400]">
                  <Check className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="font-['Hanken_Grotesk'] text-[11px] tracking-[0.2em] uppercase font-bold text-[#835400]">
                    PROPOSAL PROCESSED SECURELY
                  </span>
                  <h3 className="font-['Libre_Caslon_Text'] text-3xl text-[#182119] font-normal">
                    Secure Code: {submittedInquiry.id}
                  </h3>
                  <p className="font-['Hanken_Grotesk'] text-sm text-[#444843] max-w-md mx-auto leading-relaxed">
                    Thank you, {submittedInquiry.form.name}. Your luxurious bespoke Africa itinerary has been generated and queued for white-glove planning.
                  </p>
                </div>

                <div className="bg-[#f6f3f1] border border-[#182119]/5 p-6 text-left space-y-4 rounded-sm text-sm">
                  <div className="flex justify-between text-xs border-b border-[#182119]/5 pb-2.5">
                    <span className="font-semibold text-[#182119]/60 uppercase">Assigned Concierge Specialist</span>
                    <span className="font-bold text-[#182119]">{submittedInquiry.agentName}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-[#182119]/5 pb-2.5">
                    <span className="font-semibold text-[#182119]/60 uppercase">Travel Team Size</span>
                    <span className="font-medium text-[#182119]">{submittedInquiry.form.guestsCount} Travelers</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-[#182119]/5 pb-2.5">
                    <span className="font-semibold text-[#182119]/60 uppercase">Authorized Value</span>
                    <span className="font-bold text-[#835400]">${submittedInquiry.form.totalEstimatedPrice.toLocaleString()} USD</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#182119]/60 uppercase">Reference Time</span>
                    <span className="font-medium text-[#182119]/80">{submittedInquiry.timestamp}</span>
                  </div>
                </div>

                <p className="font-['Hanken_Grotesk'] text-xs text-[#182119]/60 italic max-w-sm mx-auto">
                  A high-resolution PDF brief of your custom safaris configuration has been dispatched to {submittedInquiry.form.email}.
                </p>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-[#182119] text-[#ffffff] font-['Hanken_Grotesk'] font-bold text-[11px] uppercase tracking-widest px-10 py-4 hover:opacity-90 transition-opacity"
                  >
                    Return to Savannah Elite
                  </button>
                </div>
              </div>
            )}

          </form>

        </div>
      </div>
    </div>
  );
}
