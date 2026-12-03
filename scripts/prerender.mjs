// Runs after `vite build`. The site is a single-page React app, so on its own every URL
// serves the same empty <div id="root"> and the same title. Search engines and link-preview
// bots (WhatsApp, Facebook, LinkedIn) often read that raw HTML without running JavaScript.
//
// This script writes one HTML file per page (dist/story.html, dist/about.html, ...) with:
//   - its own <title>, description, canonical link and link-preview tags
//   - structured data (JSON-LD) telling Google who Rich is and what the page is
//   - the page's real text inside #root, so crawlers see words, not an empty box
// React replaces that text as soon as the app starts, so visitors still get the full site.
// It also writes sitemap.xml, robots.txt and llms.txt from the same `siteUrl`.
//
// Node 22.18+ reads content.ts directly (type stripping), so there is no second copy of the copy.

import { readFileSync, writeFileSync } from "node:fs";
import {
  siteUrl,
  pageTitles,
  pageDescriptions,
  aboutPage,
  homeCopy,
  services,
  projects,
  chapters,
  chapterStatusLabels,
  techStack,
  certifications,
  education,
  contactIntro,
  contacts,
  designPage,
  designWork,
  designVideos,
} from "../src/content.ts";

const dist = new URL("../dist/", import.meta.url);
const template = readFileSync(new URL("index.html", dist), "utf8");
// Whatever address index.html was written with (its canonical link) gets swapped for siteUrl,
// so changing domains only ever needs the one edit in content.ts.
const templateOrigin = template.match(/<link rel="canonical" href="(https?:\/\/[^/"]+)/)?.[1];
if (!templateOrigin) throw new Error("index.html needs a <link rel=\"canonical\"> with an absolute URL");
const originRe = new RegExp(templateOrigin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
const today = new Date().toISOString().slice(0, 10);

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

function projectItem(p) {
  const live = p.liveUrl ? ` ${link(p.liveUrl, "Visit the live site")}` : "";
  return `<li><h3>${esc(p.name)}</h3><p>${esc(p.category)} · ${esc(p.role)}</p><p>${esc(p.description)}</p><p>Built with ${esc(p.stack.join(", "))}.${live}</p></li>`;
}

const nav = `<nav aria-label="Pages"><ul>
<li>${link("/", "Home")}</li><li>${link("/story", "Story")}</li><li>${link("/projects", "Projects")}</li>
<li>${link("/about", "About")}</li><li>${link("/design", "Design")}</li><li>${link("/contact", "Contact")}</li>
<li>${link(contacts.studio.url, `${contacts.studio.label}: ${contacts.studio.name}`)}</li></ul></nav>`;

const contactBlock = `<section><h2>Contact</h2><p>${esc(contactIntro)}</p><ul>
<li>Phone and WhatsApp: ${esc(contacts.phone)}</li>
<li>Email: ${link(`mailto:${contacts.email}`, contacts.email)}</li>
<li>GitHub: ${link(contacts.github, contacts.github)}</li>
<li>Instagram: ${link(contacts.instagram, "@designsby.rich")}</li>
<li>Location: ${esc(contacts.location)}</li></ul></section>`;

const pages = [
  {
    key: "home",
    path: "/",
    file: "index.html",
    body: `<h1>Rich Maina: web and app developer in Nairobi, Kenya</h1>
<p>${esc(aboutPage.intro)}</p><p>${esc(homeCopy.aboutTeaser)}</p>
<section><h2>${esc(homeCopy.servicesTitle)}</h2><ul>${services
      .map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></li>`)
      .join("")}</ul></section>
<section><h2>Featured projects</h2><ul>${projects.filter((p) => p.featured).map(projectItem).join("")}</ul>
<p>${link("/projects", "See all projects")}</p></section>${contactBlock}`,
  },
  {
    key: "story",
    path: "/story",
    file: "story.html",
    body: `<h1>The story so far: ${chapters.length} projects, in order</h1><ol>${chapters
      .map((c) => {
        const names = c.projectSlugs.map((s) => projectBySlug[s]?.name).filter(Boolean).join(" and ");
        return `<li><h2>${esc(c.chapterTitle)}</h2><p>${esc(names)} · ${esc(chapterStatusLabels[c.status])}</p>
<p><strong>The problem:</strong> ${esc(c.beats.problem)}</p><p><strong>What I built:</strong> ${esc(c.beats.built)}</p>
<p><strong>Where it is now:</strong> ${esc(c.beats.now)}</p></li>`;
      })
      .join("")}</ol>`,
  },
  {
    key: "projects",
    path: "/projects",
    file: "projects.html",
    body: `<h1>Projects by Rich Maina</h1><p>Websites, web apps, systems and networks built in Nairobi.</p>
<ul>${projects.map(projectItem).join("")}</ul>`,
  },
  {
    key: "about",
    path: "/about",
    file: "about.html",
    body: `<h1>About Rich Maina</h1><p>${esc(aboutPage.intro)}</p>
<section><h2>Tools I use</h2><ul>${techStack
      .map((g) => `<li><strong>${esc(g.title)}:</strong> ${esc(g.items.join(", "))}</li>`)
      .join("")}</ul></section>
<section><h2>Certificates and awards</h2><ul>${certifications
      .map((c) => `<li>${esc(c.title)}: ${esc(c.detail)}</li>`)
      .join("")}</ul></section>
<section><h2>Education</h2><ul>${education.map((e) => `<li>${esc(e.title)}: ${esc(e.detail)}</li>`).join("")}</ul></section>`,
  },
  {
    key: "design",
    path: "/design",
    file: "design.html",
    body: `<h1>${esc(designPage.headline)}</h1><p>${esc(designPage.intro)}</p>
<p>${link(contacts.studio.url, designPage.studioButton)}</p>
<section><h2>${esc(designPage.workTitle)}</h2><ul>${designWork
      .map(
        (d) =>
          `<li><img src="${esc(d.image)}" width="${d.width}" height="${d.height}" alt="${esc(d.alt)}" loading="lazy" style="max-width:100%;height:auto"><h3>${esc(d.title)}${d.concept ? ` (${esc(designPage.conceptLabel)})` : ""}</h3><p>${esc(d.kind)}</p><p>${esc(d.description)}</p></li>`,
      )
      .join("")}</ul></section>
<section><h2>${esc(designPage.videosTitle)}</h2><p>${esc(designPage.videosIntro)}</p><ul>${designVideos
      .map((v) => `<li><h3>${esc(v.title)}</h3><p>${esc(v.kind)}</p>${v.description ? `<p>${esc(v.description)}</p>` : ""}</li>`)
      .join("")}</ul></section>
<p>${link(contacts.instagram, designPage.ctaInstagramLabel)}</p>`,
  },
  {
    key: "contact",
    path: "/contact",
    file: "contact.html",
    body: `<h1>Contact Rich Maina</h1>${contactBlock}`,
  },
];

const person = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Mwangi Rich Maina",
  alternateName: "Rich Maina",
  jobTitle: "Web & App Developer",
  url: `${siteUrl}/`,
  image: `${siteUrl}/og-image.jpg`,
  email: `mailto:${contacts.email}`,
  telephone: "+254727305152",
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "KCA University" },
  knowsAbout: ["Web development", "React", "Next.js", "Supabase", "M-Pesa integration", "Networking", "Branding"],
  worksFor: {
    "@type": "Organization",
    "@id": `${contacts.studio.url}/#studio`,
    name: contacts.studio.name,
    url: `${contacts.studio.url}/`,
    sameAs: [contacts.instagram],
  },
  sameAs: [contacts.github, `${contacts.studio.url}/`],
};

function jsonLd(page) {
  const url = siteUrl + page.path;
  const graph = [
    person,
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "Rich Maina", publisher: { "@id": person["@id"] } },
    {
      "@type": page.key === "home" || page.key === "about" ? "ProfilePage" : "WebPage",
      "@id": `${url}#page`,
      url,
      name: pageTitles[page.key],
      description: pageDescriptions[page.key],
      isPartOf: { "@id": `${siteUrl}/#website` },
      ...(page.key === "home" || page.key === "about" ? { mainEntity: { "@id": person["@id"] } } : { about: { "@id": person["@id"] } }),
    },
  ];
  // JSON inside <script> must not contain "</": escape "<" so text can never close the tag.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c");
}

function swapMeta(html, attr, name, value) {
  const re = new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`index.html is missing <meta ${attr}="${name}">`);
  return html.replace(re, `$1${esc(value)}$2`);
}

for (const page of pages) {
  const url = siteUrl + page.path;
  const title = pageTitles[page.key];
  const description = pageDescriptions[page.key];
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${esc(url)}"`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${jsonLd(page)}\n</script>`)
    .replace(originRe, siteUrl);
  for (const [attr, name, value] of [
    ["name", "description", description],
    ["property", "og:url", url],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
  ]) {
    html = swapMeta(html, attr, name, value);
  }
  const fallback = `<div class="seo-fallback mx-auto max-w-3xl px-4 py-10 text-mist">${nav}${page.body}</div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
  if (!html.includes("seo-fallback")) throw new Error("Could not find <div id=\"root\"></div> in dist/index.html");
  writeFileSync(new URL(page.file, dist), html);
}

writeFileSync(
  new URL("sitemap.xml", dist),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${siteUrl}${p.path}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`,
);
writeFileSync(new URL("robots.txt", dist), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
const llms = readFileSync(new URL("llms.txt", dist), "utf8").replace(originRe, siteUrl);
writeFileSync(new URL("llms.txt", dist), llms);

console.log(`prerender: wrote ${pages.length} pages + sitemap.xml, robots.txt, llms.txt for ${siteUrl}`);
