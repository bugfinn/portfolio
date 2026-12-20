// Single source of truth for projects. Used by the home page (Work list)
// and the /projects page.
export const projects = [
  {
    slug: 'pixelq',
    name: 'PixelQ',
    short: 'Hardened image pipeline in Docker Compose',
    description:
      'A hardened image pipeline in Docker Compose. Uploads become three WebP sizes through a BullMQ queue and workers. The API and workers run read-only with no internet, and CI scans and publishes every image.',
    tags: ['Docker Compose', 'Node.js', 'BullMQ', 'GitHub Actions'],
    github: 'https://github.com/bugfinn/pixelq',
    live: null,
    hue: 250,
    initial: 'P',
  },
  {
    slug: 'finopsguard',
    name: 'FinOpsGuard',
    short: 'Cloud cost governance on the AWS Free Tier',
    description:
      'An event-driven, serverless cost governance engine. It monitors spend, enforces tagging policies and safely cleans up orphaned resources, all on AWS Always Free services.',
    tags: [
      'Terraform',
      'AWS Lambda (Python)',
      'OPA',
      'GitHub Actions',
      'AWS IAM & SNS',
      'Slack webhooks',
    ],
    github: 'https://github.com/bugfinn/finopsguard',
    live: null,
    hue: 150,
    initial: 'F',
  },
  {
    slug: 'serverless-blog',
    name: 'Serverless Blog Engine',
    short: 'Lambda and DynamoDB, no API Gateway',
    description:
      'A blog backend on AWS Lambda and DynamoDB using native Function URLs. No API Gateway, and free at personal traffic scale.',
    tags: ['AWS Lambda', 'DynamoDB', 'Node.js', 'Serverless'],
    github: 'https://github.com/bugfinn/portfolio',
    live: null,
    hue: 65,
    initial: 'S',
  },
  {
    slug: 'portfolio',
    name: 'This portfolio',
    short: 'Next.js on Vercel with an AWS backend',
    description:
      'Next.js on Vercel with automatic deploys, light and dark themes, and AWS-powered features like the view counter and contact form.',
    tags: ['Next.js', 'Tailwind CSS', 'Vercel', 'AWS'],
    github: 'https://github.com/bugfinn/portfolio',
    live: 'https://portfolio-tau-two-vtnj2hljh0.vercel.app',
    hue: 20,
    initial: 'A',
  },
]
