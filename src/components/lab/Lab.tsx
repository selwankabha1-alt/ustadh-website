"use client";

import { animate, AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useId, useState } from "react";

export type LabKind = "calculus" | "statistics" | "physics";

const tabs: { id: LabKind; label: string; question: string; color: string }[] = [
  { id: "calculus", label: "التفاضل والتكامل", question: "حرّك النقطة: ماذا يحدث لميل المماس وللمساحة تحت المنحنى؟", color: "#FFB020" },
  { id: "statistics", label: "الإحصاء", question: "متوسط العلامات 70. ما نسبة الطلاب فوق العلامة التي تختارها؟", color: "#FF4FA0" },
  { id: "physics", label: "الفيزياء", question: "غيّر الزاوية والسرعة ثم أطلق القذيفة. أي زاوية تعطي أبعد مسافة؟", color: "#00D1B5" },
];

const range = (from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n);
const toPath = (points: [number, number][]) => points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

function Slider({ label, value, min, max, step = 1, color, onChange }: { label: string; value: number; min: number; max: number; step?: number; color: string; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div>
      <div className="mb-2 flex justify-between gap-4">
        <label htmlFor={id} className="font-semibold">{label}</label>
        <bdi dir="ltr" className="tabular-nums text-white/80">{value}</bdi>
      </div>
      <input id={id} type="range" dir="ltr" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-8 w-full cursor-pointer" style={{ accentColor: color }} />
    </div>
  );
}

function Readout({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="border-t-2 pt-3" style={{ borderColor: color }}>
      <dt className="text-sm text-white/70">{label}</dt>
      <dd className="font-display text-3xl font-bold tabular-nums"><bdi dir="ltr">{value}</bdi></dd>
    </div>
  );
}

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 800 400" direction="ltr" role="img" aria-label={label} className="w-full rounded-2xl bg-black/25">
      {range(0, 800, 10).map((x) => <path key={`x${x}`} d={`M${x} 0V400`} stroke="#fff" strokeOpacity="0.07" />)}
      {range(0, 400, 5).map((y) => <path key={`y${y}`} d={`M0 ${y}H800`} stroke="#fff" strokeOpacity="0.07" />)}
      {children}
    </svg>
  );
}

const layout = "grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-center";

function Calculus({ color }: { color: string }) {
  const [a, setA] = useState(3);
  const f = (x: number) => 2 + Math.sin(x) + x / 3;
  const slope = Math.cos(a) + 1 / 3;
  const area = 2 * a - Math.cos(a) + (a * a) / 6 + 1;
  const px = (x: number) => 50 + x * 87.5;
  const py = (y: number) => 370 - y * 60;
  const curve = toPath(range(0, 8, 120).map((x) => [px(x), py(f(x))]));
  const fill = `${toPath(range(0, a, 80).map((x) => [px(x), py(f(x))]))}L${px(a)} ${py(0)}L${px(0)} ${py(0)}Z`;
  const tangent = toPath([-1.2, 1.2].map((d) => [px(a + d), py(f(a) + slope * d)]));
  return (
    <div className={layout}>
      <Frame label={`منحنى دالة، النقطة عند ${a}`}>
        <path d={fill} fill={color} opacity="0.35" />
        <path d="M50 20V370H780" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" fill="none" />
        <path d={curve} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d={tangent} stroke={color} strokeWidth="5" strokeLinecap="round" />
        <circle cx={px(a)} cy={py(f(a))} r="11" fill={color} stroke="#fff" strokeWidth="3" />
      </Frame>
      <div className="space-y-6">
        <Slider label="موقع النقطة" value={a} min={0.2} max={7.8} step={0.1} color={color} onChange={setA} />
        <dl className="grid grid-cols-2 gap-4">
          <Readout label="ميل المماس (المشتقة)" value={slope.toFixed(2)} color={color} />
          <Readout label="المساحة (التكامل)" value={area.toFixed(1)} color={color} />
        </dl>
      </div>
    </div>
  );
}

// Abramowitz and Stegun approximation of the error function.
const erf = (x: number) => {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x < 0 ? -y : y;
};

function Statistics({ color }: { color: string }) {
  const [sd, setSd] = useState(10);
  const [mark, setMark] = useState(80);
  const above = 50 * (1 - erf((mark - 70) / (sd * Math.SQRT2)));
  const px = (m: number) => 40 + (m - 30) * 9;
  const py = (m: number) => 360 - Math.exp(-((m - 70) ** 2) / (2 * sd * sd)) * (1200 / sd + 150);
  const curve = toPath(range(30, 110, 160).map((m) => [px(m), py(m)]));
  const tail = `${toPath(range(mark, 110, 80).map((m) => [px(m), py(m)]))}L${px(110)} 360L${px(mark)} 360Z`;
  return (
    <div className={layout}>
      <Frame label={`توزيع طبيعي للعلامات، المنطقة فوق ${mark}`}>
        <path d={tail} fill={color} opacity="0.6" />
        <path d="M40 360H760" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
        <path d={curve} stroke="#fff" strokeWidth="5" fill="none" />
        <path d={`M${px(mark)} 360V${py(mark)}`} stroke={color} strokeWidth="5" />
        {[40, 55, 70, 85, 100].map((m) => <text key={m} x={px(m)} y="388" fill="#fff" fillOpacity="0.7" fontSize="18" textAnchor="middle">{m}</text>)}
      </Frame>
      <div className="space-y-6">
        <Slider label="العلامة" value={mark} min={40} max={100} color={color} onChange={setMark} />
        <Slider label="الانحراف المعياري" value={sd} min={5} max={18} color={color} onChange={setSd} />
        <dl><Readout label="نسبة الطلاب فوق هذه العلامة" value={`${above.toFixed(1)}%`} color={color} /></dl>
      </div>
    </div>
  );
}

function Physics({ color }: { color: string }) {
  const [angle, setAngle] = useState(45);
  const [speed, setSpeed] = useState(22);
  const [shot, setShot] = useState(0);
  const t = useMotionValue(1);
  const rad = (angle * Math.PI) / 180;
  const distance = (speed ** 2 * Math.sin(2 * rad)) / 9.8;
  const height = (speed ** 2 * Math.sin(rad) ** 2) / 19.6;
  const at = (p: number): [number, number] => [40 + p * distance * 7.8, 360 - 4 * height * p * (1 - p) * 7.8];
  const path = toPath(range(0, 1, 80).map(at));
  const ballX = useTransform(t, (p) => at(p)[0]);
  const ballY = useTransform(t, (p) => at(p)[1]);

  useEffect(() => {
    if (!shot || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    t.set(0);
    const controls = animate(t, 1, { duration: 1.6, ease: "linear" });
    return () => controls.stop();
  }, [shot, t]);

  // Re-position the resting ball when the sliders change.
  useEffect(() => t.set(0), [angle, speed, t]);

  return (
    <div className={layout}>
      <Frame label={`مسار قذيفة بزاوية ${angle} درجة`}>
        <path d="M20 360H780" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
        <path d={path} stroke="#fff" strokeOpacity="0.75" strokeWidth="4" strokeDasharray="6 12" strokeLinecap="round" fill="none" />
        <path d={`M40 360L${40 + 70 * Math.cos(rad)} ${360 - 70 * Math.sin(rad)}`} stroke={color} strokeWidth="14" strokeLinecap="round" />
        <motion.circle r="13" fill={color} stroke="#fff" strokeWidth="3" style={{ x: ballX, y: ballY }} />
      </Frame>
      <div className="space-y-6">
        <Slider label="زاوية الإطلاق (درجة)" value={angle} min={10} max={80} color={color} onChange={setAngle} />
        <Slider label="السرعة (م/ث)" value={speed} min={10} max={30} color={color} onChange={setSpeed} />
        <button type="button" onClick={() => setShot((s) => s + 1)} className="min-h-12 w-full rounded-full px-6 font-bold text-ink transition-transform active:scale-95" style={{ background: color }}>
          أطلق القذيفة
        </button>
        <dl className="grid grid-cols-2 gap-4">
          <Readout label="المدى (متر)" value={distance.toFixed(1)} color={color} />
          <Readout label="أقصى ارتفاع (متر)" value={height.toFixed(1)} color={color} />
        </dl>
      </div>
    </div>
  );
}

const scenes = { calculus: Calculus, statistics: Statistics, physics: Physics };

export function Lab({ only }: { only?: LabKind }) {
  const [active, setActive] = useState<LabKind>(only ?? "calculus");
  const tab = tabs.find((x) => x.id === active)!;
  const Scene = scenes[active];
  return (
    <div className="rounded-[2rem] border border-white/15 bg-white/5 p-4 text-white sm:p-8">
      {!only && (
        <div role="group" aria-label="اختر التجربة" className="mb-6 flex flex-wrap gap-2">
          {tabs.map((x) => (
            <button key={x.id} type="button" aria-pressed={active === x.id} onClick={() => setActive(x.id)} className="relative min-h-11 rounded-full px-5 font-semibold aria-pressed:text-ink">
              {active === x.id && <motion.span layoutId="lab-tab" className="absolute inset-0 rounded-full" style={{ background: x.color }} />}
              <span className="relative">{x.label}</span>
            </button>
          ))}
        </div>
      )}
      <p className="mb-6 text-lg leading-loose">{tab.question}</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
          <Scene color={tab.color} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
