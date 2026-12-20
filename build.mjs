import { cpSync, readFileSync, writeFileSync, rmSync } from "node:fs";
const origin = "https://triboroautobody.com",
  phone = "tel:+12017914118",
  instagram = "https://www.instagram.com/triboroautobodynj/",
  warranty = "https://tbwarranty.lovable.app/",
  map =
    "https://www.google.com/maps/search/?api=1&query=Tri-Boro+Auto+Body+5-35+Saddle+River+Road+Fair+Lawn+NJ+07410";
const paths = {
  phone: "M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-3 2C10 20 4 14 3 6q0-3 2-3Z",
  pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  ig: "M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 7h.3",
  menu: "M3 6h18M3 12h18M3 18h18",
};
const icon = (k) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const logo = `<a class="logo" href="/"><img src="/tri-boro.png" width="860" height="390" alt="Tri-Boro Auto Body"></a>`;
const btn = (url, label, kind = "") =>
  `<a class="btn ${kind}" href="${url}">${label} ${icon("arrow")}</a>`;
const call = `<a class="btn outline" href="${phone}">${icon("phone")} (201) 791-4118</a>`;
const estimate = btn("/contact", "Get a free estimate");
const info = `<section class="info"><div class="wrap">
<a href="${map}">${icon("pin")}<span>5-35 Saddle River Road<small>Fair Lawn, NJ 07410</small></span></a>
<a href="/contact#hours">${icon("clock")}<span>Monday – Friday<small>7:30 AM – 5:00 PM</small></span></a>
<a href="${phone}">${icon("phone")}<span>(201) 791-4118<small>Call for a free estimate</small></span></a></div></section>`;
const services = [
  [
    "collision-repair",
    "Collision repair",
    "service-repair",
    "From a cracked bumper to a bent frame, find out what can be repaired and what needs replacing.",
    "What happens after a collision?",
    "Bring your vehicle in for an inspection. We’ll look at visible damage and explain which panels could be repaired or replaced. If a bumper cover hides damage underneath, we’ll explain how that affects the estimate.",
    "Frame and unibody repair",
    "We use laser measurements to check alignment against manufacturer specifications. We also handle panel replacement and use original equipment parts where possible.",
  ],
  [
    "auto-paint",
    "Auto paint & refinishing",
    "service-paint",
    "Computerized color matching and a controlled paint booth help new paint blend with the existing finish.",
    "How do you match my paint?",
    "The factory paint code gives us a starting point. We compare the color with the surrounding panels to account for variations in the finish. Depending on the repair, we may blend paint into an adjacent panel.",
    "From prep to clear coat",
    "Our team sands and masks the repair area before applying primer, color and clear coat as needed. A downdraft booth draws overspray away from the surface.",
  ],
  [
    "dent-repair",
    "Dent & scratch repair",
    "hero-shop",
    "See when a dent can be removed without paint and when a deeper scratch needs refinishing.",
    "Can the original paint stay?",
    "A shallow dent with intact paint may be a candidate for paintless dent repair. The depth, location and access behind the panel all affect whether that approach will work.",
    "What about scratches?",
    "Light surface marks and scratches that cut through the paint need different treatments. Stop in so we can look at the finish and discuss touch-up or refinishing options.",
  ],
  [
    "insurance",
    "Insurance coordination",
    "about-shop",
    "Get help with the estimate, claim paperwork and conversations with your insurance company.",
    "What should I bring?",
    "If you’ve started a claim, bring your claim number, adjuster’s contact information and any estimate you already received. You can also visit for a free estimate before you have a claim number.",
    "When the estimate changes",
    "If we find additional damage during repairs, we can document it and discuss a supplement with your insurer. Ask your insurer about coverage and your deductible.",
  ],
];
const cards = `<div class="cards">${services.map(([slug, name, img, desc]) => `<a href="/${slug}"><img src="/assets/${img}.jpg" alt="" loading="lazy"><h3>${name} ${icon("arrow")}</h3><p>${desc}</p></a>`).join("")}</div>`;
const posts = [
  ["DbD-A-IEaA_", "Paint polishing", "A technician polishes the rear quarter panel of a gray car"],
  ["DDFz1tzSSXF", "Auto refinishing", "Blue paint applied with a spray gun to a masked car"],
  [
    "DfqKTBWG5gY",
    "Windshield repair",
    "Tri-Boro windshield repair and replacement announcement, call 201-791-4118",
  ],
];
const social = `<section class="social" id="instagram"><div class="wrap"><b>On Instagram</b><h2>From our feed</h2>
<div class="trio">${posts.map(([id, name, alt]) => `<a href="${instagram}p/${id}/" class="post"><img loading="lazy" src="/instagram/${id}.jpg" alt="${alt}"><span>${name} ${icon("ig")}</span></a>`).join("")}</div>
<div class="actions"><a class="btn" href="${instagram}">${icon("ig")} @triboroautobodynj</a><button class="share">Share this page</button></div><output aria-live="polite"></output></div></section>`;
const quotes = [
  ["Michael Yoon", "He does great work and you’re in good hands."],
  ["Hanna Benesch", "I would not hesitate to recommend this body shop."],
  ["Frank Fiore", "Rob and his staff are top notch. Highly recommended!!!"],
];
const reviews = `<section class="reviews" id="reviews"><div class="wrap space">
<div class="heading"><div><b>Google reviews</b><h2>What drivers say</h2></div><a class="more" href="https://www.google.com/maps?cid=${BigInt("0x9365520ee1ea28d3")}">More on Google Maps ${icon("arrow")}</a></div>
<div class="trio">${quotes.map(([author, quote]) => `<figure><span role="img" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“${quote}”</blockquote><figcaption>${author} · Google</figcaption></figure>`).join("")}</div></div></section>`;
const guarantee = `<section class="wrap heading"><div><b>Returning customers</b><h2>Need your warranty?</h2><p>Enter your license plate on our separate warranty site to open your certificate.</p></div>${btn(warranty, "Look up warranty ↗", "dark")}</section>`;
const faq = `<section class="wrap space"><b>Before your visit</b><h2>Common questions</h2>${[
  [
    "Do I need an appointment for an estimate?",
    "Walk in Monday through Friday between 7:30 AM and 5 PM. Estimates are free.",
  ],
  [
    "Can you work with my insurance company?",
    "Yes. Bring your claim number and any paperwork you already have. We can coordinate directly with your adjuster.",
  ],
  [
    "How long will my repair take?",
    "Timing depends on the damage, parts availability and insurance approvals. We can discuss a timeline when we inspect the car.",
  ],
  [
    "Where can I find my warranty certificate?",
    `Open the <a href="${warranty}">warranty lookup</a> and enter your license plate.`,
  ],
]
  .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
  .join("")}</section>`;
const banner = (tag, title, desc, img = "service-paint", actions = estimate + call) =>
  `<section class="banner" style="--photo:url('/assets/${img}.jpg')"><div class="wrap"><b>${tag}</b><h1>${title}</h1><p>${desc}</p><div class="actions">${actions}</div></div></section>`;
const nav = [
  ["", "Home"],
  ["services", "Services"],
  ["about", "Our shop"],
  ["contact", "Contact"],
  ["work-with-us", "Careers"],
];
const urls = [];
rmSync("dist", { recursive: true, force: true });
cpSync("public", "dist", { recursive: true });
cpSync("src/assets", "dist/assets", { recursive: true });
const business = {
  "@context": "https://schema.org",
  "@type": "AutoBodyShop",
  "@id": origin + "/#business",
  name: "Tri-Boro Auto Body",
  telephone: "+12017914118",
  url: origin,
  image: origin + "/assets/about-shop.jpg",
  sameAs: [instagram],
  logo: origin + "/tri-boro.png",
  foundingDate: "1982",
  openingHours: "Mo-Fr 07:30-17:00",
  areaServed: ["Fair Lawn", "Bergen County"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "5-35 Saddle River Road",
    addressLocality: "Fair Lawn",
    addressRegion: "NJ",
    postalCode: "07410",
    addressCountry: "US",
  },
};
function page(slug, title, desc, body, photo = "shop", service) {
  const url = origin + "/" + slug,
    index = !["404", "links"].includes(slug);
  if (index) urls.push(url);
  const image = origin + "/share-" + photo + ".jpg";
  const meta = title + " | Tri-Boro Auto Body";
  const links = nav
    .map(
      ([key, label]) =>
        `<a href="/${key}" ${slug === key ? 'aria-current="page"' : ""}>${label}</a>`,
    )
    .join("");
  writeFileSync(
    "dist/" + (slug || "index") + ".html",
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${meta}</title>
<meta name="description" content="${desc}"><meta name="robots" content="${index ? "index,follow,max-image-preview:large" : "noindex"}">
<link rel="canonical" href="${url}"><link rel="icon" href="/icon.png"><link rel="apple-touch-icon" href="/icon.png"><link rel="stylesheet" href="/site.css">
<meta property="og:type" content="website"><meta property="og:site_name" content="Tri-Boro Auto Body"><meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
${Object.entries({ title: meta, description: desc, image })
  .map(
    ([key, value]) =>
      `<meta property="og:${key}" content="${value}"><meta name="twitter:${key}" content="${value}">`,
  )
  .join("")}
<script type="application/ld+json">${JSON.stringify(service ? [business, { "@context": "https://schema.org", "@type": "Service", name: service, provider: { "@id": business["@id"] }, url, description: desc }] : business)}</script><script defer src="/site.js"></script></head>
<body class="${slug || "home"}"><a class="skip" href="#main">Skip to content</a>
<header><div class="wrap">${logo}<nav id="nav">${links}</nav><a class="insta" href="${instagram}" aria-label="Instagram">${icon("ig")}</a>${btn("/contact", "Free estimate")}<button class="toggle" aria-controls="nav" aria-expanded="false" aria-label="Menu">${icon("menu")}</button></div></header>
<main id="main">${body}</main>
<footer><div class="wrap"><div>${logo}<p>Family owned since 1982<br>Fair Lawn, New Jersey</p></div><div>${links}</div><div><a href="${warranty}">Warranty lookup ↗</a><a href="/legal">Terms & privacy</a><a href="${instagram}">Instagram ↗</a><a href="/links">Quick links</a></div><div><a href="${phone}">(201) 791-4118</a><a href="mailto:office@triboroautobody.com">office@triboroautobody.com</a><a href="${map}">5-35 Saddle River Road<br>Fair Lawn, NJ 07410</a></div></div></footer>
<div class="dock"><a href="${phone}">${icon("phone")} Call shop</a><a href="${map}">${icon("pin")} Directions</a></div></body></html>`,
  );
}
page(
  "",
  "Auto Body Shop & Collision Repair in Fair Lawn, NJ",
  "Visit our family-owned Bergen County body shop for collision repair, dent removal, paint matching and insurance help. Free weekday estimates. Call (201) 791-4118.",
  banner(
    "Fair Lawn, NJ &nbsp; / &nbsp; Family owned since 1982",
    "Collision repair.<br><em>Close to home.</em>",
    "From parking lot dents to major collisions, we repair your car and work directly with your insurance company.",
    "hero-shop",
  ) +
    info +
    `<section class="wrap space"><div class="heading"><div><b>Our services</b><h2>What needs fixing?</h2></div><a class="more" href="/services">All services ${icon("arrow")}</a></div>${cards}</section>` +
    reviews +
    social +
    faq +
    guarantee,
);
page(
  "services",
  "Auto Body Services in Fair Lawn, NJ",
  "Explore collision repair, frame straightening, dent removal, refinishing and insurance assistance in Bergen County.",
  banner(
    "Bergen County, NJ",
    "Auto body services",
    "Tell us what happened or stop by for a free estimate.",
  ) +
    `<section class="wrap space">${cards}</section>` +
    faq +
    info,
);
for (const [slug, name, img, desc, q, a, q2, a2] of services)
  page(
    slug,
    name + " in Fair Lawn, NJ",
    desc,
    banner("Fair Lawn, NJ", name, desc, img) +
      `<section class="wrap space split"><div><h2>${q}</h2><p>${a}</p></div><div><h2>${q2}</h2><p>${a2}</p></div></section>` +
      info +
      `<section class="wrap space"><h2>More services</h2><div class="actions">${services
        .filter((s) => s[0] !== slug)
        .map((s) => btn("/" + s[0], s[1], "dark"))
        .join("")}</div></section>` +
      social,
    slug,
    name,
  );
page(
  "about",
  "Our Fair Lawn Body Shop Since 1982",
  "Meet the family-owned collision shop serving Fair Lawn and Bergen County drivers since 1982.",
  banner(
    "Our shop",
    "In Fair Lawn since 1982",
    "We started as a neighborhood body shop. More than four decades later, we’re still family owned and operated on Saddle River Road.",
    "about-shop",
  ) +
    `<section class="wrap space split"><div><b>How we work</b><h2>Start with a conversation</h2><p>Show us the damage and tell us what happened. We’ll explain the options, from preserving the original paint on a dented door to replacing a damaged panel.</p>${btn("/services", "Explore repairs", "dark")}</div><img src="/assets/service-repair.jpg" alt="Technician preparing a panel by hand"></section>` +
    reviews +
    social +
    guarantee,
);
page(
  "contact",
  "Free Auto Body Estimates in Fair Lawn, NJ",
  "Walk in at 5-35 Saddle River Road, Fair Lawn, NJ 07410. Open Monday through Friday, 7:30 AM to 5 PM. Call (201) 791-4118.",
  banner(
    "Visit Tri-Boro",
    "Get a free estimate",
    "Walk in Monday through Friday, 7:30 AM to 5 PM. No appointment needed.",
    "about-shop",
    btn(map, "Get directions") + call,
  ) +
    info +
    `<section id="hours" class="wrap split space"><div><b>Plan your visit</b><h2>5-35 Saddle River Road</h2><p>Fair Lawn, NJ 07410<br>Monday – Friday, 7:30 AM – 5 PM<br>Saturday & Sunday closed</p><p>Bring your vehicle and any claim details you have. We’ll inspect the damage and explain the next steps.</p><a href="mailto:office@triboroautobody.com">office@triboroautobody.com</a></div><iframe title="Map of Tri-Boro Auto Body" loading="lazy" src="https://www.google.com/maps?q=5-35+Saddle+River+Road+Fair+Lawn+NJ+07410&output=embed"></iframe></section>` +
    guarantee,
);
page(
  "work-with-us",
  "Paint Prep Technician Jobs in Fair Lawn, NJ",
  "Apply for a full-time paint prep technician role at Tri-Boro Auto Body. Starting at $20 per hour.",
  banner(
    "Careers / Fair Lawn, NJ",
    "Paint prep technician",
    "Full-time, on site · Starting at $20/hr",
    "service-repair",
    btn(
      "mailto:triboroauto@aol.com?subject=Application%20for%20Paint%20Prep%20Technician",
      "Apply by email",
    ) + call,
  ) +
    `<section class="wrap space split"><div><h2>What you’ll do</h2><p>Clean, sand and mask panels. Remove rust and old coatings with hand and power tools. Use spray equipment to apply primer, base and clear coats, check for flaws and keep your work area clean and safe.</p></div><div><h2>What you’ll bring</h2><p>Experience in automotive surface preparation, sanding, masking and spray gun operation. Knowledge of paint systems, primers and finishes, and the ability to lift heavy parts safely.</p><a href="mailto:triboroauto@aol.com">triboroauto@aol.com</a></div></section>`,
  "careers",
);
page(
  "links",
  "Shop Links",
  "Call, get directions or find your warranty certificate.",
  `<section class="wrap space bio"><b>Fair Lawn, NJ</b><h1>Tri-Boro Auto Body</h1>${estimate + call + btn(map, "Directions") + btn("/services", "Repair services") + btn(warranty, "Warranty lookup") + btn("/work-with-us", "Careers") + btn("/#reviews", "Google reviews") + btn(instagram, "Instagram")}</section>`,
);
page(
  "legal",
  "Terms & Privacy",
  "Website terms and privacy policy for Tri-Boro Auto Body.",
  `<section class="wrap space policy"><h1>Terms & privacy</h1><div class="actions">${btn("#terms", "Terms") + btn("#privacy", "Privacy") + btn("#warranty-privacy", "Warranty information")}</div>${readFileSync("legal.html", "utf8")}</section>`,
);
page(
  "404",
  "Page not found",
  "Find your way back to Tri-Boro Auto Body.",
  banner(
    "404",
    "Page not found",
    "Try our homepage or call the shop.",
    "service-paint",
    btn("/", "Home") + call,
  ),
);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${u}</loc></url>`).join("")}</urlset>`,
);
