import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export interface BridgePillarSpec {
  letter: 'B' | 'R' | 'I' | 'D' | 'G' | 'E';
  title: string;
  summary: string;
}

export const BRIDGE_PILLARS: BridgePillarSpec[] = [
  {
    letter: 'B',
    title: 'Board Readiness',
    summary: 'Explicit mandate boundaries, committee handoffs, and visible director competence.',
  },
  {
    letter: 'R',
    title: 'Risk & Regulatory',
    summary: 'Cyber, model supply chain, and EU AI Act exposure unified in board reporting.',
  },
  {
    letter: 'I',
    title: 'Integrity & Innovation',
    summary: 'Decision rights, escalation thresholds, and independently auditable evidence logs.',
  },
  {
    letter: 'D',
    title: 'Direction & Foresight',
    summary: 'AI portfolios sequenced as options by reversibility, capacity, and stop/go logic.',
  },
  {
    letter: 'G',
    title: 'Governance Excellence',
    summary: 'Board-level execution checkpoints and milestone owners with explicit kill criteria.',
  },
  {
    letter: 'E',
    title: 'Environmental Stewardship',
    summary: 'Energy and water intensity governed on the same cadence as financial controls.',
  },
];

type PersonPose = 'walk-right' | 'walk-right-folio' | 'converse-right' | 'converse-left' | 'inspect-right';

interface ArchitecturalPersonProps {
  x: number;
  y: number;
  scale?: number;
  pose: PersonPose;
  coat?: '#3C1822' | '#8B2F41' | '#FAF5F7';
  trouser?: '#3C1822' | '#DDD0D5' | '#231D24' | '#EFE7EA';
}

const ArchitecturalPerson: React.FC<ArchitecturalPersonProps> = ({
  x,
  y,
  scale = 0.88,
  pose,
  coat = '#3C1822',
  trouser = '#DDD0D5',
}) => {
  const skin = '#DFC6CC';
  const hair = '#191C24';
  const isLightCoat = coat === '#FAF5F7';
  const coatStroke = isLightCoat ? '#3C1822' : 'none';
  const coatStrokeW = isLightCoat ? 0.8 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} aria-hidden="true">
      <ellipse
        cx="12"
        cy="1.8"
        rx="15.5"
        ry="2.8"
        transform="rotate(-7 12 1.8)"
        fill="#3C1822"
        fillOpacity="0.14"
      />

      {pose === 'walk-right' && (
        <g>
          <path d="M -2.2 -34 L -8.0 -2.2 L -4.2 -1.8 L 2.2 -33 Z" fill={trouser} />
          <path d="M -8.4 -2.2 L -3.4 -1.6 L -2.4 -0.1 L -8.6 -0.4 Z" fill={hair} />
          <path d="M 0.6 -34 L 5.0 -2.0 L 8.8 -2.0 L 5.4 -34 Z" fill={trouser} />
          <path d="M 4.8 -2.0 L 10.8 -1.2 L 10.6 0.3 L 4.6 0.3 Z" fill={hair} />
          <path
            d="M -5.2 -55.5 C -2.6 -58.2, 3.8 -58.2, 6.0 -55.0 L 6.8 -33.0 L -5.6 -33.0 Z"
            fill={coat}
            stroke={coatStroke}
            strokeWidth={coatStrokeW}
          />
          <path d="M 0.4 -56.8 L 3.4 -56.2 L 2.4 -49.0 Z" fill="#FFFFFF" />
          <path
            d="M 2.6 -53.5 L 7.4 -42.5 L 10.6 -37.8 L 8.6 -36.5 L 4.8 -41.0 L -0.4 -51.2 Z"
            fill={coat}
          />
          <circle cx="9.9" cy="-37.0" r="1.5" fill={skin} />
          <path d="M -1.0 -59.2 L 2.4 -59.2 L 2.6 -55.4 L -1.2 -55.4 Z" fill={skin} />
          <ellipse cx="1.0" cy="-63.8" rx="4.0" ry="4.7" fill={skin} />
          <path
            d="M -3.0 -63.5 C -3.3 -68.2, 2.2 -69.6, 4.9 -66.6 C 5.0 -65.0, 3.3 -64.6, 1.5 -64.8 C -0.5 -64.9, -1.8 -62.9, -2.8 -61.0 Z"
            fill={hair}
          />
        </g>
      )}

      {pose === 'walk-right-folio' && (
        <g>
          <path d="M -4.2 -14 L -5.8 -2.0 L -3.4 -1.8 L -1.6 -14 Z" fill={skin} />
          <path d="M 1.4 -14 L 3.8 -2.0 L 6.2 -2.0 L 4.0 -14 Z" fill={skin} />
          <path d="M -6.2 -2.0 L -2.0 -1.5 L -2.0 0.1 L -6.4 0.1 Z" fill={hair} />
          <path d="M 3.6 -2.0 L 8.8 -1.2 L 8.6 0.3 L 3.4 0.3 Z" fill={hair} />
          <path
            d="M -4.8 -37.5 L -7.0 -12.5 L 6.6 -12.5 L 5.0 -37.5 Z"
            fill={trouser}
            stroke={trouser === '#EFE7EA' ? '#3C1822' : 'none'}
            strokeWidth={trouser === '#EFE7EA' ? 0.7 : 0}
          />
          <path
            d="M -4.8 -54.8 C -2.2 -57.4, 3.2 -57.4, 5.4 -54.5 L 5.2 -36.8 L -4.8 -36.8 Z"
            fill={coat}
            stroke={coatStroke}
            strokeWidth={coatStrokeW}
          />
          <polygon
            points="2.8,-44.8 11.4,-46.5 12.4,-38.0 3.8,-36.4"
            fill="#FFFFFF"
            stroke="#3C1822"
            strokeWidth="0.75"
          />
          <path d="M 1.8 -52.8 L 5.8 -43.5 L 8.4 -42.2 L 7.5 -40.2 L 3.8 -41.8 L -0.4 -50.6 Z" fill={coat} />
          <path d="M -1.0 -58.5 L 2.0 -58.5 L 2.2 -54.8 L -1.2 -54.8 Z" fill={skin} />
          <ellipse cx="0.9" cy="-63.0" rx="3.8" ry="4.5" fill={skin} />
          <path
            d="M -3.0 -62.7 C -3.1 -67.2, 2.0 -68.5, 4.5 -65.7 C 4.2 -64.0, 2.2 -64.0, 0.2 -63.6 C -1.3 -63.1, -2.2 -61.2, -2.8 -59.8 Z"
            fill={hair}
          />
          <circle cx="-3.9" cy="-62.0" r="2.2" fill={hair} />
        </g>
      )}

      {pose === 'converse-right' && (
        <g>
          <path d="M -4.4 -34 L -4.8 -2.0 L -1.2 -2.0 L -0.4 -34 Z" fill={trouser} />
          <path d="M 0.4 -34 L 1.8 -2.0 L 5.4 -2.0 L 4.8 -34 Z" fill={trouser} />
          <path d="M -5.0 -2.0 L -0.6 -2.0 L 0.0 -0.1 L -5.0 -0.1 Z" fill={hair} />
          <path d="M 1.6 -2.0 L 7.4 -1.4 L 7.4 0.3 L 1.6 0.3 Z" fill={hair} />
          <path
            d="M -5.8 -55.8 C -3.0 -58.4, 3.6 -58.4, 5.8 -55.4 L 6.0 -33.0 L -5.8 -33.0 Z"
            fill={coat}
            stroke={coatStroke}
            strokeWidth={coatStrokeW}
          />
          <path d="M 0.2 -57.0 L 3.2 -56.6 L 2.0 -48.8 Z" fill="#FFFFFF" />
          <path
            d="M 3.0 -53.2 L 6.4 -43.5 L 12.0 -45.8 L 12.6 -43.6 L 5.6 -40.5 L 1.0 -50.2 Z"
            fill={coat}
          />
          <circle cx="13.0" cy="-44.7" r="1.5" fill={skin} />
          <path d="M -1.2 -59.2 L 2.2 -59.2 L 2.4 -55.6 L -1.4 -55.6 Z" fill={skin} />
          <ellipse cx="0.9" cy="-64.0" rx="4.0" ry="4.7" fill={skin} />
          <path
            d="M -3.1 -63.8 C -3.4 -68.4, 2.0 -69.6, 4.7 -66.8 C 4.8 -65.2, 3.0 -64.8, 1.3 -65.0 C -0.7 -65.0, -2.0 -63.1, -2.9 -61.2 Z"
            fill={hair}
          />
        </g>
      )}

      {pose === 'converse-left' && (
        <g transform="scale(-1, 1)">
          <path d="M -4.2 -34 L -4.6 -2.0 L -1.0 -2.0 L -0.4 -34 Z" fill={trouser} />
          <path d="M 0.4 -34 L 2.0 -2.0 L 5.4 -2.0 L 4.6 -34 Z" fill={trouser} />
          <path d="M -4.8 -2.0 L -0.6 -2.0 L 0 -0.1 L -4.8 -0.1 Z" fill={hair} />
          <path d="M 1.8 -2.0 L 7.2 -1.4 L 7.2 0.3 L 1.8 0.3 Z" fill={hair} />
          <path
            d="M -5.4 -55.0 C -2.6 -57.6, 3.4 -57.6, 5.6 -54.8 L 5.6 -33.0 L -5.4 -33.0 Z"
            fill={coat}
            stroke={coatStroke}
            strokeWidth={coatStrokeW}
          />
          <path
            d="M 2.6 -52.8 L 6.0 -43.8 L 11.2 -45.2 L 11.6 -43.2 L 5.2 -41.0 L 0.8 -50.0 Z"
            fill={coat}
          />
          <circle cx="12.0" cy="-44.2" r="1.45" fill={skin} />
          <path d="M -1.0 -58.6 L 2.0 -58.6 L 2.2 -54.8 L -1.2 -54.8 Z" fill={skin} />
          <ellipse cx="0.9" cy="-63.2" rx="3.8" ry="4.5" fill={skin} />
          <path
            d="M -3.0 -63.0 C -3.1 -67.4, 2.0 -68.6, 4.5 -65.9 C 4.2 -64.2, 2.2 -64.2, 0.2 -63.8 C -1.3 -63.4, -2.2 -61.5, -2.8 -60.0 Z"
            fill={hair}
          />
          <circle cx="-3.9" cy="-62.2" r="2.2" fill={hair} />
        </g>
      )}

      {pose === 'inspect-right' && (
        <g>
          <path d="M -4.8 -34 L -5.4 -2.0 L -1.8 -2.0 L -0.8 -34 Z" fill={trouser} />
          <path d="M 0.0 -34 L 1.2 -2.0 L 4.8 -2.0 L 4.4 -34 Z" fill={trouser} />
          <path d="M -5.6 -2.0 L -1.2 -2.0 L -1.0 -0.1 L -5.6 -0.1 Z" fill={hair} />
          <path d="M 1.0 -2.0 L 6.8 -1.4 L 6.8 0.3 L 1.0 0.3 Z" fill={hair} />
          <path
            d="M -5.4 -55.2 C -2.6 -57.8, 3.8 -57.5, 6.2 -54.5 L 5.6 -33.0 L -5.6 -33.0 Z"
            fill={coat}
            stroke={coatStroke}
            strokeWidth={coatStrokeW}
          />
          <path
            d="M 3.2 -52.8 L 8.8 -44.2 L 15.0 -41.5 L 14.2 -39.6 L 7.2 -42.0 L 1.2 -50.0 Z"
            fill={coat}
          />
          <circle cx="15.3" cy="-40.4" r="1.45" fill={skin} />
          <path d="M 0.0 -58.8 L 3.0 -58.5 L 2.8 -54.8 L -0.6 -55.0 Z" fill={skin} />
          <ellipse cx="2.1" cy="-63.2" rx="3.9" ry="4.6" transform="rotate(8 2.1 -63.2)" fill={skin} />
          <path
            d="M -1.9 -63.4 C -2.0 -68.0, 3.4 -69.0, 5.9 -65.9 C 5.8 -64.4, 4.0 -64.2, 2.3 -64.4 C 0.4 -64.6, -0.9 -62.7, -1.8 -60.8 Z"
            fill={hair}
          />
        </g>
      )}
    </g>
  );
};

/**
 * THE BRIDGE-AI™ ARCHITECTURAL SPAN ACROSS STRATIFIED CLOUDS
 * Connects the Lower Execution Terrace (left, veiled in operational cloud strata) across the governance gap
 * to the Elevated Board Horizon Terrace (right, in clear upper air), supported by six architectural piers
 * (B · R · I · D · G · E) and locked at mid-span by the Stratified 45° interlocking checkpoint gate.
 */
const BridgeHeroVisual: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const shouldReduceMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const activePillarIdx = hoveredIdx !== null ? hoveredIdx : pinnedIdx;

  const vw = 910;
  const vh = 444;
  const leftStartX = 18;
  const bridgeX0 = 176;
  const bridgeY0 = 324;
  const bridgeX1 = 668;
  const bridgeY1 = 194;
  const rightEndX = 856;

  const dxDepth = 42;
  const dyDepth = -25;
  const pierBottomY = 404;
  const badgeRowY = 422;

  const spanDX = bridgeX1 - bridgeX0;
  const spanDY = bridgeY1 - bridgeY0;

  const frontPt = (t: number): [number, number] => [bridgeX0 + spanDX * t, bridgeY0 + spanDY * t];
  const backPt = (t: number): [number, number] => [
    bridgeX0 + spanDX * t + dxDepth,
    bridgeY0 + spanDY * t + dyDepth,
  ];

  const pierTs = [0.1, 0.26, 0.42, 0.58, 0.74, 0.9];
  const piers = BRIDGE_PILLARS.map((spec, idx) => {
    const t = pierTs[idx];
    const [fx, fy] = frontPt(t);
    return { ...spec, idx, t, fx, fy };
  });

  const [midFX, midFY] = frontPt(0.5);
  const [midBX, midBY] = backPt(0.5);
  const midCX = (midFX + midBX) / 2;
  const midCY = (midFY + midBY) / 2;

  const [walk1FX, walk1FY] = frontPt(0.24);
  const [walk2FX, walk2FY] = frontPt(0.76);

  const activePillar = activePillarIdx !== null ? BRIDGE_PILLARS[activePillarIdx] : null;
  const figScale = 0.88;

  return (
    <div>
      <svg
        viewBox={`0 0 ${vw} ${vh}`}
        role="img"
        aria-label="BRIDGE-AI architectural viaduct: six governance pillars (B, R, I, D, G, E) carrying a sunlit walkway from AI execution in the lower cloud strata up to clear board oversight"
      >
        <defs>
          <radialGradient id={`${uid}-aura`} cx="54%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#EAD6D9" stopOpacity="0.65" />
            <stop offset="58%" stopColor="#F5ECE8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FAF8F5" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`${uid}-mist-low`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FAF8F5" stopOpacity="0" />
            <stop offset="14%" stopColor="#DFBEC6" stopOpacity="0.68" />
            <stop offset="52%" stopColor="#C88E9B" stopOpacity="0.46" />
            <stop offset="86%" stopColor="#EAD5DA" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#FAF8F5" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-mist-mid`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FAF8F5" stopOpacity="0" />
            <stop offset="18%" stopColor="#F3E5E7" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#8B2F41" stopOpacity="0.19" />
            <stop offset="80%" stopColor="#E4C6CD" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#FAF8F5" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-mist-high`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FAF8F5" stopOpacity="0" />
            <stop offset="35%" stopColor="#EFE1E3" stopOpacity="0.65" />
            <stop offset="82%" stopColor="#E7D4D6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FAF8F5" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-deck`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FCF9F6" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FAF3EE" />
          </linearGradient>

          <linearGradient id={`${uid}-pier-front`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF4EF" />
            <stop offset="65%" stopColor="#EADDD6" />
            <stop offset="100%" stopColor="#D9C5BE" />
          </linearGradient>

          <linearGradient id={`${uid}-pier-mask-grad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="74%" stopColor="white" stopOpacity="1" />
            <stop offset="93%" stopColor="white" stopOpacity="0.28" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={`${uid}-pier-mask`}>
            <rect x="0" y="0" width={vw} height={pierBottomY} fill={`url(#${uid}-pier-mask-grad)`} />
          </mask>
        </defs>

        <ellipse
          cx={vw * 0.53}
          cy={vh * 0.5}
          rx={vw * 0.46}
          ry={vh * 0.44}
          fill={`url(#${uid}-aura)`}
        />

        {/* Upper-air atmospheric contour arcs */}
        <g fill="none" stroke="#D7C7C1" strokeWidth="0.75">
          <path
            d={`M ${bridgeX0 - 40} ${bridgeY1 - 44} Q ${(bridgeX0 + bridgeX1) / 2} ${
              bridgeY1 - 112
            } ${rightEndX - 20} ${bridgeY1 - 52}`}
            opacity="0.52"
          />
          <path
            d={`M ${bridgeX0 - 70} ${bridgeY1 - 20} Q ${(bridgeX0 + bridgeX1) / 2} ${
              bridgeY1 - 92
            } ${rightEndX + 10} ${bridgeY1 - 28}`}
            opacity="0.38"
          />
        </g>

        {/* High background cirrostratus veil */}
        <polygon
          points={`${bridgeX0 + 80},${bridgeY1 + 26} ${bridgeX0 + 122},${bridgeY1 - 14} ${
            rightEndX + 34
          },${bridgeY1 - 14} ${rightEndX - 8},${bridgeY1 + 26}`}
          fill={`url(#${uid}-mist-high)`}
        />
        <line
          x1={bridgeX0 + 122}
          y1={bridgeY1 - 14}
          x2={rightEndX + 24}
          y2={bridgeY1 - 14}
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.9"
        />

        {/* Mid-altitude laminar cloud stratum */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { x: [0, 12, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon
            points={`${leftStartX + 40},${bridgeY0 - 6} ${leftStartX + 86},${bridgeY0 - 52} ${
              rightEndX - 18
            },${bridgeY0 - 52} ${rightEndX - 64},${bridgeY0 - 6}`}
            fill={`url(#${uid}-mist-mid)`}
          />
          <line
            x1={leftStartX + 86}
            y1={bridgeY0 - 52}
            x2={rightEndX - 18}
            y2={bridgeY0 - 52}
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeOpacity="0.92"
          />
          <line
            x1={leftStartX + 64}
            y1={bridgeY0 - 6}
            x2={rightEndX - 64}
            y2={bridgeY0 - 6}
            stroke="#8B2F41"
            strokeWidth="0.9"
            strokeOpacity="0.34"
          />
        </motion.g>

        {/* Six architectural BRIDGE-AI piers rising out of the lower cloud strata */}
        <g mask={`url(#${uid}-pier-mask)`}>
          {piers.map((pier) => {
            const isActive = activePillarIdx === pier.idx;
            const topY = pier.fy + 6;
            const frontW = 15;
            const sideW = 9;
            const xL = pier.fx - frontW / 2;
            const xR = pier.fx + frontW / 2;

            return (
              <g key={pier.letter}>
                <polygon
                  className="bridge-pier-transition"
                  points={`${xL},${topY} ${xR},${topY} ${xR},${pierBottomY} ${xL},${pierBottomY}`}
                  fill={isActive ? '#FAF0F2' : `url(#${uid}-pier-front)`}
                  stroke={isActive ? '#8B2F41' : '#3C1822'}
                  strokeWidth={isActive ? 1.25 : 0.85}
                  strokeOpacity={isActive ? 0.95 : 0.58}
                />
                <polygon
                  className="bridge-pier-transition"
                  points={`${xR},${topY} ${xR + sideW},${topY - 5.5} ${xR + sideW},${
                    pierBottomY - 5.5
                  } ${xR},${pierBottomY}`}
                  fill={isActive ? '#8B2F41' : '#3C1822'}
                  fillOpacity={isActive ? 0.95 : 0.86}
                />
                <polygon
                  className="bridge-pier-transition"
                  points={`${xL - 3},${topY} ${xR + 3},${topY} ${xR + 1.5},${topY + 5.5} ${
                    xL - 1.5
                  },${topY + 5.5}`}
                  fill={isActive ? '#8B2F41' : '#3C1822'}
                />
              </g>
            );
          })}
        </g>

        {/* Foreground lower cloud veil cradling the pier bases */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { x: [0, -12, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon
            points={`${leftStartX},${pierBottomY - 6} ${leftStartX + 46},${
              pierBottomY - 50
            } ${bridgeX1 + 96},${pierBottomY - 50} ${bridgeX1 + 50},${pierBottomY - 6}`}
            fill={`url(#${uid}-mist-low)`}
          />
          <line
            x1={leftStartX + 46}
            y1={pierBottomY - 50}
            x2={bridgeX1 + 96}
            y2={pierBottomY - 50}
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeOpacity="0.88"
          />
        </motion.g>

        {/* Left Abutment: Approved AI / Execution Terrace */}
        <g>
          <polygon
            points={`${leftStartX},${bridgeY0} ${leftStartX},${bridgeY0 + 7} ${bridgeX0},${
              bridgeY0 + 7
            } ${bridgeX0},${bridgeY0}`}
            fill="#3C1822"
          />
          <polygon
            points={`${leftStartX},${bridgeY0} ${leftStartX + dxDepth},${
              bridgeY0 + dyDepth
            } ${bridgeX0 + dxDepth},${bridgeY0 + dyDepth} ${bridgeX0},${bridgeY0}`}
            fill="#F7F1EC"
            stroke="#3C1822"
            strokeWidth="1.0"
            strokeOpacity="0.7"
          />
          <path
            d={`M ${leftStartX + 34} ${bridgeY0 - 6} L ${bridgeX0 - 12} ${bridgeY0 - 6} L ${
              bridgeX0 + 20
            } ${bridgeY0 - 13}`}
            fill="none"
            stroke="#3C1822"
            strokeWidth="0.85"
            strokeDasharray="3 4"
            strokeOpacity="0.45"
          />
          <path
            d={`M ${leftStartX + 54} ${bridgeY0 - 17} L ${bridgeX0 + 8} ${bridgeY0 - 17}`}
            fill="none"
            stroke="#8B2F41"
            strokeWidth="0.95"
            strokeDasharray="4 4"
            strokeOpacity="0.55"
          />

          <ArchitecturalPerson
            x={leftStartX + 52}
            y={bridgeY0 - 6}
            scale={figScale}
            pose="walk-right"
            coat="#3C1822"
            trouser="#DDD0D5"
          />
          <ArchitecturalPerson
            x={leftStartX + 112}
            y={bridgeY0 - 14}
            scale={figScale}
            pose="walk-right"
            coat="#8B2F41"
            trouser="#231D24"
          />
        </g>

        {/* Right Abutment: Clear Upper-Air Board Horizon Terrace */}
        <g>
          <polygon
            points={`${bridgeX1},${bridgeY1 + 14} ${rightEndX},${bridgeY1 + 14} ${
              rightEndX + dxDepth
            },${bridgeY1 + dyDepth + 14} ${bridgeX1 + dxDepth},${bridgeY1 + dyDepth + 14}`}
            fill="#3C1822"
            fillOpacity="0.065"
          />
          <polygon
            points={`${bridgeX1},${bridgeY1} ${bridgeX1},${bridgeY1 + 7} ${rightEndX},${
              bridgeY1 + 7
            } ${rightEndX},${bridgeY1}`}
            fill="#3C1822"
          />
          <line
            x1={bridgeX1}
            y1={bridgeY1 + 3.5}
            x2={rightEndX}
            y2={bridgeY1 + 3.5}
            stroke="#8B2F41"
            strokeWidth="2.2"
          />
          <polygon
            points={`${bridgeX1},${bridgeY1} ${bridgeX1 + dxDepth},${bridgeY1 + dyDepth} ${
              rightEndX + dxDepth
            },${bridgeY1 + dyDepth} ${rightEndX},${bridgeY1}`}
            fill="#FFFFFF"
            stroke="#3C1822"
            strokeWidth="1.05"
            strokeOpacity="0.76"
          />
        </g>

        {/* Ascending BRIDGE-AI Walkway Deck & Parapet Rails */}
        <g>
          <line
            x1={bridgeX0 + dxDepth}
            y1={bridgeY0 + dyDepth - 11}
            x2={bridgeX1 + dxDepth}
            y2={bridgeY1 + dyDepth - 11}
            stroke="#3C1822"
            strokeWidth="0.85"
            strokeOpacity="0.34"
          />

          <polygon
            points={`${bridgeX0},${bridgeY0} ${bridgeX0},${bridgeY0 + 7} ${bridgeX1},${
              bridgeY1 + 7
            } ${bridgeX1},${bridgeY1}`}
            fill="#3C1822"
          />

          <polygon
            points={`${bridgeX0},${bridgeY0} ${bridgeX1},${bridgeY1} ${bridgeX1 + dxDepth},${
              bridgeY1 + dyDepth
            } ${bridgeX0 + dxDepth},${bridgeY0 + dyDepth}`}
            fill={`url(#${uid}-deck)`}
            stroke="#3C1822"
            strokeWidth="1.05"
            strokeOpacity="0.78"
          />

          <line
            x1={bridgeX0 + dxDepth * 0.5}
            y1={bridgeY0 + dyDepth * 0.5}
            x2={bridgeX1 + 96}
            y2={bridgeY1 + dyDepth * 0.45}
            stroke="#8B2F41"
            strokeWidth="1.65"
          />

          <AnimatePresence>
            {activePillarIdx !== null && (
              <motion.line
                key={`sightline-${activePillarIdx}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                x1={piers[activePillarIdx].fx}
                y1={piers[activePillarIdx].fy}
                x2={piers[activePillarIdx].fx + dxDepth}
                y2={piers[activePillarIdx].fy + dyDepth}
                stroke="#8B2F41"
                strokeWidth="2.4"
              />
            )}
          </AnimatePresence>

          {/* Mid-span Stratified interlock checkpoint */}
          <g transform={`translate(${midCX}, ${midCY})`}>
            <polygon
              points="-42,4 -42,-8 -22,-24 18,-24 18,-15 8,-7 -18,-7 -18,4"
              fill="#3C1822"
              fillOpacity="0.92"
            />
            <polygon
              points="42,-4 42,8 22,24 -18,24 -18,15 -8,7 18,7 18,-4"
              fill="#3C1822"
              fillOpacity="0.92"
            />
            <polygon
              points="-18,2 0,-9 18,2 0,13"
              fill="#FFFFFF"
              stroke="#8B2F41"
              strokeWidth="2.2"
            />
            <polygon points="-6,2 0,-2 6,2 0,6" fill="#8B2F41" />
          </g>

          <ArchitecturalPerson
            x={walk1FX + dxDepth * 0.42}
            y={walk1FY + dyDepth * 0.42}
            scale={figScale}
            pose="walk-right-folio"
            coat="#FAF5F7"
            trouser="#3C1822"
          />
          <ArchitecturalPerson
            x={midFX + dxDepth * 0.34 - 30}
            y={midFY + dyDepth * 0.34 + 8}
            scale={figScale}
            pose="inspect-right"
            coat="#8B2F41"
            trouser="#EFE7EA"
          />
          <ArchitecturalPerson
            x={walk2FX + dxDepth * 0.45}
            y={walk2FY + dyDepth * 0.45}
            scale={figScale}
            pose="walk-right"
            coat="#3C1822"
            trouser="#DDD0D5"
          />

          <line
            x1={bridgeX0}
            y1={bridgeY0 - 12}
            x2={bridgeX1}
            y2={bridgeY1 - 12}
            stroke="#8B2F41"
            strokeWidth="1.75"
          />
          <line x1={bridgeX0} y1={bridgeY0} x2={bridgeX0} y2={bridgeY0 - 12} stroke="#8B2F41" strokeWidth="1.4" />
          <line x1={bridgeX1} y1={bridgeY1} x2={bridgeX1} y2={bridgeY1 - 12} stroke="#8B2F41" strokeWidth="1.4" />
          {piers.map((pier) => (
            <line
              key={`baluster-${pier.letter}`}
              className="bridge-pier-transition"
              x1={pier.fx}
              y1={pier.fy}
              x2={pier.fx}
              y2={pier.fy - 12}
              stroke="#8B2F41"
              strokeWidth={activePillarIdx === pier.idx ? 2.2 : 1.2}
            />
          ))}
        </g>

        {/* Board Council Table & Three Directors on Right Horizon Terrace */}
        <g>
          <g transform={`translate(${bridgeX1 + 112}, ${bridgeY1 - 8})`}>
            <polygon points="-34,6 46,6 56,0 -24,0" fill="#3C1822" fillOpacity="0.1" />
            <line x1="-24" y1="-11" x2="-24" y2="5" stroke="#3C1822" strokeWidth="1.3" />
            <line x1="36" y1="-11" x2="36" y2="5" stroke="#3C1822" strokeWidth="1.3" />
            <line x1="48" y1="-20" x2="48" y2="-4" stroke="#3C1822" strokeWidth="1.2" />
            <polygon
              points="-32,-11 38,-11 52,-21 -18,-21"
              fill="#FFFFFF"
              stroke="#3C1822"
              strokeWidth="0.95"
            />
            <polygon
              points="-6,-13 22,-13 28,-18 0,-18"
              fill="#FAF0F2"
              stroke="#8B2F41"
              strokeWidth="0.85"
            />
          </g>

          <ArchitecturalPerson
            x={bridgeX1 + 68}
            y={bridgeY1 - 2}
            scale={figScale + 0.02}
            pose="converse-right"
            coat="#3C1822"
            trouser="#DDD0D5"
          />
          <ArchitecturalPerson
            x={bridgeX1 + 132}
            y={bridgeY1 - 16}
            scale={figScale - 0.02}
            pose="converse-left"
            coat="#FAF5F7"
            trouser="#3C1822"
          />
          <ArchitecturalPerson
            x={bridgeX1 + 174}
            y={bridgeY1 - 2}
            scale={figScale + 0.02}
            pose="converse-left"
            coat="#8B2F41"
            trouser="#231D24"
          />
        </g>

        {/* Interactive B · R · I · D · G · E Pier Medallions (contiguous hover band so gliding across piers never flickers) */}
        <g onMouseLeave={() => setHoveredIdx(null)}>
          <line
            x1={piers[0].fx - 28}
            y1={badgeRowY}
            x2={piers[5].fx + 28}
            y2={badgeRowY}
            stroke="#DFD3CE"
            strokeWidth="1"
          />
          {piers.map((pier) => {
            const isActive = activePillarIdx === pier.idx;
            const zoneHalfW = (0.16 * spanDX) / 2;
            return (
              <g
                key={`marker-${pier.letter}`}
                role="button"
                tabIndex={0}
                aria-label={`${pier.letter}: ${pier.title}`}
                aria-pressed={pinnedIdx === pier.idx}
                onMouseEnter={() => setHoveredIdx(pier.idx)}
                onFocus={() => setHoveredIdx(pier.idx)}
                onBlur={() => setHoveredIdx(null)}
                onClick={() => setPinnedIdx((prev) => (prev === pier.idx ? null : pier.idx))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPinnedIdx((prev) => (prev === pier.idx ? null : pier.idx));
                  }
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <line
                  className="bridge-pier-transition"
                  x1={pier.fx}
                  y1={pierBottomY - 12}
                  x2={pier.fx}
                  y2={badgeRowY - 11}
                  stroke={isActive ? '#8B2F41' : '#C9B6B6'}
                  strokeWidth={isActive ? 1.2 : 0.75}
                  strokeDasharray={isActive ? undefined : '2 3'}
                />
                <rect
                  className="bridge-pier-transition"
                  x={pier.fx - 10.5}
                  y={badgeRowY - 10.5}
                  width="21"
                  height="21"
                  rx="2.5"
                  fill={isActive ? '#8B2F41' : '#FAF8F5'}
                  stroke={isActive ? '#8B2F41' : '#C9B6B6'}
                  strokeWidth="1"
                />
                <text
                  className="bridge-pier-transition"
                  x={pier.fx}
                  y={badgeRowY + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isActive ? '#FFFFFF' : '#3C1822'}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="'Source Serif 4', Georgia, serif"
                >
                  {pier.letter}
                </text>
                {/* Contiguous edge-to-edge hit zone across the bridge so gliding B->R->I->D->G->E never flickers */}
                <rect
                  x={pier.fx - zoneHalfW}
                  y={pier.fy - 28}
                  width={zoneHalfW * 2}
                  height={badgeRowY - pier.fy + 46}
                  fill="transparent"
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Locked-height specification rail with calm overlapping crossfade (0.00px layout shift) */}
      <div className="bridge-ledger" aria-live="polite">
        <AnimatePresence initial={false}>
          <motion.div
            key={activePillar ? activePillar.letter : 'default'}
            className="bridge-ledger__slot"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 5, filter: 'blur(2px)' }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: 'blur(0px)' }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -4, filter: 'blur(2px)' }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="bridge-ledger__caption">
              {activePillar ? (
                <>
                  <strong>
                    {activePillar.letter} · {activePillar.title}:
                  </strong>{' '}
                  {activePillar.summary}
                </>
              ) : (
                <>
                  <strong>BRIDGE-AI™</strong> · Six governance pillars connecting AI execution to
                  board control
                  <span className="bridge-ledger__hint hidden sm:inline">(hover a pier)</span>
                </>
              )}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BridgeHeroVisual;
