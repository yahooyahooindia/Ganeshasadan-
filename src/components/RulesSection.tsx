import { HOUSE_RULES } from '../data/siteData';

export function RulesSection() {
  return (
    <section id="rules" className="bg-[#F8F5EC] py-16 sm:py-22 lg:py-24 scroll-mt-18">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#9A7A3A]">
            Guest Guidelines
          </p>
          <h2 className="mt-2.5 font-display font-semibold text-[#123B2E] text-[clamp(2rem,3.5vw,3.05rem)] leading-[1.12] [text-wrap:balance]">
            Rules &amp; Regulations
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-base text-[#4A5F57] leading-relaxed">
            A few simple guidelines help us keep Ganesha Sadan serene, safe, and welcoming
            for every family and pilgrim staying with us.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {HOUSE_RULES.map((rule) => (
            <article
              key={rule.number}
              className="bg-white rounded-xl border border-[#123B2E]/10 p-6 sm:p-7 flex flex-col"
            >
              <span className="font-display text-2xl font-semibold text-[#C7A665] leading-none tabular-nums">
                {rule.number}
              </span>
              <h3 className="mt-3 font-display text-[22px] font-semibold text-[#123B2E] leading-snug">
                {rule.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#4A5F57] leading-relaxed">
                {rule.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
