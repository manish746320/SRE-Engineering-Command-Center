/**
 * Answers questions from the public portfolio profile only.
 * Intent checks are deliberately specific: "work with" in a technology
 * question must not be mistaken for a request about employment history.
 */
export function answerQuestion(question) {
  const q = question.toLowerCase().replace(/\s+/g, " ").trim();

  if (/\b(hello|hi|hey|start)\b/.test(q)) {
    return {
      role: "assistant",
      text: "Hello! I'm the local portfolio guide. Ask about Manish's SRE experience, technical skills, education, certification, projects or contact details.",
    };
  }

  // Check technology/skills intent before employment intent. In particular,
  // "What technologies does Manish work with?" contains the word "work".
  if (/\b(skills?|technolog(?:y|ies)|tools?|stack|aws|kubernetes|terraform|prometheus|grafana|docker|ansible|jenkins|opentelemetry)\b/.test(q)) {
    return {
      role: "assistant",
      text: "Manish's profile lists a broad SRE toolkit: cloud and infrastructure—AWS (EC2, EKS, IAM, S3, Lambda and Application Load Balancer) plus on-premises environments; operating systems and web servers—Linux, Windows, Nginx and Apache Tomcat; containers—Docker and Kubernetes; Infrastructure as Code—Terraform and Ansible; monitoring and observability—Prometheus, Grafana, ELK Stack, New Relic, CloudWatch and OpenTelemetry; CI/CD and automation—Jenkins, Git, GitHub Actions, Bash / Shell and Python; databases—MongoDB, Oracle and SQL. His reliability practices include SLI/SLO, incident response, on-call, RCA and postmortems.",
      link: { href: "/skills", label: "Explore technical skills" },
    };
  }

  if (/\b(experience|cornerstone|work history|career|employment|job|responsibilities|professional background)\b|\bwhere does\b.*\bwork\b/.test(q)) {
    return {
      role: "assistant",
      text: "Manish is a Site Reliability Engineer at Cornerstone OnDemand in Pune (April 2024–present). His resume describes production support across AWS and on-premises environments, Kubernetes/EKS, Docker, observability, Terraform, Ansible, CI/CD, on-call response and postmortems.",
      link: { href: "/experience", label: "Read experience" },
    };
  }

  if (/\b(education|degree|university|cgpa|college)\b/.test(q)) {
    return {
      role: "assistant",
      text: "Manish completed an MS in Information Technology at HSNC University, Mumbai (2021–2023), with a supplied CGPA of 9.79. He also holds a BSc in Information Technology from Mumbai University (2018–2021).",
      link: { href: "/education", label: "View education" },
    };
  }

  if (/\b(certification|certificate|rhcsa|red hat)\b/.test(q)) {
    return {
      role: "assistant",
      text: "The profile lists the Red Hat Certified System Administrator (RHCSA) credential, ID 250-194-834. Use the direct Red Hat verification link on the Certifications page to confirm the holder and current status.",
      link: { href: "/certifications", label: "View certification" },
    };
  }

  if (/\b(projects?|case stud(?:y|ies)|github|repositories|code)\b/.test(q)) {
    return {
      role: "assistant",
      text: "Manish's main personal project is the SRE Engineering Command Center, a Next.js and TypeScript portfolio with a browser-based SRE lab, incident simulations, a conceptual infrastructure explorer, an SLI/SLO calculator and a local portfolio guide. The Projects page also presents three explicitly labelled engineering reference walkthroughs: Kubernetes workload reliability, repeatable AWS infrastructure automation, and observability/incident response. The reference walkthroughs are engineering designs, not claims of client delivery; the Command Center is a personal project in active development.",
      link: { href: "/projects", label: "Explore case studies" },
    };
  }

  if (/\b(incident|slo|sli|error budget|monitor|command center|operations|lab|architecture)\b/.test(q)) {
    return {
      role: "assistant",
      text: "The SRE Lab contains synthetic incident exercises, an interactive reference architecture, an SLO/error-budget calculator, observability guidance and a delivery workflow. Its generated metrics are labelled as simulated; no production telemetry is connected.",
      link: { href: "/command-center", label: "Open SRE Operations Lab" },
    };
  }

  if (/\b(achievement|mttr|20%|milestone)\b/.test(q)) {
    return {
      role: "assistant",
      text: "The Achievements page summarises supplied profile milestones, including RHCSA, the 9.79 master's CGPA, production operations experience and the resume-reported 20% MTTR improvement. The MTTR figure is not independently audited by this portfolio.",
      link: { href: "/achievements", label: "View milestones" },
    };
  }

  if (/\b(resume|cv|download)\b/.test(q)) {
    return {
      role: "assistant",
      text: "Manish's resume is available as a PDF on the Resume page.",
      link: { href: "/resume", label: "Open resume" },
    };
  }

  if (/\b(contact|email|phone|linkedin|hire|opportunit)\b/.test(q)) {
    return {
      role: "assistant",
      text: "You can contact Manish at mchoudhary07021@gmail.com, by phone at +91 74929 77517, or through LinkedIn. The contact form prepares a Gmail draft for the visitor to review and send.",
      link: { href: "/contact", label: "Open contact page" },
    };
  }

  return {
    role: "assistant",
    text: "I can answer from the public profile information available on this site. Try asking about experience, AWS and Kubernetes skills, education, RHCSA, engineering case studies, the SRE Lab, achievements or contact details.",
  };
}
