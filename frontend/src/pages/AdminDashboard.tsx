import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { fetchProjects, deleteProject, createProject, updateProject } from '../api/client'
import type { Project, ProjectFormData } from '../types'

const DEFAULT_FORM: ProjectFormData = {
  title: '', description: '', problem: '', solution: '',
  results: [], technologies: [], category: '', image_url: '',
  github_url: '', demo_url: '', is_featured: true, status: 'completed',
  duration: '', role: '',
}

function ProjectModal({ project, onClose }: { project?: Project; onClose: () => void }) {
  const qc = useQueryClient()
  const [form, setForm] = useState<ProjectFormData>(
    project
      ? { ...project, results: project.results, technologies: project.technologies }
      : DEFAULT_FORM
  )
  const [resultsText, setResultsText] = useState(form.results.join('\n'))
  const [techText, setTechText] = useState(form.technologies.join(', '))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSave() {
    if (!form.title.trim() || !form.description.trim()) {
      setError('제목과 설명은 필수입니다.')
      return
    }
    setSaving(true)
    setError('')
    const payload = {
      ...form,
      results: resultsText.split('\n').filter(Boolean),
      technologies: techText.split(',').map(t => t.trim()).filter(Boolean),
    }
    try {
      if (project) {
        await updateProject(project.id, payload)
      } else {
        await createProject(payload)
      }
      await qc.invalidateQueries({ queryKey: ['projects'] })
      onClose()
    } catch {
      setError('저장에 실패했습니다.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-surface-container-lowest rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-outline-variant/30">
          <h2 className="text-lg font-semibold text-on-surface">{project ? '프로젝트 수정' : '프로젝트 추가'}</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 space-y-4">
          {[
            { label: '제목 *', key: 'title' as const },
            { label: '카테고리', key: 'category' as const },
            { label: '기간', key: 'duration' as const },
            { label: '역할', key: 'role' as const },
            { label: 'GitHub URL', key: 'github_url' as const },
            { label: 'Demo URL', key: 'demo_url' as const },
          ].map(({ label, key }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-on-surface mb-1">{label}</label>
              <input
                type="text"
                value={(form[key] as string) || ''}
                onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-on-surface mb-1">설명 *</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface mb-1">문제 상황</label>
            <textarea rows={2} value={form.problem || ''} onChange={e => setForm(f => ({ ...f, problem: e.target.value }))}
              className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface mb-1">해결 과정</label>
            <textarea rows={2} value={form.solution || ''} onChange={e => setForm(f => ({ ...f, solution: e.target.value }))}
              className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface mb-1">성과 (줄바꿈으로 구분)</label>
            <textarea rows={3} value={resultsText} onChange={e => setResultsText(e.target.value)}
              className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface mb-1">기술 스택 (쉼표로 구분)</label>
            <input type="text" value={techText} onChange={e => setTechText(e.target.value)}
              className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary" />
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" id="featured" checked={form.is_featured} onChange={e => setForm(f => ({ ...f, is_featured: e.target.checked }))}
              className="w-4 h-4 accent-secondary" />
            <label htmlFor="featured" className="text-sm text-on-surface">주요 프로젝트로 표시</label>
          </div>

          {error && <p className="text-error text-sm">{error}</p>}
        </div>

        <div className="flex gap-3 p-6 border-t border-outline-variant/30">
          <button onClick={onClose} className="flex-1 border border-outline-variant text-on-surface py-2.5 rounded-lg text-sm font-medium hover:bg-surface-variant transition-colors">
            취소
          </button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 bg-secondary text-on-secondary py-2.5 rounded-lg text-sm font-medium hover:bg-secondary-container transition-colors disabled:opacity-50">
            {saving ? '저장 중...' : '저장'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [modal, setModal] = useState<'create' | Project | null>(null)
  const [deleting, setDeleting] = useState<number | null>(null)

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: () => fetchProjects(),
  })

  function handleLogout() {
    localStorage.removeItem('admin_token')
    navigate('/admin/login')
  }

  async function handleDelete(id: number) {
    if (!confirm('정말 삭제하시겠습니까?')) return
    setDeleting(id)
    try {
      await deleteProject(id)
      await qc.invalidateQueries({ queryKey: ['projects'] })
    } finally {
      setDeleting(null)
    }
  }

  return (
    <main className="flex-grow bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-on-surface">관리자 대시보드</h1>
            <p className="text-sm text-on-surface-variant mt-1">프로젝트를 관리합니다</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setModal('create')}
              className="flex items-center gap-2 bg-secondary text-on-secondary px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-secondary-container transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-base">add</span>
              새 프로젝트
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 border border-outline-variant text-on-surface px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-surface-variant transition-colors"
            >
              <span className="material-symbols-outlined text-base">logout</span>
              로그아웃
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: '전체 프로젝트', value: projects.length, icon: 'folder' },
            { label: '주요 프로젝트', value: projects.filter(p => p.is_featured).length, icon: 'star' },
            { label: '완료', value: projects.filter(p => p.status === 'completed').length, icon: 'check_circle' },
            { label: '진행 중', value: projects.filter(p => p.status === 'in_progress').length, icon: 'pending' },
          ].map(s => (
            <div key={s.label} className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-secondary text-xl">{s.icon}</span>
                <span className="text-xs text-on-surface-variant">{s.label}</span>
              </div>
              <p className="text-2xl font-bold text-on-surface">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-surface-container-lowest rounded-xl border border-surface-container-high overflow-hidden">
          <div className="p-5 border-b border-outline-variant/20">
            <h2 className="font-semibold text-on-surface">프로젝트 목록</h2>
          </div>

          {isLoading ? (
            <div className="p-8 space-y-3">
              {[1, 2, 3].map(i => <div key={i} className="h-12 bg-surface-container rounded animate-pulse" />)}
            </div>
          ) : projects.length === 0 ? (
            <div className="py-16 text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-5xl mb-3 block">folder_open</span>
              프로젝트가 없습니다. 새 프로젝트를 추가해보세요.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-surface-container text-on-surface-variant text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3 text-left">제목</th>
                    <th className="px-5 py-3 text-left hidden md:table-cell">카테고리</th>
                    <th className="px-5 py-3 text-left hidden md:table-cell">상태</th>
                    <th className="px-5 py-3 text-left hidden lg:table-cell">주요</th>
                    <th className="px-5 py-3 text-right">액션</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {projects.map(p => (
                    <tr key={p.id} className="hover:bg-surface-container/50 transition-colors">
                      <td className="px-5 py-4 font-medium text-on-surface">{p.title}</td>
                      <td className="px-5 py-4 text-on-surface-variant hidden md:table-cell">
                        <span className="px-2 py-0.5 bg-surface-variant rounded-full text-xs">{p.category || '—'}</span>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.status === 'completed' ? 'bg-tertiary-container/30 text-on-tertiary-container' : 'bg-secondary/10 text-secondary'}`} style={p.status === 'completed' ? {color:'#3cafa2'} : {}}>
                          {p.status === 'completed' ? '완료' : '진행 중'}
                        </span>
                      </td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        {p.is_featured ? <span className="material-symbols-outlined text-secondary text-base">star</span> : <span className="material-symbols-outlined text-outline-variant text-base">star_border</span>}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setModal(p)}
                            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-secondary transition-colors"
                            title="수정"
                          >
                            <span className="material-symbols-outlined text-base">edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete(p.id)}
                            disabled={deleting === p.id}
                            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-error-container/30 hover:text-error transition-colors disabled:opacity-50"
                            title="삭제"
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modal !== null && (
        <ProjectModal
          project={modal === 'create' ? undefined : modal as Project}
          onClose={() => setModal(null)}
        />
      )}
    </main>
  )
}
