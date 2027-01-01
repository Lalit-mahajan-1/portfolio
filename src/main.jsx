import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Copy,
  Check,
  CodeXml,
  BrainCircuit,
  Database,
  GraduationCap,
  BriefcaseBusiness,
  Award,
  Trophy,
  GitPullRequest,
  Menu,
  X,
  MapPin,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "./assets";
import Work, { Tags, Link } from "./Work";
import Stage from "./Stage";
import "./style.css";
import "./work.css";

gsap.registerPlugin(ScrollTrigger);
const email = "lalitmahajan444@gmail.com";
const leetcode = "https://leetcode.com/u/lalitmahajan133/";
const networks = [
  ["GitHub", "https://github.com/Lalit-mahajan-1"],
  ["LinkedIn", "https://www.linkedin.com/in/lalitmahajan7/"],
  ["LeetCode", leetcode],
];
const skills = [
  [
    CodeXml,
    "Full-stack",
    "development.",
    "I work across interfaces and APIs. For my customer inbox, I connected four independent messaging services to a shared conversation view.",
    "React,Next.js,TypeScript,React Native,Node.js,Express,FastAPI,Spring Boot",
  ],
  [
    BrainCircuit,
    "AI & machine",
    "learning.",
    "I build retrieval systems and AI agents. My multi-video search narrows a playlist to the most relevant videos before searching individual passages.",
    "Python,LangChain,LangGraph,RAG,PyTorch,Scikit-learn,Pinecone,AI agents",
  ],
  [
    Database,
    "Data &",
    "infrastructure.",
    "I keep time-sensitive requests fast by moving other work into the background. At LevelIQ, caching and precomputation cut report generation time by 30%.",
    "PostgreSQL,MongoDB,Redis,SQL,Redpanda,Docker,GitHub Actions,Sequelize",
  ],
];
function Socials() {
  return (
    <div className="socials">
      {networks.map(([name, url]) => (
        <a href={url} key={name} target="_blank" rel="noreferrer">
          <img
            width="21"
            height="21"
            src={asset(name.toLowerCase() + ".svg")}
            alt={name}
          />
        </a>
      ))}
    </div>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="wrap"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a href="#home" aria-label="Home">
        <img width="54" src={asset("mark.svg")} alt="LM" />
      </a>
      <nav className={open ? "show" : ""}>
        {[
          ["Expertise", "expertise"],
          ["Projects", "work"],
          ["Journey", "about"],
          ["Achievements", "coding"],
        ].map(([label, id]) => (
          <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a className="btn night" href="#contact">
        Let’s talk <ArrowUpRight />
      </a>
      <button
        className="menu"
        aria-label="Navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Intro() {
  return (
    <section data-scene="0" className="intro">
      <div className="hello">
        <img src={asset("lalit.webp")} alt="Portrait of Lalit Mahajan" />
        <div>
          <strong>Hi, I’m</strong>
          <span>
            <MapPin />
            Mumbai, India
          </span>
        </div>
      </div>
      <h1>
        Lalit
        <br />
        <em>Mahajan.</em>
      </h1>
      <h2>
        Software <span>&amp;</span> AI/ML Developer
      </h2>
      <p>
        I build real-time apps, AI agents, and the backend systems that keep
        them running.
      </p>
      <div className="actions">
        <a className="btn" href="#work">
          View projects <ArrowDown />
        </a>
        <a
          className="btn light"
          href={asset("Lalit-Mahajan.pdf")}
          download="Lalit-Mahajan.pdf"
        >
          Résumé <Download />
        </a>
      </div>
      <Socials />
    </section>
  );
}
function Expertise() {
  return (
    <div className="chapters" id="expertise">
      {skills.map(([Icon, title, word, desc, tags], i) => (
        <section className="chapter" data-scene={i + 1} key={title}>
          <div className="copy">
            <div className="kicker">
              <Icon />
              Expertise / 0{i + 1}
            </div>
            <h2>
              {title}
              <br />
              <em>{word}</em>
            </h2>
            <p>{desc}</p>
            <Tags items={tags} />
          </div>
        </section>
      ))}
    </div>
  );
}
function Journey() {
  return (
    <section id="about">
      <div className="wrap section">
        <div className="kicker">03 / Journey</div>
        <h2>
          Experience <em>& education.</em>
        </h2>
        <div className="timeline">
          <article>
            <div className="date">
              <BriefcaseBusiness />
              Sep 2026 – Present
            </div>
            <div>
              <small>Full-stack Developer · Remote</small>
              <h3>LevelIQ</h3>
              <p>
                I cut report generation time by 30%, from 1.0 to 0.7 seconds,
                with precomputation and caching. I also automated stock data
                imports with GitHub Actions and built mobile features in React
                Native.
              </p>
            </div>
          </article>
          <article>
            <div className="date">
              <GraduationCap />
              Aug 2023 – Present
            </div>
            <div>
              <small>B.Tech in Computer Engineering · Mumbai, India</small>
              <h3>Sardar Patel Institute of Technology</h3>
              <p>
                My coursework in algorithms, databases, operating systems, and
                computer networks shapes how I design software.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
function Achievements() {
  return (
    <section className="section wrap" id="coding">
      <div className="kicker">04 / Achievements</div>
      <h2>
        Beyond the <em>build.</em>
      </h2>
      <p>500+ DSA problems solved across LeetCode and GeeksforGeeks.</p>
      <div className="stats">
        <div>
          <strong>469</strong>
          <p>Problems solved on LeetCode</p>
          <div className="meter" />
          <div className="legend mono">
            <span>123 Easy</span>
            <span>284 Medium</span>
            <span>62 Hard</span>
          </div>
        </div>
        <div>
          <strong>780</strong>
          <p>Submissions in the past year</p>
          <div className="links">
            <Link href={leetcode}>LeetCode</Link>
            <Link href="https://www.geeksforgeeks.org/user/lalitmah7qi3/">
              GeeksforGeeks
            </Link>
          </div>
        </div>
      </div>
      <small className="mono">LeetCode snapshot · 01 Jan 2027</small>
      <div className="honors">
        {[
          [
            Trophy,
            "Odoo × Parul University Hackathon",
            "2026 Finalist · 2,500+ participants",
          ],
          [Trophy, "Hackrverse 2.0", "Finalist · 600+ teams"],
          [
            GitPullRequest,
            "GirlScript Summer of Code",
            "2026 Open Source Contributor",
          ],
          [
            Award,
            "Machine Learning A–Z",
            <Link href="https://www.udemy.com/certificate/UC-4a418796-2997-4038-8013-559f4eaf00db/">
              Udemy certificate
            </Link>,
          ],
        ].map(([Icon, title, detail]) => (
          <article key={title}>
            <Icon />
            <strong>{title}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  const [status, setStatus] = useState("");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      window.getSelection().selectAllChildren(document.getElementById("email"));
      setStatus("Email selected");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2300);
  }
  return (
    <footer id="contact">
      <div className="wrap section">
        <div className="kicker">05 / Contact</div>
        <h2>
          <a href={"mailto:" + email}>
            Let’s talk
            <ArrowUpRight />
          </a>
        </h2>
        <div className="contactrow">
          <a id="email" href={"mailto:" + email}>
            {email}
          </a>
          <button onClick={copy} aria-label="Copy email">
            {status ? <Check /> : <Copy />}
          </button>
        </div>
        <small role="status">{status}</small>
        <div className="bottom">
          <Socials />
          <small>© 2027 Lalit Mahajan</small>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
function App() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".intro > *", {
        y: 16,
        opacity: 0,
        stagger: 0.065,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "all",
      });
      gsap.utils
        .toArray(
          ".chapter .copy,.section h2,#projects article,.timeline article,.honors article,.stats>div",
        )
        .forEach((el) => {
          gsap.from(el, {
            y: 54,
            opacity: 0.12,
            scale: 0.965,
            ease: "power1.out",
            scrollTrigger: {
              trigger: el,
              start: "top 98%",
              end: "top 73%",
              scrub: 0.38,
              invalidateOnRefresh: true,
            },
          });
        });
      gsap.to(".reading", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });
    });
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      mm.revert();
    };
  }, []);
  return (
    <>
      <div className="reading" />
      <div id="home">
        <Header />
        <main className="story wrap">
          <Intro />
          <Stage />
          <Expertise />
        </main>
      </div>
      <Work />
      <Journey />
      <Achievements />
      <Contact />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
