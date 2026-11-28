import { useState, useRef, useEffect, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { iso, isoBox, pts, screenToFloor } from '../utils/iso';
import type { Lang } from '../data/content';

export type LabStationId =
  | 'computer'
  | 'arcade'
  | 'ngfishing'
  | 'isradar'
  | 'idea'
  | 'light'
  | 'coffee';

interface LabSceneProps {
  lang: Lang;
  isDark: boolean;
  liftedCloche: 'ngfishing' | 'isradar' | null;
  zoomTarget: 'computer' | 'arcade' | 'idea' | null;
  onToggleTheme: () => void;
  onArriveStation: (
    stationId: 'computer' | 'arcade' | 'ngfishing' | 'isradar' | 'idea'
  ) => void;
  externalTarget?: { station: LabStationId; seq: number } | null;
}

interface StationDef {
  id: LabStationId;
  walkU: number;
  walkV: number;
  labelTr: string;
  labelEn: string;
}

const STATIONS: Record<LabStationId, StationDef> = {
  computer: {
    id: 'computer',
    walkU: 2.75,
    walkV: 2.15,
    labelTr: 'GULTECHLABS',
    labelEn: 'GULTECHLABS',
  },
  arcade: {
    id: 'arcade',
    walkU: 4.35,
    walkV: 2.6,
    labelTr: 'Oyun Bilgisayarı',
    labelEn: 'Gaming PC',
  },
  isradar: {
    id: 'isradar',
    walkU: 4.75,
    walkV: 3.85,
    labelTr: 'İŞRADAR',
    labelEn: 'İŞRADAR',
  },
  light: {
    id: 'light',
    walkU: 1.05,
    walkV: 4.05,
    labelTr: 'Işık',
    labelEn: 'Light',
  },
  ngfishing: {
    id: 'ngfishing',
    walkU: 3.1,
    walkV: 6.0,
    labelTr: 'NGFishing',
    labelEn: 'NGFishing',
  },
  idea: {
    id: 'idea',
    walkU: 3.85,
    walkV: 5.75,
    labelTr: 'Fikirlerinizi Paylaşın',
    labelEn: 'Share Your Ideas',
  },
  coffee: {
    id: 'coffee',
    walkU: 2.6,
    walkV: 2.85,
    labelTr: 'Kahve',
    labelEn: 'Coffee',
  },
};

const COFFEE_QUOTES_TR = [
  'Taze kahve, temiz kod.',
  'Tüplü Oyun Bilgisayarı’nda rekor dene!',
  'GULTECHLABS bilgisayarına girip masaüstüne bak.',
  'NGFishing’i görmek için cam fanusu kaldır.',
  'Fikrin varsa lambanın altına uğra.',
];

const COFFEE_QUOTES_EN = [
  'Fresh coffee, clean code.',
  'Try beating the score on the CRT Gaming PC!',
  'Boot the GULTECHLABS PC to explore its desktop.',
  'Lift the glass cloche to inspect NGFishing.',
  'Drop your ideas under the hanging lamp.',
];

function IsoBoxSvg({
  u1,
  v1,
  z1,
  u2,
  v2,
  z2,
  topFill,
  leftFill,
  rightFill,
  stroke,
  strokeWidth = 1.4,
}: {
  u1: number;
  v1: number;
  z1: number;
  u2: number;
  v2: number;
  z2: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke: string;
  strokeWidth?: number;
}) {
  const faces = isoBox(u1, v1, z1, u2, v2, z2);
  return (
    <g stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={faces.left} fill={leftFill} />
      <polygon points={faces.right} fill={rightFill} />
      <polygon points={faces.top} fill={topFill} />
    </g>
  );
}

/**
 * Museum Glass Bell Cloche (Cam Fanus).
 * Generously sized (r=36, wallH=42) so the 34x34 artwork stays 100% sealed inside
 * with zero clipping! Smoothly lifts upward when opened and lowers back on close.
 */
function GlassCloche({
  cx,
  baseY,
  lifted,
  hovered,
  ink,
  glassFill,
  highlightColor,
}: {
  cx: number;
  baseY: number;
  lifted: boolean;
  hovered: boolean;
  ink: string;
  glassFill: string;
  highlightColor: string;
}) {
  const r = 36;
  const wallH = 42;
  return (
    <motion.g
      animate={
        lifted
          ? { y: -64, opacity: 0.24 }
          : hovered
            ? { y: -11, opacity: 0.92 }
            : { y: 0, opacity: 1 }
      }
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className="pointer-events-none"
    >
      <path
        d={`M ${cx - r} ${baseY} L ${cx - r} ${baseY - wallH} A ${r} ${r} 0 0 1 ${cx + r} ${baseY - wallH} L ${cx + r} ${baseY} Q ${cx} ${baseY + 12} ${cx - r} ${baseY} Z`}
        fill={glassFill}
        stroke={ink}
        strokeWidth={hovered || lifted ? 1.9 : 1.45}
      />
      <circle
        cx={cx}
        cy={baseY - wallH - r - 4.5}
        r="4.5"
        fill={glassFill}
        stroke={ink}
        strokeWidth="1.45"
      />
      <path
        d={`M ${cx - r + 8} ${baseY - wallH - 2} A ${r - 8} ${r - 8} 0 0 1 ${cx - 6} ${baseY - wallH - r + 7}`}
        fill="none"
        stroke={highlightColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.72"
      />
      <ellipse
        cx={cx}
        cy={baseY}
        rx={r}
        ry={10.5}
        fill="none"
        stroke={ink}
        strokeWidth="1.2"
        opacity="0.55"
      />
    </motion.g>
  );
}

export function LabScene({
  lang,
  isDark,
  liftedCloche,
  zoomTarget,
  onToggleTheme,
  onArriveStation,
  externalTarget,
}: LabSceneProps) {
  const isTr = lang === 'tr';
  const svgRef = useRef<SVGSVGElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);

  const [charPos, setCharPos] = useState<{ u: number; v: number }>({ u: 3.45, v: 4.1 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const [hovered, setHovered] = useState<LabStationId | null>(null);
  const [floorRipple, setFloorRipple] = useState<{ x: number; y: number; seq: number } | null>(
    null
  );
  const [bubble, setBubble] = useState<string | null>(null);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [wallTime, setWallTime] = useState<{ hh: string; mm: string; colon: boolean }>({
    hh: '00',
    mm: '00',
    colon: true,
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setWallTime({
        hh: String(now.getHours()).padStart(2, '0'),
        mm: String(now.getMinutes()).padStart(2, '0'),
        colon: now.getSeconds() % 2 === 0,
      });
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Pure black-and-white architectural monochrome palette
  const P = isDark
    ? {
        ink: '#EAEAE6',
        inkMuted: '#7A7A76',
        grid: '#232323',
        floor: '#111111',
        slabLeft: '#1A1A1A',
        slabRight: '#090909',
        wallLeft: '#151515',
        wallRight: '#1B1B1B',
        boxTop: '#242424',
        boxLeft: '#191919',
        boxRight: '#111111',
        solidDark: '#EAEAE6',
        solidDarkText: '#0D0D0D',
        screenBg: '#090909',
        screenInk: '#F5F5F3',
        pillBg: '#141414',
        pillText: '#F5F5F3',
        pillHoverBg: '#F5F5F3',
        pillHoverText: '#0D0D0D',
        glassFill: 'rgba(255, 255, 255, 0.08)',
        glassSpec: '#FFFFFF',
      }
    : {
        ink: '#141414',
        inkMuted: '#787872',
        grid: '#DFDFDA',
        floor: '#FAFAF8',
        slabLeft: '#E6E6E0',
        slabRight: '#D2D2CB',
        wallLeft: '#F0F0EC',
        wallRight: '#E7E7E2',
        boxTop: '#FFFFFF',
        boxLeft: '#ECECE7',
        boxRight: '#D8D8D2',
        solidDark: '#141414',
        solidDarkText: '#FAFAF8',
        screenBg: '#141414',
        screenInk: '#FAFAF8',
        pillBg: '#FFFFFF',
        pillText: '#141414',
        pillHoverBg: '#141414',
        pillHoverText: '#FFFFFF',
        glassFill: 'rgba(255, 255, 255, 0.34)',
        glassSpec: '#FFFFFF',
      };

  const showBubble = (msg: string, ms = 2600) => {
    setBubble(msg);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setBubble(null), ms);
  };

  const walkToStation = (stationId: LabStationId) => {
    const st = STATIONS[stationId];
    if (!st) return;

    const currentScreen = iso(charPos.u, charPos.v, 0);
    const targetScreen = iso(st.walkU, st.walkV, 0);
    const dist = Math.hypot(targetScreen.x - currentScreen.x, targetScreen.y - currentScreen.y);

    if (targetScreen.x < currentScreen.x - 4) setFacingLeft(true);
    else if (targetScreen.x > currentScreen.x + 4) setFacingLeft(false);

    const walkMs = Math.min(480, Math.max(170, Math.round(dist * 1.75)));

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setCharPos({ u: st.walkU, v: st.walkV });
    setIsWalking(dist > 8);

    timerRef.current = window.setTimeout(() => {
      setIsWalking(false);
      if (stationId === 'light') {
        onToggleTheme();
        showBubble(
          isDark
            ? isTr
              ? 'Gündüz ışığı açıldı.'
              : 'Daylight mode on.'
            : isTr
              ? 'Gece laboratuvarı.'
              : 'Night lab mode.'
        );
      } else if (stationId === 'coffee') {
        const list = isTr ? COFFEE_QUOTES_TR : COFFEE_QUOTES_EN;
        showBubble(list[quoteIdx % list.length], 3000);
        setQuoteIdx((q) => q + 1);
      } else {
        onArriveStation(stationId);
      }
    }, dist > 8 ? walkMs : 80);
  };

  useEffect(() => {
    if (!externalTarget) return;
    walkToStation(externalTarget.station);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalTarget?.seq]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const handleFloorClick = (e: MouseEvent<SVGPolygonElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const loc = pt.matrixTransform(ctm.inverse());
    const { u, v } = screenToFloor(loc.x, loc.y);

    const cu = Math.max(1.2, Math.min(6.8, u));
    const cv = Math.max(1.2, Math.min(6.8, v));
    const currentScreen = iso(charPos.u, charPos.v, 0);
    const targetScreen = iso(cu, cv, 0);

    if (targetScreen.x < currentScreen.x - 4) setFacingLeft(true);
    else if (targetScreen.x > currentScreen.x + 4) setFacingLeft(false);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setFloorRipple({ x: targetScreen.x, y: targetScreen.y, seq: Date.now() });
    setCharPos({ u: cu, v: cv });
    setIsWalking(true);

    const dist = Math.hypot(targetScreen.x - currentScreen.x, targetScreen.y - currentScreen.y);
    const walkMs = Math.min(480, Math.max(170, Math.round(dist * 1.75)));
    timerRef.current = window.setTimeout(() => setIsWalking(false), walkMs);
  };

  // Room architecture polygons
  const floorPoly = pts([iso(0, 0), iso(8, 0), iso(8, 8), iso(0, 8)]);
  const slabLeft = pts([iso(0, 8, 0), iso(8, 8, 0), iso(8, 8, -0.45), iso(0, 8, -0.45)]);
  const slabRight = pts([iso(8, 0, 0), iso(8, 8, 0), iso(8, 8, -0.45), iso(8, 0, -0.45)]);

  const wallLeft = pts([iso(0, 0, 5.0), iso(0, 8, 5.0), iso(0, 8, 0), iso(0, 0, 0)]);
  const wallRight = pts([iso(0, 0, 5.0), iso(8, 0, 5.0), iso(8, 0, 0), iso(0, 0, 0)]);
  const wallTopLeft = pts([iso(-0.22, 0, 5.0), iso(0, 0, 5.0), iso(0, 8, 5.0), iso(-0.22, 8, 5.0)]);
  const wallTopRight = pts([iso(0, -0.22, 5.0), iso(8, -0.22, 5.0), iso(8, 0, 5.0), iso(0, 0, 5.0)]);

  // Key coordinates
  const charScreen = iso(charPos.u, charPos.v, 0);

  // Museum Artifact 1: İŞRADAR (Right side plinth, 100% clear of Gaming PC & Idea pedestal)
  const isradarBase = iso(6.2, 3.85, 1.32);
  const isradarIconAnchor = { x: isradarBase.x, y: isradarBase.y - 26 };
  const radarPivot = iso(6.85, 3.15, 2.55);

  // Museum Artifact 2: NGFishing (Front-left plinth, 100% centered INSIDE glass cloche!)
  const ngBase = iso(1.7, 6.05, 1.34);
  const ngIconAnchor = { x: ngBase.x, y: ngBase.y - 26 };

  // Hanging Lamp & Share Ideas Pedestal (Front-center-right)
  const lampHead = iso(5.15, 6.2, 3.95);
  const lampCordTop = iso(5.15, 6.2, 6.8);
  const lampBeamLeft = iso(4.25, 7.1, 0.25);
  const lampBeamRight = iso(6.05, 5.3, 0.25);
  const coffeePos = iso(1.65, 2.85, 1.25);

  // Topmost clickable labels (spaced cleanly with zero overlap!)
  const overlayLabels: {
    id: LabStationId;
    u: number;
    v: number;
    z: number;
    width: number;
  }[] = [
    { id: 'computer', u: 1.25, v: 1.95, z: 3.1, width: 96 },
    { id: 'arcade', u: 4.4, v: 1.15, z: 3.15, width: isTr ? 116 : 86 },
    { id: 'light', u: 0.25, v: 4.05, z: 3.35, width: 54 },
    { id: 'isradar', u: 6.75, v: 4.85, z: 0.65, width: 78 },
    { id: 'ngfishing', u: 1.85, v: 7.2, z: 0.65, width: 84 },
    { id: 'idea', u: 5.75, v: 7.35, z: 0.75, width: isTr ? 148 : 124 },
  ];

  const bubbleWidth = bubble ? Math.max(152, bubble.length * 6.8 + 32) : 152;
  const bubbleX = Math.max(
    115 + bubbleWidth / 2,
    Math.min(885 - bubbleWidth / 2, charScreen.x)
  );
  const bubbleY = Math.max(52, charScreen.y - 72);

  // Dynamic camera zoom into CRT computer monitor or Share Ideas mail terminal!
  const zoomAnimate =
    zoomTarget === 'computer'
      ? { scale: 1.68, x: 64, y: 88, opacity: 0.12 }
      : zoomTarget === 'arcade'
        ? { scale: 1.68, x: -92, y: 82, opacity: 0.12 }
        : zoomTarget === 'idea'
          ? { scale: 1.65, x: 24, y: -96, opacity: 0.12 }
          : { scale: 1, x: 0, y: 0, opacity: 1 };

  return (
    <motion.div
      animate={zoomAnimate}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-[850px] mx-auto select-none"
    >
      <svg
        ref={svgRef}
        viewBox="105 20 790 482"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={
          isTr
            ? 'GULTECHLABS etkileşimli izometrik laboratuvar odası'
            : 'GULTECHLABS interactive isometric laboratory room'
        }
      >
        <defs>
          {/* Local-coordinate 34x34 squircle clip so it moves 100% WITH each icon! */}
          <clipPath id="local-squircle-34">
            <rect x="-17" y="-17" width="34" height="34" rx="8" />
          </clipPath>
          <linearGradient id="lamp-beam-grad" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isDark ? '#FFFFFF' : '#141414'}
              stopOpacity={isDark ? 0.22 : 0.08}
            />
            <stop offset="100%" stopColor={isDark ? '#FFFFFF' : '#141414'} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ==================== ROOM ARCHITECTURE ==================== */}
        <g>
          <polygon points={wallLeft} fill={P.wallLeft} stroke={P.ink} strokeWidth="1.6" />
          <polygon points={wallRight} fill={P.wallRight} stroke={P.ink} strokeWidth="1.6" />
          <polygon points={wallTopLeft} fill={P.boxTop} stroke={P.ink} strokeWidth="1.2" />
          <polygon points={wallTopRight} fill={P.boxLeft} stroke={P.ink} strokeWidth="1.2" />

          {[1.4, 2.8, 4.2].map((z) => {
            const l1 = iso(0, 0, z);
            const l2 = iso(0, 8, z);
            const r2 = iso(8, 0, z);
            return (
              <g key={z} stroke={P.grid} strokeWidth="0.9">
                <line x1={l1.x} y1={l1.y} x2={l2.x} y2={l2.y} />
                <line x1={l1.x} y1={l1.y} x2={r2.x} y2={r2.y} />
              </g>
            );
          })}

          <polygon points={slabLeft} fill={P.slabLeft} stroke={P.ink} strokeWidth="1.6" />
          <polygon points={slabRight} fill={P.slabRight} stroke={P.ink} strokeWidth="1.6" />

          <polygon
            points={floorPoly}
            fill={P.floor}
            stroke={P.ink}
            strokeWidth="1.8"
            onClick={handleFloorClick}
            className="cursor-crosshair"
          />

          <g stroke={P.grid} strokeWidth="0.9" className="pointer-events-none">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => {
              const uA = iso(i, 0);
              const uB = iso(i, 8);
              const vA = iso(0, i);
              const vB = iso(8, i);
              return (
                <g key={i}>
                  <line x1={uA.x} y1={uA.y} x2={uB.x} y2={uB.y} />
                  <line x1={vA.x} y1={vA.y} x2={vB.x} y2={vB.y} />
                </g>
              );
            })}
          </g>

          {/* Architectural Floor Signature: horizontal left-to-right "created by Çağrı GÜL" right beneath the clock wall */}
          <text
            x="742"
            y="322"
            textAnchor="middle"
            fill={P.inkMuted}
            fontSize="9.8"
            fontWeight="600"
            letterSpacing="0.4"
            fontFamily="IBM Plex Mono, monospace"
            className="pointer-events-none select-none"
          >
            created by Çağrı GÜL
          </text>

          <AnimatePresence>
            {floorRipple && (
              <g
                key={floorRipple.seq}
                transform={`translate(${floorRipple.x}, ${floorRipple.y})`}
                className="pointer-events-none"
              >
                <motion.ellipse
                  cx="0"
                  cy="0"
                  rx="18"
                  ry="9"
                  fill="none"
                  stroke={P.ink}
                  strokeWidth="1.4"
                  initial={{ scale: 0.2, opacity: 0.9 }}
                  animate={{ scale: 1.25, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                />
              </g>
            )}
          </AnimatePresence>
        </g>

        {/* ==================== BACK-LEFT WALL: G·L·T POSTER & LIGHT SWITCH ==================== */}
        <g
          onClick={() => walkToStation('computer')}
          onMouseEnter={() => setHovered('computer')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          <polygon
            points={pts([
              iso(0.04, 1.2, 4.35),
              iso(0.04, 2.8, 4.35),
              iso(0.04, 2.8, 2.75),
              iso(0.04, 1.2, 2.75),
            ])}
            fill={hovered === 'computer' ? P.solidDark : P.boxTop}
            stroke={P.ink}
            strokeWidth="1.6"
          />
          <polyline
            points={pts([
              iso(0.06, 2.45, 3.9),
              iso(0.06, 2.45, 4.1),
              iso(0.06, 1.55, 4.1),
              iso(0.06, 1.55, 3.0),
              iso(0.06, 2.45, 3.0),
              iso(0.06, 2.45, 3.45),
              iso(0.06, 2.15, 3.45),
            ])}
            fill="none"
            stroke={hovered === 'computer' ? P.solidDarkText : P.ink}
            strokeWidth="2.1"
          />
          <line
            x1={iso(0.06, 1.8, 3.75).x}
            y1={iso(0.06, 1.8, 3.75).y}
            x2={iso(0.06, 2.25, 3.75).x}
            y2={iso(0.06, 2.25, 3.75).y}
            stroke={hovered === 'computer' ? P.solidDarkText : P.ink}
            strokeWidth="1.8"
          />
          <line
            x1={iso(0.06, 2.02, 3.75).x}
            y1={iso(0.06, 2.02, 3.75).y}
            x2={iso(0.06, 2.02, 3.25).x}
            y2={iso(0.06, 2.02, 3.25).y}
            stroke={hovered === 'computer' ? P.solidDarkText : P.ink}
            strokeWidth="1.8"
          />
        </g>

        {/* Physical Wall Light Switch */}
        <g
          onClick={() => walkToStation('light')}
          onMouseEnter={() => setHovered('light')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          <line
            x1={iso(0.04, 4.05, 5.0).x}
            y1={iso(0.04, 4.05, 5.0).y}
            x2={iso(0.04, 4.05, 2.95).x}
            y2={iso(0.04, 4.05, 2.95).y}
            stroke={P.inkMuted}
            strokeWidth="1.2"
          />
          <polygon
            points={pts([
              iso(0.06, 3.77, 2.95),
              iso(0.06, 4.33, 2.95),
              iso(0.06, 4.33, 2.15),
              iso(0.06, 3.77, 2.15),
            ])}
            fill={hovered === 'light' ? P.solidDark : P.boxTop}
            stroke={P.ink}
            strokeWidth="1.5"
          />
          <polygon
            points={pts([
              iso(0.09, 3.93, isDark ? 2.52 : 2.74),
              iso(0.09, 4.17, isDark ? 2.52 : 2.74),
              iso(0.09, 4.17, isDark ? 2.3 : 2.52),
              iso(0.09, 3.93, isDark ? 2.3 : 2.52),
            ])}
            fill={hovered === 'light' ? P.solidDarkText : P.ink}
          />
        </g>

        {/* Framed GULTECHLABS Wall Plaque on the Left Side of the Light Switch */}
        <g
          onClick={() => walkToStation('computer')}
          onMouseEnter={() => setHovered('computer')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          {/* Outer Architectural Frame */}
          <polygon
            points={pts([
              iso(0.04, 5.25, 4.22),
              iso(0.04, 7.55, 4.22),
              iso(0.04, 7.55, 3.18),
              iso(0.04, 5.25, 3.18),
            ])}
            fill={hovered === 'computer' ? P.solidDark : P.boxTop}
            stroke={P.ink}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Inner Crisp Mat Border */}
          <polygon
            points={pts([
              iso(0.06, 5.4, 4.08),
              iso(0.06, 7.4, 4.08),
              iso(0.06, 7.4, 3.32),
              iso(0.06, 5.4, 3.32),
            ])}
            fill="none"
            stroke={hovered === 'computer' ? P.solidDarkText : P.inkMuted}
            strokeWidth="0.9"
            opacity="0.7"
          />
          {/* Isometric Perspective GULTECHLABS Typography (skewY -26.565° matches back-left wall) */}
          <g
            transform={`translate(${iso(0.07, 6.4, 3.69).x}, ${iso(0.07, 6.4, 3.69).y}) skewY(-26.565)`}
            className="pointer-events-none select-none"
          >
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill={hovered === 'computer' ? P.solidDarkText : P.ink}
              fontSize="10.2"
              fontWeight="700"
              letterSpacing="1.1"
              fontFamily="Space Grotesk, sans-serif"
            >
              GULTECHLABS
            </text>
          </g>
        </g>

        {/* ==================== BACK-RIGHT WALL: ISOMETRIC DIGITAL WALL CLOCK ==================== */}
        <g
          onClick={() =>
            showBubble(
              isTr
                ? `Saat ${wallTime.hh}:${wallTime.mm} — üretmek için güzel bir vakit.`
                : `${wallTime.hh}:${wallTime.mm} — a good time to build.`,
              2800
            )
          }
          className="cursor-pointer"
        >
          {/* Clock Isometric Housing Bezel on Back-Right Wall */}
          <polygon
            points={pts([
              iso(5.45, 0.04, 4.18),
              iso(7.25, 0.04, 4.18),
              iso(7.25, 0.04, 3.22),
              iso(5.45, 0.04, 3.22),
            ])}
            fill={P.solidDark}
            stroke={P.ink}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Inner Recessed Digital Display */}
          <polygon
            points={pts([
              iso(5.57, 0.06, 4.06),
              iso(7.13, 0.06, 4.06),
              iso(7.13, 0.06, 3.34),
              iso(5.57, 0.06, 3.34),
            ])}
            fill={P.screenBg}
            stroke={P.inkMuted}
            strokeWidth="0.9"
          />
          {/* Exact Isometric Perspective Digital Clock Digits (skewY 26.565° = atan(0.5)) */}
          <g
            transform={`translate(${iso(6.35, 0.07, 3.68).x}, ${iso(6.35, 0.07, 3.68).y}) skewY(26.565)`}
            className="pointer-events-none select-none"
          >
            <text
              x="0"
              y="5.5"
              textAnchor="middle"
              fill={P.screenInk}
              fontSize="16.5"
              fontWeight="600"
              letterSpacing="1.6"
              fontFamily="IBM Plex Mono, monospace"
            >
              {wallTime.hh}
              <tspan opacity={wallTime.colon ? 1 : 0.25}>:</tspan>
              {wallTime.mm}
            </text>
          </g>
        </g>

        {/* ==================== STATION 1: GULTECHLABS RETRO CRT DESK ==================== */}
        <g
          onClick={() => walkToStation('computer')}
          onMouseEnter={() => setHovered('computer')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          <IsoBoxSvg
            u1={0.35}
            v1={0.9}
            z1={0}
            u2={0.65}
            v2={1.2}
            z2={1.0}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <IsoBoxSvg
            u1={0.35}
            v1={2.85}
            z1={0}
            u2={0.65}
            v2={3.15}
            z2={1.0}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <IsoBoxSvg
            u1={1.8}
            v1={0.9}
            z1={0}
            u2={2.1}
            v2={1.2}
            z2={1.0}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <IsoBoxSvg
            u1={1.8}
            v1={2.85}
            z1={0}
            u2={2.1}
            v2={3.15}
            z2={1.0}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <IsoBoxSvg
            u1={0.3}
            v1={0.85}
            z1={1.0}
            u2={2.15}
            v2={3.2}
            z2={1.18}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          {/* Classic Vintage CRT Tube Monitor (Chunky Deep Back + Desktop Case) */}
          <IsoBoxSvg
            u1={0.45}
            v1={1.2}
            z1={1.18}
            u2={1.25}
            v2={2.55}
            z2={1.48}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          {/* Deep CRT Rear Tube */}
          <IsoBoxSvg
            u1={0.42}
            v1={1.4}
            z1={1.58}
            u2={0.85}
            v2={2.35}
            z2={2.25}
            topFill={P.boxLeft}
            leftFill={P.boxRight}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          {/* CRT Monitor Front Bezel */}
          <IsoBoxSvg
            u1={0.75}
            v1={1.28}
            z1={1.48}
            u2={1.22}
            v2={2.48}
            z2={2.38}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={hovered === 'computer' ? P.ink : P.screenBg}
            stroke={P.ink}
          />
          {/* Mini Retro Desktop Icons on Monitor Screen */}
          <g stroke={P.screenInk} strokeWidth="1.2" opacity="0.9">
            <rect
              x={iso(1.24, 1.5, 2.15).x}
              y={iso(1.24, 1.5, 2.15).y}
              width="5"
              height="5"
              fill={P.screenInk}
            />
            <line
              x1={iso(1.24, 1.5, 1.85).x}
              y1={iso(1.24, 1.5, 1.85).y}
              x2={iso(1.24, 2.25, 1.85).x}
              y2={iso(1.24, 2.25, 1.85).y}
            />
          </g>
          {/* Chunky Retro Keyboard */}
          <IsoBoxSvg
            u1={1.38}
            v1={1.4}
            z1={1.18}
            u2={1.85}
            v2={2.4}
            z2={1.28}
            topFill={P.boxLeft}
            leftFill={P.boxRight}
            rightFill={P.boxRight}
            stroke={P.ink}
            strokeWidth={1.1}
          />
        </g>

        {/* Easter Egg: Steaming Coffee Mug */}
        <g
          onClick={(e) => {
            e.stopPropagation();
            walkToStation('coffee');
          }}
          onMouseEnter={() => setHovered('coffee')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          <IsoBoxSvg
            u1={1.52}
            v1={2.72}
            z1={1.18}
            u2={1.82}
            v2={3.02}
            z2={1.48}
            topFill={P.solidDark}
            leftFill={P.boxTop}
            rightFill={P.boxLeft}
            stroke={P.ink}
            strokeWidth={1.2}
          />
          <motion.path
            d={`M ${coffeePos.x - 2} ${coffeePos.y - 8} Q ${coffeePos.x - 5} ${coffeePos.y - 16} ${coffeePos.x - 1} ${coffeePos.y - 24}`}
            fill="none"
            stroke={P.inkMuted}
            strokeWidth="1.2"
            strokeLinecap="round"
            animate={{ y: [0, -4, 0], opacity: [0.25, 0.75, 0.25] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d={`M ${coffeePos.x + 3} ${coffeePos.y - 7} Q ${coffeePos.x + 6} ${coffeePos.y - 15} ${coffeePos.x + 2} ${coffeePos.y - 22}`}
            fill="none"
            stroke={P.inkMuted}
            strokeWidth="1.1"
            strokeLinecap="round"
            animate={{ y: [0, -5, 0], opacity: [0.2, 0.65, 0.2] }}
            transition={{ duration: 2.9, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>

        {/* ==================== STATION 2: RETRO CRT "OYUN BİLGİSAYARI" DESK ==================== */}
        <g
          onClick={() => walkToStation('arcade')}
          onMouseEnter={() => setHovered('arcade')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          {/* Desk Legs */}
          <IsoBoxSvg
            u1={3.45}
            v1={0.4}
            z1={0}
            u2={3.72}
            v2={0.68}
            z2={1.0}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <IsoBoxSvg
            u1={5.05}
            v1={0.4}
            z1={0}
            u2={5.32}
            v2={0.68}
            z2={1.0}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <IsoBoxSvg
            u1={3.45}
            v1={1.7}
            z1={0}
            u2={3.72}
            v2={1.98}
            z2={1.0}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <IsoBoxSvg
            u1={5.05}
            v1={1.7}
            z1={0}
            u2={5.32}
            v2={1.98}
            z2={1.0}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          {/* Gaming Desk Tabletop */}
          <IsoBoxSvg
            u1={3.38}
            v1={0.35}
            z1={1.0}
            u2={5.4}
            v2={2.05}
            z2={1.18}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          {/* Horizontal Desktop CPU Case with Floppy Drive Slot */}
          <IsoBoxSvg
            u1={3.72}
            v1={0.48}
            z1={1.18}
            u2={5.05}
            v2={1.25}
            z2={1.48}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <line
            x1={iso(4.45, 1.27, 1.34).x}
            y1={iso(4.45, 1.27, 1.34).y}
            x2={iso(4.85, 1.27, 1.34).x}
            y2={iso(4.85, 1.27, 1.34).y}
            stroke={P.ink}
            strokeWidth="1.8"
          />
          {/* Vintage Boxy CRT Rear Tube */}
          <IsoBoxSvg
            u1={3.92}
            v1={0.42}
            z1={1.58}
            u2={4.86}
            v2={0.86}
            z2={2.28}
            topFill={P.boxLeft}
            leftFill={P.boxRight}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          {/* Vintage CRT Monitor Front Facing +v (towards player!) */}
          <IsoBoxSvg
            u1={3.8}
            v1={0.78}
            z1={1.48}
            u2={4.98}
            v2={1.22}
            z2={2.42}
            topFill={P.boxTop}
            leftFill={hovered === 'arcade' ? P.ink : P.screenBg}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          {/* Tiny Horizon + Runner Dot on CRT Gaming Screen */}
          <g stroke={P.screenInk} strokeWidth="1.3" strokeLinecap="round" opacity="0.92">
            <line
              x1={iso(3.96, 1.24, 1.72).x}
              y1={iso(3.96, 1.24, 1.72).y}
              x2={iso(4.82, 1.24, 1.72).x}
              y2={iso(4.82, 1.24, 1.72).y}
            />
            <line
              x1={iso(4.2, 1.24, 1.78).x}
              y1={iso(4.2, 1.24, 1.78).y}
              x2={iso(4.2, 1.24, 2.02).x}
              y2={iso(4.2, 1.24, 2.02).y}
            />
            <line
              x1={iso(4.62, 1.24, 1.72).x}
              y1={iso(4.62, 1.24, 1.72).y}
              x2={iso(4.62, 1.24, 1.92).x}
              y2={iso(4.62, 1.24, 1.92).y}
            />
          </g>
          {/* Chunky Vintage Keyboard */}
          <IsoBoxSvg
            u1={3.85}
            v1={1.42}
            z1={1.18}
            u2={4.9}
            v2={1.85}
            z2={1.28}
            topFill={P.boxLeft}
            leftFill={P.boxRight}
            rightFill={P.boxRight}
            stroke={P.ink}
            strokeWidth={1.1}
          />
        </g>

        {/* ==================== STATION 3: İŞRADAR MUSEUM PEDESTAL + SEALED GLASS CLOCHE ==================== */}
        <g
          onClick={() => walkToStation('isradar')}
          onMouseEnter={() => setHovered('isradar')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          <IsoBoxSvg
            u1={5.35}
            v1={3.0}
            z1={0}
            u2={7.05}
            v2={4.7}
            z2={1.28}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <polygon
            points={pts([
              iso(5.57, 3.22, 1.3),
              iso(6.83, 3.22, 1.3),
              iso(6.83, 4.48, 1.3),
              iso(5.57, 4.48, 1.3),
            ])}
            fill={P.solidDark}
          />

          {/* Subtle Rotating Radar Antenna Beside Plinth */}
          <line
            x1={iso(6.85, 3.15, 1.28).x}
            y1={iso(6.85, 3.15, 1.28).y}
            x2={radarPivot.x}
            y2={radarPivot.y}
            stroke={P.ink}
            strokeWidth="1.7"
          />
          <g transform={`translate(${radarPivot.x}, ${radarPivot.y})`}>
            <motion.circle
              cx="0"
              cy="0"
              r="16"
              fill="none"
              stroke={P.ink}
              strokeWidth="1.1"
              initial={{ scale: 0.35, opacity: 0.65 }}
              animate={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            >
              <circle cx="0" cy="0" r="7.5" fill={P.boxTop} stroke={P.ink} strokeWidth="1.4" />
              <line x1="0" y1="0" x2="7" y2="-2.5" stroke={P.ink} strokeWidth="1.5" />
            </motion.g>
          </g>

          {/* Sealed Artwork Inside Cloche: Local-Origin ClipPath so it NEVER clips through glass! */}
          <g transform={`translate(${isradarIconAnchor.x}, ${isradarIconAnchor.y})`}>
            <motion.g
              animate={
                liftedCloche === 'isradar'
                  ? { y: -12, scale: 1.08 }
                  : { y: 0, scale: 1 }
              }
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <image
                href="/assets/isradar-icon.svg"
                x="-17"
                y="-17"
                width="34"
                height="34"
                clipPath="url(#local-squircle-34)"
              />
              <rect
                x="-17"
                y="-17"
                width="34"
                height="34"
                rx="8"
                fill="none"
                stroke={P.ink}
                strokeWidth="1.25"
              />
            </motion.g>
          </g>

          <GlassCloche
            cx={isradarBase.x}
            baseY={isradarBase.y + 4}
            lifted={liftedCloche === 'isradar'}
            hovered={hovered === 'isradar'}
            ink={P.ink}
            glassFill={P.glassFill}
            highlightColor={P.glassSpec}
          />
        </g>

        {/* ==================== WALKING LAB CHARACTER ==================== */}
        <motion.g
          animate={{ x: charScreen.x, y: charScreen.y }}
          transition={{ type: 'spring', stiffness: 165, damping: 22 }}
          className="pointer-events-none"
        >
          <ellipse cx="0" cy="0" rx="14" ry="7" fill={P.ink} opacity={isDark ? 0.45 : 0.16} />

          <motion.g
            animate={isWalking ? { y: [0, -5, 0, -5, 0] } : { y: [0, -1.5, 0] }}
            transition={
              isWalking
                ? { duration: 0.36, repeat: Infinity }
                : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <g transform={facingLeft ? 'scale(-1, 1)' : 'scale(1, 1)'}>
              <motion.g
                style={{ originX: '-4px', originY: '-10px' }}
                animate={isWalking ? { rotate: [-20, 20, -20] } : { rotate: 0 }}
                transition={{ duration: 0.3, repeat: isWalking ? Infinity : 0 }}
              >
                <line
                  x1="-4"
                  y1="-10"
                  x2="-5"
                  y2="-1"
                  stroke={P.ink}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.g>
              <motion.g
                style={{ originX: '4px', originY: '-10px' }}
                animate={isWalking ? { rotate: [20, -20, 20] } : { rotate: 0 }}
                transition={{ duration: 0.3, repeat: isWalking ? Infinity : 0 }}
              >
                <line
                  x1="4"
                  y1="-10"
                  x2="5"
                  y2="-1"
                  stroke={P.ink}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.g>
              <path
                d="M -10 -10 L -8 -29 C -8 -33 8 -33 8 -29 L 10 -10 Z"
                fill={P.solidDark}
                stroke={P.ink}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <line
                x1="0"
                y1="-30"
                x2="0"
                y2="-13"
                stroke={P.solidDarkText}
                strokeWidth="1.4"
                opacity="0.7"
              />
              <circle cx="0" cy="-41" r="10" fill={P.boxTop} stroke={P.ink} strokeWidth="2" />
              <circle cx="3.5" cy="-41" r="1.5" fill={P.ink} />
              <circle cx="8" cy="-41" r="1.5" fill={P.ink} />
            </g>
          </motion.g>
        </motion.g>

        {/* ==================== STATION 4: NGFISHING MUSEUM PEDESTAL + SEALED GLASS CLOCHE ==================== */}
        <g
          onClick={() => walkToStation('ngfishing')}
          onMouseEnter={() => setHovered('ngfishing')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          <IsoBoxSvg
            u1={0.85}
            v1={5.2}
            z1={0}
            u2={2.55}
            v2={6.9}
            z2={1.34}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <polygon
            points={pts([
              iso(1.07, 5.42, 1.36),
              iso(2.33, 5.42, 1.36),
              iso(2.33, 6.68, 1.36),
              iso(1.07, 6.68, 1.36),
            ])}
            fill={P.solidDark}
          />

          {/* Sealed Artwork Inside Cloche: Perfectly centered inside glass with zero overflow */}
          <g transform={`translate(${ngIconAnchor.x}, ${ngIconAnchor.y})`}>
            <motion.g
              animate={
                liftedCloche === 'ngfishing'
                  ? { y: -12, scale: 1.08 }
                  : { y: 0, scale: 1 }
              }
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <image
                href="/assets/ngfishing/icon.png"
                x="-17"
                y="-17"
                width="34"
                height="34"
                clipPath="url(#local-squircle-34)"
              />
              <rect
                x="-17"
                y="-17"
                width="34"
                height="34"
                rx="8"
                fill="none"
                stroke={P.ink}
                strokeWidth="1.25"
              />
            </motion.g>
          </g>

          <GlassCloche
            cx={ngBase.x}
            baseY={ngBase.y + 4}
            lifted={liftedCloche === 'ngfishing'}
            hovered={hovered === 'ngfishing'}
            ink={P.ink}
            glassFill={P.glassFill}
            highlightColor={P.glassSpec}
          />
        </g>

        {/* ==================== STATION 5: FİKİRLERİNİZİ PAYLAŞIN & HANGING LAMP ==================== */}
        <g
          onClick={() => walkToStation('idea')}
          onMouseEnter={() => setHovered('idea')}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          <polygon
            points={`${lampHead.x - 14},${lampHead.y + 8} ${lampHead.x + 14},${lampHead.y + 8} ${lampBeamRight.x},${lampBeamRight.y} ${lampBeamLeft.x},${lampBeamLeft.y}`}
            fill="url(#lamp-beam-grad)"
            opacity={hovered === 'idea' || isDark ? 1 : 0.45}
            className="transition-opacity duration-300 pointer-events-none"
          />

          <IsoBoxSvg
            u1={4.5}
            v1={5.55}
            z1={0}
            u2={5.85}
            v2={6.9}
            z2={1.25}
            topFill={P.boxTop}
            leftFill={P.boxLeft}
            rightFill={P.boxRight}
            stroke={P.ink}
          />
          <line
            x1={iso(4.85, 6.0, 1.27).x}
            y1={iso(4.85, 6.0, 1.27).y}
            x2={iso(5.5, 6.45, 1.27).x}
            y2={iso(5.5, 6.45, 1.27).y}
            stroke={P.ink}
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          <line
            x1={lampCordTop.x}
            y1={lampCordTop.y}
            x2={lampHead.x}
            y2={lampHead.y - 8}
            stroke={P.ink}
            strokeWidth="1.5"
          />
          <path
            d={`M ${lampHead.x - 6} ${lampHead.y - 8} L ${lampHead.x + 6} ${lampHead.y - 8} L ${lampHead.x + 20} ${lampHead.y + 10} L ${lampHead.x - 20} ${lampHead.y + 10} Z`}
            fill={P.solidDark}
            stroke={P.ink}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle
            cx={lampHead.x}
            cy={lampHead.y + 11}
            r="5.5"
            fill={hovered === 'idea' || isDark ? '#FFFFFF' : P.boxTop}
            stroke={P.ink}
            strokeWidth="1.5"
          />
        </g>

        {/* ==================== TOPMOST OVERLAY: CLICKABLE LABELS & SPEECH BUBBLE ==================== */}
        <g>
          {overlayLabels.map((lbl) => {
            const pos = iso(lbl.u, lbl.v, lbl.z);
            const active = hovered === lbl.id;
            const text = isTr ? STATIONS[lbl.id].labelTr : STATIONS[lbl.id].labelEn;
            return (
              <g
                key={lbl.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => walkToStation(lbl.id)}
                onMouseEnter={() => setHovered(lbl.id)}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer select-none"
              >
                <rect
                  x={-lbl.width / 2}
                  y={-12}
                  width={lbl.width}
                  height={22}
                  rx={6}
                  fill={active ? P.pillHoverBg : P.pillBg}
                  stroke={P.ink}
                  strokeWidth={active ? 1.5 : 1.15}
                />
                <text
                  x={0}
                  y={2.5}
                  textAnchor="middle"
                  fill={active ? P.pillHoverText : P.pillText}
                  fontSize="10.2"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {text}
                </text>
              </g>
            );
          })}
        </g>

        {/* Speech Bubble ALWAYS on top */}
        <AnimatePresence>
          {bubble && (
            <motion.g
              key={bubble}
              initial={{ opacity: 0, y: 4, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-none"
            >
              <g transform={`translate(${bubbleX}, ${bubbleY})`}>
                <rect
                  x={-bubbleWidth / 2}
                  y={-14}
                  width={bubbleWidth}
                  height={26}
                  rx={8}
                  fill={P.pillHoverBg}
                  stroke={P.ink}
                  strokeWidth="1.4"
                />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fill={P.pillHoverText}
                  fontSize="10.5"
                  fontWeight="500"
                  fontFamily="Inter, sans-serif"
                >
                  {bubble}
                </text>
              </g>
            </motion.g>
          )}
        </AnimatePresence>
      </svg>
    </motion.div>
  );
}
