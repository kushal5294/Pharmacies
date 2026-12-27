import type { CSSProperties, ReactNode } from "react";

interface MarqueeItem {
  key: string;
  content: ReactNode;
}

interface MarqueeProps {
  items: MarqueeItem[];
  duration: string;
  className?: string;
  ariaLabel?: string;
  minimumItemsPerTrack?: number;
}

export const Marquee = ({
  items,
  duration,
  className = "",
  ariaLabel,
  minimumItemsPerTrack = 12,
}: MarqueeProps) => {
  const minimumTrackItems = Math.max(items.length, minimumItemsPerTrack);
  const trackItemCount =
    Math.ceil(minimumTrackItems / items.length) * items.length;
  const trackItems = Array.from(
    { length: trackItemCount },
    (_, index) => items[index % items.length],
  );

  const renderTrack = (copy: "primary" | "duplicate") => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={copy === "duplicate" ? true : undefined}
    >
      {trackItems.map((item, index) => (
        <span key={`${copy}-${item.key}-${index}`} className="inline-flex shrink-0 items-center">
          {item.content}
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden ${className}`} aria-label={ariaLabel}>
      <div
        className="marquee-track inline-flex w-max"
        style={{ "--marquee-duration": duration } as CSSProperties}
        aria-hidden={ariaLabel ? undefined : true}
      >
        {renderTrack("primary")}
        {renderTrack("duplicate")}
      </div>
    </div>
  );
};
