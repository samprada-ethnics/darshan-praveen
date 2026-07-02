import { ServiceItem, PortfolioItem } from "./types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "video-editing",
    title: "Professional Video Editing",
    description: "Cinematic rhythm, high-retention talking heads, sound orchestration, and precise pacing for modern creators.",
    longDescription: "Our elite post-production suite specializes in high-retention short-form and talking head video editing, serving over 15+ premium clients with more than 70+ completed videos. We combine cinematic pacing, visual zoom cues, professional typography overlays, and custom sound design into high-converting organic video assets.",
    category: "creative",
    iconName: "Video",
    features: [
      "Talking head & short-form vertical mastery",
      "Cinematic color grading & HDR correction",
      "Auditory mastering & SFX placement",
      "Dynamic pacing and high-retention keyframe cuts",
      "Multi-platform optimization (9:16 vertical, 16:9)"
    ],
    samplePrompt: "Generate a YouTube commercial video pacing outline for a high-end luxury watch brand.",
    tags: ["Premiere Pro", "DaVinci Resolve", "Color Grading", "Sound Design"]
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    description: "High-end vector animations, 3D typography, transitions, and kinetic titles that command attention.",
    longDescription: "Breathe motion into static art. We build custom title designs, complex logo resolves, infographic visualizers, and gorgeous frame transitions that keep eyes glued to the screen from the first frame to the last.",
    category: "creative",
    iconName: "Sparkles",
    features: [
      "Custom UI/UX animation mockups",
      "Kinetic typography and titles",
      "Logo intro and outro resolves",
      "Fluid 2D/3D physics transitions"
    ],
    samplePrompt: "Design a storyboarding layout for a high-tech application promo featuring fluid transitions.",
    tags: ["After Effects", "Lottie", "3D Animation", "Kinetic Type"]
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description: "Stunning visual compositions, bento-grid templates, and high-impact layouts that solidify your design aesthetic.",
    longDescription: "Modern graphics designed around Swiss grid principles, meticulous margins, and balanced negative space. We design bespoke visual assets that capture attention instantly across physical and digital mediums.",
    category: "design",
    iconName: "Palette",
    features: [
      "Swiss-inspired structural layout design",
      "Bespoke digital illustration assets",
      "Print-ready marketing materials",
      "Custom vectors & abstract background shapes"
    ],
    samplePrompt: "Create a visual composition brief for an architecture firm focusing on brutalist aesthetics.",
    tags: ["Illustrator", "Photoshop", "Swiss Design", "Bento Layouts"]
  },
  {
    id: "logo-design",
    title: "Logo Design",
    description: "Memorable, versatile, and high-contrast vectors that form the immediate anchor of your identity.",
    longDescription: "A logo is the ultimate compression of your brand. We design minimal, timeless, scalable vector marks that retain full legibility and aesthetic authority across everything from small mobile icons to massive highway billboard banners.",
    category: "design",
    iconName: "Compass",
    features: [
      "Rigorous geometric grid layouts",
      "Timeless minimal design philosophies",
      "Full scalable vector exports (SVG, EPS)",
      "High-contrast monochrome adaptions"
    ],
    samplePrompt: "Generate a concept grid for a luxury real-estate company using a classic monogram mark.",
    tags: ["Logo Marks", "Vector Grid", "Monochrome", "Typography"]
  },
  {
    id: "brand-identity",
    title: "Brand Identity",
    description: "Complete design languages including custom typography guidelines, precise color systems, and templates.",
    longDescription: "Establish absolute consistency. We design holistic brand systems, specifying exact font families, tone guides, primary & secondary color hierarchies, and modular layouts that ensure your brand looks elite across every customer touchpoint.",
    category: "design",
    iconName: "Layers",
    features: [
      "Comprehensive digital Brand Guidelines",
      "Curated typographic pairing hierarchies",
      "Premium, high-contrast color palettes",
      "Reusable client asset templates"
    ],
    samplePrompt: "Draft an identity palette and typography stack for a premium sustainable fashion house.",
    tags: ["Brand Guide", "Style Sheet", "Design Systems", "Assets"]
  },
  {
    id: "thumbnail-design",
    title: "Thumbnail Design",
    description: "High-CTR, thumb-stopping digital covers crafted to maximize clicks and psychological intrigue.",
    longDescription: "The absolute bridge to view-rates. We build thumbnail art featuring extreme subject contrast, beautiful ambient rim lighting, minimal legible titles, and optimized focus structures that maximize psychological intrigue in massive feeds.",
    category: "design",
    iconName: "Image",
    features: [
      "Visual hierarchy optimized for mobile feeds",
      "High subject separation & custom rim glows",
      "Ultra-legible, fast text integration",
      "Rigorous A/B color scheme formulation"
    ],
    samplePrompt: "Formulate a psychological thumbnail layout for a finance video explaining inflation.",
    tags: ["CTR Boosting", "Subject Glow", "A/B Testing", "Visual Depth"]
  },
  {
    id: "poster-design",
    title: "Poster Design",
    description: "Striking poster graphics combining display typography and layered art for digital or print.",
    longDescription: "Whether for digital launches or physical environments, our poster designs are pieces of art. We merge large-scale display typography with layered compositions, deep textures, and high visual drama to demand attention.",
    category: "design",
    iconName: "FileText",
    features: [
      "High-resolution print-ready layouts",
      "Heavy editorial display typography",
      "Bespoke artistic textures and layers",
      "Promotional information prioritization"
    ],
    samplePrompt: "Design an event poster layout for an upcoming tech summit with cyber-punk elements.",
    tags: ["Editorial Poster", "Print-Ready", "Display Type", "Textures"]
  },
  {
    id: "banner-design",
    title: "Banner Design",
    description: "Premium digital canvases for YouTube headers, LinkedIn pages, and website landing banners.",
    longDescription: "Optimize your digital storefronts. We craft widescreen banners that adapt beautifully to desktop, tablet, and mobile dimensions, maintaining premium resolution and centering critical value statements within visual safe zones.",
    category: "design",
    iconName: "Monitor",
    features: [
      "Full multi-device size compliance",
      "Dynamic visual safe-zone planning",
      "Sleek social profile layouts",
      "High-density vector backgrounds"
    ],
    samplePrompt: "Calculate safe-zones and draft a minimalist layout for a tech agency YouTube banner.",
    tags: ["Widescreen", "Safe-Zone", "YouTube Header", "LinkedIn"]
  },
  {
    id: "google-ads",
    title: "Google Ads Management",
    description: "Intent-driven advertising using high-intent keywords, landing optimizations, and bidding formulas.",
    longDescription: "We capture ready-to-buy intent. By building custom negative-keyword buffers, high-converting copy variants, responsive landing grids, and smart auto-bidding algorithms, we convert search terms directly into high-ticket clients.",
    category: "marketing",
    iconName: "Search",
    features: [
      "Intent-focused keyword discovery",
      "Exhaustive negative-keyword structures",
      "Dynamic ad copy variations",
      "Precise conversion actions and pixels"
    ],
    samplePrompt: "Write high-converting search ad headlines for a premium software development agency.",
    tags: ["Search Ads", "CTR Optimization", "ROAS", "Landing Pages"]
  },
  {
    id: "meta-ads",
    title: "Meta Ads Campaigns",
    description: "Disruptive social marketing with gorgeous creatives, lookalike audiences, and high-ROAS hooks.",
    longDescription: "Interrupt scroll habits. We construct high-converting Meta funnels featuring high-end video ads, bento carousels, detailed lookalike segments, and continuous creative testing to maximize return on advertising spend (ROAS).",
    category: "marketing",
    iconName: "Megaphone",
    features: [
      "Scroll-stopping visual layout variables",
      "Rigorous creative hook variations",
      "Lookalike and custom audience mapping",
      "Pixel/CAPI telemetry integration"
    ],
    samplePrompt: "Outline a Facebook video ad script with a 3-second hook for a sleek fitness brand.",
    tags: ["Facebook Ads", "Instagram Ads", "Creative Testing", "Pixel Code"]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Strategy",
    description: "Complete funnel architecture aligning SEO, traffic, email workflows, and analytics.",
    longDescription: "A cohesive roadmap to market supremacy. We connect all your traffic sources into a unified system, building automated lead captures, segment-specific email workflows, retargeting pixels, and crystal-clear analytics reporting.",
    category: "marketing",
    iconName: "TrendingUp",
    features: [
      "End-to-end user-journey blueprinting",
      "Multi-stage automated lead generation",
      "Sophisticated retargeting funnels",
      "Consolidated performance dashboards"
    ],
    samplePrompt: "Draft an omnichannel funnel blueprint for a B2B consultancy looking to capture enterprise leads.",
    tags: ["Marketing Funnels", "Leads", "Retargeting", "Analytics"]
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    description: "Consistent high-end feeds, interactive reels, curated grids, and organic community growth.",
    longDescription: "Turn your social handles into an aesthetic portfolio. We draft cohesive visual calendars, write engaging post copy, produce high-engagement vertical Reels/Shorts, and actively manage community conversations to foster brand loyalty.",
    category: "marketing",
    iconName: "Share2",
    features: [
      "Seamless content calendars and planning",
      "Premium unified aesthetic grid layouts",
      "High-engagement Reel/Short scripts",
      "Proactive audience interaction systems"
    ],
    samplePrompt: "Create a 7-day aesthetic Instagram content pillar plan for a premium co-working brand.",
    tags: ["Content Calendar", "Aesthetic Feed", "Reels", "Engagement"]
  },
  {
    id: "youtube-seo",
    title: "YouTube SEO & Optimization",
    description: "Algorithm-aligned titles, keyword metadata systems, playlists, and viewer retention blueprints.",
    longDescription: "We make YouTube's algorithm work for your brand. Our optimization suite covers high-volume keyword tags, transcript structuring, chapter mapping, retention-optimized scripting, and backlink syndication.",
    category: "marketing",
    iconName: "Tv",
    features: [
      "Advanced phrase keyword modeling",
      "Retention-centric video scripting",
      "Structured video chapters & timestamps",
      "Playlist indexing & cross-syndication"
    ],
    samplePrompt: "Write search-optimized description templates and tag arrays for a tech tutorial channel.",
    tags: ["Algorithm", "Retention", "Description Tags", "Search Volume"]
  },
  {
    id: "ai-content-creation",
    title: "AI Content Creation",
    description: "State-of-the-art AI-driven visual creation, copywriting automation, and custom model assets.",
    longDescription: "Harness next-generation content engines. We combine modern LLM text assets with advanced AI image generation and automated text structures, custom tailored to sound distinctively human while scaling production output by 10x.",
    category: "ai",
    iconName: "Cpu",
    features: [
      "Automated human-like copywriting models",
      "Bespoke high-quality AI images & styles",
      "Workflow scaling and API automation",
      "Tailored tone-of-voice training rules"
    ],
    samplePrompt: "Write a high-end AI prompting blueprint for marketing assets targeting luxury homeowners.",
    tags: ["Generative AI", "Prompt Engineering", "Scale", "Modern Workflows"]
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "portfolio-1",
    title: "Cinematic Product Promo - Luxe Chrono",
    category: "video",
    description: "A dark, highly reflective commercial cut for a luxury Swiss timepiece. Featuring macro transitions, fluid speeds, and deep golden color grading.",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "View Increase", value: "+140%" },
      { label: "Audience Retention", value: "78%" },
      { label: "CTR Boost", value: "+4.2%" }
    ],
    tags: ["Cinematic Editing", "Macro", "DaVinci Resolve", "Color Grading"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    liveUrl: "https://luxe-chrono.pravix.agency",
    breakdown: {
      challenge: "Luxe Chrono struggled with low dwell time on their product landing page. Static 3D product renders failed to express the tactile click of the bezel and the hand-polished gold bevels.",
      solution: "Produced a 15-second cinematic micro-cut utilizing ultra-high-definition 4K macro lenses, fluid custom speed-ramping, and deep golden ambient lighting. Synced the audio with the heartbeat of a mechanical escapement.",
      process: ["Macro Videography Study", "Aesthetic Gold Color Match", "Rhythmic Beat Synthesis", "High-Retention Hook Cut"]
    }
  },
  {
    id: "portfolio-2",
    title: "Quantum Tech App Promo",
    category: "motion",
    description: "Bespoke motion graphic intro and product walk-through showing complex database architectures in elegant visual clusters.",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "App Installs", value: "24,000+" },
      { label: "Conversion Rate", value: "9.4%" },
      { label: "Completion Rate", value: "82%" }
    ],
    tags: ["After Effects", "Lottie", "3D Modeling", "Kinetic Typography"],
    liveUrl: "https://quantum-app.pravix.agency",
    breakdown: {
      challenge: "Quantum Tech's decentralized database had a high learning curve. Traditional screen-capture demos looked clinical, dry, and failed to hook tech decision-makers.",
      solution: "Designed a futuristic 3D motion-graphic trailer. Clustered complex server nodes into clean, glowing geometric arrays that interact directly with the app UI in real-time.",
      process: ["UI Spline Modeling", "Lottie Vector Packaging", "Kinetic Sound Mapping", "Interactive Flow Optimization"]
    }
  },
  {
    id: "portfolio-3",
    title: "Minimal Identity - Solas Architecture",
    category: "branding",
    description: "A comprehensive design system built around structural concrete forms, thin typography, and extensive negative space.",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "Brand Equity Index", value: "+85" },
      { label: "Asset Uniformity", value: "100%" },
      { label: "Template Efficiency", value: "3x" }
    ],
    tags: ["Brand Identity", "Design System", "Logo Mark", "Vector Grid"],
    liveUrl: "https://solas-arch.pravix.agency",
    breakdown: {
      challenge: "Solas Architecture was perceived as a generic construction firm. They lacked a cohesive luxury design system that reflected their raw-concrete and natural-light aesthetic.",
      solution: "Constructed a brutalist, Swiss-inspired brand guidelines platform. Developed custom display lettering based on golden ratio grids, emphasizing clean negative space and tactile material palettes.",
      process: ["Brutalist Material Audit", "Golden-Ratio Typography Grid", "Tactile Asset Prototyping", "Vector Brand Playbook Compilation"]
    }
  },
  {
    id: "portfolio-4",
    title: "Scale Campaign - Aura Cosmeceuticals",
    category: "ads",
    description: "Meta Ads restructure combining bento-grid carousels with highly relatable UGC hooks. Achieved record-breaking scaling efficiencies.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "Direct ROAS", value: "5.4x" },
      { label: "Cost Per Acquisition", value: "-34%" },
      { label: "Ad-Spend Scale", value: "$120k" }
    ],
    tags: ["Meta Ads", "Lookalike Audiences", "A/B Hook Testing", "Scaling"],
    liveUrl: "https://aura-cosmetics.pravix.agency",
    breakdown: {
      challenge: "Aura Cosmeceuticals hit a scaling ceiling at $20k/month spend with a rising CPA of $64 due to creative fatigue on standard model images.",
      solution: "Engineered a rapid meta-ads testing loop combining high-contrast bento-grid product layouts with authentic, native user-generated content (UGC) hook styles. Leveraged dark-mode contrasts.",
      process: ["Unboxing Script Synthesis", "Bento-Grid Carousel Development", "A/B Hook Variant Testing", "Budget Scaling & Pixel Optimization"]
    }
  },
  {
    id: "portfolio-5",
    title: "High-Ticket Lead Gen - Apex Equity",
    category: "ads",
    description: "Google Ads campaign setup for an investment firm targeting high-net-worth professionals. High-intent phrase maps and customized buffers.",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "Qualified Leads", value: "1,200+" },
      { label: "Cost per Lead", value: "$42" },
      { label: "Conversion Rate", value: "12.8%" }
    ],
    tags: ["Google Search Ads", "Negative Keywords", "Intent Funnel", "Lead Gen"],
    liveUrl: "https://apex-equity.pravix.agency",
    breakdown: {
      challenge: "Apex Equity was wasting $8,000/month on generic search terms like 'investing' and 'best stocks', yielding unqualified leads who lacked sufficient net-worth criteria.",
      solution: "Architected an ultra-tight Google Search ad infrastructure. Created extensive negative-keyword silos to shield budgets, while crafting hyper-targeted responsive ad copy focusing on elite wealth preservation.",
      process: ["Negative Keyword Siloing", "High-Net-Worth Persona Study", "Ad Copy Variant Structuring", "Landing Page Value Matching"]
    }
  },
  {
    id: "portfolio-6",
    title: "Kinetic Showcase - Volt Energy Drink",
    category: "video",
    description: "High-intensity motion collage matching extreme sports sequences with heavy bass beats, glitch elements, and bold yellow highlights.",
    imageUrl: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "Engagement Rate", value: "15.6%" },
      { label: "Social Shares", value: "45,000" },
      { label: "Total Reach", value: "1.2M" }
    ],
    tags: ["Speed Ramps", "Kinetic Editing", "Glitch Effects", "Sound Scoring"],
    liveUrl: "https://volt-energy.pravix.agency",
    breakdown: {
      challenge: "Volt's social media felt detached from Gen-Z culture. Their standard ad campaigns were frequently skipped within the first 1.5 seconds on TikTok.",
      solution: "Assembled a highly kinetic action collage utilizing extreme sports footage, custom neon yellow motion overlays, rhythmic video glitch-effects, and a bass-boosted custom audio track.",
      process: ["Cultural Attention Analysis", "Neon Visual Overlay Grid", "Kinetic Speed Ramping", "Extreme Sport Glitch Master"]
    }
  },
  {
    id: "portfolio-7",
    title: "Talking Head Creator Series - Praveen",
    category: "video",
    description: "High-retention short-form and talking head vertical series. Developed for creators looking to command attention with custom animated typography, smooth speed-ramps, active sound-effects (SFX), and tight pacing that drove conversions across 15+ clients.",
    imageUrl: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "Videos Edited", value: "70+" },
      { label: "Active Clients", value: "15+" },
      { label: "Engagement Surge", value: "+45%" }
    ],
    tags: ["Talking Head", "Vertical Short", "Typography Overlays", "Sound Design"],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-video-editor-using-a-keyboard-and-mouse-40049-large.mp4",
    liveUrl: "https://creators.pravix.agency",
    breakdown: {
      challenge: "Solo creators struggling to hold viewer attention past the 3-second mark in long-winded talking head videos, limiting monetization and client intake.",
      solution: "Developed a premium high-retention system with custom typography overlays, animated progress indicators, ambient zoom steps, and contextual sound effects (SFX) that maintain focus.",
      process: ["Hook Framework Structuring", "Dynamic Subtitle Animation", "Micro-SFX Insertion", "Rhythmic Pace Editing"]
    }
  },
  {
    id: "portfolio-8",
    title: "Kinetic Typography Brand Reveal",
    category: "motion",
    description: "Sleek and minimalist kinetic brand introduction video. Built using custom typography grids, bold geometric motion frames, fluid eye-focus cues, and professional direct-response pacing to anchor personal brand authority.",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "Visual Pacing", value: "Elite Frame" },
      { label: "Brand Voice", value: "100% Custom" },
      { label: "Click-Through", value: "+38%" }
    ],
    tags: ["Kinetic Typography", "Motion Design", "Brand Intro", "After Effects"],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-34287-large.mp4",
    liveUrl: "https://kinetic-reveal.pravix.agency",
    breakdown: {
      challenge: "Brands launching with boring static slides or template-based slide reveals that look amateurish and dilute professional authority.",
      solution: "Engineered a custom frame-by-frame kinetic typography reveal. Merged bold geometric layout blocks with smooth transitions, highlighting core brand value statements with absolute precision.",
      process: ["Wordmark Path Modeling", "Fluid Ease-Curve Design", "Geometric Accent Framing", "Soundscape Integration"]
    }
  }
];

export const CONTACT_CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+91 83672 86857",
    link: "https://wa.me/918367286857?text=Hi%20PraviX,%20I'm%20interested%20in%20your%20premium%20services!",
    iconName: "MessageSquare",
    color: "hover:text-[#25D366] hover:border-[#25D366]/40"
  },
  {
    id: "phone",
    label: "Phone",
    value: "+91 83672 86857",
    link: "tel:+918367286857",
    iconName: "Phone",
    color: "hover:text-gold-400 hover:border-gold-400/40"
  },
  {
    id: "email",
    label: "Email",
    value: "darshansubbu32@gmail.com",
    link: "mailto:darshansubbu32@gmail.com?subject=Agency%20Inquiry%20-%20PraviX",
    iconName: "Mail",
    color: "hover:text-[#EA4335] hover:border-[#EA4335]/40"
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@_naniiii_08_",
    link: "https://www.instagram.com/_naniiii_08_?igsh=aDhncjc0ZWJsNHQ=",
    iconName: "Instagram",
    color: "hover:text-[#E1306C] hover:border-[#E1306C]/40"
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "Darshan Praveen",
    link: "https://www.linkedin.com/in/darshan-praveen-35302b405",
    iconName: "Linkedin",
    color: "hover:text-[#0A66C2] hover:border-[#0A66C2]/40"
  }
];
