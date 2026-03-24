import React, { useState } from "react";
import { SECTIONS, PRICE_TIERS } from "../../data/venueData";
import styles from "./SectionMap.module.css";

export default function SectionMap({ selectedSection, onSelectSection, filterTier }) {
  const [hoveredSection, setHoveredSection] = useState(null);

  const getSectionFill = (section) => {
    const tier = PRICE_TIERS[section.tier];
    if (selectedSection?.id === section.id) return tier.color;
    if (hoveredSection === section.id) return tier.color + "cc";
    if (filterTier && filterTier !== section.tier) return "#e2e8f0";
    return tier.color + "66";
  };

  const getSectionStroke = (section) => {
    const tier = PRICE_TIERS[section.tier];
    if (selectedSection?.id === section.id) return tier.color;
    if (filterTier && filterTier !== section.tier) return "#cbd5e1";
    return tier.color;
  };

  const hovered = hoveredSection ? SECTIONS.find((s) => s.id === hoveredSection) : null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.title}>Venue Map</h2>
        <p className={styles.subtitle}>Click a section to browse seats</p>
      </div>

      <div className={styles.mapContainer}>
        <svg
          viewBox="0 0 500 460"
          className={styles.svg}
          role="img"
          aria-label="Venue seating map"
        >
          {/* Stage */}
          <defs>
            <linearGradient id="stageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer boundary */}
          <rect x="20" y="20" width="460" height="420" rx="30" ry="30"
            fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="6 4" />

          {/* Stage platform */}
          <rect x="150" y="24" width="200" height="52" rx="8"
            fill="url(#stageGrad)" />
          <rect x="150" y="24" width="200" height="52" rx="8"
            fill="none" stroke="#64748b" strokeWidth="1.5" />
          <text x="250" y="44" textAnchor="middle" fill="#94a3b8"
            fontSize="9" fontWeight="700" letterSpacing="3" textTransform="uppercase">
            STAGE
          </text>
          <text x="250" y="57" textAnchor="middle" fill="#475569"
            fontSize="8" letterSpacing="1">
            PERFORMANCE AREA
          </text>
          {/* Stage glow lines */}
          <line x1="155" y1="70" x2="345" y2="70" stroke="#3b82f6" strokeWidth="1"
            opacity="0.4" filter="url(#glow)" />

          {/* Sections */}
          {SECTIONS.map((section) => (
            <g
              key={section.id}
              onClick={() => onSelectSection(
                selectedSection?.id === section.id ? null : section
              )}
              onMouseEnter={() => setHoveredSection(section.id)}
              onMouseLeave={() => setHoveredSection(null)}
              style={{ cursor: "pointer" }}
            >
              <path
                d={section.svgPath}
                fill={getSectionFill(section)}
                stroke={getSectionStroke(section)}
                strokeWidth={selectedSection?.id === section.id ? 2.5 : 1.5}
                className={styles.sectionPath}
                style={{ transition: "all 0.2s ease" }}
              />
              <text
                x={section.svgLabel.x}
                y={section.svgLabel.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="9"
                fontWeight="700"
                fill={selectedSection?.id === section.id ? "#fff" : "#1e293b"}
                pointerEvents="none"
                style={{ transition: "fill 0.2s" }}
              >
                {section.label}
              </text>
            </g>
          ))}

          {/* Compass arrows showing orientation */}
          <text x="250" y="450" textAnchor="middle" fontSize="9" fill="#94a3b8" fontWeight="600">
            ▲ STAGE
          </text>
        </svg>

        {/* Tooltip */}
        {hovered && (
          <div className={styles.tooltip}>
            <div className={styles.tooltipName}>{hovered.label}</div>
            <div className={styles.tooltipTier}
              style={{ color: PRICE_TIERS[hovered.tier].color }}>
              {PRICE_TIERS[hovered.tier].label} — ${PRICE_TIERS[hovered.tier].price}/seat
            </div>
            <div className={styles.tooltipSeats}>
              {hovered.rows * hovered.seatsPerRow} total seats
            </div>
          </div>
        )}
      </div>

      {selectedSection && (
        <div
          className={styles.selectionBadge}
          style={{
            background: PRICE_TIERS[selectedSection.tier].bgColor,
            borderColor: PRICE_TIERS[selectedSection.tier].borderColor,
            color: PRICE_TIERS[selectedSection.tier].textColor,
          }}
        >
          <span className={styles.badgeIcon}>📍</span>
          <span>
            <strong>{selectedSection.label}</strong> — {PRICE_TIERS[selectedSection.tier].label}{" "}
            • ${PRICE_TIERS[selectedSection.tier].price} per seat
          </span>
          <button
            className={styles.clearBtn}
            onClick={() => onSelectSection(null)}
            aria-label="Clear section"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
