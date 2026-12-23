/** Faint drifting symbols from the five subjects, behind the hero. */
const symbols = [
  ["∫", "6%", "18%", "4.5rem", 0],
  ["Σ", "18%", "62%", "3rem", 2],
  ["π", "33%", "10%", "2.5rem", 4],
  ["{ }", "46%", "44%", "2.4rem", 1],
  ["√x", "4%", "48%", "2.2rem", 3],
  ["F=ma", "27%", "34%", "1.6rem", 5],
  ["μ", "12%", "84%", "3rem", 1.5],
  ["Δ", "40%", "76%", "2.6rem", 3.5],
] as const;

/** فقاعات زجاجية خفيفة: الموضع، القطر، تأخير الحركة. */
const bubbles = [
  ["3%", "12%", 64, 0],
  ["22%", "78%", 38, 3],
  ["41%", "6%", 24, 5],
  ["58%", "88%", 52, 1],
  ["92%", "70%", 30, 2],
  ["84%", "9%", 20, 4],
] as const;

export function Symbols() {
  return (
    <div aria-hidden dir="ltr" className="pointer-events-none absolute inset-0 hidden select-none md:block">
      {bubbles.map(([left, top, size, delay]) => (
        <span key={left} className="drift bubble" style={{ left, top, width: size, height: size, animationDelay: `-${delay}s` }} />
      ))}
      {symbols.map(([s, left, top, size, delay]) => (
        <span key={s} className="drift absolute font-display text-white/10" style={{ left, top, fontSize: size, animationDelay: `-${delay}s` }}>{s}</span>
      ))}
    </div>
  );
}
