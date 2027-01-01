// Ported verbatim from the `data` array in index.html (the old x-dc runtime).
// `num` (zero-padded index), `open`, `closed`, `toggle`, `toggleLabel`, `slotId`
// and `slotHint` were derived at render time in the old code and are not
// stored here — see docs/superpowers/specs/2026-08-18-nextjs-portfolio-design.md.

export type Project = {
  title: string;
  url: string;
  domain: string;
  body: string;
  tags: string[];
  product: string;
  built: string;
  stack: string;
  image: string | null;
};

export const projects: Project[] = [
  {
    title: "Masarra",
    url: "https://masarrakw.com",
    domain: "masarrakw.com",
    body: "An event booking platform in Kuwait — browse events, book and pay on the web or in the app.",
    tags: ["MERN", "React Native", "iOS + Android"],
    product:
      "Masarra lets people find and book events. It runs as a website and as a mobile app on both stores, sharing one backend.",
    built: "The whole product: API and database, the booking flow, the web front end and the React Native mobile app.",
    stack: "MongoDB, Express, React, Node.js, React Native, AWS",
    image: "/images/Masarra.webp",
  },
  {
    title: "Givitude",
    url: "https://givitudekw.com",
    domain: "givitudekw.com",
    body: "A gifting service — buying and sending gifts, with a Flutter app alongside the Next.js site.",
    tags: ["Next.js", "Flutter", "iOS + Android"],
    product:
      "Givitude is built around buying gifts. The website handles browsing and ordering; the mobile apps carry the same flow to iOS and Android.",
    built: "The Next.js website and the Flutter mobile apps, plus the backend and hosting behind both.",
    stack: "Next.js, Node.js, MongoDB, Flutter, AWS",
    image: "/images/Givitude.webp",
  },
  {
    title: "Mubaader",
    url: "https://mubaader.com",
    domain: "mubaader.com",
    body: "The company site for Mubaader Services — a landing page introducing the group and its divisions.",
    tags: ["MERN", "Landing page"],
    product:
      "Mubaader's main landing page: what the company does and how to reach it, as the entry point to the group's other sites.",
    built: "Built and deployed the site end to end, including content structure and hosting.",
    stack: "MongoDB, Express, React, Node.js",
    image: "/images/mubaader.webp",
  },
  {
    title: "Mubaader Realtor",
    url: "https://mubaaderealtor.com",
    domain: "mubaaderealtor.com",
    body: "The real estate arm — property listings and enquiries, built on Next.js.",
    tags: ["MERN", "Next.js", "Real estate"],
    product:
      "The real estate side of Mubaader: properties presented for sale and rent, with enquiries coming through the site.",
    built: "Front end, backend and listing management, plus deployment.",
    stack: "Next.js, MongoDB, Express, Node.js",
    image: "/images/MubaaderRealtor.webp",
  },
  {
    title: "Theqa Invest",
    url: "https://theqainvest.com",
    domain: "theqainvest.com",
    body: "A landing page for Mubaader's investment sector.",
    tags: ["MERN", "Landing page"],
    product: "Theqa Invest presents the group's investment arm to prospective investors and partners.",
    built: "Designed the page structure, built it, and shipped it.",
    stack: "MongoDB, Express, React, Node.js",
    image: "/images/TheqaInvest.webp",
  },
  {
    title: "Hamoo",
    url: "https://hamookw.com/",
    domain: "hamookw.com",
    body: "A Shopify store selling baby products — theme, catalogue and checkout.",
    tags: ["Shopify", "E-commerce", "Retail"],
    product: "Hamoo is a retail store for baby products, running on Shopify with a customised theme.",
    built: "Set up the store, customised the theme, structured the catalogue and configured checkout.",
    stack: "Shopify, Liquid",
    image: "/images/Hamoo.webp",
  },
  {
    // Served from this same site: public/emberfall holds a built copy of
    // the game. Its address is this site's own, so the link says what it does.
    title: "Emberfall",
    url: "https://ibrahimmohamedabouhalima.github.io/emberfall/",
    domain: "Play Emberfall",
    body: "An original 3D strategy game that runs in the browser — explore, found cities and lead your people through six ages.",
    tags: ["Three.js", "WebGPU", "Browser game"],
    product:
      "Emberfall is a turn-based strategy game on a 3D hex map, for desktop and phones. Players start with one settler, then research, trade, build and fight against computer-run realms. There is nothing to install and no account, and games are saved in the browser.",
    built: "Directed the design, the features and the testing, with Claude as the AI developer: game rules, computer rivals, generated worlds, 3D graphics, interface and sound.",
    stack: "JavaScript, Three.js, WebGPU, WebGL 2, Web Audio, Blender",
    image: "/images/Emberfall.webp",
  },
];
