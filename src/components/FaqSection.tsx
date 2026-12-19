import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-white py-16 sm:py-22 lg:py-24 border-t border-[#123B2E]/8 scroll-mt-18"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#9A7A3A]">
            Helpful Answers
          </p>
          <h2 className="mt-2.5 font-display font-semibold text-[#123B2E] text-[clamp(2rem,3.5vw,3.05rem)] leading-[1.12] [text-wrap:balance]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-base text-[#4A5F57] leading-relaxed">
            Common questions from families and pilgrims planning their stay at Ganesha
            Sadan.
          </p>
        </div>

        <div className="mt-10 border-t border-[#123B2E]/12 divide-y divide-[#123B2E]/12">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 flex items-start justify-between gap-5 text-left group cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-display text-lg font-semibold text-[#C7A665] tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] sm:text-base font-medium text-[#123B2E] group-hover:text-[#0D2F24] leading-snug">
                        {item.question}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#123B2E]/15 text-[#123B2E] group-hover:border-[#C7A665] group-hover:text-[#9A7A3A] transition-colors shrink-0"
                    >
                      <Plus
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  className="faq-panel"
                >
                  <div className="faq-panel-inner">
                    <p className="pb-5 pl-9 sm:pl-10 pr-10 text-sm sm:text-[15px] text-[#4A5F57] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
