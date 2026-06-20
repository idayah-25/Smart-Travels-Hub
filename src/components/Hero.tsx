import { ChevronDown } from "lucide-react";

export default function Hero() {
  const handleScrollDown = () => {
    const itinerary = document.getElementById("itinerary");
    if (itinerary) {
      itinerary.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Ambient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#182119]/35 z-10" />
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-[10000ms] scale-105 hover:scale-100"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDjgXqie4bXEorGGKVbc4SryBuuoMelZSucWkJNMv0JvETYrYCPb_Y0iSJ_fJ7Q1pBukqCXSDlDFurwVb8hamHvwIfs5jOfkgJlkliGzD52tf2TvGWxlMg6GIcg1gw-MhzADYI-KuGzEElOtKa1wyjc6q5X-m6EgzKc07lWZIE5lzrIftuSVqydCMR2mOdbwW1BUa7bJR6KAdSGr59EtaNXp5QyUhx62KoLHPRIeuXxbZ3L0dc1Vfckg2mf-Cf5CFvf571_1HHT2Oo')`
          }}
        />
      </div>

      {/* Hero Narrative Block */}
      <div className="relative z-20 text-center px-6 max-w-4xl text-[#ffffff]">
        <h1 className="font-['Libre_Caslon_Text'] text-5xl md:text-7xl lg:text-8xl tracking-tight text-[#ffffff] mb-8 font-normal leading-tight">
          Wildness, Refined.
        </h1>
        
        <p className="font-['Libre_Caslon_Text'] text-lg md:text-xl lg:text-2xl text-[#ffffff]/90 max-w-3xl mx-auto leading-relaxed font-light">
          Transition from the boardroom to the Great Rift Valley, where the morning mist carries the scent of wild sage and the distant call of the leopard. We’ve curated a journey that balances the raw adrenaline of the hunt with the quiet luxury of silk sheets and sundowners overlooking the infinite plains.
        </p>
      </div>

      {/* Down Chevron Bounce */}
      <button 
        onClick={handleScrollDown}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 text-[#ffffff] opacity-80 hover:opacity-100 transition-opacity animate-bounce flex flex-col items-center cursor-pointer select-none"
      >
        <span className="font-['Hanken_Grotesk'] text-[10px] tracking-[0.25em] uppercase font-bold mb-1">
          Explore Itinerary
        </span>
        <ChevronDown className="w-8 h-8 text-[#ffffff]" />
      </button>
    </header>
  );
}
