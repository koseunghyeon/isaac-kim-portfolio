import axios from 'axios'

const BASE = (import.meta.env.VITE_API_URL ?? '') + '/api/v1'

const client = axios.create({ baseURL: BASE })

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export async function fetchProjects(featured?: boolean) {
  const params = featured !== undefined ? { featured } : {}
  const { data } = await client.get('/projects', { params })
  return data
}

export async function fetchProject(id: number) {
  const { data } = await client.get(`/projects/${id}`)
  return data
}

export async function createProject(payload: object) {
  const { data } = await client.post('/projects', payload)
  return data
}

export async function updateProject(id: number, payload: object) {
  const { data } = await client.put(`/projects/${id}`, payload)
  return data
}

export async function deleteProject(id: number) {
  const { data } = await client.delete(`/projects/${id}`)
  return data
}

export async function login(email: string, password: string) {
  const { data } = await client.post('/auth/login', { email, password })
  return data
}

export async function fetchAbout() {
  const { data } = await client.get('/about')
  return data
}
