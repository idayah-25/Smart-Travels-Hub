import { useState, useEffect } from "react";
import { ItineraryDay, SavedInquiry, SwappableActivity } from "./types";
import { INITIAL_ITINERARY } from "./data";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ItinerarySection from "./components/ItinerarySection";
import LodgesShowcase from "./components/LodgesShowcase";
import InclusionsExclusions from "./components/InclusionsExclusions";
import EthosSection from "./components/EthosSection";
import Footer from "./components/Footer";
import InquiryModal from "./components/InquiryModal";
import SavedInquiriesDrawer from "./components/SavedInquiriesDrawer";
import { Sparkles, Milestone, ArrowUpRight } from "lucide-react";

export default function App() {
  // Itinerary state carrying custom swaps
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  
  // Modals / Drawer toggles
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);
  
  // Saved proposals history state
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  // Initialize data from data source and local storage
  useEffect(() => {
    // 1. Initial Standard Itinerary setup
    const defaultDays = INITIAL_ITINERARY.map((day) => ({
      ...day,
      selectedActivityId: day.swappableActivities?.[0]?.id || ""
    }));
    setItinerary(defaultDays);

    // 2. Load cached inquiries
    try {
      const stored = localStorage.getItem("savannah_elite_inquiries");
      if (stored) {
        setSavedInquiries(JSON.parse(stored));
      }
    } catch {
      // Graceful fallback if parser fails
    }
  }, []);

  // Sync state actions to local storage
  const saveInquiriesToStorage = (updatedList: SavedInquiry[]) => {
    setSavedInquiries(updatedList);
    localStorage.setItem("savannah_elite_inquiries", JSON.stringify(updatedList));
  };

  // Swapping specific day excursion
  const handleSwapActivity = (dayNum: string, activity: SwappableActivity) => {
    setItinerary((prevDays) =>
      prevDays.map((day) =>
        day.dayNumber === dayNum
          ? { ...day, selectedActivityId: activity.id }
          : day
      )
    );
  };

  // Calculating overall customized price
  const calculateTotalPrice = () => {
    const BASE_SAFARI_PRICE = 6450;
    const additionalCostSum = itinerary.reduce((sum, day) => {
      const selected = day.swappableActivities?.find(
        (act) => act.id === day.selectedActivityId
      );
      return sum + (selected?.additionalCost || 0);
    }, 0);
    return BASE_SAFARI_PRICE + additionalCostSum;
  };

  // Safe inquiry submission
  const handleInquirySubmitted = (newInq: SavedInquiry) => {
    const updated = [newInq, ...savedInquiries];
    saveInquiriesToStorage(updated);
  };

  // Deleting previously saved proposal draft
  const handleDeleteInquiry = (id: string) => {
    const filtered = savedInquiries.filter((inq) => inq.id !== id);
    saveInquiriesToStorage(filtered);
  };

  const totalPrice = calculateTotalPrice();

  return (
    <div className="min-h-screen bg-[#fcf9f7] font-['Hanken_Grotesk'] antialiased text-[#1b1c1b] selection:bg-[#835400]/25 selection:text-[#182119]">
      
      {/* Header Sticky Navigation */}
      <Header
        onInquireClick={() => setInquiryModalOpen(true)}
        onSavedInquiriesClick={() => setHistoryDrawerOpen(true)}
        savedCount={savedInquiries.length}
      />

      {/* Hero Welcome Cover */}
      <Hero />

      {/* Highlighted Banner Accent */}
      <div className="bg-[#fbfaee] border-b border-[#182119]/5 py-4 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-between text-xs font-semibold text-[#835400] tracking-wider uppercase">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4.5 h-4.5 text-[#835400] animate-pulse shrink-0" />
            <span>Interactive Bespoke Customizer Fully Active</span>
          </div>
          <button 
            onClick={() => setInquiryModalOpen(true)}
            className="flex items-center gap-1 text-[10px] text-[#182119] hover:text-[#835400] transition-colors font-sans"
          >
            Design Custom Safari Brief <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <main>
        {/* Interactive Itinerary Sections */}
        <ItinerarySection
          itinerary={itinerary}
          onSwapActivity={handleSwapActivity}
          onInquireClick={() => setInquiryModalOpen(true)}
          totalEstimatedPrice={totalPrice}
        />

        {/* Lodges Collection Tabs Grid */}
        <LodgesShowcase />

        {/* Sustainable Eco-Empowerment Ethos Bento Section */}
        <EthosSection />

        {/* Standard Inclusions & Exclusions */}
        <InclusionsExclusions />
      </main>

      {/* Footer Block */}
      <Footer />

      {/* STEPPED TRAVEL PLANNERS PROPOSAL MODAL */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        itinerary={itinerary}
        totalPrice={totalPrice}
        onInquirySubmitted={handleInquirySubmitted}
      />

      {/* PRIVATE CLIENT WORKSPACE SAVED DRAWER */}
      <SavedInquiriesDrawer
        isOpen={historyDrawerOpen}
        onClose={() => setHistoryDrawerOpen(false)}
        inquiries={savedInquiries}
        onDeleteInquiry={handleDeleteInquiry}
      />

    </div>
  );
}
