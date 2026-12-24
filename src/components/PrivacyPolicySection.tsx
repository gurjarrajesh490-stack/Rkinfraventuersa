import { ExternalLink } from 'lucide-react';
import { ORGANIZATION, PRIVACY_CLAUSES } from '../data/organization';

export function PrivacyPolicySection() {
  const scrollToClause = (clauseId: string) => {
    const el = document.getElementById(`policy-${clauseId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="privacy-policy" className="bg-white">
      <div className="bg-[#F5F7FA] border-b border-[#DCE3EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide">
              Privacy &amp; Data Protection
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F33]">
              Privacy Policy
            </h1>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#334155]">
              Prepared in alignment with Google Play Developer Program Policies, Google AdMob
              disclosures, the UK GDPR, and the EU General Data Protection Regulation (GDPR).
            </p>
          </div>
          <div className="text-xs text-[#58677A] shrink-0">
            <p className="font-medium text-[#0B1F33]">Effective Date</p>
            <p className="mt-0.5 tabular-nums">{ORGANIZATION.effectiveDate}</p>
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 border border-[#DCE3EC] bg-[#F5F7FA] rounded-md p-5">
                <h2 className="text-xs font-semibold text-[#0B1F33] mb-3">Policy Contents</h2>
                <nav aria-label="Privacy policy sections">
                  <ol className="space-y-2">
                    {PRIVACY_CLAUSES.map((clause) => (
                      <li key={clause.id}>
                        <button
                          type="button"
                          onClick={() => scrollToClause(clause.id)}
                          className="w-full text-left flex items-baseline gap-2.5 text-sm text-[#334155] hover:text-[#0F2D4A] hover:underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          <span className="font-mono text-xs text-[#58677A] tabular-nums shrink-0">
                            {clause.number}
                          </span>
                          <span>{clause.title}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="mt-6 pt-4 border-t border-[#DCE3EC] text-xs leading-relaxed text-[#58677A]">
                  <p className="font-semibold text-[#0B1F33]">Data Controller</p>
                  <p className="mt-1">{ORGANIZATION.name}</p>
                  <p className="mt-0.5">
                    <a
                      href={`mailto:${ORGANIZATION.email}`}
                      className="text-[#0F2D4A] underline underline-offset-2"
                    >
                      {ORGANIZATION.email}
                    </a>
                  </p>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-10 max-w-[70ch]">
              {PRIVACY_CLAUSES.map((clause) => (
                <article
                  key={clause.id}
                  id={`policy-${clause.id}`}
                  className="scroll-mt-24 pb-8 border-b border-[#EEF2F6] last:border-b-0 last:pb-0"
                >
                  <h2 className="text-lg font-semibold tracking-tight text-[#0B1F33] flex items-baseline gap-3">
                    <span className="font-mono text-sm font-medium text-[#0F2D4A] tabular-nums shrink-0">
                      {clause.number}.
                    </span>
                    <span>{clause.title}</span>
                  </h2>

                  <div className="mt-3 space-y-3 text-[15px] leading-[1.68] text-[#334155]">
                    {clause.paragraphs.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>

                  {clause.bullets && (
                    <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#334155]">
                      {clause.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 w-1.5 h-1.5 bg-[#0F2D4A] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {clause.links && (
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                      {clause.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#0F2D4A] underline underline-offset-4 hover:text-[#163C61]"
                        >
                          {link.label}
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
