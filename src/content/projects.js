// Projects and the role filters over them. `status` drives the badge; `link`
// is a browser demo, the live site, the case study page or a results write-up.

export const ROLE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'data', label: 'Data & Analytics' },
  { id: 'ml', label: 'AI/ML' },
  { id: 'backend', label: 'Backend & Distributed' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'systems', label: 'Systems' },
]

const ROLE_IDS = new Set(ROLE_FILTERS.map((f) => f.id))

// Reads ?role= from a query string and returns a known filter id, or 'all'.
export function roleFromSearch(search) {
  try {
    const value = new URLSearchParams(search).get('role')
    return value && ROLE_IDS.has(value) ? value : 'all'
  } catch {
    return 'all'
  }
}

export const PROJECTS = [
  {
    name: 'TractResponse',
    roles: ['data', 'ml'],
    sub: "Audit of the Census Bureau's Low Response Score against 2020 return rates",
    tech: ['Python', 'DuckDB (SQL)', 'pandas', 'scikit-learn', 'SHAP', 'pytest', 'GitHub Actions'],
    bullets: [
      "An independent audit of the Census Bureau's Low Response Score against 2020 Census return rates on 53,415 tracts. Gradient boosting trained only on pre-2020 data had the lowest error (RMSE 5.05 percentage points, against 5.27 for the published score and 5.54 for the 2010 rate carried forward) but did not clearly beat the published score",
      'The 95% state-bootstrap interval for the difference is -0.78 to +0.14, and the gain disappears with New York left out. Random-fold cross-validation on 2010 data gave RMSE 4.12 and state-grouped folds 4.51; the real 2020 error was 5.05',
      'Six public Census Bureau files (451 MB) checked against a SHA-256 manifest and combined in DuckDB SQL, with data-contract checks and a count of what each join keeps; 71,427 training tracts. The documents are rendered from the results files, with a check in CI. 158 tests, 99% coverage. No connection to the Census Bureau',
    ],
    github: 'https://github.com/carlous-roy/TractResponse',
    status: 'Results',
    link: 'https://github.com/carlous-roy/TractResponse/blob/main/docs/results.md',
  },
  {
    name: 'DiffLens',
    roles: ['ml', 'data', 'backend', 'fullstack'],
    sub: 'Calibrated change-risk model inside a code review service',
    tech: [
      'Python',
      'scikit-learn',
      'pandas',
      'PostgreSQL',
      'pgvector',
      'FastAPI',
      'Tree-sitter',
      'React',
      'Docker',
      'Ollama',
    ],
    bullets: [
      'A gradient-boosted change-risk model trained on ApacheJIT (106,674 commits, 15 Apache projects) with a per-project temporal split and isotonic calibration. On the newest 20% of commits: ROC-AUC 0.80, PR-AUC 0.468, Brier 0.134 against 0.160 for a constant prediction',
      'The training script generates the model card (split, per-project results, permutation and SHAP importance, limitations), so the published numbers cannot drift from the artefact. Every score carries per-feature attributions. Findings are embedded into pgvector and clustered to count repeats',
      'Tree-sitter parses Python and Java, so complexity and nesting depth are measured and rules never fire inside comments or strings. GitHub webhooks post inline review comments, with an optional LLM pass through Ollama. 291 tests, 91% coverage, four containers',
    ],
    github: 'https://github.com/carlous-roy/DiffLens-Engine',
    status: 'Demo',
    link: 'https://difflens.roycarlous.com',
  },
  {
    name: 'CodeAtlas',
    roles: ['data', 'ml'],
    sub: 'Semantic code search, measured with intervals on every metric',
    tech: ['Python', 'NumPy', 'sentence-transformers', 'BM25', 'Tree-sitter'],
    bullets: [
      'An evaluation harness for semantic search over four of my own projects: a corpus pinned by manifest (116 files, 11,819 lines), 36 labelled questions with a dev/test split, six retrieval strategies by three chunkings, and reruns that reproduce the results byte for byte',
      'Hit rate, recall, nDCG and MRR with a 95% bootstrap interval on every metric and a paired comparison behind every claim. The tables are rendered from the results files, and CI fails if the two disagree',
      'Shipped: Tree-sitter chunking, hybrid BM25 and embedding retrieval and a per-file cap, at hit rate@5 0.81 and MRR 0.577. Hybrid beats BM25 on MRR and the cap lifts recall@5 from 0.57 to 0.65; chunking choices are within noise, and a stock cross-encoder reranker makes ranking worse',
    ],
    github: 'https://github.com/carlous-roy/CodeAtlas',
    status: 'Case Study',
    link: '/case-studies/codeatlas.html',
  },
  {
    name: 'TaskForge',
    roles: ['backend', 'data', 'fullstack'],
    sub: 'SQL reports as CSV, built for the failure path',
    tech: [
      'Java 17',
      'SQL (H2)',
      'Spring Boot',
      'AWS SQS',
      'DynamoDB',
      'S3',
      'Testcontainers',
      'LocalStack',
      'Docker',
      'React',
    ],
    bullets: [
      'Three CSV reports (sales by product and region, inventory value with a low-stock flag, per-user and hourly activity) run in SQL on a seeded sample dataset, with summaries tested against their rows',
      'A REST API validates parameters per report type and enqueues jobs to SQS; independent workers upload the CSV to S3 behind presigned links. Idempotency keys enforced with a single DynamoDB transaction, so a duplicate submission gets a 409 with the original job even under concurrent requests, and versioned conditional writes so a slow worker cannot overwrite newer state',
      'Full-jitter backoff, a dead-letter queue after three deliveries, correlation IDs on every hop, a SIGTERM drain and rate limiting that works behind a proxy; a dashboard polls job state and queue depth. 106 unit and 19 integration tests in CI',
    ],
    github: 'https://github.com/carlous-roy/TaskForge-Engine',
    status: 'Demo',
    link: 'https://taskforge.roycarlous.com',
  },
  {
    name: 'GestureControl',
    roles: ['ml', 'systems'],
    sub: 'Hand-landmark signal processing to a relay module',
    tech: ['Python', 'MediaPipe', 'OpenCV', 'pyFirmata2', 'Arduino'],
    bullets: [
      "A One Euro filter on the MediaPipe hand-landmark coordinates in tracking mode, then finger rules in the hand's own frame with hysteresis and a three-frame confirmation, so rotation, scale and mirroring do not change the count",
      'A bench command times each stage per frame and reports medians and 95th percentiles; a simulate command replays recorded hands, and a JavaScript port shares the rules and golden vectors with the Python tests',
      'The relay path is fail-safe on every exit, including Ctrl-C, SIGTERM and a lost serial link, and an Arduino Firmata watchdog sketch releases the relays within a second if the host disappears. Started as my final-year project in 2022. 537 tests, mypy strict',
    ],
    github: 'https://github.com/carlous-roy/GestureControl-Engine',
    status: 'Demo',
    link: 'https://gesture.roycarlous.com',
  },
  {
    name: 'Portfolio',
    roles: ['fullstack', 'ml'],
    sub: 'This site',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Gemini API', 'Vercel'],
    bullets: [
      'Single-page React site with a timed intro sequence over a canvas particle backdrop, both skippable and switched off under reduced motion; dark and light themes that follow the OS preference and remember a choice; role-filtered project views with ?role= links',
      'Gemini assistant served through a serverless route that owns the system prompt, validates the message schema, checks the request origin, rate limits per instance and falls over to a second key in sequence. Replies are cached per conversation for the session. ESLint, Vitest and GitHub Actions on every push',
    ],
    github: 'https://github.com/carlous-roy/portfolio',
    status: 'Live',
    link: 'https://roycarlous.com',
  },
]
