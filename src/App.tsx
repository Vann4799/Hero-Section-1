import { Button } from "@/components/ui/button";
import { FluidBackground } from "@/components/FluidBackground";

function App() {
  return (
    <div 
      className="w-screen min-h-screen flex flex-col items-center justify-center px-5 py-16 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #E4F3FF 0%, #E3F6F4 100%)"
      }}
    >
      {/* Fluid Background Animation */}
      <FluidBackground />
      {/* Hero Content Container */}
      <div className="flex flex-col items-center justify-center gap-10 max-w-lg md:max-w-3xl w-full relative z-10">
        
        {/* Heading */}
        <div className="flex flex-col items-center justify-center">
          <h1 
            className="text-5xl md:text-7xl lg:text-[88px] text-center leading-[1.15] md:leading-[1] tracking-tight"
            style={{
              fontFamily: "'Martina Plantijn', serif",
              color: "#09090B",
              letterSpacing: "-0.03em"
            }}
          >
            Design feedback
            <br />
            <span 
              className="inline-block italic opacity-50"
            >
              made
            </span>{" "}
            <span 
              className="inline-block italic opacity-50"
            >
              simple
            </span>
          </h1>
        </div>

        {/* Subheading */}
        <div className="flex flex-col items-center justify-center">
          <p 
            className="text-lg md:text-[28px] text-center leading-[1.5] tracking-tight opacity-80"
            style={{
              fontFamily: "'Saans', sans-serif",
              fontWeight: 300,
              color: "#09090B",
              letterSpacing: "-0.02em"
            }}
          >
            Inflight is the{" "}
            <span 
              className="opacity-100"
              style={{ fontWeight: 500 }}
            >
              feedback tool made for modern product teams.
            </span>{" "}
            Get quality feedback from peers and users (in hours, not days)
          </p>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col items-center justify-center">
          <Button 
            size="lg"
            className="h-12 sm:h-14 px-6 sm:px-8 text-base rounded-xl shadow-[0px_0px_0px_1px_rgba(0,0,0,0.80),0px_-1px_2px_0px_rgba(0,0,0,0.20)_inset,0px_0px_1px_0px_rgba(255,255,255,0.12)_inset,0px_6px_22px_0px_rgba(0,0,0,0.16),0px_0.751px_2.755px_0px_rgba(0,0,0,0.08)] hover:bg-primary/90 transition-colors"
            style={{
              fontFamily: "'Saans', sans-serif",
              fontWeight: 500
            }}
          >
            Get early access
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
