import SectionKicker from '@/components/SectionKicker'
import type { Dictionary } from '@/app/[lang]/dictionaries'

type ExperienceDict = Dictionary['experience']

export default function Experience({ dict }: { dict: ExperienceDict }) {
  return (
    <section id="experiencia" className="reveal py-20 md:py-28">
      <SectionKicker index="03" label={dict.heading} />

      {/* Work experience */}
      <div className="flex flex-col gap-8 mb-8">
        {dict.work.map(({ period, role, place, bullets }) => (
          <div key={role} className="flex flex-col md:flex-row gap-2 md:gap-8 group">
            <div
              className="text-xs text-on-surface-variant w-44 shrink-0 pt-0.5"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {period}
            </div>
            <div className="flex-1 min-w-0">
              <h3
                className={`serif text-primary group-hover:text-secondary-container transition-colors ${
                  bullets.length === 0 ? 'text-3xl md:text-4xl' : 'text-xl'
                }`}
              >
                {role}
              </h3>
              <p
                className="text-xs text-outline mb-2"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {place}
              </p>
              {bullets.length > 0 && (
                <ul className="flex flex-col gap-1.5">
                  {bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm text-on-surface-variant leading-relaxed"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      <span className="text-secondary-container shrink-0 mt-0.5 select-none">›</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="border-t hairline pt-6">
        <p className="micro text-[0.7rem] text-outline mb-4">
          {dict.edu_label}
        </p>
        <div className="flex flex-col gap-4">
          {dict.education.map(({ period, degree, institution, note }) => (
            <div key={degree} className="flex flex-col md:flex-row gap-1 md:gap-8">
              <div
                className="text-xs text-on-surface-variant w-44 shrink-0"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {period}
              </div>
              <div>
                <p
                  className="text-sm font-semibold text-primary"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {degree}
                </p>
                <p
                  className="text-xs text-outline"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {institution}
                </p>
                {note && (
                  <p
                    className="text-xs text-secondary-container mt-1"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
