import type { Plugin } from "vite";
import { skills, experience } from "./src/profile.ts";

function escape(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
const projects = [
  [
    "AI agent SDKs",
    "Internal libraries for building agents, routing requests and recovering from temporary model failures at Wells Fargo.",
    "Google ADK · LangChain · A2A",
  ],
  [
    "Data pipelines",
    "Migrated infrastructure to Terraform and built AWS Glue pipelines with automated deployment at a startup.",
    "Terraform · AWS Glue · GitLab CI",
  ],
  [
    "Agronomy assistant",
    "Built a chatbot that retrieved internal knowledge for thousands of agronomists at Yara International.",
    "Streamlit · Bedrock · RAG",
  ],
  [
    "nidish.xyz",
    "The desktop, Markdown blog and portfolio you’re visiting.",
    "React · Vite · Zensical",
  ],
];
const contact =
  '<p><a href="mailto:admin@nidish.xyz">Email me</a> · <a href="https://github.com/NidPlays">GitHub</a> · <a href="https://www.linkedin.com/in/nidish-g/">LinkedIn</a></p>';
const bio =
  "<p>I’m Nidish G., a software engineer in Bengaluru. I build AI agents and data pipelines. On long drives, my camera rides shotgun.</p>";
const timeline = experience
  .map(
    ({ role, org, period, points, location }, i) => `
<details ${i === 0 ? "open" : ""}><summary><small>${escape(period)}</small><br>${escape(org)} · ${escape(role)}</summary>
<p>${escape(location)}</p><ul>${points.map((p) => "<li>" + escape(p) + "</li>").join("")}</ul></details>`,
  )
  .join("");
const stack = skills.map((s) => "<span>" + escape(s) + "</span>").join(" ");
const pages: Record<string, [string, string]> = {
  about: [
    "About me",
    `<img class="avatar" src="/img/nidish.jpg" alt="Nidish G.">${bio}${contact}<a href="/recruiter/">Professional overview →</a>`,
  ],
  projects: [
    "Project Explorer",
    projects
      .map(
        ([name, description, tools], i) =>
          `<section><small>0${i + 1} / ${tools}</small><h2>${name}</h2>${description}${i === 3 ? ' <a href="https://github.com/NidPlays/nidplays.github.io">View source ↗</a>' : ""}</section>`,
      )
      .join("") +
      '<p><a href="https://github.com/NidPlays">More on GitHub ↗</a></p>',
  ],
  experience: ["Experience", timeline],
  skills: [
    "System Information",
    `<h2>AI &amp; data engineering</h2>${stack}<h2>Tools behind this desktop</h2>React · TypeScript · Vite · Zensical<h2>Photography</h2>Fujifilm · Lightroom · Premiere`,
  ],
  recruiter: [
    "Nidish G.",
    `<h2>Software engineer · Bengaluru</h2><p>AI agents, developer tools and cloud data infrastructure.</p><a href="/resume/">View and print résumé →</a>${contact}<h2>Experience</h2>${timeline.replaceAll("<details >", "<details open>")}<h2>Skills</h2>${stack}`,
  ],
  photos: [
    "Photos",
    ["Highway at dusk", "Night sky", "Clouds over rooftops"]
      .map(
        (name, i) =>
          `<figure><a href="/img/DSCF${["0829", "0834", "0604"][i]}.jpg"><img src="/img/DSCF${["0829", "0834", "0604"][i]}.jpg" alt="${name}"></a><figcaption>0${i + 1}　${name}</figcaption></figure>`,
      )
      .join(""),
  ],
};

function render([title, content]: [string, string]) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} · nidish.xyz</title><link rel="stylesheet" href="/apps.css"><script src="/theme.js"></script></head>
 <body><header><a href="/#home">✿　nidish.xyz</a><a href="/blog/">Blog</a><a href="/resume/">Résumé</a><button id="theme">☾</button></header>
 <main><nav><a href="/#home">← Desktop</a>${Object.entries(pages)
   .map(
     ([path, [label]]) =>
       `<a href="/${path}/" ${label === title ? 'aria-current="page"' : ""}>${path === "recruiter" ? "Recruiter" : label}</a>`,
   )
   .join("")}</nav>
 <article><h1>${title}</h1>${content}</article></main></body></html>`;
}

// Emit readable HTML for crawlers and visitors with scripting disabled.
export function appPages(): Plugin {
  return {
    name: "portfolio-pages",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const key = req.url
          ?.split("?")[0]
          .match(/^\/([a-z]+)\/?(?:index\.html)?$/)?.[1];
        if (!key || !Object.hasOwn(pages, key)) return next();
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(render(pages[key]));
      });
    },
    generateBundle() {
      for (const [name, page] of Object.entries(pages))
        this.emitFile({
          type: "asset",
          fileName: name + "/index.html",
          source: render(page),
        });
    },
  };
}
