import { useState } from "react";
import { highlights, archive } from "./projects";
import {
  ArrowUpRight,
  Search,
  ArrowDown,
  ArrowUp,
  MessagesSquare,
  Play,
  ChartNoAxesCombined,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  FileVideo,
} from "lucide-react";

const git = "https://github.com/Lalit-mahajan-1/";
export const Tags = ({ items }) => (
  <div className="tags">
    {items.split(",").map((t) => (
      <span key={t}>{t}</span>
    ))}
  </div>
);
export const Link = ({ href, children }) => (
  <a className="link" target="_blank" rel="noopener noreferrer" href={href}>
    {children} <ArrowUpRight />
  </a>
);
const icons = [FileVideo, MessagesSquare, ChartNoAxesCombined];
const samples = [
  [
    [
      "Attention",
      "Why use attention?",
      "Attention helps a model focus on the parts of an input that matter most for each prediction.",
      "03:42",
      "08:15",
    ],
    [
      "Embeddings",
      "What are embeddings?",
      "Embeddings represent data as vectors so that related concepts can be found by similarity.",
      "01:26",
      "06:18",
    ],
    [
      "Retrieval",
      "How does retrieval work?",
      "A search finds passages relevant to the question before the model drafts a grounded answer.",
      "04:21",
      "09:08",
    ],
  ],
  [
    [
      "Gmail",
      "Order update",
      "Can I change my delivery address?",
      "Please share the updated address so I can check whether the order has shipped.",
    ],
    [
      "WhatsApp",
      "Delivery help",
      "My parcel is two days late.",
      "Sorry for the delay. Could you share your tracking number so I can check on it?",
    ],
    [
      "Twitter",
      "Product help",
      "Is this available in blue?",
      "I can check the blue version for you. Which size would you like?",
    ],
  ],
  [
    [
      "Attendance",
      [82, 75, 63, 69, 77, 86, 92],
      "Attendance improved over the last four weeks.",
    ],
    [
      "Engagement",
      [80, 85, 76, 69, 68, 60, 58],
      "Check in about barriers to participation.",
    ],
    [
      "Coursework",
      [52, 65, 61, 73, 77, 84, 90],
      "Recent assignments show steady progress.",
    ],
  ],
];
function Preview({ index }) {
  const [active, setActive] = useState(0);
  const items = samples[index],
    [label, headline, copy, first, last] = items[active];
  const Icon = icons[index];
  return (
    <div className={"preview preview" + index}>
      <div className="appframe">
        <div className="appbar">
          <Icon />
          {["Playlist assistant", "Team inbox", "Class overview"][index]}
          <span>Interactive example</span>
        </div>
        <div className="choices">
          {items.map(([item], i) => (
            <button
              key={item}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="example" key={label} aria-live="polite">
          {index === 0 ? (
            <>
              <strong>{headline}</strong>
              <div className="response">
                <Sparkles />
                {copy}
              </div>
              <div className="sources">
                {[first, last].map((stamp, i) => (
                  <span key={stamp}>
                    <Play />
                    Video {i + 1} · {stamp}
                  </span>
                ))}
              </div>
            </>
          ) : index === 1 ? (
            <>
              <strong>{headline}</strong>
              <div className="incoming">{copy}</div>
              <div className="response">
                <Sparkles />
                <div>
                  <b>Suggested reply</b>
                  {first}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="readingline">
                <strong>{label}</strong>
                <b>{headline.at(-1)}%</b>
              </div>
              <div className="bars" aria-label="Seven weekly percentages">
                {headline.map((v, i) => (
                  <span
                    key={i}
                    style={{ height: v + "%" }}
                    title={"Week " + (i + 1) + " · " + v + "%"}
                  />
                ))}
              </div>
              <div className="insight">{copy}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
function Spotlight() {
  const [selected, setSelected] = useState(0);
  const [name, repo, description, tags, action, url, outcome, domain] =
    highlights[selected];
  return (
    <div id="projects">
      <div
        className="switcher"
        role="group"
        aria-label="Choose a featured project"
      >
        {highlights.map(([title], i) => {
          const Icon = icons[i];
          return (
            <button
              key={title}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              <Icon />
              {title}
            </button>
          );
        })}
      </div>
      <article className="showcase">
        <div className="detail" key={repo} aria-live="polite">
          <div className="mono">
            0{selected + 1} / {domain}
          </div>
          <h3>{name}</h3>
          <p>{description}</p>
          <div className="outcome">
            <CheckCircle2 />
            {outcome}
          </div>
          <Tags items={tags} />
          <div className="ctas">
            {url && (
              <a className="btn" href={url} target="_blank" rel="noreferrer">
                {action}
                <ArrowUpRight />
              </a>
            )}
            <Link href={git + repo}>Source code</Link>
          </div>
        </div>
        <Preview index={selected} key={selected} />
      </article>
    </div>
  );
}
export default function Work() {
  const [filter, setFilter] = useState("All"),
    [search, setSearch] = useState(""),
    [expanded, setExpanded] = useState(false);
  const results = archive.filter(
    (p) =>
      (filter === "All" || p[2] === filter) &&
      p
        .slice(0, 4)
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const showAll = expanded || search.trim() || filter !== "All";
  return (
    <section className="section wrap" id="work">
      <div className="kicker">02 / Projects</div>
      <div className="titlebar">
        <h2>
          Selected <em>projects.</em>
        </h2>
        <a href="#more">
          More projects ({archive.length}) <ArrowDown />
        </a>
      </div>
      <Spotlight />
      <div className="index" id="more">
        <h3>
          More projects <sup aria-live="polite">{results.length}</sup>
        </h3>
        <label className="search">
          <Search />
          <input
            type="search"
            placeholder="Search more projects"
            aria-label="Search more projects"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      <div className="filters">
        {["All", ...new Set(archive.map((p) => p[2]))].map((t) => (
          <button
            key={t}
            aria-pressed={filter === t}
            onClick={() => {
              setFilter(t);
              setExpanded(false);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div id="archive">
        {(showAll ? results : results.slice(0, 5)).map(
          ([title, id, type, desc, label, url]) => (
            <article key={id}>
              <div>
                <Link href={git + id}>{title}</Link>
                {url && (
                  <small>
                    <Link href={url}>{label}</Link>
                  </small>
                )}
              </div>
              <p>{desc}</p>
              <span className="mono">{type}</span>
            </article>
          ),
        )}
      </div>
      {!results.length && (
        <p>
          No matches.{" "}
          <button
            className="reset"
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
      {!search.trim() && filter === "All" && (
        <button
          className="expand"
          aria-expanded={expanded}
          onClick={() => {
            setExpanded(!expanded);
            if (expanded) document.querySelector("#more").scrollIntoView();
          }}
        >
          {expanded ? "Show fewer" : "Show all " + archive.length + " projects"}
          {expanded ? <ArrowUp /> : <ChevronDown />}
        </button>
      )}
    </section>
  );
}
