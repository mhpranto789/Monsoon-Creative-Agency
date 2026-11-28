import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SERVICES_DATA } from "./Services";

interface CreativeBurstProps {
  onSelectServiceCard?: (serviceId: string) => void;
}

interface FlightLaneConfig {
  txMid: string;
  tyMid: string;
  txEnd: string;
  tyEnd: string;
  delay: string;
}

const SERVICE_FLIGHT_CONFIG: Record<string, FlightLaneConfig> = {
  "content-creation": {
    txMid: "-68px",
    tyMid: "-132px",
    txEnd: "-112px",
    tyEnd: "-256px",
    delay: "-0.4s",
  },
  "video-production": {
    txMid: "56px",
    tyMid: "-148px",
    txEnd: "92px",
    tyEnd: "-282px",
    delay: "-2.2s",
  },
  "graphic-design": {
    txMid: "-96px",
    tyMid: "-92px",
    txEnd: "-144px",
    tyEnd: "-192px",
    delay: "-4.0s",
  },
  "branding-logo-design": {
    txMid: "-14px",
    tyMid: "-162px",
    txEnd: "-26px",
    tyEnd: "-302px",
    delay: "-5.8s",
  },
  "web-design-development": {
    txMid: "88px",
    tyMid: "-98px",
    txEnd: "128px",
    tyEnd: "-206px",
    delay: "-7.6s",
  },
  "social-media-marketing": {
    txMid: "18px",
    tyMid: "-118px",
    txEnd: "36px",
    tyEnd: "-242px",
    delay: "-9.4s",
  },
};

const AMBIENT_SPARKS = [
  { id: "s1", left: "44%", top: "54%", sx: "-80px", sy: "-220px", delay: "0s", color: "#e83e27" },
  { id: "s2", left: "52%", top: "51%", sx: "65px", sy: "-245px", delay: "-1.1s", color: "#f97316" },
  { id: "s3", left: "48%", top: "53%", sx: "-25px", sy: "-265px", delay: "-2.4s", color: "#ffffff" },
  { id: "s4", left: "57%", top: "55%", sx: "110px", sy: "-190px", delay: "-3.3s", color: "#e83e27" },
  { id: "s5", left: "41%", top: "56%", sx: "-115px", sy: "-180px", delay: "-4.2s", color: "#f59e0b" },
  { id: "s6", left: "50%", top: "52%", sx: "28px", sy: "-270px", delay: "-5.0s", color: "#ffffff" },
];

export default function CreativeBurst({
  onSelectServiceCard,
}: CreativeBurstProps) {
  const prefersReducedMotion = useReducedMotion();
  const [brainImgFailed, setBrainImgFailed] = useState(false);

  const handleBrainKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectServiceCard?.(SERVICES_DATA[0].id);
    }
  };

  return (
    <div className="brain-flight-stage relative w-full max-w-[540px] lg:max-w-[600px] min-h-[480px] sm:min-h-[580px] lg:min-h-[660px] flex flex-col items-center justify-end select-none">
      {/* Ambient Depth Glow behind Brain */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_65%,rgba(232,62,39,0.14),transparent_62%)] blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Composition Frame */}
      <div className="relative w-full h-[480px] sm:h-[580px] lg:h-[660px]">
        {/* Subtle Ambient Energy Sparks (purely decorative) */}
        <div
          className="absolute inset-0 pointer-events-none z-10 overflow-visible"
          aria-hidden="true"
        >
          {AMBIENT_SPARKS.map((spark) => (
            <span
              key={spark.id}
              className="brain-spark-particle absolute w-1.5 h-1.5 rounded-full"
              style={
                {
                  left: spark.left,
                  top: spark.top,
                  backgroundColor: spark.color,
                  boxShadow: `0 0 10px ${spark.color}`,
                  animationDelay: spark.delay,
                  "--spark-x": spark.sx,
                  "--spark-y": spark.sy,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Interactive Core Services Flying Out of the Brain */}
        <nav
          aria-label="Core Services Quick Launch"
          className="brain-flight-reduced-grid absolute inset-0 z-20 pointer-events-none"
        >
          {SERVICES_DATA.map((service) => {
            const cfg = SERVICE_FLIGHT_CONFIG[service.id] ?? {
              txMid: "0px",
              tyMid: "-140px",
              txEnd: "0px",
              tyEnd: "-260px",
              delay: "0s",
            };

            return (
              <button
                key={service.id}
                type="button"
                id={`brain-service-btn-${service.id}`}
                onClick={() => onSelectServiceCard?.(service.id)}
                aria-label={`Jump to ${service.number} ${service.title}`}
                style={
                  {
                    left: "50%",
                    top: "52%",
                    animationDelay: cfg.delay,
                    "--tx-mid": cfg.txMid,
                    "--ty-mid": cfg.tyMid,
                    "--tx-end": cfg.txEnd,
                    "--ty-end": cfg.tyEnd,
                  } as CSSProperties
                }
                className="brain-service-flight pointer-events-auto group absolute inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md bg-[#0B0C10]/90 backdrop-blur-md border border-white/15 hover:border-[#e83e27] focus-visible:border-[#e83e27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e83e27]/80 text-white shadow-[0_8px_22px_rgba(0,0,0,0.5)] hover:shadow-[0_10px_26px_rgba(232,62,39,0.28)] transition-[border-color,box-shadow,background-color] duration-150 cursor-pointer whitespace-nowrap"
              >
                <span className="font-mono text-[9px] font-bold text-[#e83e27] tabular-nums shrink-0">
                  {service.number}
                </span>
                <span className="font-display text-[10px] sm:text-[11px] font-semibold tracking-tight text-gray-100 group-hover:text-white whitespace-nowrap">
                  {service.title}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Colorful Human Brain Vector Base */}
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Explore Alt DOT Creative Services"
          onKeyDown={handleBrainKeyDown}
          className="absolute left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4 w-[290px] h-[265px] sm:w-[390px] sm:h-[355px] lg:w-[465px] lg:h-[420px] z-10 cursor-pointer origin-bottom rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e83e27]"
          whileHover={
            prefersReducedMotion
              ? undefined
              : {
                  scale: 1.04,
                  y: -6,
                  rotate: 1.5,
                }
          }
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          onClick={() => onSelectServiceCard?.(SERVICES_DATA[0].id)}
        >
          {brainImgFailed ? (
            <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(232,62,39,0.28),rgba(14,15,18,0.85)_68%)] border border-white/10 flex flex-col items-center justify-center text-center p-8">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#e83e27] font-bold">
                Alt DOT Studio
              </span>
              <span className="font-display text-2xl font-black text-white mt-2">
                6 Core Pillars
              </span>
            </div>
          ) : (
            <motion.img
              src="https://lh3.googleusercontent.com/d/1Mrc0IVEDVeYsh7w8THAYnKE4nBiD5QlF"
              alt="Alt DOT Creative Brain Illustration launching our 6 core services"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const img = e.currentTarget;
                const fallback =
                  "https://drive.google.com/thumbnail?id=1Mrc0IVEDVeYsh7w8THAYnKE4nBiD5QlF&sz=w1000";
                if (img.src !== fallback) {
                  img.src = fallback;
                } else {
                  setBrainImgFailed(true);
                }
              }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -14, 0],
                      rotate: [-5, 5, -5],
                    }
              }
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ willChange: prefersReducedMotion ? "auto" : "transform" }}
              className="w-full h-full object-contain transition-all duration-500 filter drop-shadow-[0_12px_40px_rgba(255,43,94,0.35)] hover:drop-shadow-[0_20px_60px_rgba(255,43,94,0.68)] hover:brightness-110"
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
