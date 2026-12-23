import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-neutral-900/80 backdrop-blur p-6 hover:bg-neutral-900/90 transition-colors">
      {/* Thumbnail */}
      {project.thumbnail && (
        <div className="mb-4 overflow-hidden rounded-lg">
          <img 
            src={project.thumbnail} 
            alt=""
            width={400}
            height={225}
            loading="lazy"
            className="w-full aspect-video object-cover"
          />
        </div>
      )}
      
      {/* Content */}
      <div className="flex flex-1 flex-col gap-3">
        <div>
          <h3 className="font-semibold text-neutral-100 group-hover:text-emerald-400 transition-colors">
            {project.title}
          </h3>
          {project.year && (
            <p className="text-xs text-neutral-400 mt-1">{project.year}</p>
          )}
        </div>
        
        <p className="text-sm text-neutral-300 leading-relaxed">
          {project.description}
        </p>
        
        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block rounded-md bg-emerald-500/10 px-2 py-1 text-xs text-emerald-400 border border-emerald-500/20"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Links */}
        <div className="mt-auto flex gap-2 pt-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              aria-label={`${project.demoLabel ?? 'Demo'}: ${project.title}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-3 py-2 text-xs font-medium text-neutral-950 hover:bg-emerald-400 transition-colors"
            >
              <svg aria-hidden className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {project.demoLabel ?? 'Demo'}
            </a>
          )}
          
          <a
            href={project.codeUrl}
            aria-label={`Code: ${project.title}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-white/10 px-3 py-2 text-xs font-medium text-neutral-200 hover:bg-white/5 transition-colors"
          >
            <svg aria-hidden className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Code
          </a>
        </div>
      </div>
    </div>
  )
}
