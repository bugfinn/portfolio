import Link from 'next/link'
import { projects } from '@/lib/projects'

export default function WorkList() {
  return (
    <div>
      {projects.map((p) => (
        <Link key={p.slug} href="/projects" className="row">
          <i className="tile select-none" style={{ '--h': p.hue }}>
            {p.initial}
          </i>
          <span className="work-text">
            <b>{p.name}</b> <span className="muted">/ {p.short}</span>
          </span>
        </Link>
      ))}
    </div>
  )
}
