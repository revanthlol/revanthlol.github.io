(function () {
  const BASE = document.body.getAttribute("data-mc-base") || ".";
  const PAGE = document.body.getAttribute("data-mc-page") || "home";
  const SLUG = document.body.getAttribute("data-mc-slug") || "";
  const ALL_PROJECTS = [
    {
      slug: "hopscot",
      name: "Hopscot",
      category: "Desktop app",
      language: "Rust",
      year: "2026",
      role: "Creator & Systems Dev",
      client: "Major Project (Academic)",
      description: "Cross-platform software KVM for KDE Wayland and Windows with encrypted input sharing, clipboard sync, and LAN file transfers.",
      tagline: "Cross-platform software KVM for KDE Plasma (Wayland) and Windows with encrypted input, shared clipboard, and LAN file transfers.",
      links: [
        { label: "GitHub", href: "https://github.com/hopscot-app/hopscot" },
        { label: "Live site", href: "https://hopscot-app.github.io/" }
      ],
      features: [
        "Seamless single-keyboard and mouse control across Linux and Windows",
        "Simple 6-digit pairing with automatic local network discovery",
        "Shared clipboard and fast drag-free file transfers over LAN"
      ],
      story: {
        brief: "Working across a Linux desktop and a Windows machine usually means juggling two sets of peripherals or relying on slow cloud relays. Hopscot brings them together as one unified workspace directly over your local network.",
        outcome: "Delivered standalone desktop installers for Windows and Linux, letting users pair machines in seconds with a 6-digit code, share clipboards effortlessly, and transfer files directly over Wi-Fi or Ethernet."
      },
      gallerySlots: 4
    },
    {
      slug: "leprint",
      name: "LePrint",
      category: "Web app",
      language: "JavaScript",
      year: "2025",
      role: "Co-founder & Developer",
      client: "Business Partner",
      description: "QR-based print, scan and copy kiosk system I'm a business partner in, with a web interface and a local printer agent.",
      links: [
        { label: "GitHub", href: "https://github.com/revanthlol/LePrint" },
        { label: "Live site", href: "https://leprint.in/" }
      ],
      features: ["QR-based document upload", "Local printer and scanner agent", "Print job status"]
    },
    {
      slug: "cyclr",
      name: "cyclr",
      category: "Browser extension",
      language: "JavaScript",
      description: "A keyboard-driven tab switcher for Chromium and Firefox, with previews and configurable shortcuts.",
      links: [
        { label: "GitHub", href: "https://github.com/revanthlol/cyclr" },
        { label: "Live site", href: "https://cyclrr.vercel.app/" }
      ],
      features: ["Keyboard tab navigation", "Tab previews", "Configurable shortcuts"]
    },
    {
      slug: "socialmesh",
      name: "SocialMesh",
      category: "Web app",
      language: "PHP",
      year: "2026",
      role: "Creator",
      client: "Ebin Tech",
      description: "Self-hosted social media scheduling and publishing platform supporting multi-account publishing, queues, calendars, analytics, and team workspaces.",
      links: [
        { label: "GitHub", href: "https://github.com/revanthlol/socialmesh" },
        { label: "Live site", href: "https://socialmesh.ocus.qd.je/" }
      ],
      features: [
        "Multi-account publishing, queues, calendars, and analytics across 7 social networks",
        "Custom SocialMesh brand identity, icons, and polished team workspace UI",
        "Self-hosted deployment with zero recurring per-seat SaaS costs"
      ],
      story: {
        brief: "Ebin Tech needed a self-hosted, whitelabeled social media scheduling and publishing platform under internal ownership without recurring per-seat SaaS limits.",
        outcome: "Launched a unified publishing hub where teams can schedule posts, manage content calendars, and track analytics across X, Bluesky, LinkedIn, Facebook, Instagram, Threads, and Discord from one place."
      },
      gallery: [
        { src: "assets/projects/socialmesh/desktop.webp", label: "Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/socialmesh/tablet.webp", label: "Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/socialmesh/mobile.webp", label: "Mobile", meta: "390px", portrait: true }
      ]
    },
    {
      slug: "slotforge",
      name: "SlotForge",
      category: "Web app",
      language: "TypeScript",
      year: "2025",
      role: "Creator",
      client: "Mini Project (Academic)",
      description: "An academic timetable app that models scheduling constraints and automatically generates conflict-free schedules.",
      links: [
        { label: "GitHub", href: "https://github.com/revanthlol/SlotForge" },
        { label: "Live site", href: "https://slotforge-main.vercel.app/" }
      ],
      features: ["Constraint-based scheduling", "Automated conflict-free timetable generation", "Conflict inspection and schedule export"]
    },
    {
      slug: "erp",
      name: "erp",
      category: "Web app",
      language: "TypeScript",
      description: "An unofficial interface for a college student portal, with attendance, results and profile views.",
      links: [
        { label: "GitHub", href: "https://github.com/revanthlol/erp" },
        { label: "Live site", href: "https://erp-la.vercel.app/" }
      ],
      features: ["Attendance views", "Results and profile views", "Unofficial student portal interface"]
    },
    {
      slug: "typd",
      name: "typd",
      category: "Linux utility",
      language: "Rust",
      description: "A Wayland virtual keyboard with a draggable, resizable interface and on-screen key feedback.",
      links: [{ label: "GitHub", href: "https://github.com/revanthlol/typd" }],
      features: ["On-screen Wayland keyboard", "Draggable and resizable interface", "On-screen key feedback"]
    },
    {
      slug: "textfx",
      name: "TextFX",
      category: "Developer tool",
      language: "TypeScript",
      description: "An animated SVG text generator with per-line fonts, colors, timing and cursor controls.",
      links: [
        { label: "GitHub", href: "https://github.com/revanthlol/TextFX" },
        { label: "Live site", href: "https://textfxsvg.vercel.app/" }
      ],
      features: ["Per-line fonts and colors", "Typing, deletion and cursor controls", "SVG export"]
    },
    {
      slug: "focusd",
      name: "focusd",
      category: "Linux utility",
      language: "Rust",
      description: "A Linux window-time tracker with local SQLite storage and support for Hyprland and X11.",
      links: [{ label: "GitHub", href: "https://github.com/revanthlol/focusd" }],
      features: ["Local SQLite window-time records", "CLI reports and export", "Hyprland and X11 support"]
    },
    {
      slug: "appimagekit",
      name: "AppImageKit",
      category: "Linux utility",
      language: "Python",
      description: "A modern GTK4/Libadwaita AppImage manager for Linux with desktop integration, updates, SHA256 checks, and a CLI.",
      links: [{ label: "GitHub", href: "https://github.com/revanthlol/appimagekit" }],
      features: ["App store-style GTK4/Libadwaita grid with desktop entry editor", "AppImageUpdate (zsync), GitHub Releases, and manual URL updates", "Sandbox detection, backup/export, SHA256 verification, and CLI"]
    },
    {
      slug: "windseal-backend",
      name: "Windseal Backend",
      category: "Backend / ERP",
      language: "Python",
      year: "2026",
      role: "Sole Backend & Infra Dev",
      client: "Windseal Hardware (Ebin Tech)",
      description: "ERP and CRM backend for Windseal Hardware Industries — supporting product catalogs, multi-branch stock visibility, B2B enquiries, quote-to-invoice flows, 10-year warranty checks, and Tally integration.",
      links: [{ label: "GitHub", href: "https://github.com/revanthlol/windseal-backend" }],
      features: [
        "Unified product catalog, multi-branch inventory, and B2B lead-to-invoice workflows",
        "Automated two-way Tally synchronization for accounts and billing",
        "10-year warranty verification and executive KPI reporting"
      ],
      story: {
        brief: "Windseal Hardware Industries — an ISO 9001:2015 certified manufacturer and pan-India distributor of uPVC and aluminium door/window hardware — needed a unified ERP and CRM system covering product catalogs, multi-branch stock, B2B enquiries, quote-to-invoice workflows, and 10-year warranty checks.",
        outcome: "Delivered a complete, reliable operations backbone that keeps multi-branch inventory, B2B sales, warranty checks, and Tally accounting in sync automatically, paired with an executive dashboard."
      },
      gallery: [
        { src: "assets/projects/windseal-backend/desktop.webp", label: "Backend & API — Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/windseal-backend/tablet.webp", label: "Backend & API — Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/windseal-backend/mobile.webp", label: "Backend & API — Mobile", meta: "390px", portrait: true },
        { src: "assets/projects/windseal-backend/dashboard-desktop.webp", label: "Frontend Dashboard (Template) — Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/windseal-backend/dashboard-tablet.webp", label: "Frontend Dashboard — Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/windseal-backend/dashboard-mobile.webp", label: "Frontend Dashboard — Mobile", meta: "390px", portrait: true }
      ]
    },
    {
      slug: "powermech-solutions",
      name: "Powermech Solutions",
      category: "Website",
      language: "",
      year: "2026",
      role: "Sole Developer",
      client: "Powermech Solutions (Ebin Tech)",
      description: "Marketing and product catalogue website for Powermech Solutions, covering industrial electrical control panels (MCC, PCC, LT distribution boards) and electrical engineering services.",
      links: [{ label: "Live site", href: "https://powermech-solutions.vercel.app/" }],
      features: [
        "Structured product and service dropdown navigation across 25+ pages",
        "Dedicated industrial catalogue, engineering services, About, and Contact pages",
        "Search-ready metadata and responsive layouts across all screen sizes"
      ],
      story: {
        brief: "Powermech Solutions needed a clear, authoritative marketing and product catalogue website showcasing MCC, PCC, LT distribution boards, and electrical engineering services.",
        outcome: "Shipped a fast, 25+ page industrial catalogue site that makes it effortless for B2B buyers to browse control panels, explore services, and submit enquiries from any device."
      },
      gallery: [
        { src: "assets/projects/powermech-solutions/desktop.webp", label: "Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/powermech-solutions/tablet.webp", label: "Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/powermech-solutions/mobile.webp", label: "Mobile", meta: "390px", portrait: true }
      ]
    },
    {
      slug: "ebin-growth",
      name: "Ebin Growth Engine",
      category: "Web app",
      language: "TypeScript",
      year: "2026",
      role: "Sole Engineer",
      client: "Ebin Tech (Internal)",
      description: "Internal sales operations platform for Ebin Tech covering business research and eligibility workflows, campaign management, inbound reply handling, a minimal CRM, and an email studio.",
      links: [],
      features: [
        "Business research, lead eligibility workflows, and campaign lifecycle management",
        "Inbound reply and bounce tracking inside a clean, focused CRM",
        "Built-in plain-text email studio with safe pre-launch readiness checks"
      ],
      story: {
        brief: "Ebin Tech needed an internal sales operations platform to unify business research, eligibility checks, outreach campaigns, inbound replies, and email authoring in one place.",
        outcome: "Delivered an end-to-end internal growth and CRM workspace that streamlines prospect qualification, campaign organization, and reply tracking for the sales team."
      },
      gallery: [
        { src: "assets/projects/ebin-growth/desktop.webp", label: "Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/ebin-growth/tablet.webp", label: "Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/ebin-growth/mobile.webp", label: "Mobile", meta: "390px", portrait: true }
      ]
    },
    {
      slug: "new-music-palace",
      name: "New Music Palace",
      category: "Website",
      language: "",
      year: "2026",
      role: "Sole Developer",
      client: "New Music Palace (Ebin Tech)",
      description: "Website scaffold and Phase 1 catalogue direction for New Music Palace (Secunderabad), covering musical instruments, pro audio categories, repairs, rentals, event setup, and enquiries.",
      links: [{ label: "Live site", href: "https://new-music-palace.vercel.app/" }],
      features: [
        "34-route digital catalogue covering instruments, pro audio, and services",
        "Clean brochure-style layout with smooth motion and custom branding",
        "Dedicated repair, rental, event setup, and customer enquiry flows"
      ],
      story: {
        brief: "New Music Palace in Secunderabad needed a modern digital presence to showcase musical instruments, pro audio gear, repair/rental/event services, and customer enquiries.",
        outcome: "Established a 34-page Phase 1 catalogue foundation that brings their showroom, services, and enquiry flows online—ready to grow into full e-commerce."
      },
      gallery: [
        { src: "assets/projects/new-music-palace/desktop.webp", label: "Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/new-music-palace/tablet.webp", label: "Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/new-music-palace/mobile.webp", label: "Mobile", meta: "390px", portrait: true }
      ]
    },
    {
      slug: "sampradaya-events",
      name: "Sampradaya Events",
      category: "Website",
      language: "",
      year: "2026",
      role: "Sole Developer",
      client: "Sampradaya Events (Ebin Tech)",
      description: "Website for Sampradaya Events, a bespoke wedding and family ceremony planning and decor business in Hyderabad, featuring ceremony storytelling, portfolio galleries, testimonials, and enquiry flows.",
      links: [{ label: "Live site", href: "https://sampradaya-events.vercel.app/" }],
      features: [
        "Widescreen hero video and ceremony-focused storytelling",
        "Interactive portfolio galleries and sticky client testimonials",
        "Clear Services, About, and direct enquiry sections across all devices"
      ],
      story: {
        brief: "Sampradaya Events in Hyderabad needed a bespoke wedding and family ceremony planning website that conveys warmth, tradition, and visual craft across devices.",
        outcome: "Launched a high-craft showcase site that highlights past ceremonies, builds trust through client testimonials, and guides families smoothly to event enquiries."
      },
      gallery: [
        { src: "assets/projects/sampradaya-events/desktop.webp", label: "Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/sampradaya-events/tablet.webp", label: "Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/sampradaya-events/mobile.webp", label: "Mobile", meta: "390px", portrait: true }
      ]
    },
    {
      slug: "malnadu-kitchen",
      name: "Malnadu Kitchen",
      category: "Website",
      language: "TypeScript",
      year: "2026",
      role: "Sole Developer",
      client: "Malnadu Kitchen (Ebin Tech)",
      description: "Restaurant website for Malnadu Kitchen in Kompally, Hyderabad, showcasing Telangana cuisine, menu highlights, customer testimonials, location map, and call/WhatsApp reservation handoff.",
      links: [{ label: "Live site", href: "https://malnadu-kitchen-site.vercel.app/" }],
      features: [
        "Atmospheric food storytelling with animated menu highlights",
        "Customer testimonials and interactive Kompally location map",
        "One-tap call and WhatsApp reservation handoff"
      ],
      story: {
        brief: "Malnadu Kitchen in Kompally, Hyderabad needed an atmospheric restaurant website highlighting authentic Telangana cuisine, signature dishes, and instant table reservations.",
        outcome: "Shipped a fast, inviting restaurant experience that turns visitors into diners with visual menu highlights and instant call or WhatsApp booking."
      },
      gallery: [
        { src: "assets/projects/malnadu-kitchen/desktop.webp", label: "Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/malnadu-kitchen/tablet.webp", label: "Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/malnadu-kitchen/mobile.webp", label: "Mobile", meta: "390px", portrait: true }
      ]
    },
    {
      slug: "gild",
      name: "GILD (Great Indian Legal Diaries)",
      category: "Website",
      language: "TypeScript",
      year: "2026",
      role: "Sole Frontend Developer",
      client: "GILD / LawVyn.ai (Ebin Tech)",
      description: "Editorial podcast website for GILD — Great Indian Legal Diaries (\"The Law, On the Record\"), hosted by Ravi Daparthi (LawVyn.ai), presenting episodes, legal themes, host profile, and guest inquiry flows.",
      links: [{ label: "Live demo", href: "https://gild-two.vercel.app/" }],
      features: [
        "Archival editorial layout with interactive cursor-responsive hero",
        "Smooth scroll-driven chapter transitions and episode carousel",
        "Host profile and streamlined guest inquiry flow"
      ],
      story: {
        brief: "Great Indian Legal Diaries (GILD), hosted by Ravi Daparthi (LawVyn.ai), needed an archival, cinematic editorial website to present episodes, legal themes, host background, and guest inquiries.",
        outcome: "Delivered an expressive, memorable podcast home that elevates the show's editorial voice and makes episode discovery and guest pitches effortless."
      },
      gallery: [
        { src: "assets/projects/gild/desktop.webp", label: "Desktop", meta: "1440px", wide: true },
        { src: "assets/projects/gild/tablet.webp", label: "Tablet", meta: "768px", portrait: true },
        { src: "assets/projects/gild/mobile.webp", label: "Mobile", meta: "390px", portrait: true }
      ]
    },
    {
      slug: "kitchen-bots",
      name: "Kitchen Bots",
      category: "Web app",
      language: "TypeScript",
      year: "2026",
      role: "Developer",
      client: "Kitchen Bots (Ebin Tech)",
      description: "Storefront and B2B platform for commercial BBQ grills and outdoor cooking systems.",
      links: [
        { label: "GitHub", href: "https://github.com/kitchen-bots/kitchen-bots" },
        { label: "Live site", href: "https://kitchen-bots.vercel.app/" }
      ],
      features: ["Unified storefront and operations admin", "B2B product showcase and enquiry workflows", "Fast edge-delivered media and pages"]
    },
    {
      slug: "fresh360",
      name: "Fresh 360",
      category: "Website",
      language: "",
      year: "2025",
      role: "Business Partner",
      client: "Business Partner",
      description: "Website for Fresh 360, a Hyderabad drinks company I'm a business partner in. Three brands: Juicera, Fruizy and Fizzo.",
      links: [
        { label: "GitHub", href: "https://github.com/revanthlol/fresh360" },
        { label: "Live site", href: "https://fresh360.vercel.app/" }
      ],
      features: []
    },
    {
      slug: "omrealtor",
      name: "omrealtor",
      category: "Website",
      language: "",
      year: "2025",
      role: "Sole Developer",
      client: "Independent Client",
      description: "A static website concept for a property advisory firm, with area guides, service pages and contact information.",
      links: [{ label: "GitHub", href: "https://github.com/revanthlol/omrealtor" }],
      features: []
    }
  ];
  const STACK = [{"name": "Linux", "icon": "./assets/images/stack/linux.svg", "url": "https://www.kernel.org/", "mono": false}, {"name": "GitHub", "icon": "./assets/images/stack/github.svg", "url": "https://github.com/revanthlol", "mono": true}, {"name": "TypeScript", "icon": "./assets/images/stack/typescript.svg", "url": "https://www.typescriptlang.org/", "mono": false}, {"name": "React", "icon": "./assets/images/stack/react.svg", "url": "https://react.dev/", "mono": false}, {"name": "Next.js", "icon": "./assets/images/stack/nextdotjs.svg", "url": "https://nextjs.org/", "mono": true}, {"name": "Node.js", "icon": "./assets/images/stack/nodedotjs.svg", "url": "https://nodejs.org/", "mono": false}, {"name": "Rust", "icon": "./assets/images/stack/rust.svg", "url": "https://www.rust-lang.org/", "mono": true}, {"name": "Python", "icon": "./assets/images/stack/python.svg", "url": "https://www.python.org/", "mono": false}, {"name": "PostgreSQL", "icon": "./assets/images/stack/postgresql.svg", "url": "https://www.postgresql.org/", "mono": false}, {"name": "Docker", "icon": "./assets/images/stack/docker.svg", "url": "https://www.docker.com/", "mono": false}];
  const SOCIALS = [{"label": "GitHub", "handle": "github.com/revanthlol", "url": "https://github.com/revanthlol", "svg": "<svg width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" fill=\"#181717\" role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>GitHub</title><path d=\"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12\"/></svg>"}, {"label": "X", "handle": "@revanthlol", "url": "https://x.com/revanthlol", "svg": "<svg width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" fill=\"#000000\" role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>X</title><path d=\"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z\"/></svg>"}, {"label": "Instagram", "handle": "@revanthloll", "url": "https://www.instagram.com/revanthloll/", "svg": "<svg width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" fill=\"#FF0069\" role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Instagram</title><path d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg>"}, {"label": "Reddit", "handle": "u/ocusii", "url": "https://www.reddit.com/user/ocusii", "svg": "<svg width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" fill=\"#FF4500\" role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Reddit</title><path d=\"M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z\"/></svg>"}, {"label": "Pinterest", "handle": "ocuslol", "url": "https://in.pinterest.com/ocuslol/", "svg": "<svg width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" fill=\"#BD081C\" role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Pinterest</title><path d=\"M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z\"/></svg>"}, {"label": "Discord", "handle": "ocusi", "url": "https://discord.com/users/1400787457221595230", "svg": "<svg width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" fill=\"#5865F2\" role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Discord</title><path d=\"M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z\"/></svg>"}];
  const TOP5 = ALL_PROJECTS.slice(0, 5);
  const ARROW_SVG = '<svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/></svg>';
  const IMG_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/></svg>';
  const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const asset = p => BASE + "/" + p.replace(/^\.\//, "");

  function replaceMedia() {
    document.querySelectorAll("img").forEach(img => {
      const src = img.getAttribute("src") || "";
      if (src.includes("8AeDJFKX1Iml5QJEzcxAQhjWZ0Y") || src.includes("revanth-avatar.svg")) {
        img.src = asset("assets/images/revanth-pfp.jpg");
        img.removeAttribute("srcset");
        img.alt = "Revanth Roshan";
        img.style.objectFit = "cover";
        img.style.objectPosition = "center 70%";
      }
      if (src.includes("hZrqb0jbMQyfEyT0yeg4McK6o")) {
        img.src = asset("assets/images/exp-ebin.svg");
        img.removeAttribute("srcset");
        img.alt = "Ebin Tech";
      }
      if (src.includes("gvaQxMIwefAxLCX0eZZurVgVLGw")) {
        img.src = asset("assets/images/exp-oss.svg");
        img.removeAttribute("srcset");
        img.alt = "Independent & Client Builds";
      }
      if (src.includes("CO5W5nDSY9H4SrblzONH")) {
        img.src = asset("assets/images/exp-fresh360.svg");
        img.removeAttribute("srcset");
        img.alt = "Fresh 360";
      }
      if (src.includes("exp-leprint.svg")) {
        const target = asset("assets/images/exp-leprint.svg");
        if (img.getAttribute("src") !== target) img.src = target;
        img.removeAttribute("srcset");
        img.alt = "LePrint";
      }
    });

    document.querySelectorAll('[data-framer-name="Row/Company"] img').forEach(img => {
      if (!img.dataset.revCo) {
        img.dataset.revCo = "1";
        img.src = asset("assets/images/exp-fresh360.svg");
        img.removeAttribute("srcset");
        img.alt = "Fresh 360";
      }
    });

    document.querySelectorAll('[data-framer-name="wrapper-up"]').forEach(row => {
      const txt = row.textContent || "";
      const im = row.querySelector("img");
      if (!im) return;
      if ((txt.includes("Intern") && txt.includes("Sep")) || txt.includes("Ebin Tech")) {
        if (!(im.getAttribute("src") || "").includes("exp-ebin.svg")) {
          im.src = asset("assets/images/exp-ebin.svg");
          im.removeAttribute("srcset");
          im.alt = "Ebin Tech";
        }
      } else if (txt.includes("LePrint")) {
        if (!(im.getAttribute("src") || "").includes("exp-leprint.svg")) {
          im.src = asset("assets/images/exp-leprint.svg");
          im.removeAttribute("srcset");
          im.alt = "LePrint";
        }
      } else if (txt.includes("Business Partner") && txt.includes("Fresh 360") && !(im.getAttribute("src") || "").includes("exp-fresh360.svg")) {
        im.src = asset("assets/images/exp-fresh360.svg");
        im.removeAttribute("srcset");
        im.alt = "Fresh 360";
      }
    });
  }

  function patchLinksAndCopy() {
    document.querySelectorAll('#__framer-badge-container, [data-framer-name="Get Template (Remove)"], [data-framer-name="Designed by Pratham"], [data-framer-name="Built in Framer"]').forEach(el => {
      el.classList.add("rev-hidden");
    });

    document.querySelectorAll('[data-framer-name="Button/Website"] a, a[name="Button/Website"]').forEach(a => {
      if (a.dataset.revGh) return;
      a.dataset.revGh = "1";
      a.setAttribute("href", "https://github.com/revanthlol");
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
      a.setAttribute("aria-label", "GitHub");
      a.querySelectorAll("svg").forEach(svg => {
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.innerHTML = '<path fill="var(--1m973uw, currentColor)" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>';
      });
      a.querySelectorAll("p, span").forEach(el => {
        if (el.children.length === 0 && (el.textContent.trim() === "Website" || el.textContent.trim() === "LinkedIn")) el.textContent = "GitHub";
      });
    });

    document.querySelectorAll("a[href]").forEach(a => {
      const href = a.getAttribute("href") || "";
      if (href.includes("framer.link") || href === "https://www.framer.com/" || href.includes("cal.com") || href.includes("linkedin.com")) {
        a.setAttribute("href", "#");
        a.removeAttribute("target");
      }
      if (href.includes("hello@alexmorgan")) a.setAttribute("href", "mailto:personallyrevanth@gmail.com");
      if (href.includes("alexmorgan.co")) a.setAttribute("href", "https://revanthlol.github.io");
      if (PAGE !== "home" && (href === "#awards-3" || href === "#contact")) {
        a.setAttribute("href", BASE + "/index.html#awards-3");
      }
    });

    document.querySelectorAll("form").forEach(form => {
      if (form.dataset.revDummy) return;
      form.dataset.revDummy = "1";
      form.addEventListener("submit", e => {
        e.preventDefault();
        const btn = form.querySelector("button, [type='submit']");
        if (btn) {
          const orig = btn.textContent;
          btn.textContent = "Use email link below";
          setTimeout(() => { btn.textContent = orig; }, 2400);
        }
      });
    });

    const metricMap = {
      "Metric/Years": [
        "20+",
        "Projects",
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 4.5-9 4.5-9-4.5Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>'
      ],
      "Metric/Projects": [
        "6+",
        "OSS",
        '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>'
      ],
      "Metric/Clients": [
        "2",
        "Ventures",
        '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>'
      ],
    };
    Object.entries(metricMap).forEach(([name, [val, lbl, ico]]) => {
      document.querySelectorAll(`[data-framer-name="${name}"]`).forEach(box => {
        const v = box.querySelector('[data-framer-name="Metric/Value"] p, [data-framer-name="Metric/Value"] span');
        const l = box.querySelector('[data-framer-name="Metric/Label"] p, [data-framer-name="Metric/Label"] span');
        if (v && !v.querySelector(".rev-metric-ico")) {
          v.innerHTML = `<span class="rev-metric-ico">${ico}</span><span>${esc(val)}</span>`;
        }
        if (l) l.textContent = lbl;
      });
    });

    document.querySelectorAll('[data-framer-name="profile-card"]').forEach(card => {
      const existingBar = card.querySelector(".rev-metrics-bar");
      if (card.querySelector('[data-framer-name="Metric/Years"]')) {
        if (existingBar) existingBar.remove();
        return;
      }
      if (existingBar) return;
      const content = card.querySelector('[data-framer-name="ProfileCard/Content"]') || card.querySelector('[data-framer-name="ProfileCard/Layout"]') || card;
      const bar = document.createElement("div");
      bar.className = "rev-metrics-bar";
      bar.innerHTML = Object.values(metricMap).map(([val, lbl, ico]) =>
        `<div class="rev-metrics-cell">` +
          `<div class="rev-metrics-val"><span class="rev-metric-ico">${ico}</span><span>${esc(val)}</span></div>` +
          `<div class="rev-metrics-lbl">${esc(lbl)}</div>` +
        `</div>`
      ).join("");
      content.appendChild(bar);
    });

    const curRow = document.querySelector('[data-framer-name="Row/Currently"]');
    if (curRow) {
      const lbl = curRow.querySelector('[data-framer-name="Row/Label"] p, [data-framer-name="Row/Label"] span');
      const co = curRow.querySelector('[data-framer-name="Company/Name"] p, [data-framer-name="Company/Name"] span');
      if (lbl) lbl.textContent = "Partner at";
      if (co) { co.textContent = "Fresh 360"; co.style.whiteSpace = "nowrap"; }
      const coWrap = curRow.querySelector('[data-framer-name="Row/Company"]');
      if (coWrap && !curRow.querySelector(".rev-cur-pair")) {
        curRow.classList.add("rev-cur-row");
        const stack = document.createElement("div");
        stack.className = "rev-cur-pair";
        const lp = document.createElement("a");
        lp.className = "rev-cur-lp";
        lp.href = BASE + "/projects/leprint.html";
        lp.innerHTML = `<img src="${esc(asset("assets/images/exp-leprint.svg"))}" alt="LePrint"><span>LePrint</span>`;
        coWrap.parentNode.insertBefore(stack, coWrap);
        stack.appendChild(coWrap);
        stack.appendChild(lp);
      }
    }

    document.querySelectorAll('[data-framer-name="wrapper-up"]').forEach(row => {
      const txt = row.textContent || "";
      if (txt.includes("Intern") && txt.includes("Sep")) {
        row.querySelectorAll("p, span, h3").forEach(el => {
          if (el.children.length === 0 && el.textContent.trim() === "Fresh 360") el.textContent = "Ebin Tech";
        });
      }
      if (txt.includes("Business Partner") && !txt.includes("LePrint")) {
        row.querySelectorAll("p, span, h3").forEach(el => {
          if (el.children.length === 0 && el.textContent.trim() === "Ebin Tech") el.textContent = "Fresh 360";
        });
      }
    });

    document.querySelectorAll("p, span, a, h1, h2, h3").forEach(el => {
      if (el.children.length > 0) return;
      const t = (el.textContent || "").trim();
      if (t.includes("MonoCV 2026")) el.textContent = "© Revanth Roshan 2027. All rights reserved";
      if (t === "hello@alexmorgan.co") el.textContent = "personallyrevanth@gmail.com";
      if (t === "Type tester") el.textContent = "Hopscot";
      if (t === "Berlin") el.textContent = "Hyderabad";
      if (t === "English, German") el.textContent = "English";
      if (t === "Linux & Wayland") el.textContent = "Linux Administration";
      if (t === "Built full-stack client sites, custom backends, and APIs.") el.textContent = "Delivered client websites (Powermech, Malnadu Kitchen, GILD, Kitchen Bots, Sampradaya, New Music Palace) plus Windseal Backend, Ebin Growth & SocialMesh.";
      if (t === "Windseal Backend, Powermech, Malnadu Kitchen, Kitchen Bots, GILD.") el.textContent = "Open-source tools (Hopscot, AppImageKit, cyclr, focusd, typd) and independent client site omrealtor.";
    });

    document.querySelectorAll('[data-framer-name="contact"] [data-framer-name="Options"] label').forEach(lbl => {
      if (lbl.dataset.revToggle) return;
      lbl.dataset.revToggle = "1";
      let wasChecked = false;
      const getRadio = () => lbl.querySelector('input[type="radio"]');
      lbl.addEventListener("pointerdown", () => {
        const r = getRadio();
        wasChecked = !!(r && r.checked);
      });
      lbl.addEventListener("click", ev => {
        const r = getRadio();
        if (r && wasChecked) {
          ev.preventDefault();
          r.checked = false;
          r.dispatchEvent(new Event("change", { bubbles: true }));
          r.blur();
          lbl.blur();
          wasChecked = false;
        }
      });
    });

    const expSec = document.querySelector('[data-framer-name="Experience"]');
    if (expSec) {
      if (!expSec.dataset.revExp) {
        expSec.dataset.revExp = "1";
        expSec.addEventListener("click", () => {
          setTimeout(patchLinksAndCopy, 60);
          setTimeout(patchLinksAndCopy, 250);
        });
      }
      expSec.querySelectorAll('.framer-MRymc').forEach(card => {
        const cTxt = card.textContent || "";
        if (cTxt.includes("Ebin Tech") && cTxt.includes("Nov 2026") && cTxt.includes("Sep 2026")) {
          const items = Array.from(card.querySelectorAll('[data-framer-name="wrapper-down"] > div > div, [data-framer-name="Description"] > div'));
          const map = {
            "Nov 2026": "Sep 2026",
            "Sep 2026": "Nov 2026",
            "Client websites & backends": "Full-stack web dev",
            "Full-stack web dev": "Client websites & backends",
            "Delivered client websites (Powermech, Malnadu Kitchen, GILD, Kitchen Bots, Sampradaya, New Music Palace) plus Windseal Backend, Ebin Growth & SocialMesh.": "Shipped ERP/CRM workflows, eligibility checks & Ebin Growth Engine.",
            "Shipped ERP/CRM workflows, eligibility checks & Ebin Growth Engine.": "Delivered client websites (Powermech, Malnadu Kitchen, GILD, Kitchen Bots, Sampradaya, New Music Palace) plus Windseal Backend, Ebin Growth & SocialMesh."
          };
          if (!card.dataset.revChron) {
            card.dataset.revChron = "1";
            card.querySelectorAll("p, span, h3").forEach(el => {
              if (el.children.length > 0 || el.closest('[data-framer-name="wrapper-up"]')) return;
              const t = el.textContent.trim();
              if (map[t]) el.textContent = map[t];
            });
          }
        }
        if (cTxt.includes("Independent & Client Builds") && cTxt.includes("Landing pages and email builds.")) {
          const indMap = {
            "Client websites & backends": "Open source software",
            "Open-source tools (Hopscot, AppImageKit, cyclr, focusd, typd) and independent client site omrealtor.": "Open-source tools: Hopscot, AppImageKit, cyclr, focusd, typd & TextFX.",
            "Open source software": "Independent client build",
            "Landing pages and email builds.": "Designed and built the omrealtor property advisory website."
          };
          card.querySelectorAll("p, span, h3").forEach(el => {
            if (el.children.length > 0 || el.closest('[data-framer-name="wrapper-up"]')) return;
            const t = el.textContent.trim();
            if (indMap[t]) el.textContent = indMap[t];
          });
        }
        if (!cTxt.includes("Student Council")) return;
        const heads = Array.from(card.querySelectorAll("p, span, h2, h3")).filter(el =>
          el.children.length === 0 &&
          (el.textContent.trim() === "Website & Technical Head" || el.textContent.trim() === "Website Head") &&
          !el.closest('[data-framer-name="wrapper-up"]')
        );
        if (heads[0]) heads[0].textContent = "Website Head";
        if (heads[1]) heads[1].textContent = "Technical Head";
        card.querySelectorAll("p, span").forEach(el => {
          if (el.children.length > 0 && !el.querySelector(".rev-inline-loyola")) return;
          const txt = el.textContent.trim();
          if (
            txt === "Managing Student Council web presence and technical operations." ||
            txt === "Building and maintaining the Student Council website and digital presence." ||
            txt === "Maintaining the main Loyola Academy website and Student Council digital presence." ||
            txt === "I maintained the Loyola Academy website"
          ) {
            el.innerHTML = `Maintained the <a class="rev-inline-loyola" href="https://loyolaacademy.edu.in/" target="_blank" rel="noopener noreferrer"><img src="${esc(asset("assets/images/loyola-academy.png"))}" alt="Loyola Academy"><span>Loyola Academy</span></a> website.`;
            el.querySelector("a").addEventListener("click", ev => ev.stopPropagation());
          } else if (txt === "Leading council web presence and campus technical operations.") {
            el.textContent = "Leading campus event tech, systems setup, and technical operations.";
          }
        });
      });
    }

    const eduSec = document.querySelector('[data-framer-name="Education"]');
    if (eduSec) {
      if (!eduSec.dataset.revEdu) {
        eduSec.dataset.revEdu = "1";
        eduSec.addEventListener("click", () => setTimeout(patchLinksAndCopy, 90));
      }
      const needsEduChron = (eduSec.textContent || "").includes("Currently in final year (6th semester).");
      const eduMap = {
        "Berlin State University": "Loyola Academy Degree and PG College",
        "BSc in Media Informatics": "B.Sc. Computer Science & Engg",
        "Sep 2013 – Jun 2017": "Jul 2024 – May 2027",
        "2017": "Jul 2024",
        "Thesis on interface motion": "Started B.Sc. CSE",
        "How animation affects task completion.": "Joined Loyola Academy Degree and PG College (Jul 2024 – May 2027).",
        "2016": "5th Sem · 3rd Yr",
        "Lead, student game jam": "SlotForge & Student Council",
        "Ran a 48-hour jam with 60 students.": "Built SlotForge (Mini Project) and served as Website & Technical Head on the Student Council.",
        "2013": "6th Sem",
        "Started the BSc": "Hopscot — Major Project",
        "Computer science, design and HCI.": "Building cross-platform software KVM for Linux & Windows (graduating May 2027).",
        ...(needsEduChron ? {
          "6th Sem": "Jul 2024",
          "Hopscot — Major Project": "Started B.Sc. CSE",
          "Cross-platform software KVM for Linux & Windows.": "Joined Loyola Academy Degree and PG College (Jul 2024 – May 2027).",
          "5th Sem": "5th Sem · 3rd Yr",
          "SlotForge — Mini Project": "SlotForge & Student Council",
          "Automated constraint-based academic timetable generator.": "Built SlotForge (Mini Project) and served as Website & Technical Head on the Student Council.",
          "Jul 2024": "6th Sem",
          "Started B.Sc. CSE": "Hopscot — Major Project",
          "Currently in final year (6th semester).": "Building cross-platform software KVM for Linux & Windows (graduating May 2027)."
        } : {}),
        "School of Motion": "Student Council — Loyola Academy",
        "Certificate in Motion Design": "Website & Technical Head",
        "Sep 2018 – Jun 2019": "2026 – 2027",
        "2019": "3rd Year",
        "Finished with honours": "Website Head",
        "Animation principles, timing and easing.": "Maintaining the main Loyola Academy website and Student Council digital presence.",
        "2018": "2026–27",
        "Live": "2026–27",
        "Started part-time": "Technical Head",
        "Learning motion to bring it into code.": "Leading campus event tech, systems setup, and technical operations.",
        "Joined as Web developer": "Technical Head",
        "Hopscot, LePrint, cyclr, typd, focusd, AppImageKit.": "Supporting college-wide technical & digital initiatives."
      };
      eduSec.querySelectorAll("p, span, h2, h3").forEach(el => {
        if (el.children.length > 0) return;
        const txt = (el.textContent || "").trim();
        if (eduMap[txt]) el.textContent = eduMap[txt];
      });
      eduSec.querySelectorAll('[data-framer-name="wrapper-up"]').forEach(row => {
        const txt = row.textContent || "";
        const im = row.querySelector("img");
        if (!im) return;
        if (txt.includes("Student Council") || txt.includes("School of Motion")) {
          if (!(im.getAttribute("src") || "").includes("student-council.webp")) {
            im.src = asset("assets/images/student-council.webp");
            im.removeAttribute("srcset");
            im.alt = "Student Council — Loyola Academy";
            im.style.objectFit = "contain";
            im.style.background = "#ffffff";
            im.style.padding = "2px";
          }
          const eduCards = eduSec.querySelector('[data-framer-name="container"]');
          const expCards = document.querySelector('[data-framer-name="Experience"] [data-framer-name="cards"]');
          if (eduCards && expCards) {
            let cardWrap = row;
            while (cardWrap && cardWrap.parentElement !== eduCards) cardWrap = cardWrap.parentElement;
            if (cardWrap && cardWrap.parentElement === eduCards) {
              expCards.appendChild(cardWrap);
            }
          }
        } else if (txt.includes("Loyola Academy") || txt.includes("Berlin State")) {
          if (!(im.getAttribute("src") || "").includes("loyola-academy.png")) {
            im.src = asset("assets/images/loyola-academy.png");
            im.removeAttribute("srcset");
            im.alt = "Loyola Academy";
            im.style.objectFit = "contain";
            im.style.background = "#ffffff";
            im.style.padding = "3px";
          }
        }
      });
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let tn;
    while ((tn = walker.nextNode())) {
      if (tn.nodeValue && tn.nodeValue.includes("December 31, 2026")) {
        tn.nodeValue = tn.nodeValue.replace(/on December 31, 2026/g, "in December 2026").replace(/December 31, 2026/g, "December 2026");
      }
    }
  }

  function mountTechStackKeycaps() {
    if (PAGE !== "home" || document.getElementById("rev-monocv-stack")) return;
    const toolsGrid = document.querySelector('[data-framer-name="Tools"]');
    if (!toolsGrid) return;
    const grid = document.createElement("div");
    grid.id = "rev-monocv-stack";
    grid.className = "rev-tk-grid";
    grid.setAttribute("aria-label", "Tech stack");
    grid.innerHTML = STACK.map(s => (
      `<a class="rev-tk-key" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.name)}">` +
        `<img src="${esc(asset(s.icon))}" alt="${esc(s.name)}" class="${s.mono ? "rev-tk-mono" : ""}" loading="lazy">` +
        `<span class="rev-tk-tip">${esc(s.name)}</span>` +
      `</a>`
    )).join("");
    toolsGrid.style.display = "none";
    toolsGrid.parentNode.insertBefore(grid, toolsGrid.nextSibling);
  }

  function mountRealLinks() {
    if (PAGE !== "home" || document.getElementById("rev-monocv-links")) return;
    const host = document.querySelector('[data-framer-name="Links/Container"]');
    if (!host) return;
    const grid = document.createElement("div");
    grid.id = "rev-monocv-links";
    grid.className = "rev-links-grid";
    grid.setAttribute("aria-label", "Social links");
    grid.innerHTML = SOCIALS.map(s => (
      `<a class="rev-lk-btn" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">` +
        `<span class="rev-lk-left">` +
          `<span class="rev-lk-icon">${s.svg}</span>` +
          `<span><div class="rev-lk-name">${esc(s.label)}</div><div class="rev-lk-handle">${esc(s.handle)}</div></span>` +
        `</span>` +
        `<span class="rev-lk-arrow" aria-hidden="true">↗</span>` +
      `</a>`
    )).join("");
    host.style.display = "none";
    host.parentNode.insertBefore(grid, host.nextSibling);
  }

  function initSelectedWorkScroll(root, opts) {
    // Direct port of Selected Work Scroll's smooth animation engine (@dharunkumar290 / bydot.co):
    // - Exponential chase easing (k = 1 - exp(-dt * rate)) so cards glide fluidly on every scroll
    // - Grows from top-right corner (transform-origin: 100% 0) while settling from close crop (zoom)
    // - Permanent GPU layers (no mid-scroll will-change toggling hitch!) + root IntersectionObserver
    const lo = Math.min(1, Math.max(0.1, Number((opts && opts.minScale) ?? 0.4) || 0));
    const zoomAmount = Math.min(0.8, Math.max(0, Number((opts && opts.zoom) ?? 0.25) || 0));
    const fill = Math.min(0.9, Math.max(0, (Number((opts && opts.fillAt) ?? 30) || 0) / 100));
    const soft = Math.min(1, Math.max(0, Number((opts && opts.smoothness) ?? 0.5) || 0));
    const shrinkOnExit = !(opts && opts.shrinkOnExit === false);

    const rows = Array.from(root.querySelectorAll(".sws-row"));
    const frames = rows.map(r => r.querySelector(".sws-frame"));
    const pics = rows.map(r => r.querySelector(".sws-img"));
    const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);
    const smooth = v => v * v * (3 - 2 * v);
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = (i, s, min) => {
      const frame = frames[i];
      if (frame) frame.style.transform = `scale(${s.toFixed(4)})`;
      const pic = pics[i];
      if (pic) {
        pic.style.transform = `scale(${(1 + zoomAmount * (min < 1 ? clamp01((1 - s) / (1 - min)) : 0)).toFixed(4)})`;
      }
    };
    if (reduce) {
      rows.forEach((_, i) => draw(i, 1, 1));
      return;
    }

    const current = rows.map(() => lo);
    const rate = 34 - soft * 28;
    let visible = true;
    let raf = 0;
    let last = 0;
    let lastMin = -1;

    // Cache vertical offsets (updated on resize / load) so the rAF loop never forces layout reflow
    let tops = [], heights = [], rootW = root.clientWidth;
    const measure = () => {
      const sy = window.scrollY || 0;
      rootW = root.clientWidth;
      tops = rows.map(r => r.getBoundingClientRect().top + sy);
      heights = rows.map(r => r.offsetHeight || 1);
    };

    const minNow = () => (rootW < 560 ? Math.max(lo, 0.62) : lo);
    const targets = () => {
      const sy = window.scrollY || 0;
      const h = window.innerHeight || 1;
      const min = minNow();
      return rows.map((_, i) => {
        const top = tops[i] - sy;
        const tall = heights[i];
        const fullAt = Math.max(0, Math.min(h * fill, h - tall));
        const grow = smooth(clamp01((h - top) / Math.max(1, h - fullAt)));
        const leave = shrinkOnExit ? smooth(clamp01((-tall * 0.08 - top) / (tall * 0.85))) : 0;
        return min + (1 - min) * grow * (1 - leave);
      });
    };

    const tick = now => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const goal = targets();
      const min = minNow();
      const minChanged = min !== lastMin;
      lastMin = min;
      const k = 1 - Math.exp(-dt * rate);
      let moving = false;
      for (let i = 0; i < goal.length; i++) {
        const g = goal[i];
        const prev = current[i];
        const next = prev + (g - prev) * k;
        const val = Math.abs(g - next) < 0.0006 ? g : next;
        if (val !== g) moving = true;
        if (minChanged || val !== prev) {
          current[i] = val;
          draw(i, val, min);
        }
      }
      if (moving && visible) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const kick = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
    const remeasure = () => { measure(); kick(); };

    measure();
    rows.forEach((_, i) => draw(i, current[i], minNow()));
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("load", remeasure, { once: true });

    const visIo = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    }, { rootMargin: "15% 0px" });
    visIo.observe(root);
    new ResizeObserver(remeasure).observe(root);

    root.setAttribute("data-ready", "");
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.setAttribute("data-in", "");
        io.unobserve(e.target);
      });
    }, { threshold: 0.1 });
    rows.forEach(r => {
      r.addEventListener("focusin", () => r.setAttribute("data-in", ""));
      io.observe(r);
    });
  }

  function swsMarkup(list, headingHtml, ctaHtml, id) {
    return (
      `<section id="${id}" class="sws" aria-labelledby="${id}-h">` +
        `<div class="sws-head">` +
          `<h2 class="sws-heading" id="${id}-h">${headingHtml}</h2>` +
          ctaHtml +
        `</div>` +
        `<ol class="sws-list">` +
        list.map((p, i) => (
          `<li class="sws-row">` +
            `<div class="sws-copy">` +
              `<div class="sws-top sws-fade"><span class="sws-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span class="sws-year">${esc(p.language)}</span></div>` +
              `<h3 class="sws-title"><a class="sws-link" href="${esc(BASE + "/projects/" + p.slug + ".html")}"><span class="sws-line"><span>${esc(p.name)}</span></span></a></h3>` +
              `<p class="sws-role sws-fade">${esc(p.category)}</p>` +
              `<div class="sws-foot sws-fade">` +
                `<p class="sws-desc">${esc(p.description)}</p>` +
                `<span class="sws-go" aria-hidden="true">View project ${ARROW_SVG}</span>` +
              `</div>` +
            `</div>` +
            `<div class="sws-media"><div class="sws-frame"><div class="sws-zoom">` +
              `<img class="sws-img" src="${esc(asset("assets/projects/" + p.slug + ".webp"))}" alt="${esc(p.name)}" loading="eager" decoding="async">` +
            `</div></div></div>` +
          `</li>`
        )).join("") +
        `</ol>` +
      `</section>`
    );
  }

  function mountSelectedWorkTop5() {
    if (PAGE !== "home" || document.getElementById("rev-monocv-sws")) return;
    const oldLink = document.querySelector('a[href*="projects/slate"], a[href*="projects/antimetal"], a[href*="projects/bankly"], a[href*="projects/bentofy"]');
    if (!oldLink) return;
    let host = oldLink.parentElement;
    while (host && host !== document.body) {
      if (host.querySelectorAll('a[href*="projects/"]').length >= 4) break;
      host = host.parentElement;
    }
    if (!host || host === document.body) return;

    const wrap = document.createElement("div");
    wrap.innerHTML = swsMarkup(
      TOP5,
      `<span class="sws-hl">Selected work</span><span class="sws-count">(${String(ALL_PROJECTS.length).padStart(2, "0")})</span>`,
      `<a class="sws-cta" href="${esc(BASE + "/projects.html")}">All projects ${ARROW_SVG}</a>`,
      "rev-monocv-sws"
    );
    const section = wrap.firstElementChild;
    host.style.display = "none";
    host.parentNode.insertBefore(section, host.nextSibling);
    section.addEventListener("click", () => {
      try { sessionStorage.removeItem("mcv:fromProjects"); } catch (e) {}
    });
    initSelectedWorkScroll(section, { minScale: 0.4, fillAt: 30, smoothness: 0.1, zoom: 0.25, shrinkOnExit: true });
  }

  const BACK_ARROW_SVG = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3.5M7.5 4 3.5 8l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function mountSubpageInRealShell() {
    if (PAGE === "home" || document.getElementById("rev-monocv-page")) return;
    const container = document.querySelector('[data-framer-name="container-body"]');
    if (!container) return;

    const page = document.createElement("div");
    page.id = "rev-monocv-page";
    const backHome = `<a class="mcv-back" href="${esc(BASE + "/index.html")}">${BACK_ARROW_SVG}<span>Back to home</span></a>`;

    if (PAGE === "projects") {
      page.innerHTML = backHome + swsMarkup(
        ALL_PROJECTS,
        `<span class="sws-hl">All projects</span><span class="sws-count">(${String(ALL_PROJECTS.length).padStart(2, "0")})</span>`,
        "",
        "rev-monocv-all"
      );
      container.appendChild(page);
      const allEl = document.getElementById("rev-monocv-all");
      if (allEl) {
        allEl.addEventListener("click", () => {
          try { sessionStorage.setItem("mcv:fromProjects", "1"); } catch (e) {}
        });
        initSelectedWorkScroll(allEl, { minScale: 0.4, fillAt: 30, smoothness: 0.1, zoom: 0.25, shrinkOnExit: true });
      }
      return;
    }

    if (PAGE === "detail") {
      const idx = ALL_PROJECTS.findIndex(p => p.slug === SLUG);
      const safeIdx = idx >= 0 ? idx : 0;
      const p = ALL_PROJECTS[safeIdx];
      const nxt = ALL_PROJECTS[(safeIdx + 1) % ALL_PROJECTS.length];
      const prv = ALL_PROJECTS[(safeIdx - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
      let fromProjects = false;
      try {
        fromProjects = sessionStorage.getItem("mcv:fromProjects") === "1" || (document.referrer || "").includes("projects.html");
      } catch (e) {}
      const back = fromProjects
        ? `<a class="mcv-back" href="${esc(BASE + "/projects.html")}">${BACK_ARROW_SVG}<span>Back to all projects</span></a>`
        : backHome;
      page.innerHTML = renderProjectDetail(p, safeIdx, prv, nxt, back);
      container.appendChild(page);
      bindLightbox(page);
    }
  }

  function bindLightbox(root) {
    let lb = document.getElementById("mcv-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "mcv-lightbox";
      lb.className = "mcv-lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-label", "Full screenshot preview");
      lb.innerHTML =
        `<button type="button" class="mcv-lb-close" aria-label="Close preview">Close ✕</button>` +
        `<img class="mcv-lb-img" alt="">` +
        `<div class="mcv-lb-cap"></div>`;
      document.body.appendChild(lb);
      const close = () => lb.classList.remove("open");
      lb.addEventListener("click", ev => {
        if (ev.target === lb || ev.target.closest(".mcv-lb-close")) close();
      });
      document.addEventListener("keydown", ev => {
        if (ev.key === "Escape" && lb.classList.contains("open")) close();
      });
    }
    const lbImg = lb.querySelector(".mcv-lb-img");
    const lbCap = lb.querySelector(".mcv-lb-cap");
    root.querySelectorAll(".mcv-shot, .mcv-cover").forEach(el => {
      el.addEventListener("click", () => {
        const img = el.querySelector("img");
        if (!img) return;
        const cap = el.querySelector(".mcv-shot-cap");
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || "";
        lbCap.textContent = cap ? cap.textContent.trim() : (img.alt || "");
        lb.classList.add("open");
      });
    });
  }

  function renderProjectDetail(p, idx, prv, nxt, back) {
    const liveLink = (p.links.find(l => /live|site|demo/i.test(l.label)) || {}).href || "";
    const ghLink = (p.links.find(l => /github/i.test(l.label)) || {}).href || "";
    const actions =
      (liveLink ? `<a class="mcv-btn primary" href="${esc(liveLink)}" target="_blank" rel="noopener noreferrer">View live ↗</a>` : "") +
      (ghLink ? `<a class="mcv-btn" href="${esc(ghLink)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : "");

    const metaCells = p.role
      ? [
          ["Year", p.year || "2026"],
          ["Role", p.role],
          ["Client", p.client || "Personal"]
        ]
      : [
          ["Category", p.category],
          ["Index", `${String(idx + 1).padStart(2, "0")} / ${String(ALL_PROJECTS.length).padStart(2, "0")}`],
          ["Status", "Shipped"]
        ];
    const metaHtml = `<dl class="mcv-meta">${metaCells.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;

    const featsHtml = p.features && p.features.length ? `<ul class="mcv-list">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : "";
    const storyHtml = p.story
      ? `<section class="mcv-section"><span class="mcv-pill">Story</span>` +
          `<div class="mcv-card">` +
            `<div class="mcv-story-part"><h3>The brief</h3><p>${esc(p.story.brief)}</p></div>` +
            `<div class="mcv-div"></div>` +
            `<div class="mcv-story-part"><h3>Outcome</h3><p>${esc(p.story.outcome)}</p>${featsHtml}</div>` +
          `</div>` +
        `</section>`
      : (featsHtml ? `<section class="mcv-section"><span class="mcv-pill">Highlights</span><div class="mcv-card"><div class="mcv-story-part"><ul class="mcv-list" style="margin-top:0">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul></div></div></section>` : "");

    let galleryHtml = "";
    if (p.gallery && p.gallery.length) {
      const shots = p.gallery.map(item =>
        `<figure class="mcv-shot${item.wide ? " wide" : ""}${item.portrait ? " portrait" : ""}">` +
          `<div class="mcv-shot-frame"><img src="${esc(asset(item.src))}" alt="${esc(p.name + " — " + item.label)}" loading="lazy"></div>` +
          `<figcaption class="mcv-shot-cap"><span>${esc(item.label)}</span><span>${esc(item.meta || "")}</span></figcaption>` +
        `</figure>`
      ).join("");
      galleryHtml = `<section class="mcv-section"><span class="mcv-pill">Screenshots</span><div class="mcv-gallery">${shots}</div></section>`;
    } else if (p.gallerySlots) {
      const slots = Array.from({ length: p.gallerySlots }, (_, i) => `<div class="mcv-slot">${IMG_ICON}<span>Gallery 0${i + 1} — placeholder</span></div>`).join("");
      galleryHtml = `<section class="mcv-section"><span class="mcv-pill">Gallery</span><div class="mcv-gallery">${slots}</div></section>`;
    }

    const navHtml = p.story
      ? `<section class="mcv-section"><span class="mcv-pill">Next Project</span>` +
          `<a class="mcv-next" href="${esc(BASE + "/projects/" + nxt.slug + ".html")}">` +
            `<div><div class="mcv-next-lbl">Up next · ${esc(nxt.category)}</div><h2 class="mcv-next-title">${esc(nxt.name)}</h2><p class="mcv-next-desc">${esc(nxt.description)}</p></div>` +
            `<div class="mcv-next-thumb"><img src="${esc(asset("assets/projects/" + nxt.slug + ".webp"))}" alt="${esc(nxt.name)}"></div>` +
          `</a>` +
        `</section>`
      : `<nav class="mcv-pager" aria-label="Project navigation">` +
          `<a href="${esc(BASE + "/projects/" + prv.slug + ".html")}"><span>← Previous</span><strong>${esc(prv.name)}</strong></a>` +
          `<a href="${esc(BASE + "/projects/" + nxt.slug + ".html")}"><span>Next →</span><strong>${esc(nxt.name)}</strong></a>` +
        `</nav>`;

    return (
      back +
      `<header class="mcv-detail-head">` +
        `<div class="mcv-title-row"><h1 class="mcv-detail-title">${esc(p.name)}</h1><div class="mcv-actions">${actions}</div></div>` +
        `<p class="mcv-tagline">${esc(p.tagline || p.description)}</p>` +
      `</header>` +
      `<div class="mcv-cover"><img src="${esc(asset("assets/projects/" + p.slug + ".webp"))}" alt="${esc(p.name)} screenshot"></div>` +
      metaHtml +
      storyHtml +
      galleryHtml +
      navHtml
    );
  }

  function applySavedThemeEarly() {
    let saved = null;
    try { saved = localStorage.getItem("monocv:theme"); } catch (e) {}
    if (saved !== "light" && saved !== "dark") return saved;
    if (document.body.getAttribute("data-framer-theme") === saved) return saved;
    const map = { light: {}, dark: {} };
    const grab = (rule, bucket) => {
      const st = rule.style;
      if (!st) return;
      for (let i = 0; i < st.length; i++) {
        const k = st[i];
        if (k.startsWith("--token-")) bucket[k] = st.getPropertyValue(k);
      }
    };
    const walk = (rules, inDarkMedia) => {
      for (let i = 0; i < rules.length; i++) {
        const r = rules[i];
        if (r.cssRules && (r.media || r.conditionText)) {
          const cond = r.conditionText || (r.media ? r.media.mediaText : "");
          walk(r.cssRules, inDarkMedia || /prefers-color-scheme:\s*dark/.test(cond));
        } else if (r.selectorText) {
          const sel = r.selectorText;
          const selDark = /data-framer-theme=["']?dark/.test(sel);
          const selLight = /data-framer-theme=["']?light/.test(sel);
          if (inDarkMedia || selDark) grab(r, map.dark);
          else if (selLight || /body|:root|html/.test(sel)) grab(r, map.light);
        }
      }
    };
    for (const sheet of Array.from(document.styleSheets)) {
      try { if (sheet.cssRules) walk(sheet.cssRules, false); } catch (e) {}
    }
    const chosen = map[saved];
    const allKeys = new Set([...Object.keys(map.light), ...Object.keys(map.dark)]);
    allKeys.forEach(k => { if (chosen[k]) document.body.style.setProperty(k, chosen[k]); });
    document.body.setAttribute("data-framer-theme", saved);
    document.documentElement.style.setProperty("color-scheme", saved);
    document.documentElement.setAttribute("data-mcv-theme", saved);
    return saved;
  }

  // Run one tight rAF-friendly check: reveal strictly once #main + active page + saved theme are all ready
  function isPageMounted() {
    if (!document.getElementById("main")) return false;
    if (!document.querySelector('[data-framer-name="container-wrapper"]')) return false;
    let saved = null;
    try { saved = localStorage.getItem("monocv:theme"); } catch (e) {}
    if ((saved === "light" || saved === "dark") && document.body.getAttribute("data-framer-theme") !== saved) {
      return false;
    }
    if (PAGE === "home") {
      return !!(
        document.getElementById("rev-monocv-stack") &&
        document.getElementById("rev-monocv-sws") &&
        document.getElementById("rev-monocv-links")
      );
    }
    return !!document.getElementById("rev-monocv-page");
  }

  const LOADER_START = performance.now();
  let loaderHidden = false;

  function ensureLoader() {
    let el = document.getElementById("mcv-loader");
    if (!el && document.body) {
      el = document.createElement("div");
      el.id = "mcv-loader";
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = '<div class="mcv-ld-inner"><span class="mcv-ld-name">Revanth Roshan</span><span class="mcv-ld-track"><span class="mcv-ld-bar"></span></span></div>';
      document.body.appendChild(el);
    }
    return el;
  }

  function hideLoader() {
    if (loaderHidden) return;
    loaderHidden = true;
    document.documentElement.classList.add("mcv-ready");
    const el = document.getElementById("mcv-loader");
    if (!el) return;
    el.classList.add("mcv-ld-done");
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 450);
  }

  let preloading = false;
  function preloadAllAssets() {
    if (preloading) return Promise.resolve();
    preloading = true;
    // Switch any lazy images to eager and pre-decode everything behind the loading screen
    // so scrolling down never triggers image decode stutter or layout shifts!
    const imgs = Array.from(document.querySelectorAll("img"));
    const imgJobs = imgs.map(img => {
      img.loading = "eager";
      if (img.complete && img.naturalWidth > 0) {
        return typeof img.decode === "function" ? img.decode().catch(() => {}) : Promise.resolve();
      }
      return new Promise(res => {
        const done = () => {
          if (typeof img.decode === "function") img.decode().catch(() => {}).finally(res);
          else res();
        };
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", res, { once: true });
        setTimeout(res, 1600);
      });
    });
    const fontJob = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    return Promise.race([
      Promise.all([fontJob, Promise.all(imgJobs)]),
      new Promise(res => setTimeout(res, 2200))
    ]);
  }

  function revealWhenReady() {
    if (loaderHidden) return;
    if (!isPageMounted()) return;
    if (document.readyState !== "complete") return;
    if (preloading) return;
    preloadAllAssets().then(() => {
      if (loaderHidden) return;
      const elapsed = performance.now() - LOADER_START;
      const wait = Math.max(0, 480 - elapsed);
      setTimeout(() => {
        if (loaderHidden) return;
        requestAnimationFrame(() => {
          requestAnimationFrame(hideLoader);
        });
      }, wait);
    });
  }

  function bindPageTransitions() {
    if (window.__mcvTransitionsBound) return;
    window.__mcvTransitionsBound = true;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.addEventListener("pageshow", ev => {
      document.documentElement.classList.remove("mcv-leaving");
      if (ev.persisted) {
        loaderHidden = true;
        document.documentElement.classList.add("mcv-ready");
        const el = document.getElementById("mcv-loader");
        if (el) el.classList.add("mcv-ld-done");
      }
    });
    window.addEventListener("load", () => {
      run();
    }, { once: true });
    document.addEventListener("click", ev => {
      if (reduce || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      const a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!a) return;
      const target = a.getAttribute("target");
      if (target && target !== "_self") return;
      const href = a.getAttribute("href") || "";
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;
      let url;
      try { url = new URL(href, window.location.href); } catch (e) { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      ev.preventDefault();
      const el = ensureLoader();
      if (el) {
        el.classList.remove("mcv-ld-done");
        void el.offsetWidth;
        el.classList.add("mcv-ld-enter");
      }
      document.documentElement.classList.add("mcv-leaving");
      setTimeout(() => { window.location.href = url.href; }, 190);
    });
  }

  let observer = null;
  let settled = false;
  let lastRun = 0;

  function run() {
    // CRITICAL: never mutate Framer's SSR DOM before React finishes hydrateRoot(),
    // otherwise React catches a hydration mismatch and wipes/re-renders the whole tree!
    if (!window.__mcvHydrated) return;
    applySavedThemeEarly();
    replaceMedia();
    patchLinksAndCopy();
    mountTechStackKeycaps();
    mountSelectedWorkTop5();
    mountRealLinks();
    mountSubpageInRealShell();
    revealWhenReady();
    if (!settled && isPageMounted()) {
      const now = Date.now();
      if (!lastRun) lastRun = now;
      if (now - lastRun > 1500 && observer) {
        observer.disconnect();
        observer = null;
        settled = true;
      }
    }
  }

  bindPageTransitions();

  let timer = 0;
  function startAfterHydration() {
    run();
    if (!observer && !settled) {
      observer = new MutationObserver(() => {
        if (settled) return;
        clearTimeout(timer);
        timer = setTimeout(run, 60);
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
    setTimeout(run, 250);
    setTimeout(run, 800);
    let resizeT = 0;
    window.addEventListener("resize", () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(run, 80);
    }, { passive: true });
    setTimeout(() => {
      run();
      hideLoader();
      if (observer && isPageMounted()) {
        observer.disconnect();
        observer = null;
        settled = true;
      }
    }, 2000);
  }

  if (window.__mcvHydrated) {
    startAfterHydration();
  } else {
    window.addEventListener("mcv:hydrated", startAfterHydration, { once: true });
    // Hard safety net in case mcv:hydrated ever fails to fire
    setTimeout(() => {
      if (!window.__mcvHydrated) {
        window.__mcvHydrated = true;
        startAfterHydration();
      }
    }, 3400);
  }
})();
