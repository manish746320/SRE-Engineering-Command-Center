export const profile = {
  name: "Manish Choudhary",
  role: "Site Reliability Engineer",
  location: "Pune, India",
  email: "mchoudhary07021@gmail.com",
  phoneDisplay: "+91 74929 77517",
  phoneLink: "+917492977517",
  linkedin: "https://www.linkedin.com/in/Manish07",
  github: "https://github.com/manish746320",
  resume: "/manish-choudhary-sre-resume.pdf",
  certificationId: "250-194-834",
  certificationUrl: "https://rhtapps.redhat.com/verify/?certId=250-194-834&isSearch=False&verify=Verify",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "SRE Lab", href: "/command-center" },
  { label: "Education", href: "/education" },
  { label: "Certifications", href: "/certifications" },
  { label: "Achievements", href: "/achievements" },
  { label: "Contact", href: "/contact" },
];

export const skillGroups = [
  {
    number: "01",
    title: "Cloud & Infrastructure",
    description: "Cloud platforms and hybrid production environments.",
    skills: ["AWS", "EC2", "EKS", "IAM", "S3", "Lambda", "Application Load Balancer", "On-prem infrastructure"],
  },
  {
    number: "02",
    title: "Operating Systems & Web Servers",
    description: "System administration and application delivery foundations.",
    skills: ["Linux", "Windows", "Nginx", "Apache Tomcat"],
  },
  {
    number: "03",
    title: "Containers & Orchestration",
    description: "Containerized workloads and Kubernetes operations.",
    skills: ["Docker", "Kubernetes", "Amazon EKS"],
  },
  {
    number: "04",
    title: "Infrastructure as Code",
    description: "Repeatable provisioning and configuration management.",
    skills: ["Terraform", "Ansible"],
  },
  {
    number: "05",
    title: "Monitoring & Observability",
    description: "Metrics, logs, traces, alerting and service visibility.",
    skills: ["Prometheus", "Grafana", "ELK Stack", "New Relic", "CloudWatch", "OpenTelemetry"],
  },
  {
    number: "06",
    title: "CI/CD & Automation",
    description: "Release workflows and operational scripting.",
    skills: ["Jenkins", "Git", "GitHub Actions", "Bash / Shell", "Python"],
  },
  {
    number: "07",
    title: "Reliability & Operations",
    description: "Production operations, incident response and continuous improvement.",
    skills: ["SLI / SLO", "MTTR", "Incident Response", "On-call", "RCA", "Postmortems", "ITIL"],
  },
  {
    number: "08",
    title: "Databases",
    description: "Data platforms listed in professional experience.",
    skills: ["MongoDB", "Oracle", "SQL"],
  },
];

export const experience = {
  company: "Cornerstone OnDemand",
  role: "Site Reliability Engineer",
  location: "Pune, India",
  period: "April 2024 – Present",
  summary:
    "Supporting business-critical production systems across AWS and on-prem environments, with a focus on Kubernetes operations, observability, infrastructure automation, CI/CD and incident management.",
  highlights: [
    "Operated Kubernetes (EKS and on-prem) and Dockerized microservices, including deployments, autoscaling, rolling upgrades, security patching and runtime troubleshooting.",
    "Implemented and maintained monitoring, logging and alerting using Prometheus, Grafana, ELK Stack and New Relic.",
    "Defined and tracked SLIs, SLOs and alert thresholds, contributing to a reported 20% reduction in MTTR.",
    "Automated infrastructure provisioning and configuration using Terraform and Ansible.",
    "Provisioned and managed AWS services including EC2, IAM, S3, Lambda, Application Load Balancers and EKS using Terraform.",
    "Maintained CI/CD pipelines using Jenkins, Git and GitHub Actions; participated in 24/7 on-call rotations, incident response, RCA and blameless postmortems.",
    "Automated recurring operational tasks such as health checks, log rotation, backups and cron jobs using Bash / Shell scripting.",
  ],
  technologies: ["AWS", "EKS", "Kubernetes", "Docker", "Terraform", "Ansible", "Prometheus", "Grafana", "ELK", "New Relic", "Jenkins", "GitHub Actions", "Bash"],
};

export const education = [
  {
    degree: "Master of Science (MS)",
    field: "Information Technology",
    institution: "HSNC University, Mumbai",
    period: "2021 – 2023",
    result: "9.79 CGPA",
    logo: "https://pimwp.s3-accelerate.amazonaws.com/2022/02/HSNC.jpg",
    logoAlt: "HSNC University emblem",
    website: "https://hsncu.edu.in/",
    kind: "postgraduate",
  },
  {
    degree: "Bachelor of Science (BSc)",
    field: "Information Technology",
    institution: "University of Mumbai, Mumbai",
    period: "2018 – 2021",
    result: "",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/ea/University_of_Mumbai_wordmark.svg",
    logoAlt: "University of Mumbai wordmark",
    website: "https://mu.ac.in/",
    kind: "undergraduate",
  },
];

export const certification = {
  name: "Red Hat Certified System Administrator",
  acronym: "RHCSA",
  provider: "Red Hat",
  credentialId: "250-194-834",
  verificationUrl: "https://rhtapps.redhat.com/verify?certId=250-194-834&isSearch=False&verify=Verify",
  providerUrl: "https://www.redhat.com/en/services/certification/rhcsa",
};

export const featuredProject = {
  title: "SRE Engineering Command Center",
  category: "Personal engineering project",
  status: "In development",
  summary:
    "A multi-page SRE portfolio and engineering showcase being built to demonstrate reliability engineering, observability, automation and production-minded delivery practices.",
  plannedFeatures: [
    "Responsive SRE portfolio and technical case studies",
    "Application health checks and uptime visibility",
    "Prometheus / Grafana observability demonstrations",
    "GitHub Actions CI/CD workflow",
    "Incident simulation and recovery walkthroughs",
    "A local portfolio Q&A guide using curated public profile information",
  ],
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub", "GitHub Actions", "Vercel"],
  github: profile.github,
};

// Add your personal profile URL by replacing null with the full https:// address.
// GitHub and LinkedIn are the only social profile URLs supplied so far.
export const socialProfiles = [
  { id: "github", label: "GitHub", short: "GH", href: profile.github, description: "Code, repositories and project work." },
  { id: "linkedin", label: "LinkedIn", short: "in", href: profile.linkedin, description: "Professional profile and networking." },
  { id: "instagram", label: "Instagram", short: "◎", href: null, description: "Personal Instagram profile." },
  { id: "youtube", label: "YouTube", short: "▶", href: null, description: "Videos, demonstrations and technical walkthroughs." },
  { id: "x", label: "X (Twitter)", short: "𝕏", href: null, description: "Professional updates and engineering notes." },
  { id: "facebook", label: "Facebook", short: "f", href: null, description: "Personal or professional Facebook profile." },
  { id: "google", label: "Google Developer Profile", short: "G", href: null, description: "Google Developer Profile and technical activity." },
];
