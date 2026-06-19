import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { fetchProjects } from '../api/client'
import ProjectCard from '../components/ProjectCard'
import type { Project } from '../types'

export default function Home() {
  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ['projects', 'featured'],
    queryFn: () => fetchProjects(true),
  })

  return (
    <main className="flex-grow">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-container/10 to-secondary-container/10 py-24 md:py-36 px-4 md:px-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-6">
              AI Engineer · LLM / MLOps
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-on-surface mb-6 leading-tight tracking-tight">
              안녕하세요,<br />
              <span className="text-secondary">김이삭</span>입니다
            </h1>
            <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
              5년 차 AI 엔지니어로 LLM 기반 서비스 설계부터 MLOps 자동화까지 전 주기를 담당합니다.
              RAG 파이프라인, 모델 파인튜닝, Kubernetes 기반 서빙 인프라에 강점이 있습니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/projects" className="bg-secondary text-on-secondary px-6 py-3 rounded-lg font-medium hover:bg-secondary-container transition-colors shadow-sm">
                프로젝트 보기
              </Link>
              <Link to="/about" className="border border-outline-variant text-on-surface px-6 py-3 rounded-lg font-medium hover:bg-surface-variant transition-colors">
                소개 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-outline-variant/20 bg-surface-container-low py-10 px-4 md:px-12">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '5년+', label: '경력' },
            { value: '91%', label: 'RAG 검색 정확도' },
            { value: '12만', label: '일 평균 처리 요청' },
            { value: '0.7s', label: 'LLM 추론 지연(p95)' },
          ].map(s => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-secondary mb-1">{s.value}</p>
              <p className="text-sm text-on-surface-variant">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 md:py-24 px-4 md:px-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-on-surface mb-2">주요 프로젝트</h2>
              <p className="text-on-surface-variant">LLM, MLOps, 추천 시스템 분야의 핵심 프로젝트입니다</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center gap-1 text-secondary font-medium hover:text-secondary-container transition-colors text-sm">
              전체 보기
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-72 bg-surface-container rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.slice(0, 3).map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link to="/projects" className="inline-flex items-center gap-1 text-secondary font-medium text-sm">
              전체 프로젝트 보기
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="bg-surface-container-low py-16 px-4 md:px-12">
        <div className="max-w-[1280px] mx-auto text-center">
          <h2 className="text-2xl font-semibold text-on-surface mb-10">기술 스택</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['Python', 'FastAPI', 'LangChain', 'vLLM', 'PyTorch', 'Hugging Face', 'Kubernetes', 'Docker', 'MLflow', 'Airflow', 'Qdrant', 'PostgreSQL', 'Prometheus', 'Grafana'].map(t => (
              <span key={t} className="px-4 py-2 bg-surface-container-highest text-on-surface rounded-full text-sm font-medium">{t}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
