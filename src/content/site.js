// Site-wide content: names, navigation, links and the hero and about copy.
// Edit content here, not in the section components.

export const NAME = 'Roy Carlous Christudass'
export const SHORT_NAME = 'Roy'
export const HEADLINE = 'Software Engineer'
export const TAGLINE = 'Data analysis, machine learning and backend systems, built end to end'
export const SITE_URL = 'https://roycarlous.com'

export const CONTACT = {
  email: 'roy4edu@gmail.com',
  phone: '+13264671939',
  phoneDisplay: '(326) 467-1939',
  github: 'https://github.com/carlous-roy',
  linkedin: 'https://linkedin.com/in/roy-carlous-c',
  formEndpoint: 'https://formspree.io/f/xqedbdpw',
}

export const RESUME_PATH = '/Roy_Resume.pdf'

// Greetings cycle in the hero. `lang` marks the language for assistive tech.
export const GREETINGS = [
  { text: 'வணக்கம்', lang: 'ta', duration: 4000 },
  { text: 'Hi', lang: 'en', duration: 2000 },
  { text: 'Bonjour', lang: 'fr', duration: 2000 },
  { text: 'Hola', lang: 'es', duration: 2000 },
  { text: 'नमस्ते', lang: 'hi', duration: 2000 },
  { text: '你好', lang: 'zh', duration: 2000 },
  { text: 'こんにちは', lang: 'ja', duration: 2000 },
  { text: 'مرحبا', lang: 'ar', duration: 2000 },
  { text: 'Привет', lang: 'ru', duration: 2000 },
]

export const NAV = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const HERO_EDUCATION = [
  { degree: 'MS Computer Science', where: 'WSU, USA' },
  { degree: 'BE Electronics and Communication Engineering', where: 'SIST, India' },
]

export const PHOTOS = [
  { src: '/roy-suit.jpg', width: 800, height: 800 },
  { src: '/roy-mural.jpg', width: 800, height: 800 },
  { src: '/roy-coat.jpg', width: 800, height: 800 },
]

export const ABOUT = [
  "I'm a software engineer working on data analysis, machine learning and the systems around them. Most of what I build ends up the same shape: data coming in, a model or some logic over it, a measurement of how well that works, and an API and a front end someone actually uses. In the projects below that means an audit of a published Census Bureau score against the 2020 returns, a change-risk model scored on held-out commits, a retrieval evaluation with a bootstrap interval on every metric, and SQL reports whose summaries are tested against their rows. I like working across all of it rather than owning one layer.",
  "Before my master's I spent January 2022 to August 2024 at HCLTech, contracted to Teradyne, and was promoted twice in two years. I got into data work there: I built the team's first Power BI dashboard on a SQL Server mirror of Jira, tracking defect velocity and backlog age, and later ran the defect dashboards in client reviews, where mean time to resolution and defect clusters by platform, module and instrument set code-review and staffing priorities. I also wrote the Python tooling that pulled call stacks out of crash dumps and compared profiler reports across nightly builds to flag memory and execution-time regressions. The codebase was the C++ and C#/.NET instrument drivers behind Teradyne's IG-XL test platform. That software controlled physical hardware, so bugs were expensive and I got good at tracing them, and I ended up owning the customer escalations the dashboards tracked.",
  "I finished my M.S. in Computer Science at Wright State University in August 2026, and I'm now a Data Analyst (Planner II) at the Maryland Department of Planning, in the State Data & Analysis Center.",
]
