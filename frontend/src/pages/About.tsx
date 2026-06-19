import { useQuery } from '@tanstack/react-query'
import { fetchAbout } from '../api/client'
import type { About } from '../types'

export default function AboutPage() {
  const { data: about, isLoading } = useQuery<About>({
    queryKey: ['about'],
    queryFn: fetchAbout,
  })

  if (isLoading) {
    return (
      <main className="flex-grow">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-16 space-y-6">
          {[1, 2, 3].map(i => <div key={i} className="h-32 bg-surface-container rounded-xl animate-pulse" />)}
        </div>
      </main>
    )
  }

  if (!about) return null

  return (
    <main className="flex-grow">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-container/10 to-secondary-container/10 py-16 md:py-24 px-4 md:px-12 border-b border-outline-variant/20">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="w-24 h-24 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-5xl text-secondary">person</span>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-on-surface tracking-tight mb-2">{about.name}</h1>
              <p className="text-secondary font-semibold mb-4">{about.title}</p>
              <p className="text-on-surface-variant leading-relaxed max-w-2xl">{about.summary}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <a href={`mailto:${about.contact.email}`} className="flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors">
              <span className="material-symbols-outlined text-base">email</span>{about.contact.email}
            </a>
            <span className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-base">phone</span>{about.contact.phone}
            </span>
            <a href={about.contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors">
              <span className="material-symbols-outlined text-base">code</span>GitHub
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-12 space-y-16">
        {/* Work Experience */}
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-8">경력</h2>
          <div className="space-y-8">
            {about.work_experiences.map((w, i) => (
              <div key={i} className="bg-surface-container-lowest p-6 md:p-8 rounded-xl border border-surface-container-high shadow-[0px_1px_3px_rgba(51,65,85,0.08)]">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-on-surface">{w.company}</h3>
                    <p className="text-secondary font-medium">{w.role}</p>
                    <p className="text-sm text-on-surface-variant">{w.team}</p>
                  </div>
                  <span className="text-sm text-on-surface-variant whitespace-nowrap">{w.period}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {w.technologies.map(t => (
                    <span key={t} className="px-2 py-0.5 bg-secondary/10 text-secondary rounded-full text-xs font-medium">{t}</span>
                  ))}
                </div>
                <ul className="space-y-2">
                  {w.achievements.map((a, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-tertiary-container text-base mt-0.5 flex-shrink-0" style={{color:'#3cafa2'}}>arrow_forward_ios</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-8">기술 스택</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(about.skills).map(([category, skills]) => (
              <div key={category} className="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high">
                <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider mb-3">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map(s => (
                    <span key={s} className="px-2.5 py-1 bg-surface-variant text-on-surface rounded-full text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-8">학력</h2>
          <div className="space-y-4">
            {about.education.map((e, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center md:justify-between bg-surface-container-lowest p-6 rounded-xl border border-surface-container-high">
                <div>
                  <h3 className="font-semibold text-on-surface">{e.school}</h3>
                  <p className="text-sm text-on-surface-variant">{e.degree} · GPA {e.gpa}</p>
                </div>
                <span className="text-sm text-on-surface-variant mt-2 md:mt-0">{e.period}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Certs + Awards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <h2 className="text-2xl font-semibold text-on-surface mb-6">자격증</h2>
            <div className="space-y-3">
              {about.certifications.map((c, i) => (
                <div key={i} className="flex justify-between items-center bg-surface-container-lowest px-4 py-3 rounded-lg border border-surface-container-high text-sm">
                  <span className="text-on-surface font-medium">{c.name}</span>
                  <span className="text-on-surface-variant">{c.date}</span>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-on-surface mb-6">수상</h2>
            <div className="space-y-3">
              {about.awards.map((a, i) => (
                <div key={i} className="flex justify-between items-center bg-surface-container-lowest px-4 py-3 rounded-lg border border-surface-container-high text-sm">
                  <span className="text-on-surface font-medium">{a.name}</span>
                  <span className="text-on-surface-variant">{a.date}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
