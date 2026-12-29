# Manish Choudhary | Site Reliability Engineer

A professional SRE portfolio and browser-based engineering lab built with Next.js, React and TypeScript. The site brings together a professional profile, reliability engineering demonstrations, infrastructure reference architecture, SLO calculations and incident-response exercises.

> **Honest telemetry boundary:** the SRE Lab uses deterministic synthetic scenarios. It is not connected to AWS, Kubernetes, employer systems or live monitoring providers. Reference architecture and case studies are labelled where they are conceptual rather than deployed work.

## Portfolio

- Home, About, Experience and Technical Skills
- Education, RHCSA Certification and Achievements
- Engineering Projects and case-study walkthroughs
- Resume preview and PDF download
- Contact page with a Gmail-draft workflow
- Floating local portfolio guide with curated profile Q&A (no paid AI API)

## SRE Engineering Lab

- Scenario-based exercises for API latency, database dependency degradation and traffic surges
- Incident-response stages: detect, triage, mitigate, verify and learn
- Scenario-dependent P95 latency trend and synthetic event stream
- Interactive AWS/Kubernetes-inspired reference architecture with component inspection
- Request-based availability, error-rate and error-budget calculator
- Observability guidance for metrics, logs and traces
- CI/CD lifecycle visualisation

All lab signals are synthetic and run in the browser. The calculator uses the eligible-request counts and objective supplied by the visitor; use an explicitly defined SLI event model for real services.

## Technology

- **Application:** Next.js, React, TypeScript and CSS
- **Engineering topics:** AWS, Linux, Docker, Kubernetes, Terraform, Ansible, Prometheus, Grafana, ELK Stack, New Relic, CloudWatch, OpenTelemetry, Jenkins, GitHub Actions, Bash and Python
- **Quality:** npm dependency audit, ESLint, TypeScript type-check, Node.js built-in unit tests, GitHub Actions CI and Dependabot

## Run locally

### Prerequisites

- Node.js 22 or later (the CI workflow uses Node 22)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/manish746320/SRE-Engineering-Command-Center.git
cd SRE-Engineering-Command-Center
```

### 2. Install locked dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Open <http://localhost:3000>.

### 4. Run quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

### 5. Run the production server locally

```bash
npm run start
```

## Optional site URL configuration

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin (for example, the Vercel URL assigned to this deployment) to enable absolute metadata and populated `sitemap.xml` URLs. Do not use a guessed URL. This variable is a public origin, not a secret.

## Application health endpoint

`GET /api/health` returns the portfolio application's process-level status, runtime environment, deployment commit identifier when available and check timestamp. The Command Center checks this endpoint in the visitor's browser every 60 seconds. It does **not** test AWS, Kubernetes, databases or external infrastructure.

`GET /api/github-repos` returns a small selection of public repositories from the GitHub unauthenticated API. The response is cached for one hour. It does not access private repositories or require a GitHub token; rate limits or API outages fall back to the public profile link.

## Delivery and maintenance

- `.github/workflows/ci.yml` runs install, lint, type-check, unit tests and a production build on pushes and pull requests to `main`.
- `.github/dependabot.yml` checks npm dependencies and GitHub Actions weekly.
- Security-related response headers are configured in `next.config.ts`.
- Environment files, credentials, local development state and build outputs are excluded through `.gitignore`.

## Professional profile

**Manish Choudhary** — Site Reliability Engineer · Pune, India

- Email: [mchoudhary07021@gmail.com](mailto:mchoudhary07021@gmail.com)
- LinkedIn: [Manish Choudhary](https://www.linkedin.com/in/Manish07)
- GitHub: [manish746320](https://github.com/manish746320)

**Certification:** Red Hat Certified System Administrator (RHCSA), credential ID `250-194-834`. Verify holder details and current status using the [official Red Hat verification portal](https://rhtapps.redhat.com/verify).

---

Designed and maintained by **Manish Choudhary**.
