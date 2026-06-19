import { useQuery } from '@tanstack/react-query'
import { fetchProjects } from '../api/client'
import ProjectCard from '../components/ProjectCard'
import type { Project } from '../types'

export default function Projects() {
  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: () => fetchProjects(),
  })

  return (
    <main className="flex-grow">
      <section className="bg-surface-container-low py-16 md:py-20 px-4 md:px-12 border-b border-outline-variant/20">
        <div className="max-w-[1280px] mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-on-surface mb-4 tracking-tight">프로젝트</h1>
          <p className="text-on-surface-variant text-lg">LLM, MLOps, 추천 시스템 분야의 실전 프로젝트 포트폴리오입니다.</p>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 md:px-12">
        <div className="max-w-[1280px] mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-72 bg-surface-container rounded-xl animate-pulse" />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-24 text-on-surface-variant">
              <span className="material-symbols-outlined text-6xl mb-4 block">folder_open</span>
              아직 등록된 프로젝트가 없습니다.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
