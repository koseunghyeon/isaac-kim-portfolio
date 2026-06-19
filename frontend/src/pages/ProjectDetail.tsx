import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { fetchProject } from '../api/client'
import type { Project } from '../types'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const { data: project, isLoading, isError } = useQuery<Project>({
    queryKey: ['project', id],
    queryFn: () => fetchProject(Number(id)),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <main className="flex-grow">
        <div className="h-64 bg-surface-container animate-pulse" />
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-16 space-y-6">
          {[1, 2, 3].map(i => <div key={i} className="h-24 bg-surface-container rounded-xl animate-pulse" />)}
        </div>
      </main>
    )
  }

  if (isError || !project) {
    return (
      <main className="flex-grow flex items-center justify-center py-24">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-error mb-4 block">error</span>
          <p className="text-on-surface-variant">프로젝트를 찾을 수 없습니다.</p>
          <Link to="/projects" className="mt-4 inline-block text-secondary hover:underline">← 목록으로</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="flex-grow">
      {/* Hero */}
      <section className="relative w-full h-64 md:h-96 bg-surface-container-low flex items-end">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-primary-container/30 to-secondary-container/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 to-transparent" />
        </div>
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 md:px-12 pb-10">
          <Link to="/projects" className="inline-flex items-center text-secondary hover:text-secondary-container transition-colors mb-6 text-sm group">
            <span className="material-symbols-outlined mr-1 group-hover:-translate-x-1 transition-transform text-base">arrow_back</span>
            프로젝트 목록
          </Link>
          <h1 className="text-2xl md:text-4xl font-bold text-on-background tracking-tight mb-4">{project.title}</h1>
          <div className="flex flex-wrap gap-6">
            {project.duration && (
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-outline text-base">calendar_month</span>
                <div>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider">기간</p>
                  <p className="text-sm text-on-surface font-medium">{project.duration}</p>
                </div>
              </div>
            )}
            {project.role && (
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-outline text-base">person</span>
                <div>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider">역할</p>
                  <p className="text-sm text-on-surface font-medium">{project.role}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <p className="text-lg text-on-surface-variant leading-relaxed">{project.description}</p>
            </div>

            {project.problem && (
              <div>
                <h2 className="text-2xl font-semibold text-on-surface mb-4">문제 상황</h2>
                <p className="text-on-surface-variant leading-relaxed">{project.problem}</p>
              </div>
            )}

            {project.solution && (
              <div>
                <h2 className="text-2xl font-semibold text-on-surface mb-4">해결 과정</h2>
                <p className="text-on-surface-variant leading-relaxed">{project.solution}</p>
              </div>
            )}

            {project.results.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold text-on-surface mb-6">성과</h2>
                <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {project.results.map((r, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-secondary mt-0.5 text-xl flex-shrink-0">check_circle</span>
                        <p className="text-on-surface font-medium">{r}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6 bg-surface-container-lowest p-6 rounded-xl shadow-[0px_1px_3px_rgba(51,65,85,0.1)] border border-surface-container-high">
              {project.technologies.length > 0 && (
                <div>
                  <h3 className="text-xs text-on-surface-variant uppercase tracking-wider mb-3 font-semibold">기술 스택</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map(t => (
                      <span key={t} className="px-2.5 py-1 bg-surface-variant text-on-surface rounded-full text-xs font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              )}

              {project.category && (
                <div>
                  <h3 className="text-xs text-on-surface-variant uppercase tracking-wider mb-2 font-semibold">카테고리</h3>
                  <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">{project.category}</span>
                </div>
              )}

              <div className="w-full h-px bg-outline-variant/30" />

              <div className="space-y-3">
                {project.demo_url && (
                  <a href={project.demo_url} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center w-full px-4 py-3 bg-secondary text-on-secondary rounded-lg text-sm font-medium hover:bg-secondary-container transition-colors shadow-sm">
                    <span className="material-symbols-outlined mr-2 text-base">open_in_new</span>
                    Live Demo
                  </a>
                )}
                {project.github_url && (
                  <a href={project.github_url} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center w-full px-4 py-3 bg-transparent border border-outline-variant text-on-surface rounded-lg text-sm font-medium hover:bg-surface-variant transition-colors">
                    <span className="material-symbols-outlined mr-2 text-base">code</span>
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
