import React, { useState, useRef, useMemo } from "react";
import { useMission } from "../../context/MissionContext";
import { MapHUD } from "./MapHUD";
import { MapLegend } from "./MapLegend";
import { TimelineControl } from "./TimelineControl";

export function PolarMap({ fullScreen = false }: { fullScreen?: boolean }) {
  const {
    routes,
    selectedRouteId,
    setSelectedRouteId,
    recommendedRoute,
    vessel,
    icebergs,
    selectedIceberg,
    setSelectedIceberg,
    stations,
    layers,
    is3DMapMode,
    rerouteState,
    timelineHour,
  } = useMission();

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredEntity, setHoveredEntity] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleZoomIn = () => setZoom((z) => Math.min(2.8, z + 0.25));
  const handleZoomOut = () => setZoom((z) => Math.max(0.7, z - 0.25));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Dynamic vessel position along whichever route is currently recommended (Route B, Route C, or Route C-Opt)
  const activeCode = recommendedRoute?.code || "B";
  const vesselPos = useMemo(() => {
    if (activeCode === "B") {
      switch (timelineHour) {
        case 12:
          return { x: 275, y: 210 };
        case 24:
          return { x: 210, y: 310 };
        case 48:
          return { x: 230, y: 420 };
        case 72:
          return { x: 300, y: 500 };
        default:
          return { x: 380, y: 140 };
      }
    } else if (activeCode === "C_OPT") {
      switch (timelineHour) {
        case 12:
          return { x: 410, y: 225 };
        case 24:
          return { x: 455, y: 310 };
        case 48:
          return { x: 470, y: 410 };
        case 72:
          return { x: 410, y: 495 };
        default:
          return { x: 380, y: 140 };
      }
    } else {
      // Route C or fallback
      switch (timelineHour) {
        case 12:
          return { x: 405, y: 215 };
        case 24:
          return { x: 428, y: 310 };
        case 48:
          return { x: 432, y: 415 };
        case 72:
          return { x: 385, y: 500 };
        default:
          return { x: 380, y: 140 };
      }
    }
  }, [timelineHour, activeCode]);

  const handleCenterVessel = () => {
    setZoom(1.4);
    setPan({ x: (500 - vesselPos.x) * 0.9, y: (350 - vesselPos.y) * 0.9 });
  };

  const destPos = { x: 360, y: 550 };

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: fullScreen ? "100%" : "480px",
        background: "#DDF0FC",
        overflow: "hidden",
        cursor: isDragging ? "grabbing" : "grab",
        userSelect: "none",
        perspective: is3DMapMode ? "1000px" : "none",
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Map HUD Overlays */}
      <MapHUD
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
        onCenterVessel={handleCenterVessel}
      />

      {/* Top-Right Forecast Timeline Indicator */}
      <div
        style={{
          position: "absolute",
          top: 14,
          right: fullScreen ? 14 : 96,
          zIndex: 20,
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          background: "rgba(255, 255, 255, 0.94)",
          padding: "6px 13px",
          borderRadius: 6,
          border: "1px solid #94A3B8",
          color: timelineHour === 0 ? "#059669" : "#C2410C",
          display: "flex",
          alignItems: "center",
          gap: 6,
          boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)",
          fontWeight: 700,
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: timelineHour === 0 ? "#059669" : "#EA580C",
            boxShadow: `0 0 8px ${timelineHour === 0 ? "#059669" : "#EA580C"}`,
          }}
        />
        <span>{timelineHour === 0 ? "NOW (OBSERVED)" : `+${timelineHour}H FORECAST HORIZON`}</span>
      </div>

      {/* Bottom Timeline Control */}
      <div
        style={{
          position: "absolute",
          bottom: 14,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 25,
        }}
      >
        <TimelineControl />
      </div>

      {/* Scientific Datum Watermark (Polar GIS Metadata) */}
      <div
        style={{
          position: "absolute",
          bottom: 14,
          left: 14,
          zIndex: 20,
          fontFamily: "var(--font-mono)",
          fontSize: 9,
          color: "#334155",
          background: "rgba(255, 255, 255, 0.92)",
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid #94A3B8",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          pointerEvents: "none",
          boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
        }}
      >
        <span style={{ color: "#0284C7", fontWeight: 700 }}>
          ANTARCTIC POLAR STEREOGRAPHIC (EPSG:3031)
        </span>
        <span>DATUM: WGS 84 · CENTRAL MERIDIAN: 60°W · LAT OF ORIGIN: 71°S</span>
        <span style={{ color: "#D97706", fontWeight: 600 }}>MAGNETIC DECLINATION: 14.2°E (ANNUAL -6′)</span>
      </div>

      {/* SVG Canvas with Polar Projection Map */}
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px) ${
            is3DMapMode ? "rotateX(26deg) rotateZ(-3deg)" : ""
          }`,
          transformOrigin: "center center",
          transition: isDragging ? "none" : "transform 0.25s cubic-bezier(0.2, 0, 0, 1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          viewBox="0 0 1000 700"
          style={{
            width: "100%",
            height: "100%",
            maxHeight: "100%",
            filter: "drop-shadow(0 0 20px rgba(15, 40, 70, 0.15))",
          }}
        >
          <defs>
            {/* Deep Southern Ocean Gradient (Light Polar Icy Blue) */}
            <radialGradient id="deep-ocean" cx="42%" cy="46%" r="80%">
              <stop offset="0%" stopColor="#E4F2FD" />
              <stop offset="35%" stopColor="#D5ECFB" />
              <stop offset="70%" stopColor="#C2E2F8" />
              <stop offset="100%" stopColor="#A8D5F5" />
            </radialGradient>

            {/* Continental Ice Mass Elevation Gradient (Pure Ice/Snow Topography) */}
            <linearGradient id="continental-ice" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#F8FAFC" />
              <stop offset="70%" stopColor="#EDF4F9" />
              <stop offset="100%" stopColor="#E0ECF4" />
            </linearGradient>

            {/* Mountain Ridge Shading (Nunatak Rock Spine) */}
            <linearGradient id="nunatak-shade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(51, 65, 85, 0.5)" />
              <stop offset="50%" stopColor="rgba(30, 41, 59, 0.8)" />
              <stop offset="100%" stopColor="rgba(15, 23, 42, 0.95)" />
            </linearGradient>

            {/* Larsen Ice Shelf Sheer Shading */}
            <linearGradient id="ice-shelf" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(215, 241, 255, 0.85)" />
              <stop offset="100%" stopColor="rgba(186, 230, 253, 0.55)" />
            </linearGradient>

            {/* Pack Ice Hatch Pattern (Scientific Light Cyan) */}
            <pattern id="pack-ice-pattern" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
              <rect width="18" height="18" fill="rgba(165, 222, 248, 0.45)" />
              <path d="M 0 0 L 0 18 M 9 0 L 9 18" stroke="#0284C7" strokeWidth="0.9" opacity="0.45" />
              <circle cx="4" cy="4" r="1.2" fill="#0284C7" opacity="0.6" />
              <circle cx="13" cy="13" r="1.4" fill="#0284C7" opacity="0.6" />
            </pattern>

            {/* Consolidated 90%+ Ice Pattern */}
            <pattern id="consolidated-ice-pattern" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
              <rect width="12" height="12" fill="rgba(205, 235, 255, 0.75)" />
              <path d="M 0 0 L 12 12 M 0 12 L 12 0" stroke="#0369A1" strokeWidth="0.8" opacity="0.5" />
            </pattern>

            {/* Severe Hazard Pattern (Crisp Red Alert on Light Ocean) */}
            <pattern id="hazard-pattern" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="16" height="16" fill="rgba(239, 68, 68, 0.22)" />
              <path d="M 0 0 L 0 16" stroke="#DC2626" strokeWidth="2.2" opacity="0.65" />
            </pattern>

            {/* Amber Risk Zone Pattern */}
            <pattern id="amber-risk-pattern" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
              <rect width="16" height="16" fill="rgba(245, 158, 11, 0.2)" />
              <path d="M 0 0 L 0 16" stroke="#D97706" strokeWidth="1.8" opacity="0.55" />
            </pattern>

            {/* Subtle Drop Shadows & Accents */}
            <filter id="glow-orange" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="1" stdDeviation="3" floodColor="#EA580C" floodOpacity="0.45" />
            </filter>

            <filter id="glow-cyan" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="1" stdDeviation="2.5" floodColor="#0284C7" floodOpacity="0.35" />
            </filter>

            <filter id="glow-red" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="1" stdDeviation="3" floodColor="#DC2626" floodOpacity="0.45" />
            </filter>

            <filter id="glow-gold" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="1" stdDeviation="3.5" floodColor="#D97706" floodOpacity="0.5" />
            </filter>
          </defs>

          {/* ============================================================= */}
          {/* 1. LIGHT POLAR OCEAN & BATHYMETRY CONTOURS                    */}
          {/* ============================================================= */}
          <rect width="1000" height="700" fill="url(#deep-ocean)" />

          {/* Bathymetric Depth Contours */}
          <g stroke="#78A9CE" strokeWidth="1" fill="none" opacity="0.8">
            {/* -4,000m Abyssal Plain Contour */}
            <path d="M 0 120 C 140 180, 260 210, 320 180 C 400 140, 520 80, 680 50" strokeDasharray="5 5" />
            <text x="70" y="160" fill="#0F2942" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              -4,200m (DRAKE ABYSSAL)
            </text>

            {/* -2,500m Continental Slope */}
            <path d="M 40 290 C 160 310, 260 300, 310 260 C 370 210, 420 190, 480 140" strokeDasharray="3 4" />
            <text x="160" y="320" fill="#0F2942" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              -2,800m (CONTINENTAL RISE)
            </text>

            {/* -500m Continental Shelf Break */}
            <path d="M 120 450 C 220 460, 290 410, 330 350 C 380 290, 420 230, 460 170" stroke="#4B88B4" strokeWidth="1.4" />
            <text x="210" y="440" fill="#0284C7" fontWeight="600" fontSize="9" fontFamily="JetBrains Mono, monospace">
              -450m (SHELF BREAK)
            </text>
          </g>

          {/* ============================================================= */}
          {/* 2. POLAR STEREOGRAPHIC COORDINATE GRATICULE                  */}
          {/* ============================================================= */}
          <g stroke="#8DAECF" strokeWidth="0.8" fill="none" opacity="0.85">
            {/* Concentric Parallels of Latitude centered on the South Pole perspective */}
            <circle cx="500" cy="880" r="820" strokeDasharray="4 6" />
            <circle cx="500" cy="880" r="680" strokeDasharray="4 6" />
            <circle cx="500" cy="880" r="540" strokeDasharray="4 6" />
            <circle cx="500" cy="880" r="400" strokeDasharray="4 6" />
            <circle cx="500" cy="880" r="260" strokeDasharray="4 6" />

            {/* Radiating Meridians of Longitude converging toward South Pole */}
            <line x1="500" y1="880" x2="100" y2="20" strokeDasharray="3 6" />
            <line x1="500" y1="880" x2="300" y2="10" strokeDasharray="3 6" />
            <line x1="500" y1="880" x2="500" y2="6" strokeDasharray="3 6" />
            <line x1="500" y1="880" x2="700" y2="10" strokeDasharray="3 6" />
            <line x1="500" y1="880" x2="900" y2="40" strokeDasharray="3 6" />
          </g>

          {/* Graticule Latitude / Longitude Labels (Crisp Dark Polar Cartography) */}
          <g fill="#0F2942" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            <text x="24" y="60">62°00′S</text>
            <text x="24" y="190">64°00′S</text>
            <text x="24" y="330">66°00′S</text>
            <text x="24" y="470">68°00′S</text>
            <text x="24" y="610">70°00′S</text>

            <text x="120" y="24">68°00′W</text>
            <text x="310" y="18">64°00′W</text>
            <text x="500" y="16">60°00′W</text>
            <text x="710" y="24">56°00′W</text>
            <text x="890" y="48">52°00′W</text>
          </g>

          {/* ============================================================= */}
          {/* 3. SEA-ICE CONCENTRATION FIELD & ICE-EDGE CONTOURS           */}
          {/* ============================================================= */}
          {layers.seaIce && (
            <g>
              {/* Weddell Sea Multi-Year Pack Ice (85-95%) */}
              <path
                d="M 520 80 C 660 120, 780 220, 820 370 C 850 510, 790 620, 720 680 L 995 680 L 995 60 Z"
                fill="url(#pack-ice-pattern)"
                stroke="#0284C7"
                strokeWidth="1.6"
              />

              {/* Inner Consolidated Core (90%+) */}
              <path
                d="M 620 120 C 740 180, 820 280, 840 420 C 860 530, 800 620, 750 670 L 995 670 L 995 100 Z"
                fill="url(#consolidated-ice-pattern)"
                stroke="#0369A1"
                strokeWidth="1.2"
              />

              {/* Marginal Ice Zone (MIZ 15-40% Threshold Contour) */}
              <path
                d="M 480 70 C 620 100, 740 190, 780 340 C 810 470, 750 590, 680 660"
                fill="none"
                stroke="#0284C7"
                strokeWidth="1.6"
                strokeDasharray="6 4"
              />
              <text
                x="810"
                y="260"
                fill="#0369A1"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="2"
                fontWeight="700"
              >
                WEDDELL SEA PACK ICE (85-95%)
              </text>
              <text
                x="760"
                y="180"
                fill="#0284C7"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                [MIZ 15% ICE EDGE CONTOUR]
              </text>

              {/* Bellingshausen Sea & Marguerite Bay Seasonal Drift Ice */}
              <path
                d="M 80 490 C 140 470, 240 500, 290 560 C 330 610, 310 670, 260 690 L 40 690 Z"
                fill="rgba(165, 222, 248, 0.4)"
                stroke="#0284C7"
                strokeWidth="1.2"
              />
              <text
                x="110"
                y="580"
                fill="#0369A1"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                MARGUERITE BAY PACK (65%)
              </text>
            </g>
          )}

          {/* ============================================================= */}
          {/* 4. COMPOSITE RISK ZONES                                      */}
          {/* ============================================================= */}
          {layers.riskZones && (
            <g>
              {/* Risk Zone Alpha: Weddell Ice Discharge */}
              <g>
                <path
                  d="M 490 140 C 560 160, 610 230, 580 310 C 550 380, 500 390, 460 360 C 430 330, 440 220, 490 140 Z"
                  fill="url(#hazard-pattern)"
                  stroke="#DC2626"
                  strokeWidth="1.8"
                />
                <text
                  x="500"
                  y="260"
                  fill="#B91C1C"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  SECTOR ALPHA: ICE COMPRESSION (RISK 88)
                </text>
              </g>

              {/* Risk Zone Bravo: Gerlache Surge / Calving Arc */}
              <g>
                <path
                  d="M 280 280 C 340 270, 390 320, 370 380 C 350 430, 290 440, 260 410 C 230 370, 240 310, 280 280 Z"
                  fill="url(#amber-risk-pattern)"
                  stroke="#D97706"
                  strokeWidth="1.6"
                />
                <text
                  x="280"
                  y="350"
                  fill="#B45309"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  SECTOR BRAVO: CALVING FLUX (RISK 72)
                </text>
              </g>
            </g>
          )}

          {/* Dynamic Critical Sea-Ice Hazard Zone (When Reroute is Triggered) */}
          {(rerouteState.phase === "UPDATING_RISK" ||
            rerouteState.phase === "TRAJECTORY_INTERCEPT" ||
            rerouteState.phase === "RECALCULATING" ||
            rerouteState.phase === "REROUTED") && (
            <g className="fade-in">
              <path
                d="M 330 240 C 440 260, 480 340, 450 430 C 430 490, 370 520, 320 540 L 260 480 C 270 360, 280 280, 330 240 Z"
                fill="url(#hazard-pattern)"
                stroke="#DC2626"
                strokeWidth="2.4"
              />
              <text
                x="340"
                y="360"
                fill="#B91C1C"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.2"
                filter="url(#glow-red)"
              >
                ⚠ CRITICAL ICE CONVERGENCE (91%)
              </text>
              <text
                x="340"
                y="376"
                fill="#991B1B"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                ROUTE C BLOCKED · CALVING ACCELERATION
              </text>
            </g>
          )}

          {/* ============================================================= */}
          {/* 5. LARSEN ICE SHELF C                                         */}
          {/* ============================================================= */}
          <path
            d="M 600 240 C 680 290, 730 380, 760 540 L 920 630 L 610 630 C 550 490, 540 350, 600 240 Z"
            fill="url(#ice-shelf)"
            stroke="#0284C7"
            strokeWidth="1.8"
          />
          {/* Ice Shelf Sheer Cliff Edge */}
          <path
            d="M 600 240 C 680 290, 730 380, 760 540"
            stroke="#0369A1"
            strokeWidth="2.6"
            fill="none"
          />
          <text
            x="670"
            y="440"
            fill="#0F2942"
            fontSize="12"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            letterSpacing="2.5"
          >
            LARSEN ICE SHELF C
          </text>
          <text
            x="670"
            y="455"
            fill="#1E3A5F"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            SHEER CALVING FRONT (35m ICE CLIFF)
          </text>

          {/* ============================================================= */}
          {/* 6. MAIN ANTARCTIC PENINSULA CONTINENTAL LANDMASS             */}
          {/* ============================================================= */}
          {/* Visible Dark Navy Coastline & Pristine Snow/Ice Ground */}
          <path
            d="M 465 50
               C 510 80, 538 135, 526 185
               C 516 235, 468 270, 456 325
               C 446 380, 488 425, 502 485
               C 516 540, 532 595, 546 650
               L 995 650 L 995 85 L 635 50 Z"
            fill="url(#continental-ice)"
            stroke="#0F2942"
            strokeWidth="2.6"
          />

          {/* Coastal Edge Definition */}
          <path
            d="M 465 50 C 510 115, 496 205, 456 325 C 468 405, 508 495, 546 650"
            fill="none"
            stroke="#0F2942"
            strokeWidth="2.6"
          />

          {/* Antarctic Mountain Ridges (Nunataks Spine) */}
          <path
            d="M 480 90 L 495 120 L 485 160 L 510 210 L 480 270 L 490 340 L 475 420 L 515 510 L 530 610"
            stroke="url(#nunatak-shade)"
            strokeWidth="4.5"
            fill="none"
            opacity="0.85"
          />

          {/* Geographic Toponym Labels (High Contrast Dark Navy) */}
          <text x="590" y="165" fill="#0F2942" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700" letterSpacing="4">
            GRAHAM LAND
          </text>
          <text x="630" y="340" fill="#0F2942" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="700" letterSpacing="4">
            PALMER LAND
          </text>

          <text x="90" y="270" fill="#1E3A5F" fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="600" letterSpacing="3">
            BELLINGSHAUSEN SEA
          </text>
          <text x="140" y="420" fill="#1E3A5F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" letterSpacing="2">
            GERLACHE STRAIT
          </text>
          <text x="440" y="130" fill="#1E3A5F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" letterSpacing="2">
            BRANSFIELD STRAIT
          </text>

          {/* ============================================================= */}
          {/* 7. OFFSHORE ISLAND ARCS                                      */}
          {/* ============================================================= */}
          {/* South Shetland Islands */}
          <ellipse cx="400" cy="85" rx="32" ry="11" transform="rotate(-28 400 85)" fill="#FFFFFF" stroke="#0F2942" strokeWidth="1.8" />
          <ellipse cx="448" cy="105" rx="22" ry="8" transform="rotate(-22 448 105)" fill="#FFFFFF" stroke="#0F2942" strokeWidth="1.8" />
          <text x="300" y="68" fill="#0F2942" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            SOUTH SHETLAND ISL.
          </text>

          {/* Anvers & Brabant Islands */}
          <ellipse cx="330" cy="210" rx="24" ry="13" transform="rotate(-38 330 210)" fill="#FFFFFF" stroke="#0F2942" strokeWidth="1.8" />
          <ellipse cx="355" cy="245" rx="16" ry="10" transform="rotate(-32 355 245)" fill="#FFFFFF" stroke="#0F2942" strokeWidth="1.8" />
          <text x="230" y="195" fill="#0F2942" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ANVERS ISLAND
          </text>

          {/* Adelaide Island */}
          <ellipse cx="360" cy="530" rx="28" ry="14" transform="rotate(-28 360 530)" fill="#FFFFFF" stroke="#0F2942" strokeWidth="1.8" />
          <text x="240" y="540" fill="#0F2942" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ADELAIDE ISLAND
          </text>

          {/* Alexander Island */}
          <ellipse cx="310" cy="650" rx="45" ry="24" transform="rotate(-15 310 650)" fill="#FFFFFF" stroke="#0F2942" strokeWidth="1.8" />
          <text x="245" y="650" fill="#0F2942" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ALEXANDER ISLAND
          </text>

          {/* ============================================================= */}
          {/* 8. OCEAN CURRENT FLOW LINES                                   */}
          {/* ============================================================= */}
          {layers.oceanCurrents && (
            <g opacity="0.8" stroke="#0284C7" strokeWidth="1.4" fill="none">
              {/* Antarctic Circumpolar Current (ACC) eastward drift streamlines */}
              <path d="M 60 190 C 140 160, 240 150, 340 120" strokeDasharray="6 8" className="route-dash-active" />
              <path d="M 100 330 C 200 290, 280 270, 370 230" strokeDasharray="6 8" className="route-dash-active" />
              <path d="M 140 470 C 230 430, 310 400, 380 360" strokeDasharray="6 8" className="route-dash-active" />
              <path d="M 180 590 C 260 560, 330 530, 400 490" strokeDasharray="6 8" className="route-dash-active" />

              {/* Streamline flow vectors */}
              <polygon points="340,120 332,116 333,124" fill="#0284C7" />
              <polygon points="370,230 362,226 363,234" fill="#0284C7" />
              <polygon points="380,360 372,356 373,364" fill="#0284C7" />

              <text x="140" y="145" fill="#0369A1" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                ACC EASTWARD DRIFT (1.2 kn →)
              </text>
            </g>
          )}

          {/* ============================================================= */}
          {/* 9. WEATHER VECTORS & ATMOSPHERIC ISOBARS                      */}
          {/* ============================================================= */}
          {layers.weather && (
            <g opacity="0.85">
              {/* Isobar 976 hPa (Polar Low Pressure Center) */}
              <path
                d="M 80 80 C 180 120, 220 220, 160 300 C 100 380, 30 320, 40 200 Z"
                fill="none"
                stroke="#0284C7"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <text x="110" y="200" fill="#0369A1" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                L (976 hPa)
              </text>

              {/* Isobar 984 hPa */}
              <path
                d="M 40 50 C 220 90, 280 250, 210 370 C 130 480, 20 400, 20 200"
                fill="none"
                stroke="#0284C7"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <text x="210" y="95" fill="#0369A1" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                984 hPa
              </text>

              {/* Wind Vector Barbs (35 kn Gale from SW) */}
              {[
                { x: 120, y: 110, rot: 55, speed: "34 kn" },
                { x: 220, y: 220, rot: 50, speed: "38 kn" },
                { x: 180, y: 390, rot: 42, speed: "42 kn" },
                { x: 270, y: 480, rot: 38, speed: "28 kn" },
              ].map((w, idx) => (
                <g key={`wind-${idx}`} transform={`translate(${w.x}, ${w.y}) rotate(${w.rot})`}>
                  <line x1="0" y1="0" x2="0" y2="-28" stroke="#0284C7" strokeWidth="1.8" />
                  {/* Wind feather barbs */}
                  <line x1="0" y1="-28" x2="10" y2="-24" stroke="#0284C7" strokeWidth="1.8" />
                  <line x1="0" y1="-22" x2="10" y2="-18" stroke="#0284C7" strokeWidth="1.8" />
                  <line x1="0" y1="-16" x2="6" y2="-13" stroke="#0284C7" strokeWidth="1.6" />
                  <text
                    x="12"
                    y="-12"
                    transform={`rotate(-${w.rot})`}
                    fill="#0369A1"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {w.speed}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* ============================================================= */}
          {/* 10. RESEARCH STATIONS                                         */}
          {/* ============================================================= */}
          {layers.stations &&
            stations.map((st) => (
              <g key={st.id} transform={`translate(${st.x}, ${st.y})`} style={{ cursor: "pointer" }}>
                <rect x="-4.5" y="-4.5" width="9" height="9" fill="#D97706" stroke="#78350F" strokeWidth="1" transform="rotate(45)" />
                <circle r="8" fill="none" stroke="#D97706" strokeWidth="1" opacity="0.7" />
                <text
                  x="10"
                  y="4"
                  fill="#78350F"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  {st.name} [{st.country}]
                </text>
              </g>
            ))}

          {/* ============================================================= */}
          {/* 11. UNCERTAINTY CORRIDORS FOR ICEBERGS                        */}
          {/* ============================================================= */}
          {layers.uncertainty &&
            icebergs.map((ib) => (
              <g key={`unc-${ib.id}`}>
                <ellipse
                  cx={ib.position.x}
                  cy={ib.position.y}
                  rx={ib.uncertaintyRadiusKm * 3.4}
                  ry={ib.uncertaintyRadiusKm * 2.6}
                  fill="rgba(239, 68, 68, 0.12)"
                  stroke={ib.riskLevel === "CRITICAL" ? "#DC2626" : "rgba(220, 38, 38, 0.55)"}
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
              </g>
            ))}

          {/* ============================================================= */}
          {/* 12. PREDICTED ICEBERG TRAJECTORIES                            */}
          {/* ============================================================= */}
          {layers.trajectories &&
            icebergs.map((ib) => {
              const pts = ib.trajectoryPoints;
              if (pts.length < 2) return null;
              const d = `M ${pts[0].x} ${pts[0].y} ` + pts.slice(1).map((p) => `L ${p.x} ${p.y}`).join(" ");
              const isCrit = ib.riskLevel === "CRITICAL" || ib.id === "ICE-042";
              return (
                <g key={`traj-${ib.id}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isCrit ? "#DC2626" : "#0284C7"}
                    strokeWidth="2.2"
                    strokeDasharray="5 5"
                    opacity="0.9"
                  />
                  {/* Waypoint prediction dots */}
                  {pts.map((p, idx) => (
                    <circle
                      key={`pt-${idx}`}
                      cx={p.x}
                      cy={p.y}
                      r="2.8"
                      fill={isCrit ? "#DC2626" : "#0284C7"}
                      stroke="#FFFFFF"
                      strokeWidth="1"
                    />
                  ))}
                </g>
              );
            })}

          {/* ============================================================= */}
          {/* 13. NAVIGATION ROUTES (A, B, C / C-OPT)                       */}
          {/* ============================================================= */}
          {layers.routes &&
            routes.map((rt) => {
              const isSelected = selectedRouteId === rt.id;
              const isRec = rt.status === "RECOMMENDED";
              const isDanger = rt.status === "REJECTED / HIGH RISK" || rt.status === "SUPERSEDED";
              // Enforce strictly requested route colors:
              // Route A = Red (#DC2626), Route B = Cyan (#0284C7), Route C/Recommended = Orange/Gold (#F7931A)
              const strokeColor = rt.code === "A" ? "#DC2626" : rt.code === "B" ? "#0284C7" : "#F7931A";

              return (
                <g
                  key={rt.id}
                  onClick={() => setSelectedRouteId(rt.id)}
                  style={{ cursor: "pointer" }}
                >
                  {/* Wide transparent hover hitzone */}
                  <path d={rt.pathD} fill="none" stroke="transparent" strokeWidth="24" />

                  {/* Outer glow line for AI Recommended route */}
                  {isRec && (
                    <path
                      d={rt.pathD}
                      fill="none"
                      stroke="#F7931A"
                      strokeWidth="9"
                      opacity="0.35"
                      filter="url(#glow-orange)"
                    />
                  )}

                  {/* Main Route Line */}
                  <path
                    d={rt.pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isRec ? 4.8 : isSelected ? 3.8 : 2.6}
                    opacity={isDanger ? 0.75 : 1}
                    strokeDasharray={isDanger ? "8 6" : undefined}
                    filter={isRec ? "url(#glow-gold)" : undefined}
                  />

                  {/* Active Dynamic Animated Pulse for AI Recommended route */}
                  {isRec && (
                    <path
                      d={rt.pathD}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2.4"
                      strokeDasharray="8 16"
                      className="route-dash-active"
                      opacity="0.95"
                    />
                  )}
                </g>
              );
            })}

          {/* ROUTE LABELS ON MAP (Clear dark labels) */}
          {layers.routes && (
            <g fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
              {/* Route A Label (Red) */}
              <text x="320" y="320" fill="#B91C1C" filter="url(#glow-red)">
                ROUTE A (HIGH RISK)
              </text>
              <text x="320" y="334" fill="#475569" fontSize="9" fontWeight="500">
                1,620 KM · 5.1d · RISK 82 (DEMO)
              </text>

              {/* Route B Label (Cyan) */}
              <text x="195" y="270" fill="#0369A1" filter="url(#glow-cyan)">
                ROUTE B (ALTERNATIVE)
              </text>
              <text x="195" y="284" fill="#475569" fontSize="9" fontWeight="500">
                2,180 KM · 7.4d · RISK 46 (DEMO)
              </text>

              {/* Route C / Route C-Opt Label (Orange/Gold) */}
              {rerouteState.phase === "REROUTED" ? (
                <>
                  <text x="440" y="280" fill="#64748B" opacity="0.8">
                    ROUTE C (SUPERSEDED)
                  </text>
                  <text x="470" y="390" fill="#C2410C" filter="url(#glow-gold)">
                    ★ ROUTE C-OPT (AI RECOMMENDED)
                  </text>
                  <text x="470" y="405" fill="#9A3412" fontSize="9" fontWeight="600">
                    1,940 KM · 6.5d · RISK 22 (DEMO)
                  </text>
                </>
              ) : (
                <>
                  <text x="410" y="370" fill="#C2410C" filter="url(#glow-orange)">
                    ★ ROUTE C (AI RECOMMENDED)
                  </text>
                  <text x="410" y="385" fill="#9A3412" fontSize="9" fontWeight="600">
                    1,850 KM · 6.2d · RISK 18 (DEMO)
                  </text>
                </>
              )}
            </g>
          )}

          {/* ============================================================= */}
          {/* 14. ICEBERG MARKERS WITH IDS & DRIFT ARROWS                   */}
          {/* ============================================================= */}
          {layers.icebergs &&
            icebergs.map((ib) => {
              const isSelected = selectedIceberg?.id === ib.id;
              const isHazard = ib.id === "ICE-042";
              const col = ib.riskLevel === "CRITICAL" ? "#DC2626" : ib.riskLevel === "HIGH" ? "#D97706" : "#0284C7";

              return (
                <g
                  key={ib.id}
                  transform={`translate(${ib.position.x}, ${ib.position.y})`}
                  onClick={() => setSelectedIceberg(ib)}
                  onMouseEnter={() => setHoveredEntity(ib.id)}
                  onMouseLeave={() => setHoveredEntity(null)}
                  style={{ cursor: "pointer" }}
                >
                  {/* Warning Radar Pulse for High Risk Icebergs */}
                  {(isHazard || ib.riskLevel === "CRITICAL") && (
                    <circle r="18" fill="none" stroke="#DC2626" strokeWidth="1.4" className="radar-ring" />
                  )}

                  {/* Triangular Iceberg Glyph */}
                  <polygon
                    points="0,-11 10,8 -10,8"
                    fill={col}
                    stroke="#0F172A"
                    strokeWidth="1.5"
                    filter={isSelected || isHazard || hoveredEntity === ib.id ? "url(#glow-orange)" : undefined}
                  />

                  {/* Drift Heading Arrow */}
                  <g transform={`rotate(${ib.driftHeading})`}>
                    <line x1="0" y1="0" x2="0" y2="-18" stroke={col} strokeWidth="1.8" strokeDasharray="2 2" />
                    <polygon points="0,-20 -3,-14 3,-14" fill={col} />
                  </g>

                  {/* Iceberg ID Label (Clear Dark Navy/Black) */}
                  <text
                    x="14"
                    y="2"
                    fill={isHazard ? "#B91C1C" : "#0F172A"}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    {ib.id}
                  </text>
                  <text
                    x="14"
                    y="13"
                    fill="#334155"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {ib.driftSpeedKnots} kn · {ib.driftHeading}°T
                  </text>
                </g>
              );
            })}

          {/* ============================================================= */}
          {/* 15. RESEARCH VESSEL (THE HERO NAVIGATOR)                       */}
          {/* ============================================================= */}
          <g
            transform={`translate(${vesselPos.x}, ${vesselPos.y})`}
            filter="url(#glow-orange)"
            style={{ cursor: "pointer" }}
            onClick={handleCenterVessel}
          >
            {/* Outer Expanding Sonar Waves */}
            <circle r="38" fill="none" stroke="#EA580C" strokeWidth="1.2" className="radar-ring" />
            <circle r="24" fill="none" stroke="#EA580C" strokeWidth="1.4" className="radar-ring" style={{ animationDelay: "1s" }} />

            {/* Inner Radar Range Ring */}
            <circle r="14" fill="rgba(234, 88, 12, 0.18)" stroke="#EA580C" strokeWidth="2" />

            {/* Vessel Heading Vector Line */}
            <line x1="0" y1="0" x2="0" y2="30" stroke="#EA580C" strokeWidth="2.6" strokeDasharray="3 3" />

            {/* Vessel Chevron Marker */}
            <polygon points="0,10 -8,-9 0,-5 8,-9" fill="#EA580C" stroke="#0F172A" strokeWidth="1.2" />
            <circle r="3.5" fill="#FFFFFF" />

            {/* Live Vessel Callout Card */}
            <g transform="translate(18, -12)">
              <rect
                x="-4"
                y="-10"
                width="155"
                height="36"
                rx="6"
                fill="rgba(255, 255, 255, 0.96)"
                stroke="#EA580C"
                strokeWidth="1.5"
                filter="url(#glow-orange)"
              />
              <text x="3" y="4" fill="#0F172A" fontSize="10" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
                {vessel.name} (DEMO)
              </text>
              <text x="3" y="17" fill="#C2410C" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {vessel.currentSpeedKnots} kn · HDG {vessel.currentHeading}° · {vessel.iceClass}
              </text>
            </g>
          </g>

          {/* ============================================================= */}
          {/* 16. DESTINATION: ROTHERA RESEARCH STATION                     */}
          {/* ============================================================= */}
          <g transform={`translate(${destPos.x}, ${destPos.y})`} filter="url(#glow-gold)">
            <circle r="14" fill="none" stroke="#D97706" strokeWidth="1.6" strokeDasharray="3 3" />
            <circle r="7" fill="rgba(217, 119, 6, 0.4)" stroke="#D97706" strokeWidth="2" />
            <circle r="2.5" fill="#B45309" />
            <g transform="translate(18, 4)">
              <rect
                x="-4"
                y="-10"
                width="165"
                height="36"
                rx="6"
                fill="rgba(255, 255, 255, 0.96)"
                stroke="#D97706"
                strokeWidth="1.5"
                filter="url(#glow-gold)"
              />
              <text x="3" y="4" fill="#B45309" fontSize="10" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
                MISSION DESTINATION
              </text>
              <text x="3" y="17" fill="#0F172A" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                ROTHERA BAS (67°34′S 68°08′W)
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Floating Bottom-Right Map Legend */}
      <div
        style={{
          position: "absolute",
          bottom: 14,
          right: 14,
          zIndex: 25,
        }}
      >
        <MapLegend />
      </div>
    </div>
  );
}
