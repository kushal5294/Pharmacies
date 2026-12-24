import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { pharmacy } from "../../config/pharmacies";

export const BrightonAnimatedLogo = () => {
  const [mounted, setMounted] = useState(false);
  const [phaseMap] = useState(() => {
    const groups: Record<number, number> = {
      1: 0,
      9: 0,
      2: 0.4,
      8: 0.4,
      3: 0.8,
      7: 0.8,
      4: 1.2,
      6: 1.2,
      5: 1.6,
    };
    return groups;
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const outerRadius = 33;
  const bounceRange = 2;
  const innerRadius = outerRadius - bounceRange;
  const startAngle = 135;
  const endAngle = 225;
  const totalAngle = 360 - (endAngle - startAngle);
  const numPills = 9;
  const angleStep = totalAngle / (numPills - 1);

  const pillPositions = Array.from({ length: numPills }, (_, i) => {
    let angle = startAngle + angleStep * i;
    if (angle >= 360) angle -= 360;

    return {
      angle,
      id: i + 1,
      animationPhase: phaseMap[i + 1],
    };
  });

  return (
    <div
      className="flex items-end w-52 sm:w-72 lg:w-[22rem]"
      style={{
        contain: "layout",
        width:
          pharmacy.id === "southland"
            ? "clamp(13rem, 34vw, 22rem)"
            : undefined,
      }}
    >
      <style>{`
        @keyframes brighton-pill-bounce {
          0%, 100% {
            transform: translate(
              calc(-50% + var(--pill-outer-x)),
              calc(-50% + var(--pill-outer-y))
            );
          }
          50% {
            transform: translate(
              calc(-50% + var(--pill-inner-x)),
              calc(-50% + var(--pill-inner-y))
            );
          }
        }
      `}</style>
      <div className="relative" style={{ width: "40%", aspectRatio: "1/1" }}>
        {pillPositions.map(({ angle, id, animationPhase }) => {
          const r = (angle * Math.PI) / 180;
          const xOuter = Math.cos(r) * outerRadius;
          const yOuter = Math.sin(r) * outerRadius;
          const xInner = Math.cos(r) * innerRadius;
          const yInner = Math.sin(r) * innerRadius;
          const gradient = "linear-gradient(90deg, #1e3a5f 50%, #e63946 50%)";

          return (
            <div
              key={id}
              className="absolute"
              style={
                {
                  left: "50%",
                  top: "50%",
                  width: "100%",
                  height: "100%",
                  animation: mounted
                    ? "brighton-pill-bounce 1.25s ease-in-out infinite"
                    : "none",
                  animationDelay: `-${animationPhase}s`,
                  animationFillMode: "both",
                  willChange: "transform",
                  "--pill-outer-x": `${xOuter}%`,
                  "--pill-outer-y": `${yOuter}%`,
                  "--pill-inner-x": `${xInner}%`,
                  "--pill-inner-y": `${yInner}%`,
                } as CSSProperties
              }
            >
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: "20%",
                  height: "10%",
                  borderRadius: "10px",
                  background: gradient,
                  transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                }}
              />
            </div>
          );
        })}

        <div
          className="absolute flex items-center justify-center"
          style={{
            left: "52%",
            top: "65%",
            transform: "translate(-50%, -50%)",
            width: "55%",
            height: "55%",
            zIndex: 10,
          }}
        >
          <img
            src={pharmacy.animatedCenterPath}
            alt={`${pharmacy.name} emblem`}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div
        role="img"
        aria-label={pharmacy.name}
        className="flex min-w-0 flex-1 items-center justify-start -ml-1"
      >
        <img
          src={pharmacy.animatedTextPath}
          alt=""
          className="block h-auto w-full object-contain object-left"
          style={{
            maxHeight:
              pharmacy.id === "wayne"
                ? "4.5rem"
                : pharmacy.id === "southland"
                  ? "5rem"
                  : "12rem",
            transform:
              pharmacy.id === "wayne"
                ? "translateY(-5px)" // up
                : pharmacy.id === "southland"
                  ? "scale(1.15) translateY(-8px)" // larger and slightly up
                  : "translateY(0)",
            transformOrigin: "left center",
          }}
        />
      </div>
    </div>
  );
};

export default BrightonAnimatedLogo;
