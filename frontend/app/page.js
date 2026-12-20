import Link from 'next/link'
import Dots from '@/components/ui/Dots'
import WorkList from '@/components/sections/WorkList'
import WritingList from '@/components/sections/WritingList'
import { getBlogPosts } from '@/lib/api'

export default async function Home() {
  const posts = await getBlogPosts()
  const latest = [...posts]
    .sort((a, b) => new Date(b.Date) - new Date(a.Date))
    .slice(0, 3)

  return (
    <>
      <h1 className="sr-only">Affan Naveed</h1>

       <p className="para">
        I’m a software engineering student at KFUEIT, graduating in 2027, focused on{' '}
        DevOps and  cloud engineering.
      </p>
      <p className="para">
        I care about designing resilient, automated infrastructure on AWS—turning manual workflows
        into reproducible code with Terraform, Docker, and CI/CD pipelines, while keeping security
        and cost efficiency built in from day one. Along the way, I{' '}
        <Link href="/blog" className="s-link">
          write
        </Link>{' '}
        about system architecture, trade-offs, and the lessons learned from breaking and fixing real
        systems.
      </p>
      <p className="para">
        Always open to conversations about DevOps, cloud architecture, and building reliable
        software.{' '}
        <Link href="/contact" className="s-link">
          Say hello
        </Link>
        , or find me on{' '}
        <a
          href="https://github.com/bugfinn"
          target="_blank"
          rel="noopener noreferrer"
          className="s-link"
        >
          GitHub
        </a>
        ,{' '}
        <a
          href="https://www.linkedin.com/in/affan-naveed-b2696237a/"
          target="_blank"
          rel="noopener noreferrer"
          className="s-link"
        >
          LinkedIn
        </a>{' '}
        or{' '}
        <a href="https://x.com/AffanNaveed004" target="_blank" rel="noopener noreferrer" className="s-link">
          X
        </a>
        .
      </p>
     <a
  className="btn group"
  href="/Affan_Naveed_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  <span>Download resume</span>
  <span className="font-mono text-xs text-[var(--text-3)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-1)]">
    ↗
  </span>
</a>

      <Dots />
      <h2 className="label">Work</h2>
      <WorkList />

      {latest.length > 0 && (
        <>
          <Dots />
          <h2 className="label">Writing</h2>
          <WritingList posts={latest} />
        </>
      )}
    </>
  )
}
