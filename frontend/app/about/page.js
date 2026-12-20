import Link from 'next/link';
import Dots from '@/components/ui/Dots';

// Shown by year on the right. Edit freely.
const focus = [
  {
    year: '2024 – Now',
    title: 'Cloud infrastructure',
    desc: 'Lambda, DynamoDB, custom VPCs, CI/CD with GitHub Actions',
  },
  {
    year: '2022 – 2024',
    title: 'Frontend',
    desc: 'React, Next.js, Tailwind CSS, design-to-code',
  },
  {
    year: '2021 – 2022',
    title: 'Started web development',
    desc: 'HTML, CSS, core JavaScript',
  },
];

export const metadata = {
  title: 'About — Affan',
  description:
    'Software engineering student building on AWS: Lambda, DynamoDB, VPC, CI/CD. Looking for entry-level cloud infrastructure roles.',
};

export default function AboutPage() {
  return (
    <>
      <h1 className="sr-only">About</h1>

      <p className="para">
        I started in frontend with React and Next.js, then got more interested in the systems
        underneath: how requests route, how data persists, how deployments ship without downtime.
      </p>
      <p className="para">
        Right now I’m focused on AWS: Lambda, DynamoDB, IAM, VPC and EC2. I can build the frontend
        that consumes an API and the serverless backend behind it, and I want to bring that to
        infrastructure work.
      </p>

      <Dots />
      <h2 className="label">Education</h2>
      <div className="row row-between">
        <span>
          <b>BS Software Engineering</b>
          <br />
          <span className="muted">
            Khwaja Fareed University of Engineering &amp; Information Technology
          </span>
        </span>
        <span className="date">2027</span>
      </div>

      <Dots />
      <h2 className="label">Focus</h2>
      {focus.map((item) => (
        <div key={item.title} className="row row-between">
          <span>
            <b>{item.title}</b>
            <br />
            <span className="muted">{item.desc}</span>
          </span>
          <span className="date">{item.year}</span>
        </div>
      ))}

      <Dots />
      <h2 className="label">Contact</h2>
      <p className="mb-4">
        <Link href="/contact" className="s-link">
          Contact page
        </Link>
        ,{' '}
        <a href="https://github.com/bugfinn" target="_blank" rel="noopener noreferrer" className="s-link">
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
        </a>
        ,{' '}
        <a href="https://x.com/AffanNaveed004" target="_blank" rel="noopener noreferrer" className="s-link">
          X
        </a>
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
    </>
  );
}
