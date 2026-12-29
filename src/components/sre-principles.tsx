const principles = [
  {
    number: "01", verb: "MEASURE", title: "Define reliability",
    description: "Use service level indicators, objectives and error budgets to make reliability measurable and guide engineering trade-offs.",
    signal: "SLI · SLO · ERROR BUDGET",
    application: "Choose a user-centred indicator such as successful eligible requests, define a measurement window and agree an objective with service stakeholders.",
    example: "For a 99.9% availability objective over 30 days, the time-based budget is 43.2 minutes. A request-based SLI must instead use eligible request counts and its own event definition.",
    prompt: "Which user journey matters most, and what measurement would tell you that it is working?",
  },
  {
    number: "02", verb: "OBSERVE", title: "Understand the system",
    description: "Correlate metrics, logs and traces so teams can detect abnormal behaviour and understand user impact.",
    signal: "METRICS · LOGS · TRACES",
    application: "Use metrics to detect a symptom, structured logs to inspect events and distributed traces to follow a request across service boundaries.",
    example: "A rising P95 latency metric identifies a symptom. A trace can show that the slow span belongs to a downstream dependency; correlated logs can add request context.",
    prompt: "Can an operator move from an alert to the affected service and a useful trace without guessing?",
  },
  {
    number: "03", verb: "RESPOND", title: "Restore service safely",
    description: "Prioritise impact, communicate clearly, mitigate incidents and verify recovery before closing the loop.",
    signal: "DETECT · MITIGATE · RECOVER",
    application: "Establish an incident lead, assess customer impact, use documented runbooks and prefer reversible mitigations while protecting data integrity.",
    example: "A rollback may be safer than an untested hotfix when a recent release correlates with elevated errors. Verify recovery against the same user-facing SLI that detected the issue.",
    prompt: "What is the safest reversible action, and what signal will prove that it worked?",
  },
  {
    number: "04", verb: "LEARN", title: "Improve after incidents",
    description: "Use blameless reviews and root-cause analysis to turn incidents into durable engineering improvements.",
    signal: "RCA · POSTMORTEM · ACTIONS",
    application: "Document the timeline, contributing conditions, detection gaps and recovery decisions. Focus on system conditions rather than assigning personal blame.",
    example: "If alerting detected an outage late, an action might improve symptom-based alerts and test their routing—not simply remind an operator to watch the dashboard.",
    prompt: "Which system change would make this failure less likely, less harmful or easier to detect next time?",
  },
  {
    number: "05", verb: "AUTOMATE", title: "Reduce operational toil",
    description: "Automate repeatable work, standardise delivery and build safer paths for routine operations.",
    signal: "IaC · CI/CD · AUTOMATION",
    application: "Prioritise repetitive, manual and automatable tasks. Add validation, safe defaults, idempotency, observability and a clear rollback path.",
    example: "A deployment pipeline can run tests, validate configuration and require an approval before production promotion. Automation should reduce risk, not merely move a manual mistake into a script.",
    prompt: "Is this task repeated often enough to automate, and how will the automation fail safely?",
  },
];

export function SrePrinciples() {
  return (
    <section className="section shell section-spaced principles-section" aria-labelledby="principles-title">
      <div className="section-heading-row">
        <div>
          <span className="section-kicker">ENGINEERING PHILOSOPHY</span>
          <h2 id="principles-title">The SRE <span>feedback loop.</span></h2>
        </div>
        <p>Reliability is continuous work: define what matters, observe behaviour, respond to impact and feed every lesson back into the system. Expand a principle to see how it translates into practice.</p>
      </div>

      <div className="principles-layout">
        <div className="principles-visual" aria-label="Animated reliability feedback loop illustration">
          <svg viewBox="0 0 440 340" role="img" aria-labelledby="principles-svg-title">
            <title id="principles-svg-title">Five connected stages of the SRE feedback loop</title>
            <defs><linearGradient id="sreLoopGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent-2)" /></linearGradient></defs>
            <ellipse cx="220" cy="170" rx="145" ry="116" className="principles-orbit" />
            <ellipse cx="220" cy="170" rx="108" ry="83" className="principles-orbit principles-orbit-inner" />
            <path d="M220 54 C310 54 365 112 365 170 C365 246 300 286 220 286 C135 286 75 236 75 170 C75 104 132 54 220 54Z" className="principles-route" />
            <path d="M352 153 L366 170 L344 176" className="principles-arrow" />
            <circle cx="220" cy="54" r="10" className="principles-node node-measure" /><circle cx="365" cy="170" r="10" className="principles-node node-observe" /><circle cx="220" cy="286" r="10" className="principles-node node-respond" /><circle cx="75" cy="170" r="10" className="principles-node node-learn" /><circle cx="323" cy="260" r="7" className="principles-node node-automate" />
            <circle cx="220" cy="170" r="58" className="principles-core-ring" /><circle cx="220" cy="170" r="43" className="principles-core" />
            <text x="220" y="165" textAnchor="middle" className="principles-core-title">SRE</text><text x="220" y="183" textAnchor="middle" className="principles-core-subtitle">LEARN LOOP</text>
          </svg>
          <span className="principles-orbit-label orbit-label-top">MEASURE</span><span className="principles-orbit-label orbit-label-right">OBSERVE</span><span className="principles-orbit-label orbit-label-bottom">RESPOND</span><span className="principles-orbit-label orbit-label-left">LEARN</span><span className="principles-orbit-label orbit-label-automate">AUTOMATE</span><span className="principles-visual-caption">RELIABILITY IS A CONTINUOUS PRACTICE</span>
        </div>

        <div className="principles-grid">
          {principles.map((item) => (
            <details className="principle-card principle-interactive" key={item.number}>
              <summary>
                <div className="principle-card-top"><span>{item.number} / {item.verb}</span><i aria-hidden="true" /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small>{item.signal}</small>
                <span className="principle-expand-hint">Explore application <b aria-hidden="true">＋</b></span>
              </summary>
              <div className="principle-expanded-content">
                <div><strong>How it works</strong><p>{item.application}</p></div>
                <div><strong>Practical example</strong><p>{item.example}</p></div>
                <div className="principle-prompt"><strong>Think like an SRE</strong><p>{item.prompt}</p></div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
