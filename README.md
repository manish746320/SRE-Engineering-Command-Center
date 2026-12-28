
# Manish Choudhary — SRE Portfolio

A professional, multi-page Site Reliability Engineering portfolio built with Next.js and TypeScript.

The website showcases professional experience, SRE skills, education, certification, engineering projects and practical reliability demonstrations.

## Website Routes

| Route | Description |
|---|---|
| `/` | Home, professional introduction and SRE principles |
| `/about` | Professional profile and engineering approach |
| `/experience` | Cornerstone OnDemand experience |
| `/skills` | Technical skills organized by SRE domain |
| `/projects` | Engineering projects and GitHub integration |
| `/command-center` | Interactive SRE reliability dashboard |
| `/education` | Master's degree and Bachelor's degree |
| `/certifications` | RHCSA certification and verification |
| `/contact` | Professional contact details and enquiry form |
| `/resume` | PDF resume preview and download |
| `/api/health` | Application health endpoint |

There is no Communities page or file-upload service.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- CSS
- Responsive UI design

### SRE and DevOps
- AWS
- Docker
- Kubernetes
- Terraform
- Ansible
- Jenkins
- GitHub Actions
- Linux

### Monitoring and Observability
- Prometheus
- Grafana
- ELK Stack
- New Relic
- OpenTelemetry

### Deployment
- GitHub
- Vercel

## Professional Profile

Manish Choudhary

Site Reliability Engineer
Pune, India

Professional experience:
- Cornerstone OnDemand
- Site Reliability Engineer
- April 2024 – Present

Education:
- Master of Science – Information Technology
- HSNC University, Mumbai
- 9.79 CGPA
- 2021–2023

- Bachelor of Science – Information Technology
- Mumbai University
- 2018–2021

Certification:
- Red Hat Certified System Administrator (RHCSA)
- Credential ID: 250-194-834

The certification verification link is provided on the Certifications page. Credential status should be confirmed through Red Hat's official verification service.

## SRE Command Center

The Command Center provides interactive engineering demonstrations, including:

- Application health overview
- Reliability metrics
- SLO and error-budget concepts
- Service topology
- Incident simulation
- Recovery demonstrations

Important: Dashboard metrics and incident scenarios are simulated demonstration data unless explicitly connected to an external monitoring source.

The website does not claim that simulated values are real production telemetry.

## Application Health API

The portfolio provides:

GET /api/health

Example response:

{
  "status": "ok",
  "service": "manish-sre-portfolio",
  "environment": "development",
  "version": "local",
  "checkedAt": "..."
}

This endpoint reports application health. It does not independently verify AWS, Kubernetes or external infrastructure health.

## Contact Form

The Contact page provides:

- Full name
- Email address
- Enquiry category
- Subject
- Message

The form prepares a Gmail compose message addressed to:

mchoudhary07021@gmail.com

The visitor must review and manually send the email.

The portfolio does not store enquiries, upload attachments or claim that a message has been sent automatically.

Direct email, phone, LinkedIn and GitHub contact options are also available.

## Social Profiles

The following profile links are supported:

- GitHub
- LinkedIn
- Instagram
- YouTube
- X / Twitter
- Facebook
- Google

GitHub and LinkedIn use the supplied profile URLs. Other platforms remain placeholders until actual profile URLs are provided.

GitHub:
https://github.com/manish746320

## Resume

The resume PDF is served from:

public/manish-choudhary-sre-resume.pdf

The Resume page provides an embedded preview and download options.

The PDF is intentionally publicly accessible so recruiters can view and download it. It may contain personal contact information.

## Design Features

- Responsive multi-page layout
- Professional navigation
- Dark and light theme
- Theme-aware colour system
- Animated infrastructure preloader
- SRE principles and reliability concepts
- Interactive dashboard demonstrations
- Service topology visualizations
- Accessible keyboard navigation
- Reduced-motion support
- Responsive mobile layout

## Local Development Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### 1. Clone the repository

git clone https://github.com/manish746320/SRE-Engineering-Command-Center.git

### 2. Enter the project directory

cd SRE-Engineering-Command-Center

### 3. Install dependencies

npm ci

### 4. Start development server

npm run dev

Open:

http://localhost:3000

## Production Build

Run:

npm run build

Start the production server locally:

npm run start

## Security Practices

- No passwords, API keys or access tokens should be committed.
- Local environment files are excluded using `.gitignore`.
- No R2 storage or Cloudflare upload credentials are required.
- No database credentials are required by the current website.
- Public contact information is intentionally displayed.
- The public resume should be reviewed before deployment.
- Never upload confidential company information or production credentials.

## Deployment Strategy

The portfolio is designed for personal hosting on Vercel using its free Hobby offering, subject to its eligibility and usage limits.

The public deployment can use a free:

*.vercel.app

hostname.

No paid custom domain or AWS infrastructure is necessary for the initial portfolio deployment.

Free-tier limits and provider policies can change. Monitor usage and avoid enabling paid services without reviewing their costs.

## Future Engineering Improvements

Planned enhancements include:

- Real external uptime monitoring
- Application performance monitoring
- OpenTelemetry integration
- Production SLO tracking
- GitHub Actions CI/CD
- Infrastructure architecture demonstrations
- Incident response and recovery exercises
- AI-powered portfolio assistant

Future functionality will be clearly distinguished from implemented features.

---

Designed and maintained by Manish Choudhary.

Site Reliability Engineer | Pune, India
