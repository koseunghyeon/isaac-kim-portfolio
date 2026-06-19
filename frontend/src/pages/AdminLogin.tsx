import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/client'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await login(email, password)
      localStorage.setItem('admin_token', data.access_token)
      navigate('/admin/dashboard')
    } catch {
      setError('이메일 또는 비밀번호가 올바르지 않습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex-grow flex items-center justify-center px-4 py-16 bg-surface-container-low">
      <div className="w-full max-w-md">
        <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0px_10px_25px_-5px_rgba(51,65,85,0.1)] border border-surface-container-high">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-secondary-container rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-secondary text-2xl">lock</span>
            </div>
            <h1 className="text-2xl font-bold text-on-surface">관리자 로그인</h1>
            <p className="text-sm text-on-surface-variant mt-1">ISAAC KIM Portfolio</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-1.5">이메일</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@isaac-ai.dev"
                className="w-full px-4 py-2.5 border border-outline-variant rounded-lg text-on-surface bg-surface text-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-1.5">비밀번호</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 border border-outline-variant rounded-lg text-on-surface bg-surface text-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-error text-sm bg-error-container/30 px-3 py-2 rounded-lg">
                <span className="material-symbols-outlined text-base">error</span>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-secondary text-on-secondary py-3 rounded-lg font-medium text-sm hover:bg-secondary-container transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {loading ? '로그인 중...' : '로그인'}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
