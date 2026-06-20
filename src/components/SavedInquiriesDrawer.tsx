import { SavedInquiry } from "../types";
import { X, Trophy, Tag, Sparkles, Trash2, ShieldAlert } from "lucide-react";

interface SavedInquiriesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  inquiries: SavedInquiry[];
  onDeleteInquiry: (id: string) => void;
}

export default function SavedInquiriesDrawer({
  isOpen,
  onClose,
  inquiries,
  onDeleteInquiry
}: SavedInquiriesDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#182119]/70 backdrop-blur-xs">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#fcf9f7] h-full shadow-2xl flex flex-col border-l border-[#182119]/10">
        
        {/* Banner */}
        <div className="p-6 border-b border-[#182119]/10 flex justify-between items-center bg-[#f6f3f1]">
          <div>
            <span className="font-['Hanken_Grotesk'] text-[10px] tracking-widest text-[#835400] font-bold block mb-0.5 uppercase">
              Bespoke Planner Workspace
            </span>
            <h3 className="font-['Libre_Caslon_Text'] text-xl text-[#182119]">
              My Private Proposals
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#182119]/5 transition-colors text-[#182119]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Saved List Inner */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {inquiries.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <Trophy className="w-12 h-12 text-[#182119]/25 mx-auto" />
              <p className="font-['Libre_Caslon_Text'] text-lg text-[#182119]/70 italic">
                No active proposals found.
              </p>
              <p className="font-['Hanken_Grotesk'] text-xs text-[#444843]/60 max-w-xs mx-auto leading-relaxed">
                Configure your day-by-day customized safari on the landing dashboard and select "Inquire Now" to generate an elite proposal draft.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex gap-2 items-center bg-[#7E8C7E]/10 p-3 mb-6 text-xs text-[#444843]">
                <Sparkles className="w-4 h-4 text-[#835400] shrink-0" />
                <span>Below are your bespoke safari configurations linked to this device’s local environment.</span>
              </div>

              {inquiries.map((inq) => {
                const choicesArray = Object.values(inq.form.customChoices).filter(Boolean);

                return (
                  <div
                    key={inq.id}
                    className="p-5 bg-white border border-[#182119]/15 shadow-xs relative hover:border-[#835400]/40 transition-colors"
                  >
                    {/* Upper Metadata */}
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="font-['Hanken_Grotesk'] text-xs font-bold text-[#182119]">
                          ID: {inq.id}
                        </span>
                        <span className="text-[10px] text-[#444843]/60 block mt-0.5">
                          Created {inq.timestamp}
                        </span>
                      </div>
                      <button
                        onClick={() => onDeleteInquiry(inq.id)}
                        className="text-[#182119]/40 hover:text-[#ba1a1a] transition-colors p-1"
                        title="Delete proposal"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Specifications */}
                    <div className="space-y-2 text-xs text-[#444843] border-t border-[#182119]/5 pt-3">
                      <p>
                        <strong>Traveler:</strong> {inq.form.name} ({inq.form.guestsCount} {inq.form.guestsCount === 1 ? "Traveler" : "Travelers"})
                      </p>
                      
                      <p>
                        <strong>Preferred Departure:</strong> {inq.form.startDate}
                      </p>

                      <p>
                        <strong>Tailored Swaps:</strong> {choicesArray.length} Selected
                      </p>

                      <p className="text-sm font-semibold text-[#182119] pt-1">
                        Total Value: <span className="text-[#835400]">${inq.form.totalEstimatedPrice.toLocaleString()} USD</span>
                      </p>
                    </div>

                    {/* Status badge with designated agent */}
                    <div className="mt-4 bg-[#fbf9f0] p-2.5 flex items-center justify-between text-[11px] border border-[#ffbd62]/30">
                      <div>
                        <span className="text-xs bg-[#835400]/10 text-[#835400] font-bold px-1.5 py-0.5 rounded-xs uppercase tracking-wider block w-max mb-1">
                          {inq.status}
                        </span>
                        <span className="text-[#444843] font-sans font-medium text-[10px]">
                          Specialist: <strong>{inq.agentName || "Alistair Vance"}</strong>
                        </span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info lock */}
        <div className="p-6 bg-[#f6f3f1] border-t border-[#182119]/10 text-center text-xs text-[#444843]/60 space-y-1">
          <p>© Savannah Elite Private Security Protocols.</p>
          <p>For instant secure communications, ring our lounge desk.</p>
        </div>

      </div>
    </div>
  );
}
