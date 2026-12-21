/* ==========================================================================
   1. GLOBAL SETTINGS AND ROUTE STRUCTURE
   ========================================================================== */
var EM = "contact@northinfodesign.com";

// The four main service pages
var P = {};
var KIDS = {};
var TOP = ["wifi", "computers", "websites", "support"];
var LEAF = TOP;

// Old service links keep working by pointing to the new pages
var ALIAS = {
  design: "websites",
  media: "websites",
  sites: "websites",
  hosting: "websites",
  maintenance: "support",
  hardware: "computers",
  software: "support",
  network: "wifi"
};

/* ==========================================================================
   2. SITE CONTENT (ENGLISH)
   ========================================================================== */
var C = {
  nav: ["Home", "About", "Contact", "Quote", "Menu"],

  hero: [
    "Your website online and your IT running.",
    "Web design and IT support in Whitehorse, Yukon. One partner for your online presence, your computers, printers and networks.",
    "Request a quote",
    "See services"
  ],

  what: "What we do",
  why: "Why Work With Me",
  whys: [
    ["You deal with me directly", "No call centre and no hand-offs. I personally handle your project from start to finish."],
    ["Upfront pricing", "You approve the price before any work begins."],
    ["Local in Whitehorse", "On-site help across Whitehorse, with clear communication in plain language."],
    ["One point of contact", "Your website, computers, printers and network, all handled by the same person."]
  ],

  local: {
    servicesTitle: "IT services in Whitehorse",
    services: [
      ["Wi-Fi & mesh systems", "Whole-home and office coverage, dead zones fixed.", "wifi"],
      ["Routers & modems", "Setup, replacement and secure configuration.", "wifi"],
      ["Ethernet cabling", "Wired connections and neatly organized network outlets.", "wifi"],
      ["PC & printer support", "Repairs, setup, troubleshooting and upgrades.", "computers"]
    ],
    areaTitle: "Service area",
    areaLead: "Serving homes and businesses across Whitehorse, including:",
    areas: ["Porter Creek", "Whistle Bend", "Copper Ridge", "Riverdale", "Downtown"]
  },

  inc: "What’s included",
  how: "How it works",
  steps: [
    "Tell us what you need",
    "We send you a price and timeline",
    "We do the work",
    "We deliver the work and follow up with you"
  ],
  see: "See also",
  bandq: "Want to know the cost?",
  bandb: "Request a quote",

  about: [
    "About",
    "North Info Design was founded in Northern Canada. “North” stands for our region, “Info” for information technology, and “Design” for web design.",
    "How I work",
    [
      ["You deal with me directly", "No call centre and no hand-offs. I personally handle every project, so you always know who is responsible for your work."],
      ["Price and timeline agreed first", "You approve the price and timeline before any work begins. No surprises later."],
      ["Minimal disruption", "I plan the work to keep your home or business running while the problem is being fixed."],
      ["Root cause, not guesswork", "I diagnose first, explain what I found in plain language, and only then recommend the fix."],
      ["Everything documented", "Configurations, changes and solutions are recorded, so your setup stays organized and easy to support later."],
      ["Local and accountable", "I live and work in Whitehorse. If something needs attention after the job, you talk to the same person who did the work."]
    ],
    [
      "I’m Douglas Portela, a 40-year-old Brazilian living and working in Whitehorse. I’m married, the father of a 14-year-old teenager, and the proud owner of a Labrador Terrier and Husky mix who keeps our family on its toes. Whitehorse is home for us, and North Info Design is my way of putting my experience to work for the community we live in.",
      "I bring more than 20 years of hands-on experience in information technology, gained in corporate and government environments where technology simply has to work — including support teams serving large organizations and municipal government users.",
      "My background covers the full day-to-day technology of a home or small business: Windows and macOS computers, desktops and laptops, printers, scanners and peripherals, wired and wireless networks, Microsoft 365 and business software, user accounts, secure remote access, backups and workstation deployment. I have installed, configured, upgraded and repaired equipment, diagnosed hardware, software and connectivity problems, and kept inventories and technical documentation organized so nothing gets lost.",
      "Alongside technical support, I have worked with web design and digital media — building and maintaining websites, creating graphics and managing online content. That combination is exactly what North Info Design offers: your website, your computers, your printers and your network, looked after by one experienced person who understands how they all fit together."
    ]
  ],

  cont: [
    "Contact",
    "Choose the easiest way to reach us.",
    [
      ["Email", EM],
      ["Hours", "Monday to Thursday, 9 a.m. to 5 p.m. Friday, 9 a.m. to 4 p.m. Saturday, 10 a.m. to 4 p.m. Holiday hours: closed December 25–26 and January 1. Merry Christmas and Happy New Year from North Info Design!"],
      ["Service area", "Whitehorse, Yukon — Porter Creek, Whistle Bend, Copper Ridge, Riverdale and Downtown."],
      ["Chat", "Use the chat button in the corner of your screen."]
    ]
  ],

  q: {
    h: "Quote",
    lead: "Choose a service. Each one has its own form with the right questions.",
    need: "What do you need?",
    n: "Name",
    e: "Email",
    t: "Phone (optional)",
    d: "Details",
    s: "Send request",
    err: "Please enter your name and email address.",
    done: "Thank you! Your request has been sent. We will reply within one business day.",
    open: "Open email app"
  },

  chat: {
    b: "Chat",
    t: "Talk to us",
    hi: "Hi! I can show you our services, help you request a quote or put you in touch with a person.",
    o: ["Services", "Quote", "Talk to a person"],
    a: [
      "Here are the service pages:",
      "Choose a service to open its quote form:",
      "Email us and we’ll reply within one business day:"
    ],
    mail: "Send email"
  },

  ft: "Web design and IT support · Whitehorse, Yukon",

  // Service catalogue: four strong pages, grouped by the problem the client has
  S: {
    wifi: [
      "Wi-Fi & Networks",
      "Weak Wi-Fi, dead zones or internet dropping out in Whitehorse? I design, install and fix home and office networks so every room — and every device — stays connected.",
      [
        "Wi-Fi & mesh systems|Coverage planned for your home or office layout, dead zones eliminated, one network name everywhere.",
        "Routers & modems|Setup, replacement and secure configuration, including provider equipment that never quite worked.",
        "Ethernet cabling|Wired connections for offices, TVs and workstations, with neatly organized network outlets.",
        "Network security|Strong passwords, firewall settings and separate guest or business networks.",
        "Troubleshooting|Slow speeds, dropouts and devices that refuse to connect, diagnosed at the root cause."
      ],
      [
        ["Do you work with the internet provider’s equipment?", "Yes. I can configure what you already have, or recommend and install better equipment when the provider’s modem is the problem."],
        ["Can you cover a large house or a shop?", "Yes. Mesh systems and wired access points are planned around your floor plan, so coverage reaches the basement, the garage and the back office."]
      ]
    ],
    computers: [
      "Computers & Printers",
      "Computer slow, refusing to start, or a printer that will not print in Whitehorse? I diagnose, repair and set up PCs, laptops, printers and scanners — at your home or business.",
      [
        "PC & laptop support|Diagnosis and repair, screens, power supplies, keyboards and startup problems.",
        "Printer & scanner support|Setup, Wi-Fi printing, driver problems and the jobs stuck in the queue.",
        "Upgrades|More memory and a fast SSD can make an older computer feel new again.",
        "New computer setup|Accounts, email, Microsoft 365, files transferred and everything ready to use.",
        "Virus removal & cleanup|Malware removed, protection installed and the system tuned up."
      ],
      [
        ["Do you come to my home or office?", "Yes, across Whitehorse — Porter Creek, Whistle Bend, Copper Ridge, Riverdale and Downtown. Remote help is also available when the problem allows it."],
        ["Is it worth repairing my old computer?", "I diagnose first and tell you honestly. If an upgrade makes sense, you approve the price before any work begins."]
      ]
    ],
    websites: [
      "Websites for Small Business",
      "Your Whitehorse business online, looking professional and easy to contact. I build fast, mobile-friendly websites — and look after the hosting, domain, business email and graphics that go with them.",
      [
        "Business websites|Your company, services, service area and contact details, designed around your identity.",
        "Sales pages|One focused page for a campaign, a product or a seasonal offer.",
        "Online stores|Catalogue, cart and payment, set up and explained in plain language.",
        "Hosting, domain & business email|Your site online around the clock, with email under your company name.",
        "Media & graphics|Social media posts, banners, cards, flyers and menus in the right size for every platform."
      ],
      [
        ["I already have a website. Can you improve it?", "Yes. I can redesign it, make it mobile-friendly, speed it up, or simply take over the updates so you do not have to."],
        ["Do I need to write all the text?", "No. Tell me about your business and I will draft the pages with you, in clear English your customers understand."]
      ]
    ],
    support: [
      "Maintenance & Ongoing Support",
      "One person who knows your setup and keeps it running. Ongoing IT support for Whitehorse homes and small businesses — updates, backups, security and help when something breaks.",
      [
        "Preventive maintenance|Updates, health checks and small fixes before they become expensive problems.",
        "Backup & recovery|Local and cloud backups set up, tested and monitored, so your files survive a dead drive.",
        "Software & Microsoft 365|Installation, accounts, permissions and secure remote access, configured properly.",
        "Security basics|Antivirus, password guidance and safe settings for your team and family.",
        "Priority help|When something stops, you call the person who already knows your network, computers and website."
      ],
      [
        ["Is this only for businesses?", "No. Homes with home offices, rental properties and busy families use it too — anywhere technology simply has to work."],
        ["How does pricing work?", "We agree on what is covered and the price up front. No surprises, and you can start with a single visit before committing to anything ongoing."]
      ]
    ]
  }
};


/* Detailed quote-form questions for each service.
   Field format: [type, name, label, options-or-placeholder]
   Types: select, radio, check, text, number, area */
var AREAS = ["Porter Creek", "Whistle Bend", "Copper Ridge", "Riverdale", "Downtown", "Other Whitehorse neighbourhood", "Outside Whitehorse"];
var QF = {
  wifi: [
    ["Your place", [
      ["select", "property", "Type of property", ["House", "Apartment / condo", "Office", "Shop / commercial space", "Rental property", "Other"]],
      ["select", "floors", "Floors / levels to cover", ["1", "2", "3 or more"]],
      ["text", "size", "Approximate size (sq. ft., if you know it)", "e.g. 1,800"],
      ["select", "area", "Neighbourhood", AREAS]
    ]],
    ["Your internet today", [
      ["text", "provider", "Internet provider", "e.g. Northwestel, Starlink, other"],
      ["text", "equipment", "Current modem / router (brand and model, if you know it)", "e.g. provider modem, TP-Link Deco, Eero"],
      ["number", "devices", "How many devices connect to the Wi-Fi?", "e.g. 15"],
      ["select", "speed", "Internet plan speed (if you know it)", ["Under 50 Mbps", "50–150 Mbps", "150–500 Mbps", "Over 500 Mbps", "I don’t know"]]
    ]],
    ["What do you need?", [
      ["check", "needs", "Select everything that applies", ["Dead zones / rooms with no signal", "Internet keeps dropping out", "Wi-Fi is slow", "New mesh system installation", "Router or modem setup / replacement", "Ethernet cabling / network outlets", "Guest or business network", "Network security / passwords", "Something else"]],
      ["text", "rooms", "Which rooms or areas have problems?", "e.g. basement office, back bedrooms, garage"],
      ["number", "ethernet", "Ethernet outlets needed (0 if none)", "e.g. 4"],
      ["radio", "buy", "Equipment", ["I already have the equipment", "Please recommend what to buy", "Please supply and install everything", "Not sure yet"]]
    ]]
  ],
  computers: [
    ["The equipment", [
      ["select", "device", "What needs help?", ["Desktop computer", "Laptop", "Printer", "Scanner", "Printer / scanner combo", "Several devices", "Other"]],
      ["number", "quantity", "How many devices?", "e.g. 2"],
      ["text", "model", "Brand and model (if you know it)", "e.g. HP Pavilion, MacBook Air, Brother MFC"],
      ["select", "os", "Operating system", ["Windows 11", "Windows 10", "macOS", "ChromeOS", "Not applicable / I don’t know"]],
      ["select", "age", "Approximate age", ["Under 2 years", "2–5 years", "5–8 years", "Over 8 years", "I don’t know"]]
    ]],
    ["The problem", [
      ["check", "needs", "Select everything that applies", ["Very slow", "Will not turn on / will not start", "Printer will not print", "Scanner problems", "Virus / malware / pop-ups", "Broken screen, keyboard or other part", "Upgrade (memory / SSD)", "New computer setup", "Transfer files from old computer", "Email / Microsoft 365 setup", "Something else"]],
      ["area", "symptoms", "What exactly happens? Any error messages?", "Describe the symptoms, when it started, and any messages on screen."],
      ["radio", "backup", "Are your important files backed up?", ["Yes", "No", "Not sure", "No important files on it"]]
    ]],
    ["Service details", [
      ["select", "area", "Neighbourhood", AREAS],
      ["radio", "visit", "How would you like the service?", ["At my home", "At my business", "Remote help, if possible", "Not sure — advise me"]]
    ]]
  ],
  websites: [
    ["Your business", [
      ["text", "business", "Business name", "Your company name"],
      ["text", "industry", "What does your business do?", "e.g. plumbing, café, physiotherapy, retail"],
      ["text", "current", "Current website (if you have one)", "e.g. www.yourbusiness.ca"],
      ["select", "area", "Where are your customers?", ["Whitehorse", "Yukon-wide", "Across Canada", "Online / everywhere"]]
    ]],
    ["The project", [
      ["check", "needs", "Select everything you need", ["New business website", "Redesign of my current website", "Sales / landing page", "Online store", "Hosting", "Domain name", "Business email", "Logo / graphics / social media art", "Ongoing updates and maintenance", "Something else"]],
      ["select", "pages", "How many pages, approximately?", ["1 page", "2–5 pages", "6–10 pages", "More than 10 pages", "Not sure yet"]],
      ["check", "features", "Features you want", ["Contact / quote form", "Online booking", "Online payments", "Photo gallery", "Blog / news", "Map and directions", "Social media links", "Customer reviews", "French or another language", "Not sure yet"]]
    ]],
    ["Content and setup", [
      ["radio", "content", "Do you have text and photos ready?", ["Yes, everything is ready", "Partly — I need help finishing", "No — please help me create them"]],
      ["radio", "logo", "Do you have a logo and brand colours?", ["Yes", "No", "I have a logo but want a refresh"]],
      ["check", "setup", "What do you already have?", ["Domain name", "Hosting", "Business email", "None of these", "I don’t know"]],
      ["text", "examples", "Websites you like (links, optional)", "Paste one or two examples of the style you like."]
    ]],
    ["Timeline and budget", [
      ["select", "timeline", "When do you want it online?", ["As soon as possible", "Within a month", "In 1–3 months", "No rush"]],
      ["select", "budget", "Budget range (optional)", ["Under $1,000", "$1,000–$2,500", "$2,500–$5,000", "Over $5,000", "Not sure — advise me"]]
    ]]
  ],
  support: [
    ["Who and what is covered", [
      ["select", "place", "Type of place", ["Home", "Home office", "Small business", "Rental property", "Other"]],
      ["select", "area", "Neighbourhood", AREAS],
      ["number", "users", "How many people use the technology?", "e.g. 4"],
      ["number", "computers", "Computers / laptops", "e.g. 3"],
      ["number", "printers", "Printers / scanners", "e.g. 1"],
      ["text", "network", "Network equipment (if you know it)", "e.g. provider modem + mesh, office switch"]
    ]],
    ["What do you need?", [
      ["check", "needs", "Select everything that applies", ["Preventive maintenance and updates", "Backup and recovery", "Microsoft 365 / business software", "User accounts and permissions", "Secure remote access", "Antivirus and security basics", "Wi-Fi / network care", "Website updates", "Priority help when something breaks", "Something else"]],
      ["radio", "backupnow", "Do you have backups today?", ["Yes, and they are tested", "Yes, but never tested", "No", "Not sure"]],
      ["radio", "m365", "Do you use Microsoft 365?", ["Yes", "No", "Not sure"]]
    ]],
    ["How you want to work", [
      ["radio", "frequency", "Support frequency", ["One visit to start", "Monthly", "Every few months", "Only when something breaks", "Not sure — advise me"]],
      ["select", "start", "When would you like to start?", ["As soon as possible", "Within a month", "Just getting prices for now"]]
    ]]
  ]
};

/* ==========================================================================
   3. GLOBAL STATE
   ========================================================================== */
var cur = ""; // Service currently selected in the quote form
var app = document.getElementById("app");

// Return the site content
function L() {
  return C;
}

/* ==========================================================================
   4. REUSABLE INTERFACE COMPONENTS (UI)
   ========================================================================== */

// Render a service card (tile)
function tile(k, big) {
  var s = L().S[k];
  return (
    '<a class="tile' + (big ? " big" : "") + '" href="#' + k + '">' +
      "<h3>" + s[0] + "</h3>" +
      "<p>" + s[1] + "</p>" +
    "</a>"
  );
}

// Render a definition list (<dl>) from [title, description] pairs
function dl(a) {
  return (
    '<dl class="what">' +
      a.map(function (i) {
        return "<div><dt>" + i[0] + "</dt><dd>" + i[1] + "</dd></div>";
      }).join("") +
    "</dl>"
  );
}

// Render the breadcrumb trail
function crumb(a) {
  return (
    '<div class="crumb">' +
      '<a href="#home">' + L().nav[0] + "</a>" +
      a.map(function (x) {
        return " / " + (x[1] ? '<a href="#' + x[1] + '">' + x[0] + "</a>" : x[0]);
      }).join("") +
    "</div>"
  );
}

/* ==========================================================================
   5. PAGE RENDERING (VIEWS)
   ========================================================================== */

// Home page
function home() {
  var l = L();
  var h = l.hero;

  return (
    '<section class="hero">' +
      '<div class="wrap grid">' +
        "<div>" +
          "<h1>" + h[0] + "</h1>" +
          '<p class="lead">' + h[1] + "</p>" +
          '<div class="btns">' +
            '<a class="btn acc" href="#quote">' + h[2] + "</a>" +
            '<a class="btn" href="#wifi">' + h[3] + "</a>" +
          "</div>" +
        "</div>" +
        '<div class="dual" aria-hidden="true">' +
          '<div class="web">' +
            '<div class="dots"><b></b><b></b><b></b></div>' +
            '<div class="skel a"></div>' +
            '<div class="skel b"></div>' +
            '<div class="skel c"></div>' +
          "</div>" +
          '<div class="sup">' +
            '$ network ........ <span class="ok">ok</span><br>' +
            '$ backup ......... <span class="ok">ok</span><br>' +
            '$ website ........ <span class="ok">online</span>' +
          "</div>" +
        "</div>" +
      "</div>" +
    "</section>" +
    '<section class="blk">' +
      '<div class="wrap">' +
        "<h2>" + l.what + "</h2>" +
        '<div class="rows">' +
          tile("wifi", 1) +
          tile("computers", 1) +
          tile("websites") +
          tile("support") +
        "</div>" +
        '<div class="chips" style="margin-top:20px">' +
          l.local.services.map(function (i) {
            return '<a href="#' + i[2] + '">✓ ' + i[0] + "</a>";
          }).join("") +
        "</div>" +
      "</div>" +
    "</section>" +
    '<section class="blk">' +
      '<div class="wrap">' +
        "<h2>" + l.local.areaTitle + "</h2>" +
        '<p class="lead">' + l.local.areaLead + "</p>" +
        '<div class="chips areas">' +
          l.local.areas.map(function (a) { return "<span>" + a + "</span>"; }).join("") +
        "</div>" +
      "</div>" +
    "</section>" +
    '<section class="blk">' +
      '<div class="wrap">' +
        "<h2>" + l.why + "</h2>" +
        dl(l.whys) +
      "</div>" +
    "</section>"
  );
}

// Service or sub-service page
function svc(k) {
  var l = L();
  var s = l.S[k];
  var c = [];

  if (P[k]) {
    c.push([l.S[P[k]][0], P[k]]);
  }
  c.push([s[0]]);

  var h =
    '<div class="wrap page">' +
      crumb(c) +
      '<h1 style="margin-top:.4em">' + s[0] + "</h1>" +
      '<p class="lead">' + s[1] + "</p>";

  // Subcategories, when present
  if (KIDS[k]) {
    h +=
      '<div class="rows" style="margin:28px 0">' +
        KIDS[k].map(function (x) {
          return tile(x);
        }).join("") +
      "</div>";
  }

  // What is included + How it works + Quote band
  h +=
    "<h2>" + l.inc + "</h2>" +
    dl(
      s[2].map(function (i) {
        return i.split("|");
      })
    ) +
    '<p class="lead" style="margin-top:28px;white-space:nowrap;font-size:min(1.05rem,2.25vw)">Serving Whitehorse, including ' +
      l.local.areas.slice(0, -1).join(", ") + " and " + l.local.areas[l.local.areas.length - 1] + ".</p>" +
    (s[3] ? "<h2>Common questions</h2>" + dl(s[3]) : "") +
    "<h2>" + l.how + "</h2>" +
    '<ol class="steps">' +
      l.steps.map(function (x) {
        return "<li>" + x + "</li>";
      }).join("") +
    "</ol>" +
    '<div class="band">' +
      "<h3>" + l.bandq + "</h3>" +
      '<a class="btn pri" href="#quote-' + (P[k] || k) + '">' + l.bandb + "</a>" +
    "</div>";

  // Related links ("See also")
  var sib = (P[k] ? KIDS[P[k]] : TOP).filter(function (x) {
    return x !== k;
  });

  return (
    h +
      '<p style="margin-top:32px"><strong>' + l.see + "</strong></p>" +
      '<div class="chips">' +
        sib.map(function (x) {
          return '<a href="#' + x + '">' + l.S[x][0] + "</a>";
        }).join("") +
      "</div>" +
    "</div>"
  );
}

// About page
function about() {
  var a = L().about;
  return (
    '<div class="wrap page">' +
      crumb([[a[0]]]) +
      '<h1 style="margin-top:.4em">' + a[0] + "</h1>" +
      '<div class="me">' +
        '<div class="me-photos">' +
          '<img class="photo" src="assets/Eu.webp" alt="Illustrated portrait of Douglas by a Yukon lake" width="1824" height="1376">' +
          '<img class="photo" src="assets/foto-familia-aurora.webp" alt="Douglas with his family and their dog in front of a framed aurora photograph" width="1600" height="1197" loading="lazy">' +
        "</div>" +
        '<div class="me-text">' +
          '<p class="lead">' + a[1] + "</p>" +
          '<div class="bio">' +
            a[4].map(function (t) { return "<p>" + t + "</p>"; }).join("") +
          "</div>" +
        "</div>" +
      "</div>" +
      "<h2>" + a[2] + "</h2>" +
      dl(a[3]) +
      '<div class="band">' +
        "<h3>" + L().bandq + "</h3>" +
        '<a class="btn pri" href="#quote">' + L().bandb + "</a>" +
      "</div>" +
    "</div>"
  );
}

// Contact page
function contact() {
  var c = L().cont;
  return (
    '<div class="wrap page">' +
      crumb([[c[0]]]) +
      '<h1 style="margin-top:.4em">' + c[0] + "</h1>" +
      '<p class="lead">' + c[1] + "</p>" +
      dl(c[2]) +
    "</div>"
  );
}

// Quote hub (choose a service)
function privacy() {
  return (
    '<div class="wrap page">' +
      crumb([["Privacy"]]) +
      '<h1 style="margin-top:.4em">Privacy</h1>' +
      '<p class="lead">This page explains, in plain language, what information this website collects and why.</p>' +
      "<h2>Quote forms</h2>" +
      "<p>When you send a quote request, we receive the details you enter, such as your name, email address, phone number if you provide one, your neighbourhood and information about the service you need. We use this only to reply to your request, prepare your quote and provide the service you asked for.</p>" +
      "<h2>Live chat</h2>" +
      "<p>If you use the chat button, your messages are handled through tawk.to so we can reply to you in real time. Please do not send passwords or payment card details through the chat.</p>" +
      "<h2>Website statistics</h2>" +
      "<p>We use Google Analytics to understand, in aggregate, how visitors use this site, such as which pages are visited. This helps us improve the site. We do not sell your personal information.</p>" +
      "<h2>Sharing</h2>" +
      "<p>Your information is shared only with the service providers needed to run this website and respond to you, such as the form, chat and statistics providers named above, or when required by law.</p>" +
      "<h2>Your choices</h2>" +
      '<p>You can ask what personal information we hold about you, or ask us to correct or delete it, by emailing <a href="mailto:' + EM + '">' + EM + "</a>.</p>" +
      "<h2>Changes</h2>" +
      "<p>If this page changes, the updated version will be posted here.</p>" +
    "</div>"
  );
}

function quoteHub() {
  var l = L();
  var q = l.q;

  return (
    '<div class="wrap page">' +
      crumb([[q.h]]) +
      '<h1 style="margin-top:.4em">' + q.h + "</h1>" +
      '<p class="lead">' + q.lead + "</p>" +
      '<div class="rows">' +
        LEAF.map(function (k) {
          return (
            '<a class="tile" href="#quote-' + k + '">' +
              "<h3>" + l.S[k][0] + "</h3>" +
              "<p>" +
                l.S[k][2].map(function (i) {
                  return i.split("|")[0];
                }).join(" · ") +
              "</p>" +
            "</a>"
          );
        }).join("") +
      "</div>" +
    "</div>"
  );
}

// Render one detailed quote-form field
function qField(f) {
  var type = f[0], name = f[1], label = f[2], opts = f[3];
  var id = "f-" + name;
  if (type === "select") {
    return "<div>" +
      '<label for="' + id + '">' + label + "</label>" +
      '<select id="' + id + '" name="' + name + '" data-label="' + label + '">' +
        '<option value="">Select…</option>' +
        opts.map(function (o) { return '<option value="' + o + '">' + o + "</option>"; }).join("") +
      "</select></div>";
  }
  if (type === "radio" || type === "check") {
    return "<fieldset>" +
      "<legend>" + label + "</legend>" +
      '<div class="opts">' +
        opts.map(function (o) {
          return '<label><input type="' + (type === "radio" ? "radio" : "checkbox") +
            '" name="' + name + '" value="' + o + '" data-label="' + label + '"> ' + o + "</label>";
        }).join("") +
      "</div></fieldset>";
  }
  if (type === "area") {
    return "<div>" +
      '<label for="' + id + '">' + label + "</label>" +
      '<textarea id="' + id + '" name="' + name + '" data-label="' + label + '" rows="4" placeholder="' + opts + '"></textarea></div>';
  }
  return "<div>" +
    '<label for="' + id + '">' + label + "</label>" +
    '<input id="' + id + '" name="' + name + '" data-label="' + label + '"' +
      (type === "number" ? ' type="number" min="0" inputmode="numeric"' : "") +
      ' placeholder="' + opts + '"></div>';
}

// Service-specific detailed quote form
function quoteForm(k) {
  var l = L();
  var q = l.q;
  var s = l.S[k];
  cur = k;

  var sections = QF[k].map(function (sec) {
    return "<fieldset class=\"qsec\"><legend>" + sec[0] + "</legend>" +
      sec[1].map(qField).join("") + "</fieldset>";
  }).join("");

  return (
    '<div class="wrap page">' +
      crumb([[q.h, "quote"], [s[0]]]) +
      '<h1 style="margin-top:.4em">' + q.h + ": " + s[0] + "</h1>" +
      '<p class="lead">Tell me about your project or problem. The more detail you give, the more accurate your price will be.</p>' +
      '<form id="qf" novalidate>' +
        sections +
        '<fieldset class="qsec"><legend>Your contact details</legend>' +
          '<div class="two">' +
            "<div>" +
              '<label for="n">' + q.n + " *</label>" +
              '<input id="n" autocomplete="name" data-label="Name">' +
            "</div>" +
            "<div>" +
              '<label for="e">' + q.e + " *</label>" +
              '<input id="e" type="email" autocomplete="email" data-label="Email">' +
            "</div>" +
          "</div>" +
          '<div class="two">' +
            "<div>" +
              '<label for="t">' + q.t + "</label>" +
              '<input id="t" type="tel" autocomplete="tel" data-label="Phone">' +
            "</div>" +
            qField(["select", "contactby", "Preferred way to reach you", ["Email", "Phone call", "Text message"]]) +
          "</div>" +
          qField(["select", "urgency", "How urgent is it?", ["Urgent — as soon as possible", "This week", "This month", "No rush / planning ahead"]]) +
          "<div>" +
            '<label for="m">Anything else I should know?</label>' +
            '<textarea id="m" rows="5" data-label="Additional details" placeholder="Any other details that will help me price the job accurately."></textarea>' +
          "</div>" +
        "</fieldset>" +
        '<div class="err" id="er" role="alert"></div>' +
        '<button class="btn acc" type="submit">' + q.s + "</button>" +
        '<p class="note">Your request goes straight to North Info Design. We reply within one business day.</p>' +
      "</form>" +
      '<div id="ok" class="note" hidden></div>' +
    "</div>"
  );
}

/* ==========================================================================
   6. QUOTE FORM PROCESSING
   ========================================================================== */
function send(ev) {
  ev.preventDefault();

  var q = L().q;
  var v = function (i) {
    return document.getElementById(i).value.trim();
  };

  var n = v("n");
  var e = v("e");
  var er = document.getElementById("er");
  var o = document.getElementById("ok");
  var btn = ev.target.querySelector('button[type="submit"]');

  if (!n || !e) {
    er.textContent = q.err;
    return;
  }
  er.textContent = "";

  // Collect every answered field, in form order, grouped by question
  var order = [];
  var answers = {};
  [].slice.call(document.querySelectorAll("[data-label]")).forEach(function (el) {
    var label = el.getAttribute("data-label");
    var val = "";
    if (el.type === "checkbox" || el.type === "radio") {
      if (!el.checked) return;
      val = el.value;
    } else {
      val = el.value.trim();
      if (!val) return;
    }
    if (!answers[label]) {
      answers[label] = [];
      order.push(label);
    }
    answers[label].push(val);
  });

  var payload = {
    _subject: q.h + " - " + L().S[cur][0],
    _replyto: e,
    _template: "table",
    _captcha: "false",
    Service: L().S[cur][0]
  };
  order.forEach(function (label) {
    payload[label] = answers[label].join(", ");
  });

  var body = "Quote request: " + L().S[cur][0] + "\n\n" +
    order.map(function (label) {
      return label + ": " + answers[label].join(", ");
    }).join("\n");

  function fallback() {
    o.hidden = false;
    o.innerHTML =
      "Sorry, the direct send did not go through. Please send it by email instead: " +
      '<a href="mailto:' + EM +
        "?subject=" + encodeURIComponent(q.h + " - " + L().S[cur][0]) +
        "&body=" + encodeURIComponent(body) +
      '">' + q.open + "</a>";
    o.scrollIntoView({ block: "center" });
  }

  btn.disabled = true;
  btn.textContent = "Sending…";

  // Direct delivery to the business inbox through FormSubmit (no email app)
  fetch("https://formsubmit.co/ajax/" + EM, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload)
  })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      btn.disabled = false;
      btn.textContent = q.s;
      if (data && (data.success === true || data.success === "true")) {
        o.hidden = false;
        o.textContent = q.done;
        o.scrollIntoView({ block: "center" });
        ev.target.reset();
      } else {
        fallback();
      }
    })
    .catch(function () {
      btn.disabled = false;
      btn.textContent = q.s;
      fallback();
    });
}

/* ==========================================================================
   7. NAVIGATION AND ROUTER (SPA)
   ========================================================================== */

// Render the main menus (left and right) with the animal silhouettes
function nav() {
  var l = L();
  var n = l.nav;
  var S = l.S;

  var li = function (k) {
    return (
      '<li><a href="#' + k + '">' + S[k][0] + "</a>" +
      (KIDS[k] ? "<ul>" + KIDS[k].map(li).join("") + "</ul>" : "") +
      "</li>"
    );
  };

  document.getElementById("nl").innerHTML =
    '<li class="has-sub">' +
      '<a class="an wolf" href="#home"><span>' + n[0] + "</span></a>" +
      '<div class="sub"><ul>' + TOP.map(li).join("") + "</ul></div>" +
    "</li>" +
    '<li><a class="an bear" href="#about"><span>' + n[1] + "</span></a></li>";

  document.getElementById("nr").innerHTML =
    '<li><a class="an caribou" href="#contact"><span>' + n[2] + "</span></a></li>" +
    '<li class="has-sub">' +
      '<a class="an lynx" href="#quote"><span>' + n[3] + "</span></a>" +
      '<div class="sub"><ul>' +
        LEAF.map(function (k) {
          return '<li><a href="#quote-' + k + '">' + S[k][0] + "</a></li>";
        }).join("") +
      "</ul></div>" +
    "</li>";

  document.getElementById("mb").textContent = n[4];
}

// Main hash-based router
function route() {
  var h = (location.hash || "#home").slice(1);
  if (ALIAS[h]) {
    h = ALIAS[h];
  }
  if (h.indexOf("quote-") === 0 && ALIAS[h.slice(6)]) {
    h = "quote-" + ALIAS[h.slice(6)];
  }
  var o;

  if (h === "home") {
    o = home();
  } else if (L().S[h]) {
    o = svc(h);
  } else if (h === "about") {
    o = about();
  } else if (h === "contact") {
    o = contact();
  } else if (h === "privacy") {
    o = privacy();
  } else if (h === "quote") {
    o = quoteHub();
  } else if (h.indexOf("quote-") === 0 && L().S[h.slice(6)]) {
    o = quoteForm(h.slice(6));
  } else {
    o = home();
  }

  document.documentElement.lang = "en";
  nav();
  app.innerHTML = o;
  document.title = (L().S[h] ? L().S[h][0] + " in Whitehorse | " : "") + "North Info Design";

  // Mark the active menu link
  document.querySelectorAll(".bar ul a").forEach(function (a) {
    a.removeAttribute("aria-current");
    if (a.getAttribute("href") === "#" + h) {
      a.setAttribute("aria-current", "page");
    }
  });

  // Close the mobile menu on navigation
  document.getElementById("hd").classList.remove("open");
  document.getElementById("mb").setAttribute("aria-expanded", "false");

  // Bind the submit event when the quote form is on screen
  var f = document.getElementById("qf");
  if (f) {
    f.addEventListener("submit", send);
  }

  // Update the footer text
  document.getElementById("ft").innerHTML =
    "<div><strong>North Info Design</strong><br>" + L().ft + "<br>" +
    "© " + new Date().getFullYear() + " North Info Design. All rights reserved.</div>" +
    "<div>" + EM + '<br><a href="#privacy">Privacy</a></div>' +
    '<div style="flex-basis:100%">North Info Design lives and works in Whitehorse, on the traditional territories of the Kwanlin Dün First Nation and the Ta’an Kwäch’än Council. We acknowledge and respect the peoples who have cared for this land since time immemorial.</div>';

}

/* ==========================================================================
   9. EVENT LISTENERS AND INITIALIZATION
   ========================================================================== */

// Open / close the mobile menu
document.getElementById("mb").addEventListener("click", function () {
  var isOpen = document.getElementById("hd").classList.toggle("open");
  this.setAttribute("aria-expanded", isOpen);
});

// Listen for URL (hash) changes and initialize the app
window.addEventListener("hashchange", function () {
  route();
  window.scrollTo(0, 0);
});

route();
