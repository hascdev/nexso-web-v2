"use client";

import { Gear } from "@phosphor-icons/react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const EASE = [0.23, 1, 0.32, 1] as const;
const FOCUS = { type: "spring" as const, duration: 0.68, bounce: 0.14 };

const STAGES = [
  { id: "legacy", label: "Legado", hint: "Sistemas aislados" },
  { id: "integrate", label: "Integración", hint: "Orquestación" },
  { id: "operate", label: "Operación", hint: "Datos en vivo" },
] as const;

const COLORS = {
  ink: "oklch(0.22 0.03 262)",
  muted: "oklch(0.46 0.025 262)",
  faint: "oklch(0.6 0.02 262)",
  line: "oklch(0.91 0.012 258)",
  lineStrong: "oklch(0.85 0.018 258)",
  surface: "oklch(1 0 0)",
  elevated: "oklch(0.985 0.006 255)",
  panel: "oklch(0.98 0.008 258)",
  primary: "oklch(0.53 0.2 258)",
  primaryStrong: "oklch(0.47 0.2 258)",
  primarySoft: "oklch(0.95 0.03 258)",
  success: "oklch(0.55 0.14 155)",
} as const;

const OPS = { x: 276, w: 108, pad: 12 } as const;
const OPS_INNER_X = OPS.x + OPS.pad;
const OPS_INNER_W = OPS.w - OPS.pad * 2;
const KPI_GAP = 6;
const KPI_Y = 178;
const KPI_H = 38;
const KPI_W = (OPS_INNER_W - KPI_GAP) / 2;

const KPI_ITEMS = [
  { val: "98%", label: "SLA" },
  { val: "24h", label: "24h" },
] as const;

const SPARK_LINE = `M ${OPS_INNER_X + 8} 154 C ${OPS_INNER_X + 24} 144, ${OPS_INNER_X + 40} 148, ${OPS_INNER_X + 52} 134 S ${OPS_INNER_X + 68} 124, ${OPS_INNER_X + OPS_INNER_W - 8} 128`;
const SPARK_AREA = `${SPARK_LINE} L ${OPS_INNER_X + OPS_INNER_W - 8} 158 L ${OPS_INNER_X + 8} 158 Z`;

const ORBIT = [0, 60, 120, 180, 240, 300] as const;

function StageTabs({
  active,
  reduce,
  onSelect,
}: {
  active: number;
  reduce: boolean;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="mb-2 flex flex-col gap-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
        Pipeline de transformación
      </p>
      <div
        className="relative flex rounded-full bg-elevated p-1 ring-1 ring-line/80"
        role="tablist"
        aria-label="Etapas del pipeline"
      >
        {!reduce && (
          <motion.span
            className="absolute inset-y-1 rounded-full bg-surface shadow-[0_2px_12px_-4px_rgba(0,55,140,0.25)] ring-1 ring-primary/15"
            animate={{ left: `calc(${active * (100 / 3)}% + 4px)` }}
            transition={FOCUS}
            style={{ width: `calc(${100 / 3}% - 8px)` }}
          />
        )}
        {STAGES.map((stage, i) => {
          const selected = i === active;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onSelect(i)}
              className={`relative z-10 flex min-h-11 flex-1 items-center justify-center rounded-full px-2 py-2 text-[11px] font-medium tracking-tight transition-colors duration-200 active:scale-[0.97] ${
                selected ? "text-primary" : "text-faint hover:text-muted"
              } ${reduce && selected ? "bg-surface ring-1 ring-primary/15" : ""}`}
            >
              {stage.label}
            </button>
          );
        })}
      </div>
      <div className="relative h-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={STAGES[active].hint}
            className="absolute inset-x-0 text-center font-mono text-[11px] text-muted"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            {STAGES[active].hint}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Focus({
  on,
  reduce,
  children,
}: {
  on: boolean;
  reduce: boolean;
  children: ReactNode;
}) {
  return (
    <motion.g
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      animate={
        reduce
          ? { scale: 1, opacity: 1 }
          : { scale: on ? 1.06 : 0.84, opacity: on ? 1 : 0.2 }
      }
      transition={FOCUS}
    >
      {children}
    </motion.g>
  );
}

function LegacyScene({
  on,
  reduce,
  panel,
  shadow,
}: {
  on: boolean;
  reduce: boolean;
  panel: string;
  shadow: string;
}) {
  return (
    <Focus on={on} reduce={reduce}>
      <g filter={on ? shadow : undefined}>
        <rect
          x="16"
          y="52"
          width="108"
          height="196"
          rx="14"
          fill={panel}
          stroke={on ? COLORS.primary : COLORS.line}
          strokeWidth={on ? 2 : 1}
        />
        <text
          x="32"
          y="78"
          fill={COLORS.muted}
          fontSize="10"
          fontFamily="ui-monospace, monospace"
          letterSpacing="0.08em"
        >
          LEGADO
        </text>
        {[
          { x: 32, y: 92, h: 44 },
          { x: 52, y: 108, h: 36 },
          { x: 72, y: 100, h: 40 },
        ].map((server, i) => (
          <motion.g
            key={server.x}
            animate={
              reduce || !on ? { y: 0 } : { y: [0, i === 1 ? 5 : -4, 0] }
            }
            transition={
              reduce || !on
                ? { duration: 0.3, ease: EASE }
                : {
                    duration: 2.6 + i * 0.45,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            <rect
              x={server.x}
              y={server.y}
              width="36"
              height={server.h}
              rx="6"
              fill={COLORS.elevated}
              stroke={COLORS.lineStrong}
              strokeWidth="1"
            />
            <rect x={server.x + 8} y={server.y + 10} width="20" height="3" rx="1" fill={COLORS.line} />
            <rect x={server.x + 8} y={server.y + 18} width="14" height="3" rx="1" fill={COLORS.line} />
          </motion.g>
        ))}
        <motion.path
          d="M50 148 L70 168"
          stroke={COLORS.faint}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: on ? 1 : 0, opacity: on ? 0.8 : 0 }}
          transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
        />
        <motion.path
          d="M70 148 L50 168"
          stroke={COLORS.faint}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: on ? 1 : 0, opacity: on ? 0.8 : 0 }}
          transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : 0.08, ease: EASE }}
        />
        <rect
          x="32"
          y="188"
          width="76"
          height="44"
          rx="8"
          fill={COLORS.elevated}
          stroke={COLORS.line}
          strokeWidth="1"
        />
        <path
          d="M42 204h24M42 214h16M42 224h20"
          stroke={COLORS.lineStrong}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </Focus>
  );
}

function HubScene({
  on,
  reduce,
  hub,
  glow,
}: {
  on: boolean;
  reduce: boolean;
  hub: string;
  glow: string;
}) {
  return (
    <Focus on={on} reduce={reduce}>
      <circle cx="200" cy="150" r="52" fill={COLORS.primarySoft} opacity={on ? 0.7 : 0.35} />
      {!reduce && on && (
        <motion.circle
          cx="200"
          cy="150"
          fill="none"
          stroke={COLORS.primary}
          strokeWidth="1.5"
          initial={{ r: 22, opacity: 0.4 }}
          animate={{ r: [22, 60], opacity: [0.4, 0] }}
          transition={{
            duration: 1.7,
            repeat: Infinity,
            ease: EASE,
            repeatDelay: 0.4,
          }}
        />
      )}
      <circle
        cx="200"
        cy="150"
        r="44"
        fill={hub}
        stroke={on ? COLORS.primary : COLORS.lineStrong}
        strokeWidth={on ? 2.5 : 1.5}
        filter={on ? glow : undefined}
      />
      {!reduce && on && (
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "200px 150px" }}
        >
          <circle
            cx="200"
            cy="150"
            r="48"
            stroke={COLORS.primary}
            strokeWidth="1"
            strokeDasharray="3 9"
            strokeOpacity="0.65"
            fill="none"
          />
        </motion.g>
      )}
      {ORBIT.map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const reach = on ? 64 : 20;
        const nx = 200 + Math.cos(rad) * reach;
        const ny = 150 + Math.sin(rad) * reach;
        return (
          <g key={deg}>
            <motion.line
              x1="200"
              y1="150"
              stroke={COLORS.primary}
              strokeWidth="1"
              initial={false}
              animate={{
                x2: nx,
                y2: ny,
                strokeOpacity: on ? 0.4 : 0,
              }}
              transition={{ ...FOCUS, delay: on ? i * 0.035 : 0 }}
            />
            <motion.g
              initial={false}
              animate={{ x: nx - 200, y: ny - 150, opacity: on ? 1 : 0 }}
              transition={{ ...FOCUS, delay: on ? i * 0.04 : 0 }}
            >
              <circle
                cx="200"
                cy="150"
                r="5"
                fill={COLORS.surface}
                stroke={COLORS.primary}
                strokeWidth="1.5"
              />
              <circle cx="200" cy="150" r="2" fill={COLORS.primary} />
            </motion.g>
          </g>
        );
      })}
      <circle cx="200" cy="150" r="18" fill={COLORS.primary} />
    </Focus>
  );
}

function OperateScene({
  on,
  reduce,
  panel,
  shadow,
  sparkRun,
}: {
  on: boolean;
  reduce: boolean;
  panel: string;
  shadow: string;
  sparkRun: number;
}) {
  return (
    <Focus on={on} reduce={reduce}>
      <g filter={on ? shadow : undefined}>
        <rect
          x="276"
          y="52"
          width="108"
          height="196"
          rx="14"
          fill={panel}
          stroke={on ? COLORS.primaryStrong : COLORS.line}
          strokeWidth={on ? 2 : 1}
        />
        <circle cx={OPS_INNER_X} cy="68" r="3" fill={COLORS.faint} />
        <circle cx={OPS_INNER_X + 12} cy="68" r="3" fill={COLORS.faint} />
        <circle cx={OPS_INNER_X + 24} cy="68" r="3" fill={COLORS.faint} />
        <text
          x={OPS_INNER_X}
          y="90"
          fill={COLORS.muted}
          fontSize="10"
          fontFamily="ui-monospace, monospace"
          letterSpacing="0.08em"
        >
          OPERACIÓN
        </text>
        <rect
          x={OPS_INNER_X}
          y="100"
          width={OPS_INNER_W}
          height="68"
          rx="8"
          fill={COLORS.elevated}
          stroke={COLORS.line}
          strokeWidth="1"
        />
        <g key={sparkRun}>
          <motion.path
            d={SPARK_AREA}
            fill={COLORS.primary}
            fillOpacity="0.1"
            initial={{ opacity: reduce || !on ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.5, ease: EASE }}
          />
          <motion.path
            d={SPARK_LINE}
            stroke={COLORS.primary}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: reduce || !on ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 1.05, delay: reduce ? 0 : 0.12, ease: EASE }}
          />
        </g>
        {KPI_ITEMS.map((kpi, i) => {
          const kx = OPS_INNER_X + i * (KPI_W + KPI_GAP);
          const cx = kx + KPI_W / 2;
          return (
            <g key={kpi.label}>
              <rect
                x={kx}
                y={KPI_Y}
                width={KPI_W}
                height={KPI_H}
                rx="5"
                fill={COLORS.surface}
                stroke={COLORS.line}
                strokeWidth="1"
              />
              <text
                x={cx}
                y={KPI_Y + 16}
                textAnchor="middle"
                fill={COLORS.ink}
                fontSize="10"
                fontWeight="600"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                {kpi.val}
              </text>
              <text
                x={cx}
                y={KPI_Y + 27}
                textAnchor="middle"
                fill={COLORS.faint}
                fontSize="7"
                fontFamily="ui-monospace, monospace"
              >
                {kpi.label}
              </text>
              <motion.rect
                x={kx + 4}
                y={KPI_Y + KPI_H - 6}
                height="2.5"
                rx="1.25"
                fill={COLORS.primary}
                initial={false}
                animate={{ width: on ? KPI_W - 8 : 4, opacity: on ? 1 : 0.3 }}
                transition={{
                  duration: reduce ? 0 : 0.55,
                  delay: reduce || !on ? 0 : 0.18 + i * 0.1,
                  ease: EASE,
                }}
              />
            </g>
          );
        })}
        <g transform={`translate(${OPS_INNER_X}, 222)`}>
          <motion.circle
            cx="6"
            cy="6"
            r="4"
            fill={COLORS.success}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={false}
            animate={{ scale: on ? 1 : 0.7, opacity: on ? 1 : 0.35 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.28 }}
          />
          <text
            x="16"
            y="10"
            fill={COLORS.muted}
            fontSize="9"
            fontFamily="ui-monospace, monospace"
          >
            En línea
          </text>
        </g>
      </g>
    </Focus>
  );
}

export function HeroTransformVisual() {
  const reduce = useReducedMotion() ?? false;
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sparkRun, setSparkRun] = useState(0);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % STAGES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  useEffect(() => {
    if (active === 2) setSparkRun((n) => n + 1);
  }, [active]);

  const panel = `url(#${uid}-panel)`;
  const hub = `url(#${uid}-hub)`;
  const shadow = `url(#${uid}-shadow)`;
  const glow = `url(#${uid}-glow)`;
  const spotX = active === 0 ? 70 : active === 1 ? 200 : 330;

  const scenes = [
    <LegacyScene key="legacy" on={active === 0} reduce={reduce} panel={panel} shadow={shadow} />,
    <HubScene key="hub" on={active === 1} reduce={reduce} hub={hub} glow={glow} />,
    <OperateScene
      key="operate"
      on={active === 2}
      reduce={reduce}
      panel={panel}
      shadow={shadow}
      sparkRun={sparkRun}
    />,
  ];
  const paintOrder = [0, 1, 2].filter((i) => i !== active).concat(active);

  return (
    <div
      className="relative mx-auto w-full max-w-md lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="pointer-events-none absolute -inset-8 rounded-4xl bg-gradient-to-br from-primary-soft via-primary-tint/40 to-transparent opacity-90 blur-3xl"
        aria-hidden
      />

      <div className="relative overflow-hidden rounded-base bg-surface/90 ring-1 ring-line/90 shadow-[0_32px_64px_-40px_rgba(0,45,120,0.35),0_0_0_1px_rgba(255,255,255,0.6)_inset] backdrop-blur-md">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />

        <div className="relative p-6 sm:p-8">
          <StageTabs active={active} reduce={reduce} onSelect={setActive} />

          <div className="relative w-full">
            <svg
              viewBox="0 0 400 300"
              className="h-auto w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <defs>
                <linearGradient id={`${uid}-hub`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={COLORS.surface} />
                  <stop offset="100%" stopColor={COLORS.primarySoft} />
                </linearGradient>
                <linearGradient id={`${uid}-panel`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={COLORS.surface} />
                  <stop offset="100%" stopColor={COLORS.panel} />
                </linearGradient>
                <filter id={`${uid}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow
                    dx="0"
                    dy="12"
                    stdDeviation="10"
                    floodColor="oklch(0.35 0.1 258)"
                    floodOpacity="0.2"
                  />
                </filter>
                <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id={`${uid}-spot`} x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="18" />
                </filter>
                <radialGradient id={`${uid}-grid-grad`} cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="white" />
                  <stop offset="100%" stopColor="black" />
                </radialGradient>
                <mask id={`${uid}-grid-mask`}>
                  <rect width="400" height="300" fill={`url(#${uid}-grid-grad)`} />
                </mask>
              </defs>

              <g opacity="0.35" mask={`url(#${uid}-grid-mask)`}>
                {Array.from({ length: 9 }).map((_, row) =>
                  Array.from({ length: 13 }).map((__, col) => (
                    <circle
                      key={`${row}-${col}`}
                      cx={32 + col * 26}
                      cy={36 + row * 26}
                      r="0.6"
                      fill={COLORS.line}
                    />
                  )),
                )}
              </g>

              <motion.ellipse
                cy="158"
                rx="86"
                ry="96"
                fill={COLORS.primary}
                opacity="0.14"
                filter={`url(#${uid}-spot)`}
                animate={{ cx: spotX }}
                transition={FOCUS}
              />

              {paintOrder.map((index) => scenes[index])}
            </svg>
            <motion.span
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 text-surface"
              animate={{
                x: "-50%",
                y: "-50%",
                scale: reduce ? 1 : active === 1 ? 1.14 : 0.82,
                opacity: reduce ? 1 : active === 1 ? 1 : 0.4,
              }}
              transition={FOCUS}
            >
              <Gear size={22} weight="bold" />
            </motion.span>
          </div>

          <div className="mt-2 flex items-center justify-between gap-4 border-t border-line/80 pt-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                {!reduce && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/50" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <span className="text-sm font-medium text-ink">Sincronización activa</span>
            </div>
            <span className="font-mono text-[10px] tabular-nums text-faint">Nexso</span>
          </div>
        </div>
      </div>
    </div>
  );
}
