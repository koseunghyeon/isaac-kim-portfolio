import { Link } from 'react-router-dom'
import type { Project } from '../types'

interface Props { project: Project }

export default function ProjectCard({ project }: Props) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="block bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_1px_3px_rgba(51,65,85,0.1)] hover:-translate-y-1 hover:shadow-[0px_10px_25px_-5px_rgba(51,65,85,0.1)] transition-all duration-300 group"
    >
      <div className="h-48 bg-surface-container-high overflow-hidden relative">
        {project.image_url ? (
          <img src={project.image_url} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary-container/40 to-tertiary-container/40">
            <span className="material-symbols-outlined text-5xl text-secondary/50">hub</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 bg-secondary/90 text-on-secondary rounded-full text-xs font-semibold">
            {project.category || 'AI/ML'}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-base font-semibold text-on-surface mb-2 line-clamp-2">{project.title}</h3>
        <p className="text-sm text-on-surface-variant mb-4 line-clamp-3">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 4).map(t => (
            <span key={t} className="px-2 py-0.5 bg-surface-variant text-on-surface rounded-full text-xs font-medium">{t}</span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-0.5 bg-surface-variant text-on-surface-variant rounded-full text-xs">+{project.technologies.length - 4}</span>
          )}
        </div>

        {project.role && (
          <p className="text-xs text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-base">person</span>
            {project.role}
          </p>
        )}
      </div>
    </Link>
  )
}
