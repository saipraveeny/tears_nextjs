"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Snowflake, X } from "lucide-react";
import { SALE_CONFIG, isSaleActive } from "@/utils/saleConfig";

const HolidaySaleBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  const active = isSaleActive();

  useEffect(() => {
    if (!active || !SALE_CONFIG.endDate) return;

    const updateTimer = () => {
      const target = new Date(SALE_CONFIG.endDate).getTime();
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft(null);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [active]);

  if (!active || dismissed) return null;

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="holiday-sale-bar" role="region" aria-label={SALE_CONFIG.name}>
      <div className="holiday-sale-shimmer" aria-hidden="true" />
      <div className="holiday-sale-inner">
        <span className="holiday-sale-pill">
          <Sparkles size={12} />
          {SALE_CONFIG.shortLabel}
        </span>

        <span className="holiday-sale-copy">
          <Snowflake size={13} className="holiday-snowflake" />
          <strong>{SALE_CONFIG.bannerHeadline}</strong>
          <span className="holiday-sep">•</span>
          <span className="holiday-subtext">{SALE_CONFIG.bannerSubtext}</span>
        </span>

        {timeLeft && (
          <span className="holiday-sale-timer" aria-label="Sale countdown">
            {timeLeft.days > 0 ? `${timeLeft.days}d ` : ""}
            {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
          </span>
        )}

        <a href="/#products" className="holiday-sale-cta">
          Shop {SALE_CONFIG.badgeText}
        </a>

        <button
          type="button"
          className="holiday-sale-close"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss sale banner"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default HolidaySaleBanner;
