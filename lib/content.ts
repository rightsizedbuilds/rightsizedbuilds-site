export const YOUTUBE_URL = "https://www.youtube.com/@rightsizedbuilds";
export const VIDEO_01_URL = "https://www.youtube.com/watch?v=iPbB51hsboA";

export type Layer = {
  id: string;
  name: string;
  short: string;
  blurb: string;
  tags: string[];
  video: string; // which video teaches it
  status: "now" | "next" | "later";
};

// Bottom of the stack first.
export const LAYERS: Layer[] = [
  {
    id: "code",
    name: "Your code",
    short: "Code",
    blurb:
      "The site Claude Code wrote for you. Next.js here, but plain HTML or React works the same way. Before anything goes online, check it for keys and secrets.",
    tags: ["NEXT.JS", "CLAUDE CODE", ".GITIGNORE"],
    video: "01",
    status: "now",
  },
  {
    id: "github",
    name: "GitHub",
    short: "GitHub",
    blurb:
      "The home for your code and its whole history. Hosting reads from here, so this is the one place your project lives.",
    tags: ["REPO", "PUSH", "HISTORY"],
    video: "01",
    status: "now",
  },
  {
    id: "vercel",
    name: "Vercel",
    short: "Vercel",
    blurb:
      "Hosting that watches your repo. Push a change, and it rebuilds and redeploys on its own. Free for personal projects.",
    tags: ["HOSTING", "AUTO-DEPLOY", "FREE TIER"],
    video: "01",
    status: "now",
  },
  {
    id: "domain",
    name: "Domain & DNS",
    short: "Domain",
    blurb:
      "Your own address, bought at cost on Cloudflare. DNS is the internet's address book: two records point your name at Vercel.",
    tags: ["CLOUDFLARE", "DNS ONLY", "~$10/YR"],
    video: "01",
    status: "now",
  },
  {
    id: "https",
    name: "HTTPS",
    short: "HTTPS",
    blurb:
      "The padlock. Vercel issues the certificate for you once DNS is right. No extra service, no extra bill.",
    tags: ["SSL", "AUTOMATIC", "PADLOCK"],
    video: "01",
    status: "now",
  },
  {
    id: "google",
    name: "Found on Google",
    short: "Google",
    blurb:
      "Live isn't the same as findable. Titles, a sitemap, Search Console and the DNS record that proves the site is yours.",
    tags: ["SEO", "SITEMAP", "SEARCH CONSOLE"],
    video: "02",
    status: "next",
  },
  {
    id: "safety",
    name: "What the AI missed",
    short: "Safety",
    blurb:
      "Leaked keys, missing server checks, things that work until a second person uses your app. Caught before your users find them.",
    tags: ["SECRETS", "AUTH", "REVIEW"],
    video: "03",
    status: "later",
  },
];

export type Video = { n: string; slug: string; title: string; line: string; status: string; layers: string[]; url?: string; thumb?: string };

export const VIDEOS: Video[] = [
  {
    n: "01",
    slug: "01-deploy",
    title: "Deploy your Claude Code site to your own domain",
    url: "https://www.youtube.com/watch?v=iPbB51hsboA",
    thumb: "/videos/01.jpg",
    line: "GitHub, Vercel, a domain and HTTPS, and every push updates the live site.",
    status: "Out now",
    layers: ["code", "github", "vercel", "domain", "https"],
  },
  {
    n: "02",
    slug: "02-google",
    title: "Your site is live. Now get it on Google.",
    line: "Titles, sitemap, Search Console, and proving the domain is yours.",
    status: "Next",
    layers: ["google"],
  },
  {
    n: "03",
    slug: "03-mistakes",
    title: "The mistakes Claude Code made in my app",
    line: "What it got wrong, how I caught it, and the checks you can copy.",
    status: "Soon",
    layers: ["safety"],
  },
];

export const AUDIENCE = [
  { note: "“It works on my laptop. Now what?”", by: "You built something with AI and want it online properly." },
  { note: "“I'm not a developer.”", by: "But you want to ship like one, without the jargon." },
  { note: "“I don't want to pay for things I don't need.”", by: "Every tool is chosen for the job, not for a commission." },
];

export const RULES = [
  ["no_sponsors", "No sponsors, no affiliate links"],
  ["ends_live", "Every video ends with something live"],
  ["real_projects", "Real projects only, never fake demos"],
  ["right_sized", "Pay for what the project needs, nothing more"],
] as const;
