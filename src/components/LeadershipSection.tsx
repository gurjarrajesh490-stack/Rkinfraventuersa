import { useState } from 'react';
import { User } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/organization';

interface LeadershipSectionProps {
  compact?: boolean;
  onViewAbout?: () => void;
}

export function LeadershipSection({ compact = false, onViewAbout }: LeadershipSectionProps) {
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  return (
    <section
      className={
        compact
          ? 'bg-white border-t border-[#DCE3EC] py-14 sm:py-16'
          : 'bg-white border-t border-[#DCE3EC] py-14 sm:py-16'
      }
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DCE3EC]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide mb-1.5">
              Leadership Team
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F33]">
              People Behind RK INFRA &amp; VENTURES
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
              Our leadership team combines hands-on engineering, product strategy, and market
              execution — backed by <strong className="font-semibold text-[#0B1F33] tabular-nums">100+ completed projects</strong>.
            </p>
          </div>

          {onViewAbout && (
            <button
              type="button"
              onClick={onViewAbout}
              className="text-sm font-medium text-[#0F2D4A] underline underline-offset-4 decoration-[#B9C8D9] hover:decoration-[#0F2D4A] self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
            >
              View full profile
            </button>
          )}
        </div>

        <div className="mt-8 max-w-[960px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="bg-white border border-[#DCE3EC] rounded-md overflow-hidden flex flex-col max-w-[320px] w-full mx-auto"
            >
              <div className="aspect-square bg-[#F0F4F8] overflow-hidden border-b border-[#DCE3EC]">
                {!failedPhotos[member.id] ? (
                  <img
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedPhotos((prev) => ({ ...prev, [member.id]: true }))
                    }
                    className={`w-full h-full object-cover object-top ${member.objectPositionClass}`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#F0F4F8] text-[#0F2D4A]">
                    <User className="w-10 h-10" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-[#0F2D4A]">{member.role}</p>
                <h3 className="mt-1 text-base font-bold tracking-tight text-[#0B1F33]">
                  {member.name}
                </h3>
                {member.secondaryRole && (
                  <p className="mt-0.5 text-[11px] text-[#58677A]">{member.secondaryRole}</p>
                )}
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#334155]">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
