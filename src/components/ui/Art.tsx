import type { ReactNode } from "react";

/**
 * رسومات أصلية لكل تخصص. العناصر المهمة في وسط اللوحة حتى لا تُقص
 * في الإطارات الطولية أو العريضة. يمكن استبدالها بصور حقيقية لاحقاً.
 */
export type ArtName = "calculus" | "statistics" | "programming" | "physics" | "research" | "presentation" | "plan" | "teaching";

const paper = "#f3f5fb";
const ink = "#150f45";
const amber = "#ffb020";
const pink = "#ff4fa0";
const teal = "#00d1b5";

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

const scenes: Record<ArtName, { bg: string; label: string; body: ReactNode }> = {
  calculus: {
    bg: "#2f3cff",
    label: "منحنى دالة والمساحة تحته مع رمز التكامل",
    body: (
      <>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 114} 0V600M0 ${i * 86}H800`} stroke="#fff" strokeOpacity="0.12" />)}
        <path d="M250 450V350C300 270 340 250 400 290S500 350 560 230V450z" fill={amber} />
        {[300, 350, 400, 450, 500].map((x) => <path key={x} d={`M${x} 450V300`} stroke={ink} strokeOpacity="0.25" strokeWidth="2" />)}
        <path d="M185 450H630M210 480V130" stroke="#fff" strokeWidth="6" {...line} />
        <path d="M614 436l18 14-18 14M196 146l14-18 14 18" stroke="#fff" strokeWidth="6" {...line} />
        <path d="M210 420C260 330 320 240 400 290S500 350 600 160" stroke="#fff" strokeWidth="11" {...line} />
        <text x="270" y="230" fill="#fff" fontSize="130" fontFamily="Georgia, serif">∫</text>
        <text x="345" y="200" fill="#fff" fontSize="46" fontStyle="italic" fontFamily="Georgia, serif">f(x) dx</text>
      </>
    ),
  },
  statistics: {
    bg: "#3a1248",
    label: "أعمدة بيانية ومنحنى التوزيع الطبيعي",
    body: (
      <>
        {[50, 95, 165, 245, 290, 245, 165, 95, 50].map((h, i) => (
          <rect key={i} x={188 + i * 48} y={460 - h} width="40" height={h} rx="8" fill={i === 4 ? amber : i > 2 && i < 6 ? "#c81e74" : "#6a38f0"} />
        ))}
        <path d="M175 455C290 450 310 140 404 140S520 450 630 455" stroke="#fff" strokeWidth="9" {...line} />
        <path d="M404 140V460" stroke="#fff" strokeWidth="4" strokeDasharray="10 12" />
        <path d="M170 462H638" stroke="#fff" strokeWidth="6" {...line} />
        <text x="478" y="185" fill="#fff" fontSize="60" fontFamily="Georgia, serif">μ ± σ</text>
      </>
    ),
  },
  programming: {
    bg: "#0c2f4a",
    label: "نافذة محرر برمجة فيها أسطر كود",
    body: (
      <>
        <rect x="180" y="135" width="440" height="330" rx="22" fill={ink} stroke="#fff" strokeOpacity="0.35" strokeWidth="3" />
        {[pink, amber, teal].map((c, i) => <circle key={c} cx={216 + i * 30} cy="170" r="9" fill={c} />)}
        <path d="M180 200H620" stroke="#fff" strokeOpacity="0.2" strokeWidth="2" />
        <g fontFamily="Consolas, monospace" fontSize="30" fill="#fff" xmlSpace="preserve">
          <text x="212" y="255"><tspan fill={pink}>def</tspan> <tspan fill={teal}>average</tspan>(marks):</text>
          <text x="246" y="302">total = <tspan fill={amber}>sum</tspan>(marks)</text>
          <text x="246" y="349">n = <tspan fill={amber}>len</tspan>(marks)</text>
          <text x="246" y="396"><tspan fill={pink}>return</tspan> total / n</text>
        </g>
        <rect x="508" y="372" width="14" height="30" fill={amber} />
        <text x="520" y="452" fill={teal} fontSize="44" fontFamily="Consolas, monospace">&lt;/&gt;</text>
      </>
    ),
  },
  physics: {
    bg: "#2a1b5e",
    label: "ذرة وبندول يمثلان الفيزياء",
    body: (
      <>
        {[0, 60, 120].map((r) => <ellipse key={r} cx="330" cy="290" rx="150" ry="55" transform={`rotate(${r} 330 290)`} {...line} stroke={teal} strokeWidth="6" />)}
        <circle cx="330" cy="290" r="34" fill={amber} />
        <circle cx="480" cy="290" r="14" fill="#fff" />
        <circle cx="255" cy="160" r="14" fill={pink} />
        <circle cx="255" cy="420" r="14" fill="#fff" />
        <path d="M500 130H620" stroke="#fff" strokeWidth="8" {...line} />
        <path d="M560 130L605 350" stroke="#fff" strokeWidth="4" />
        <circle cx="605" cy="368" r="28" fill={pink} />
        <path d="M515 368Q560 412 605 400" stroke="#fff" strokeOpacity="0.6" strokeWidth="4" strokeDasharray="8 10" fill="none" />
        <text x="420" y="478" fill="#fff" fontSize="50" fontStyle="italic" fontFamily="Georgia, serif">F = ma</text>
      </>
    ),
  },
  research: {
    bg: "#0b5c56",
    label: "أوراق بحث وعدسة مكبرة",
    body: (
      <>
        <rect x="260" y="125" width="250" height="330" rx="14" fill={teal} transform="rotate(-9 385 290)" />
        <rect x="275" y="125" width="250" height="340" rx="14" fill={paper} />
        <path d="M308 175H440" stroke={ink} strokeWidth="16" {...line} />
        {[220, 252, 284, 316, 348, 380, 412].map((y, i) => <path key={y} d={`M308 ${y}H${i % 3 === 2 ? 420 : 492}`} stroke={ink} strokeOpacity="0.35" strokeWidth="10" {...line} />)}
        <circle cx="505" cy="345" r="78" fill="#fff" fillOpacity="0.25" stroke={amber} strokeWidth="18" />
        <path d="M560 402l55 60" stroke={amber} strokeWidth="26" {...line} />
        <text x="190" y="215" fill="#fff" fontSize="110" fontFamily="Georgia, serif">“</text>
      </>
    ),
  },
  presentation: {
    bg: "#1b0f4a",
    label: "شاشة عرض فيها رسم بياني ومتحدث يقدّمه",
    body: (
      <>
        <rect x="185" y="125" width="340" height="235" rx="12" fill={paper} />
        <path d="M215 165H360" stroke={ink} strokeWidth="14" {...line} />
        {[60, 100, 140].map((h, i) => <rect key={h} x={225 + i * 58} y={330 - h} width="40" height={h} rx="6" fill={["#6a38f0", "#c81e74", amber][i]} />)}
        <circle cx="450" cy="265" r="48" fill="#6a38f0" />
        <path d="M450 265V217A48 48 0 0 1 496 280z" fill={amber} />
        <path d="M355 360V455M300 470L355 420 410 470" stroke="#fff" strokeWidth="8" {...line} />
        <circle cx="575" cy="250" r="36" fill={amber} />
        <path d="M525 470c0-90 20-160 50-160s50 70 50 160z" fill="#c81e74" />
        <path d="M550 345L505 295" stroke="#c81e74" strokeWidth="18" {...line} />
      </>
    ),
  },
  plan: {
    bg: "#0e1150",
    label: "تقويم دراسي أسبوعي وساعة",
    body: (
      <>
        <rect x="190" y="140" width="360" height="320" rx="22" fill={paper} />
        <path d="M190 215V162a22 22 0 0 1 22-22h316a22 22 0 0 1 22 22v53z" fill="#c81e74" />
        {[260, 370, 480].map((x) => <path key={x} d={`M${x} 118V168`} stroke="#fff" strokeWidth="14" {...line} />)}
        {Array.from({ length: 12 }, (_, i) => {
          const x = 218 + (i % 4) * 80;
          const y = 240 + Math.floor(i / 4) * 68;
          return (
            <g key={i}>
              <rect x={x} y={y} width="62" height="50" rx="10" fill={i < 5 ? "#2f3cff" : "#dfe3f5"} />
              {i < 5 && <path d={`M${x + 18} ${y + 25}l10 10 18-20`} stroke="#fff" strokeWidth="6" {...line} />}
            </g>
          );
        })}
        <circle cx="550" cy="420" r="65" fill={amber} />
        <path d="M550 378V420L580 438" stroke={ink} strokeWidth="10" {...line} />
      </>
    ),
  },
  teaching: {
    bg: "#150f45",
    label: "سبورة عليها رموز المواد وقبعة تخرج",
    body: (
      <>
        <rect x="180" y="170" width="440" height="270" rx="16" fill="#0f4c46" stroke={amber} strokeWidth="12" />
        <g fill="#fff" fontFamily="Georgia, serif">
          <text x="218" y="265" fontSize="70">∫</text>
          <text x="300" y="255" fontSize="52">Σ x̄</text>
          <text x="425" y="255" fontSize="44" fill={amber}>E = mc²</text>
          <text x="220" y="350" fontSize="40" fontFamily="Consolas, monospace" fill={teal}>{"if (x > 0)"}</text>
        </g>
        <path d="M470 385C505 385 505 300 540 300S575 385 600 385M462 390H600" stroke={pink} strokeWidth="6" {...line} />
        <path d="M220 395H390" stroke="#fff" strokeOpacity="0.6" strokeWidth="5" {...line} />
        <path d="M400 95L520 140 400 185 280 140z" fill="#6a38f0" />
        <path d="M340 165v35q60 30 120 0v-35l-60 23z" fill="#9b6bff" />
        <path d="M520 140v62" stroke={amber} strokeWidth="6" {...line} />
        <path d="M230 470H570" stroke="#fff" strokeOpacity="0.4" strokeWidth="8" {...line} />
      </>
    ),
  },
};

export function Art({ art }: { art: ArtName }) {
  const scene = scenes[art];
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label={scene.label} direction="ltr" className="h-full w-full">
      <rect width="800" height="600" fill={scene.bg} />
      {scene.body}
    </svg>
  );
}
