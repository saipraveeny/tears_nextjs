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
          <span>{SALE_CONFIG.bannerSubtext}</span>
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

      <style jsx>{`
        .holiday-sale-bar {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: linear-gradient(
            90deg,
            #120406 0%,
            #3b0a12 28%,
            #5c0f1b 50%,
            #3b0a12 72%,
            #120406 100%
          );
          border-bottom: 1px solid rgba(245, 208, 128, 0.35);
          color: #fff8eb;
          font-size: 12px;
          letter-spacing: 0.06em;
          z-index: 1001;
        }
        .holiday-sale-shimmer {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 25%,
            rgba(255, 223, 148, 0.14) 50%,
            transparent 75%
          );
          background-size: 220% 100%;
          animation: holidayShimmer 5s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes holidayShimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
        .holiday-sale-inner {
          position: relative;
          max-width: 1280px;
          margin: 0 auto;
          padding: 8px 36px 8px 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        .holiday-sale-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 10px;
          border-radius: 999px;
          background: linear-gradient(135deg, #f5d080 0%, #d4a13e 100%);
          color: #160905;
          font-weight: 800;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .holiday-sale-copy {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 12px;
          color: #fef3dc;
        }
        .holiday-sale-copy strong {
          color: #f8dfa0;
          font-weight: 800;
          letter-spacing: 0.08em;
        }
        .holiday-sep {
          opacity: 0.5;
        }
        .holiday-sale-timer {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 6px;
          background: rgba(0, 0, 0, 0.45);
          border: 1px solid rgba(245, 208, 128, 0.35);
          color: #f8dfa0;
        }
        .holiday-sale-cta {
          padding: 3px 11px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(248, 223, 160, 0.5);
          color: #fff;
          font-weight: 700;
          font-size: 11px;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .holiday-sale-cta:hover {
          background: #f5d080;
          color: #160905;
        }
        .holiday-sale-close {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          color: rgba(255, 248, 235, 0.65);
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .holiday-sale-close:hover {
          color: #fff;
        }
        @media (max-width: 768px) {
          .holiday-sale-inner {
            padding: 7px 32px 7px 12px;
            gap: 6px;
          }
          .holiday-sale-pill,
          .holiday-sale-timer,
          .holiday-sep {
            display: none;
          }
          .holiday-sale-copy {
            font-size: 11px;
            text-align: center;
          }
          .holiday-sale-copy span:last-child {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default HolidaySaleBanner;
