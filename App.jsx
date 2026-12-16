import { useEffect, useState } from "react";
import "./App.css";
import photo from "./src/assets/Kavya.png";

/* ---------- Edit your details here ---------- */
const PROFILE = {
  name: "Kavya R",
  first: "Kavya",
  initials: "KR",
  email: "kavyagowda19003@gmail.com",
  phone: "+91 81230 41688",
  location: "Bengaluru, India",
  // 1) Photo: put a PNG with a transparent background in /src/assets and import it, e.g.
  //    import photo from "./assets/kavya.png";  then set  photo: photo
  photo: photo,
  // 2) Resume: put your PDF in /public and keep this path in sync
  resume: "/data_resume (1).pdf",
  links: { github: "https://github.com/kavyagowda1903", linkedin: "https://www.linkedin.com/in/kavya-r-261695398/"},
};

const NAV = ["About", "Experience", "Projects", "Skills", "Education"];

const PROJECTS = [
  {
    title: "Decathlon Sales Data Analytics Dashboard",
    stack: ["Power BI", "Excel", "SQL", "DAX", "Power Query"],
    chart: "bars",
    points: [
      "Analyzed sales data to find revenue trends, product performance, customer purchasing patterns and regional insights.",
      "Built interactive Power BI dashboards with KPIs, charts, slicers and filters to monitor sales performance.",
      "Cleaned and transformed data in Power Query and wrote DAX measures for revenue, sales growth and product performance.",
      "Identified top-performing products, sales opportunities and areas to improve.",
    ],
  },
  {
    title: "Sales Insights Data Analysis Project",
    stack: ["Power BI", "SQL", "Excel", "DAX", "Power Query"],
    chart: "line",
    points: [
      "Analyzed sales data to find revenue trends, top products, customer behavior and regional performance.",
      "Created interactive dashboards and calculated business KPIs to highlight sales growth opportunities.",
      "Used SQL queries and data modeling to extract, transform and organize the data for analysis.",
    ],
  },
  {
    title: "Hospital Risk Management Dashboard",
    stack: ["Microsoft Excel", "Pivot Tables", "Charts"],
    chart: "donut",
    points: [
      "Analyzed hospital data to find potential risks, patient trends and operational performance indicators.",
      "Built an interactive Excel dashboard with Pivot Tables, charts, slicers and conditional formatting to support healthcare decisions.",
      "Tracked KPIs and surfaced risk patterns to support better resource allocation and operations.",
    ],
  },
];

const SKILLS = [
  { group: "Data analysis", items: ["Excel", "SQL", "Power BI", "Pandas", "NumPy"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL"] },
  { group: "Programming", items: ["Python", "JavaScript", "HTML5", "CSS"] },
  { group: "Tools & platforms", items: ["Git", "GitHub", "VS Code", "Firebase"] },
  { group: "AI tools", items: ["Cursor AI", "GitHub Copilot", "ChatGPT", "Gemini", "Claude"] },
];

const EXPERIENCE = [
  "Cleaned, processed and analyzed structured datasets with Python (Pandas, NumPy) and SQL to find trends, patterns and inconsistencies.",
  "Extracted, filtered and aggregated business data in MySQL to produce insights for decision-making.",
  "Built interactive Power BI and Excel dashboards to track KPIs and monitor business performance.",
  "Used Pivot Tables, charts and conditional formatting to summarize data and spot performance trends.",
  "Ran exploratory data analysis to uncover relationships and opportunities, and presented the findings.",
];

const EDUCATION = [
  { title: "B.E. Computer Science", place: "GECM, Hassan (Visvesvaraya Technological University)", years: "2023 – 2026", score: "CGPA 8.23 / 10" },
  { title: "PU College, PCMB", place: "GoodWill PU College, Bangalore", years: "2020 – 2022", score: "Percentage: 90%" },
];

const CERTS = [
  "Data Analytics – VStand4U",
  "Microsoft Excel for Data Analytics",
  "SQL and Database Management",
  "GenAI Powered Data Analytics Job Simulation – Tata Consultancy Services",
];

/* ---------- Small components ---------- */
function Logo({ name }) {
  return (
    <a href="#top" className="brand" aria-label={`${name} home`}>
      <svg viewBox="0 0 32 28" width="30" height="26" aria-hidden="true">
        <rect x="2" y="16" width="7" height="10" rx="1" />
        <rect x="12.5" y="9" width="7" height="17" rx="1" />
        <rect x="23" y="2" width="7" height="24" rx="1" />
      </svg>
      <span>{name.split(" ")[0]}.data</span>
    </a>
  );
}

/* Decorative chart art: shapes only, no invented figures */
function ChartArt({ type }) {
  if (type === "line")
    return (
      <svg viewBox="0 0 240 120" role="img" aria-label="Line chart illustration" className="art">
        <path d="M0 100H240M0 60H240M0 20H240" className="grid" />
        <path d="M8 96 L48 74 L88 82 L128 44 L168 52 L232 14 V120 H8Z" className="area" />
        <path d="M8 96 L48 74 L88 82 L128 44 L168 52 L232 14" className="line" />
      </svg>
    );
  if (type === "donut")
    return (
      <svg viewBox="0 0 240 120" role="img" aria-label="Donut chart illustration" className="art">
        <circle cx="70" cy="60" r="40" className="ring" />
        <circle cx="70" cy="60" r="40" className="ring seg" strokeDasharray="110 252" />
        <circle cx="70" cy="60" r="40" className="ring seg2" strokeDasharray="50 252" strokeDashoffset="-120" />
        <rect x="140" y="30" width="80" height="8" rx="4" className="bar" />
        <rect x="140" y="56" width="60" height="8" rx="4" className="bar b2" />
        <rect x="140" y="82" width="70" height="8" rx="4" className="bar b3" />
      </svg>
    );
  const h = [48, 72, 56, 96, 80, 108];
  return (
    <svg viewBox="0 0 240 120" role="img" aria-label="Bar chart illustration" className="art">
      <path d="M0 110H240" className="grid" />
      {h.map((v, i) => (
        <rect key={i} x={14 + i * 38} y={110 - v} width="24" height={v} rx="3" className={i % 2 ? "bar b2" : "bar"} />
      ))}
    </svg>
  );
}

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/* ---------- Page ---------- */
export default function App() {
  const [project, setProject] = useState(0);
  const active = useActiveSection(NAV.map((n) => n.toLowerCase()));
  const p = PROJECTS[project];
  const socials = Object.entries(PROFILE.links).filter(([, v]) => v);

  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <Logo name={PROFILE.name} />
          <nav aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n}>
                  <a href={`#${n.toLowerCase()}`} aria-current={active === n.toLowerCase() ? "true" : undefined}>{n}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="cta" href="#contact">Contact Me</a>
        </div>
      </header>

      <main className="wrap" id="top">
        <section className="hero" aria-label="Introduction">
          <p className="hi">Hi! I’m {PROFILE.first}</p>

          <div className="stage">
  <div className="disc" />
  {PROFILE.photo && (
    <img
      className="photo"
      src={PROFILE.photo}
      alt={PROFILE.name}
    />
  )}
</div>

          <h1 className="title">
            <span className="t1">DATA</span>
            <span className="t2">ANALYST</span>
          </h1>

          <a className="dl" href={PROFILE.resume} download>Download my Resume</a>

          <div className="goal">
            <h2>Goal</h2>
            <p>“My goal is to turn <b>data</b> into information, and information into <b>insight</b>.”</p>
          </div>
        </section>

        <Section id="about" title="About">
          <div className="about">
            <div>
              <p>I’m a Data analyst at heart. I like taking a messy table, finding what’s wrong with it, and turning it into something a manager can read in a minute.</p>
              <p>My work covers extracting data with SQL, cleaning it in Python and Power Query, and presenting trends, KPIs and risks through dashboards and reports.</p>
            </div>
            <dl className="facts">
              <div><dt>Role</dt><dd>Data Analyst Trainee</dd></div>
              <div><dt>Location</dt><dd>{PROFILE.location}</dd></div>
              <div><dt>Degree</dt><dd>B.E. Computer Science</dd></div>
              <div><dt>Core tools</dt><dd>SQL, Power BI, Python, Excel</dd></div>
            </dl>
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <article className="card job">
            <header>
              <div><h3>Data Analyst Trainee</h3><p className="muted">VStand4U · Bengaluru</p></div>
              <span className="pill">Jan 2026 – Present</span>
            </header>
            <ul>{EXPERIENCE.map((t) => <li key={t}>{t}</li>)}</ul>
          </article>
        </Section>

        <Section id="projects" title="Projects">
          <div className="projects">
            <div className="tabs" role="tablist" aria-label="Projects">
              {PROJECTS.map((x, i) => (
                <button key={x.title} role="tab" aria-selected={i === project} className={i === project ? "tab on" : "tab"} onClick={() => setProject(i)}>
                  <span>{x.title}</span>
                  <small>{x.stack.slice(0, 3).join(" · ")}</small>
                </button>
              ))}
            </div>
            <article className="card detail" role="tabpanel" key={p.title}>
              <ChartArt type={p.chart} />
              <h3>{p.title}</h3>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid">
            {SKILLS.map((s) => (
              <div className="card" key={s.group}>
                <h3 className="small">{s.group}</h3>
                <div className="chips">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education & certifications">
          <div className="grid two">
            {EDUCATION.map((e) => (
              <div className="card" key={e.title}>
                <h3 className="small">{e.title}</h3>
                <p className="muted">{e.place}</p>
                <p>{e.years} · {e.score}</p>
              </div>
            ))}
          </div>
          <ul className="certs">{CERTS.map((c) => <li key={c}>{c}</li>)}</ul>
        </Section>

        <section id="contact" className="contact">
          <h2>Let’s work together</h2>
          <p>I’m looking for data analyst roles where I can turn data into clear decisions. Send me a message and I’ll reply soon.</p>
          <div className="btns">
            <a className="btn light" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a className="btn ghost" href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}>{PROFILE.phone}</a>
            {socials.map(([k, v]) => <a key={k} className="btn ghost" href={v} target="_blank" rel="noreferrer">{k}</a>)}
          </div>
        </section>
      </main>

      <footer className="wrap foot">© 2026 {PROFILE.name}</footer>
    </>
  );
}