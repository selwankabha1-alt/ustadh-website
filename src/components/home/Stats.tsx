import { Counter } from "@/components/motion";
import { stats } from "@/content/company";

export function Stats() {
  return (
    <section aria-labelledby="stats-title" className="bg-cobalt py-20 text-white md:py-28">
      <div className="shell">
        <h2 id="stats-title" className="font-sans text-lg">بالأرقام</h2>
        <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 text-lg">{s.label}</dt>
              <dd className="whitespace-nowrap font-display text-[clamp(1.75rem,8.5vw,3.75rem)] font-bold leading-tight sm:text-[clamp(1.75rem,5.2vw,4.5rem)]">
                <bdi dir="ltr"><Counter value={s.value} suffix={s.suffix} /></bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
