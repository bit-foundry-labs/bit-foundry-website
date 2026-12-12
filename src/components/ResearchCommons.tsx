import { useState } from "react";

const research = [
  ["Trustworthy intelligence", "How can autonomous systems remain accountable and predictable?", "Embers and ForgeLoop: existing project directions."],
  ["Ecology of computation", "How can we reduce energy, water and material costs without sacrificing useful outcomes?", "Proposed research direction."],
  ["Frontiers of knowledge", "How can we map unresolved questions and connect evidence across disciplines?", "The Unsolved Atlas: proposed research platform."],
  ["Human cognitive development", "How can AI strengthen independent reasoning rather than create dependency?", "Interactive learning: existing work."],
  ["Wisdom across generations", "How can technology support community-led preservation of living knowledge?", "Native Voices: proposed initiative; no community partnership claimed."],
];
const charter = [
  ["Human autonomy", "Keep consequential decisions under meaningful human control."],
  ["Privacy", "Minimize data collection and prefer local processing where practical."],
  ["Safety", "Use least privilege, bounded execution and isolation appropriate to risk."],
  ["Accessibility", "Design for keyboard access, readable interfaces and affordable learning."],
  ["Transparency", "Document limitations, uncertainty and evidence behind claims."],
  ["Sustainability", "Measure resource use where feasible and choose the simplest sufficient computation."],
  ["Cultural sovereignty", "Require community authorization, control of access and reciprocal benefit for cultural contributions."],
  ["Intellectual independence", "Design learning tools that develop skills users can exercise without AI."],
];
export function ResearchCommons() {
  const [requests, setRequests] = useState(1000);
  const [energy, setEnergy] = useState(1);
  const [carbon, setCarbon] = useState(400);
  const annual = requests * energy * 365 / 1000;
  return (
    <div className="research-commons">
      <section id="research" aria-labelledby="research-title">
        <h2 id="research-title">Questions we're exploring</h2>
        <dl className="research-grid">{research.map(([name, question, status]) => <div key={name}><dt>{name}</dt><dd>{question}<small>{status}</small></dd></div>)}</dl>
      </section>
      <section id="charter" aria-labelledby="charter-title">
        <h2 id="charter-title">Ethical engineering charter</h2>
        <p>These are design commitments and review criteria, not a certification of existing products.</p>
        <dl className="research-grid">{charter.map(([name, practice]) => <div key={name}><dt>{name}</dt><dd>{practice}</dd></div>)}</dl>
        <h3>The boundaries of our work</h3>
        <p>We do not seek to profit from addictive design, exploit personal data, commodify sacred or restricted cultural knowledge, manipulate people through deception, or substitute automated authority for independent judgment.</p>
      </section>
      <section id="commons" aria-labelledby="commons-title">
        <h2 id="commons-title">The Commons</h2>
        <p>Open learning resources and starting points for independent inquiry. Cultural contributions require authorization from the communities that hold them.</p>
        <ul className="research-links">
          <li><a href="/labs/">Interactive computing labs</a></li>
          <li><a href="/learn/networking/">Computer networking</a></li>
          <li><a href="/learn/fortran/">Fortran</a></li>
          <li><a href="https://openalex.org/">OpenAlex scholarly discovery</a></li>
          <li><a href="https://plato.stanford.edu/">Stanford Encyclopedia of Philosophy</a></li>
        </ul>
        <p>Contemplative resources and community-authorized cultural collections are future additions, not available collections.</p>
      </section>
      <section id="ecology" aria-labelledby="ecology-title">
        <h2 id="ecology-title">The ecology of computation</h2>
        <p>Explore how workload volume, energy per request and electricity carbon intensity interact. Change one variable at a time, then compare outcomes.</p>
        <div className="ecology-experiment">
          <label>Daily requests: {requests.toLocaleString()}<input type="range" min="100" max="10000" step="100" value={requests} onChange={e => setRequests(Number(e.target.value))}/></label>
          <label>Hypothetical energy per request<select value={energy} onChange={e => setEnergy(Number(e.target.value))}><option value={0.3}>0.3 Wh</option><option value={1}>1 Wh</option><option value={5}>5 Wh</option></select></label>
          <label>Electricity carbon intensity: {carbon} g CO₂e/kWh<input type="range" min="50" max="900" step="50" value={carbon} onChange={e => setCarbon(Number(e.target.value))}/></label>
          <div className="ecology-results" aria-live="polite"><div><strong>{annual.toLocaleString(undefined,{maximumFractionDigits:1})}</strong> kWh/year</div><div><strong>{(annual*carbon/1000).toLocaleString(undefined,{maximumFractionDigits:1})}</strong> kg CO₂e/year</div></div>
          <small>Illustrative assumptions, not measurements of any AI provider. Excludes training, hardware manufacture, water and infrastructure overhead unless included in the energy input.</small>
        </div>
        <p>Future experiments: cooling and water stress, hardware lifecycles, carbon-aware scheduling and workload efficiency.</p>
      </section>
      <section id="journal" aria-labelledby="journal-title">
        <h2 id="journal-title">Field journal</h2>
        <article><h3>When is computation worth its cost?</h3><p>Every digital task depends on physical infrastructure. A useful starting point is to ask whether a task needs AI at all, whether a smaller model or conventional algorithm would suffice, and how we could measure the trade-off. Efficiency alone does not guarantee lower total consumption if demand grows.</p><p>Research prompt: compare two approaches to the same task using quality, latency and measured energy, while recording hardware and measurement boundaries.</p></article>
        <h3>Questions for future entries</h3>
        <p>Intelligence without consciousness; responsible autonomy; critical thinking and AI; intergenerational stewardship.</p>
      </section>
    </div>
  );
}
