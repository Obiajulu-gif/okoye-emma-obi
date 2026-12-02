import type {
  AwardDoc,
  ProjectDoc,
  SiteContentDoc,
  SkillDoc,
} from "@/types/portfolio";

const nowIso = () => new Date().toISOString();

export const stellarContributionProjects = [
  { name: "ArenaX", url: "https://github.com/Arenax-gaming/ArenaX" },
  { name: "TrustUp-API", url: "https://github.com/TrustUp-app/TrustUp-API" },
  { name: "mindBlock_app", url: "https://github.com/MindBlockLabs/mindBlock_app" },
  { name: "Commitlabs-Contracts", url: "https://github.com/Commitlabs-Org/Commitlabs-Contracts" },
  { name: "bridgelet-sdk", url: "https://github.com/bridgelet-org/bridgelet-sdk" },
  { name: "pacto-p2p", url: "https://github.com/PACTO-LAT/pacto-p2p" },
  { name: "NexaFx-backend", url: "https://github.com/Nexacore-Org/NexaFx-backend" },
  { name: "chenpilot", url: "https://github.com/gear5labs/chenpilot" },
  { name: "predictify-contracts", url: "https://github.com/Predictify-org/predictify-contracts" },
  { name: "PetChain-Contracts", url: "https://github.com/DogStark/PetChain-Contracts" },
  { name: "chioma", url: "https://github.com/chioma-housing-protocol-I/chioma" },
  { name: "quest-service", url: "https://github.com/MindFlowInteractive/quest-service" },
  { name: "QiuckEx", url: "https://github.com/Pulsefy/QiuckEx" },
  { name: "esustellar", url: "https://github.com/BlockHaven-Labs/esustellar" },
  { name: "quicklendx-protocol", url: "https://github.com/QuickLendX/quicklendx-protocol" },
  { name: "Remitwise-Contracts", url: "https://github.com/Remitwise-Org/Remitwise-Contracts" },
  { name: "facilpay-api", url: "https://github.com/Facil-Pay/facilpay-api" },
  { name: "soroscope", url: "https://github.com/SoroLabs/soroscope" },
  { name: "Soter", url: "https://github.com/Pulsefy/Soter" },
  { name: "grainlify", url: "https://github.com/Jagadeeshftw/grainlify" },
  { name: "teachLink_mobile", url: "https://github.com/rinafcode/teachLink_mobile" },
  { name: "StrellerMinds-Backend", url: "https://github.com/StarkMindsHQ/StrellerMinds-Backend" },
  { name: "hintents", url: "https://github.com/dotandev/hintents" },
  { name: "tip-tune", url: "https://github.com/OlufunbiIK/tip-tune" },
  { name: "Soroban-Registry", url: "https://github.com/ALIPHATICHYD/Soroban-Registry" },
  { name: "nftopia-stellar", url: "https://github.com/NFTopia-Foundation/nftopia-stellar" },
  { name: "Callora-Backend", url: "https://github.com/CalloraOrg/Callora-Backend" },
  { name: "Teye-Contracts", url: "https://github.com/Stellar-Teye/Teye-Contracts" },
  { name: "petad-stellar", url: "https://github.com/amina69/petad-stellar" },
  { name: "Commitlabs-Frontend", url: "https://github.com/Commitlabs-Org/Commitlabs-Frontend" },
  { name: "Uzima-Backend", url: "https://github.com/Stellar-Uzima/Uzima-Backend" },
  { name: "Credence-Backend", url: "https://github.com/CredenceOrg/Credence-Backend" },
  { name: "Uzima-Contracts", url: "https://github.com/Stellar-Uzima/Uzima-Contracts" },
  { name: "soroban-debugger", url: "https://github.com/Timi16/soroban-debugger" },
  { name: "Harvest-Finance", url: "https://github.com/code-flexing/Harvest-Finance" },
  { name: "bridgelet-core", url: "https://github.com/bridgelet-org/bridgelet-core" },
  { name: "stellar-address-kit", url: "https://github.com/Stellar-Address-Kit/stellar-address-kit" },
  { name: "OrbitPay", url: "https://github.com/xqcxx/OrbitPay" },
  { name: "contracts", url: "https://github.com/Grant-Stream/contracts" },
  { name: "stellarspend-contracts", url: "https://github.com/stellarspend/stellarspend-contracts" },
  { name: "flowfi", url: "https://github.com/LabsCrypt/flowfi" },
  { name: "vestroll", url: "https://github.com/SafeVault/vestroll" },
  { name: "Revora-Backend", url: "https://github.com/RevoraOrg/Revora-Backend" },
  { name: "zendvo", url: "https://github.com/zendvolabs/zendvo" },
] satisfies ReadonlyArray<{ name: string; url: string }>;

export const stellarContributionProjectNames = stellarContributionProjects.map((project) => project.name);

export const stellarContributionRepoUrls = Object.fromEntries(
  stellarContributionProjects.map((project) => [project.name, project.url]),
) as Record<string, string>;

export const defaultSiteContent: SiteContentDoc = {
  singletonKey: "main",
  hero: {
    eyebrow: "Full-stack and blockchain engineer",
    name: "Okoye Emmanuel Obiajulu",
    roles: [
      "Software Engineer",
      "Full-Stack Developer",
      "AI / LLM Engineer",
      "Blockchain Developer",
    ],
    description:
      "Full-stack engineer shipping production web apps, fine-tuned LLMs and on-chain payment products. 8+ hackathon wins and 100+ open-source projects contributed to.",
    primaryCtaLabel: "Hire Me",
    primaryCtaUrl: "https://wa.me/2349069406647",
    secondaryCtaLabel: "Resume",
    secondaryCtaUrl: "/resume.pdf",
    heroImageFallback: "/images/emmanuel.png",
  },
  about: {
    label: "About",
    title: "Engineering products with a studio-level blend of performance, UX, and delivery discipline.",
    summary:
      "Full-stack software engineer with 3+ years shipping production apps in TypeScript, React/Next.js, Node.js and Python. Software Developer at Domain Plus International and Co-Founder & Lead Engineer at ChainMove, now live on mainnet.",
    body:
      "My recent work spans AI and LLM products (QLoRA fine-tuning, evaluation benchmarks, model serving, speech-to-text), fintech and payments (Monnify, Roqqu, Stellar, Circle Arc, Hedera) and open-source developer tooling, with attention to performance, accessibility and maintainable delivery.",
    highlights: [
      "3rd place, Monnify API Developer Challenge, Lagos (2026)",
      "4th place, Google Developer Hackathon, COOU (2026)",
      "Ilera-ATLAS: health LLM for NAIC 2026, correct-action accuracy 1.8% to 65.3%",
      "PromptHash: 2nd place, Anambra Web3 Hackathon (2025)",
      "ChainMove live on mainnet: 100+ vehicle repayments",
      "100+ open-source projects contributed to",
    ],
  },
  socials: {
    github: "https://github.com/Obiajulu-gif",
    linkedin: "https://www.linkedin.com/in/emmanuel-okoye-79a387200/",
    x: "https://x.com/okoye_emma_obi",
    email: "mailto:okoyeemmanuelobiajulu@gmail.com",
    website: "https://okoye-emma-obi.vercel.app",
  },
  contact: {
    label: "Contact",
    title: "Let’s build a fast, polished, and resilient product together.",
    intro:
      "Available for product engineering, frontend architecture, and blockchain-integrated full-stack delivery.",
    email: "okoyeemmanuelobiajulu@gmail.com",
    phone: "+2349069406647",
    location: "Anambra, Nigeria",
  },
  stellarSection: {
    label: "Stellar / Soroban OSS",
    title: "Stellar / Soroban Open Source",
    intro:
      "I actively contribute to Stellar blockchain projects and Soroban tooling.",
    contribution:
      "Contributed to 60+ Stellar ecosystem projects (100+ open-source projects overall) spanning contracts, SDKs, APIs, and developer experience utilities.",
    accent: "60+ ecosystem contributions across contracts, APIs, SDKs, and developer tooling.",
    projectNames: stellarContributionProjectNames,
  },
  presentation: {
    brandName: "Okoye Emmanuel",
    navigation: [
      { id: "projects", label: "Projects" },
      { id: "about", label: "About" },
      { id: "skills", label: "Skills" },
      { id: "stellar", label: "Stellar OSS" },
      { id: "credibility", label: "GitHub" },
      { id: "experience", label: "Experience" },
      { id: "awards", label: "Awards" },
      { id: "contact", label: "Contact" },
    ],
    skills: {
      label: "Skills",
      title: "Core stack I use to ship reliable products.",
      accent:
        "Visual stack rails for the languages, frameworks, data systems, DevOps tools, and blockchain workflows I use most.",
    },
    projects: {
      label: "Projects",
      title: "Things I have built and shipped.",
      accent:
        "Production apps, AI models and on-chain products, newest first. Every card links to the live site and the source.",
    },
    credibility: {
      label: "Credibility",
      title: "GitHub credibility that clients can evaluate quickly.",
    },
    experience: {
      label: "Experience",
      title: "Experience timeline",
    },
    education: {
      label: "Resume",
      title: "Education",
    },
    awards: {
      label: "Awards",
      title: "Awards & recognition",
    },
  },
  experience: [
    {
      company: "Domain Plus International Limited",
      role: "Software Developer",
      period: "05/2026 - Present",
      location: "Lagos",
      highlights: [
        "Build client-facing web interfaces by turning UI/UX designs into reusable React.js components styled with Tailwind CSS.",
        "Improve page load performance with code-splitting, lazy loading and image optimization.",
      ],
    },
    {
      company: "ChainMove Company Limited",
      role: "Co-Founder & Lead Engineer",
      period: "09/2024 - Present",
      location: "Anambra",
      highlights: [
        "Lead product and frontend engineering for a blockchain vehicle-financing platform (React/Next.js, wallet and smart-contract integration).",
        "Took the platform to mainnet in 2026, with 100+ driver repayments tracked on-chain.",
      ],
    },
    {
      company: "FreelanceDAO",
      role: "Software Developer",
      period: "05/2025 - Present",
      location: "Remote",
      highlights: [
        "Built FreelanceDAO (freelancedao.xyz), a marketplace to hire freelancers, AI agents or hybrid teams with smart-contract milestone escrow.",
        "Introduced a shared component library, pull-request reviews and Git workflows across a fully remote team.",
      ],
    },
    {
      company: "Chuzol Global Service",
      role: "Software Developer",
      period: "06/2025 - Present",
      location: "Hybrid",
      highlights: [
        "Built Python/Flask automation tools and web scrapers backed by MySQL that replaced manual data entry and reporting.",
        "Secured internal apps with JWT authentication, role-based authorization and input validation.",
      ],
    },
    {
      company: "Netwiver Technologies",
      role: "Software Developer",
      period: "2024 - 08/2025",
      location: "Remote",
      highlights: [
        "Delivered client web applications end-to-end with React.js frontends and Node.js/Express REST APIs on MongoDB and PostgreSQL.",
        "Containerized services with Docker and set up CI/CD pipelines for automated builds and tests.",
      ],
    },
    {
      company: "Divine Mercy Computer",
      role: "Manager",
      period: "2017 - 2019",
      location: "Adazi-Nnukwu, Anambra",
      highlights: [
        "Managed day-to-day operations and customer services.",
        "Coordinated typing, printing, and document handling services.",
      ],
    },
  ],
  education: [
    {
      school: "University of Nigeria, Nsukka",
      degree: "B.Sc. Pure and Industrial Chemistry",
      period: "2019 - 2024",
      details: "Second Class Upper (CGPA 4.28/5.00). Faculty Best Programmer of the Year (2024)",
    },
    {
      school: "UNDP x Fudan University",
      degree: "SDG Blockchain Accelerator",
      period: "2025",
      details: "Team RePlas: blockchain transparency for climate finance in Lao PDR",
    },
    {
      school: "ALX Africa",
      degree: "Software Engineering Program",
      period: "2023 - 2024",
      details: "12-month programme, back-end specialization",
    },
    {
      school: "Harvard University",
      degree: "Aspire Leadership Program",
      period: "2023",
      details: "Leadership and impact-focused coursework",
    },
  ],
  resumeHighlights: {
    selectedProjects: [
      "Ilera-ATLAS",
      "Confirmly",
      "ChainMove",
      "PromptHash",
      "Lodgiva",
      "FreelanceDAO",
    ],
    awards: [
      "3rd Place - Monnify API Developer Challenge (2026)",
      "2nd Place - Anambra Web3 Hackathon (2025, PromptHash)",
      "Winner - Eth Enugu Pop City Hackathon",
      "Winner - Plogging Nigeria Climate Festival (2025)",
      "Best Programmer of the Year (2024)",
    ],
    coreSkills: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Python",
      "LLM fine-tuning",
      "Soroban",
    ],
    resumeUrl: "/resume.pdf",
  },
  updatedAt: nowIso(),
};

const defaultSkillsInput: Array<Omit<SkillDoc, "_id" | "updatedAt">> = [
  { name: "TypeScript", category: "Languages", order: 1 },
  { name: "JavaScript", category: "Languages", order: 2 },
  { name: "Python", category: "Languages", order: 3 },
  { name: "Rust", category: "Languages", order: 4 },
  { name: "Solidity", category: "Languages", order: 5 },
  { name: "Next.js", category: "Frontend", order: 6 },
  { name: "React", category: "Frontend", order: 7 },
  { name: "Tailwind CSS", category: "Frontend", order: 8 },
  { name: "Node.js", category: "Backend", order: 9 },
  { name: "Express.js", category: "Backend", order: 10 },
  { name: "Flask", category: "Backend", order: 11 },
  { name: "MongoDB", category: "Data", order: 12 },
  { name: "PostgreSQL", category: "Data", order: 13 },
  { name: "Redis", category: "Data", order: 14 },
  { name: "GSAP", category: "Frontend", order: 15 },
  { name: "GitHub Actions", category: "DevOps", order: 16 },
  { name: "Docker", category: "DevOps", order: 17 },
  { name: "Linux", category: "DevOps", order: 18 },
  { name: "Soroban", category: "Blockchain", order: 19 },
  { name: "Stellar SDK", category: "Blockchain", order: 20 },
];

export const defaultSkills: SkillDoc[] = defaultSkillsInput.map((item) => ({
  ...item,
  updatedAt: nowIso(),
}));

const recentProjectSeed = [
  {
    name: "Ilera-ATLAS",
    description:
      "Health LLM for Nigerian community health workers (NAIC 2026): QLoRA fine-tune of N-ATLaS in English, Hausa and Yoruba. Correct actions 1.8% to 65.3%, missed referrals 98.2% to 18.5%.",
    heroImageUrl: "/projects/ilera-atlas.jpg",
    homepage: "https://huggingface.co/Emmanuel-okoye/ilera-atlas",
    githubUrl: "https://github.com/OkeyAmy/Ilera",
    tags: ["Python", "QLoRA", "Llama-3", "vLLM", "Hugging Face", "Gradio"],
  },
  {
    name: "Confirmly",
    description:
      "WhatsApp-first AI order-to-payment assistant for Nigerian merchants: chat, order, pay and confirm in one thread, powered by Monnify and NVIDIA NIM.",
    heroImageUrl: "/projects/confirmly.jpg",
    homepage: "https://confirmly-alpha.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/confirmly",
    tags: ["Next.js", "TypeScript", "Monnify", "NVIDIA NIM", "WhatsApp API"],
  },
  {
    name: "Lodgiva",
    description:
      "Hotel management software for Nigerian hotels: reservations, front desk, housekeeping, POS and payments in one system, with NGN/VAT localisation and financial controls.",
    heroImageUrl: "/projects/lodgiva.jpg",
    homepage: "https://lodgiva.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/lodgiva",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
  },
  {
    name: "Show Me Love",
    description:
      "Creator support platform for Nigeria. One link for fans to tip creators in naira or USDT, built on the Roqqu API Service.",
    heroImageUrl: "/projects/show-me-love.jpg",
    homepage: "https://show-me-love.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/show-me-love",
    tags: ["Next.js", "TypeScript", "Roqqu API", "Stellar"],
  },
  {
    name: "PromptHash",
    description:
      "AI prompt marketplace on Stellar. Creators sell encrypted prompt licences (AES-GCM) with multi-buyer access and on-chain unlocks. 2nd place, Anambra Web3 Hackathon 2025.",
    heroImageUrl: "/projects/prompthash.jpg",
    homepage: "https://prompt-hash-stellar.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/Prompt-Hash-Stellar",
    tags: ["Next.js", "Soroban", "Stellar SDK", "TypeScript"],
  },
  {
    name: "SolarSizer AI",
    description:
      "Sizes the right solar system for a Nigerian home and shows the month it beats your generator. Built for the Global Energy Hackathon 2026.",
    heroImageUrl: "/projects/solarsizer.jpg",
    homepage: "https://solarsizer-ai.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/solarsizer-ai",
    tags: ["Next.js", "TypeScript", "AI", "Tailwind CSS"],
  },
  {
    name: "Roqqu Studio",
    description:
      "Business payments studio on the Roqqu API Service: crypto payment links, invoices, storefronts and encrypted webhooks.",
    heroImageUrl: "/projects/roqqu-studio.jpg",
    homepage: "https://roqqu-studio-web.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/roqqu-studio",
    tags: ["Next.js", "Node.js", "Neon Postgres", "Roqqu API"],
  },
  {
    name: "EduVault",
    description:
      "Web3-powered, student-owned digital storage and marketplace. Students upload notes and past papers, mint them and earn when others download.",
    heroImageUrl: "/projects/eduvault.jpg",
    homepage: "https://eduvault-alpha.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/eduvault-archive",
    tags: ["Next.js", "TypeScript", "IPFS", "Web3"],
  },
  {
    name: "MemoPay",
    description:
      "Invoice links paid in USDC/EURC on Circle Arc. Every payment carries its invoice ID on-chain, so the invoice marks itself paid.",
    heroImageUrl: "/projects/memopay.jpg",
    homepage: "https://memopay.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/memopay",
    tags: ["Next.js", "Circle Arc", "USDC", "Viem"],
  },
  {
    name: "HBAR USD Checkout",
    description:
      "USD-priced checkout settled in HBAR via the Chainlink HBAR/USD feed, with tamper-proof receipts on the Hedera Consensus Service.",
    heroImageUrl: "/projects/hbar-checkout.jpg",
    homepage: "https://hbar-usd-checkout.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/hbar-usd-checkout",
    tags: ["Solidity", "Hedera", "Chainlink", "Next.js"],
  },
  {
    name: "AfriPuente",
    description:
      "Nigeria-to-Bolivia payments on Stellar mainnet via Pollar. Local money in, local money out, with transparent FX and payout tracking.",
    heroImageUrl: "/projects/afripuente.jpg",
    homepage: "https://afripuente.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/afripuente",
    tags: ["Next.js", "Stellar SDK", "Pollar", "TypeScript"],
  },
  {
    name: "nimSeal",
    description:
      "Confidential invoices and protected USDT escrow payments inside Nimiq Pay, built for the Nimiq Mini Apps Competition.",
    heroImageUrl: "/projects/nimseal.jpg",
    homepage: "https://nimseal.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/nimseal",
    tags: ["Next.js", "Solidity", "Nimiq", "Polygon"],
  },
  {
    name: "FiberX",
    description:
      "Fiber Wallet Connect SDK for Nervos CKB: drop-in wallet connection, invoices and payment-readiness checks for Fiber Network apps.",
    heroImageUrl: "/projects/fiberx.jpg",
    homepage: "https://fiber-x-demo.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/FiberX",
    tags: ["TypeScript", "React", "Nervos CKB", "Fiber"],
  },
  {
    name: "ShadowSwap",
    description:
      "Confidential batched swaps on public Uniswap, powered by iExec Nox confidential computing. iExec WTF Hackathon entry.",
    heroImageUrl: "/projects/shadowswap.jpg",
    homepage: "https://shadowswap-henna.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/shadowswap",
    tags: ["Solidity", "Uniswap", "iExec", "Next.js"],
  },
  {
    name: "CRYO",
    description:
      "Time-locked savings pods on Monad. Freeze MON until a date; an early thaw burns 10% and stores your excuse on-chain.",
    heroImageUrl: "/projects/cryo.jpg",
    homepage: "https://cryo-sigma.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/cryo",
    tags: ["Solidity", "Monad", "Next.js", "Wagmi"],
  },
  {
    name: "AI Job Match Agent",
    description:
      "Apify Actor that finds jobs and internships African graduates can actually apply for, with honest location eligibility and skill matching.",
    heroImageUrl: "/projects/ai-job-match.jpg",
    homepage: "https://ai-job-match-agent.vercel.app",
    githubUrl: "https://github.com/BlessingEmejulu/ai-job-match-agent",
    tags: ["Apify", "TypeScript", "LLM", "Next.js"],
  },
  {
    name: "VaultQuest",
    description:
      "No-loss prize savings protocol. Users deposit into a prize vault and, instead of earning interest, win prizes through regular draws.",
    heroImageUrl: "/projects/vaultquest.jpg",
    homepage: "https://vaultquest.vercel.app",
    githubUrl: "https://github.com/Obiajulu-gif/vaultquest-archive",
    tags: ["Next.js", "Solidity", "Web3", "Tailwind CSS"],
  },
  {
    name: "RePlas",
    description:
      "Turns plastic waste into digital rewards. Collectors log recovered plastic and get paid on-chain. UNDP SDG Blockchain Accelerator team project.",
    heroImageUrl: "/projects/replas.jpg",
    homepage: "https://re-plas.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/RePlas",
    tags: ["Next.js", "Blockchain", "MongoDB", "Tailwind CSS"],
  },
  {
    name: "FreelanceDAO",
    description:
      "Workforce marketplace for the AI era: hire vetted freelancers, certified AI agents or hybrid teams, paid through protected on-chain milestone escrow.",
    heroImageUrl: "/projects/freelancedao.jpg",
    homepage: "https://freelancedao.xyz",
    githubUrl: "https://github.com/Obiajulu-gif/Freelance-DAO",
    tags: ["Next.js", "TypeScript", "Solidity", "Web3"],
  },
  {
    name: "Chuzol Global Services",
    description:
      "Agro-export company site connecting Nigeria's agricultural products to global markets, with product catalogue, quality standards and buyer enquiries.",
    heroImageUrl: "/projects/chuzol.jpg",
    homepage: "https://chuzol.org",
    githubUrl: "https://github.com/Obiajulu-gif/Chuzol-Global-Services-Limited",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

const legacyProjectSeed: Array<{
  name: string;
  description: string;
  heroImageUrl: string;
  homepage: string;
  githubUrl: string;
  tags?: string[];
}> = [
  ...recentProjectSeed,
  {
    name: "Reapvest",
    description:
      "Reapvest is a wealth-building platform that allows individuals to save and invest in agro and non-agro opportunities.",
    heroImageUrl: "/projects/reapvest.png",
    homepage: "https://reapvest.com/",
    githubUrl: "https://github.com/Obiajulu-gif/reapvest",
  },
  {
    name: "ChainMove",
    description:
      "Blockchain vehicle financing in South East Nigeria. Investors fund insured mobility assets and drivers pay toward ownership, tracked in real time. Live on mainnet.",
    heroImageUrl: "/projects/chainmove.jpg",
    homepage: "https://chainmove.xyz",
    githubUrl: "https://github.com/Obiajulu-gif/chain_move/",
    tags: ["Next.js", "Node.js", "MongoDB", "Smart Contracts"],
  },
  {
    name: "Suibuy",
    description:
      "Web3-powered direct-to-consumer marketplace, savings and loaning for local businesses and vendors.",
    heroImageUrl: "/projects/suibuy.png",
    homepage: "https://suibuy.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/suibuy/",
  },
  {
    name: "SmartFin",
    description:
      "AI-powered financial management platform for streamlined tracking and decision support.",
    heroImageUrl: "/projects/smartfin.png",
    homepage: "https://smartfin-pi.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/smartfin",
  },
  {
    name: "Swift",
    description:
      "Marketing platform focused on digital product distribution using SUI blockchain speed.",
    heroImageUrl: "/projects/swift.png",
    homepage: "https://swift-ebon.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/swift",
  },
  {
    name: "Zeus Scholarly",
    description:
      "Scholarship support platform with AI-assisted recommendation workflows.",
    heroImageUrl: "/projects/zeus-scholarly.png",
    homepage: "https://zeus-scholarly.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/Zeus-Scholarly",
  },
  {
    name: "Cresa",
    description: "Student management dashboard for dues and academic administration.",
    heroImageUrl: "/projects/cresa.png",
    homepage: "https://cresa-eight.vercel.app/admin/dashboard/student",
    githubUrl: "https://github.com/Obiajulu-gif/cresa",
  },
  {
    name: "Governator",
    description:
      "Decentralized governance app designed for transparent electoral processes.",
    heroImageUrl: "/projects/governator.png",
    homepage: "https://governator.vercel.app/",
    githubUrl: "https://github.com/soomtochukwu/Governator/",
  },
  {
    name: "Easybuy",
    description: "User-friendly e-commerce platform built to simplify online shopping.",
    heroImageUrl: "/projects/easybuy.png",
    homepage: "https://easybuy-rho.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/easybuy",
  },
  {
    name: "Camsole",
    description: "Ed-tech product for digital learning and management workflows.",
    heroImageUrl: "/projects/camsole.png",
    homepage: "https://camsole-chi.vercel.app/",
    githubUrl: "https://github.com/Obiajulu-gif/camsole",
  },
];

export const defaultProjects: ProjectDoc[] = legacyProjectSeed.map((project, index) => ({
  ...project,
  order: index + 1,
  featured: true,
  tags: project.tags ?? [],
  languages: [],
  needsRepo: false,
  needsImage: false,
  updatedAt: nowIso(),
}));

const awardSeed: Array<Omit<AwardDoc, "order" | "updatedAt">> = [
  { title: "Monnify API Developer Challenge", orgOrEvent: "Monnify, Lagos", year: 2026, placement: "Third Place" },
  { title: "Google Developer Hackathon", orgOrEvent: "Google Developer Groups, COOU", year: 2026, placement: "Fourth Place" },
  { title: "Anambra Web3 Hackathon", orgOrEvent: "Anambra Web3 Community", year: 2025, placement: "Second Place (PromptHash)" },
  { title: "BlockchainUNN Hackathon 4.0", orgOrEvent: "BlockchainUNN", year: 2025, placement: "Winner" },
  { title: "Plogging Nigeria Climate Festival Hackathon", orgOrEvent: "Plogging Nigeria Climate Festival", year: 2025, placement: "Winner" },
  { title: "Plogging Nigeria Competition", orgOrEvent: "Plogging Nigeria", year: 2025, placement: "Winner" },
  { title: "Eth Enugu Pop City Hackathon", orgOrEvent: "Eth Enugu", year: 2025, placement: "Winner" },
  { title: "SDG Blockchain Accelerator", orgOrEvent: "UNDP x Fudan University", year: 2025, placement: "Selected participant (Team RePlas)" },
  { title: "Best Programmer of the Year", orgOrEvent: "Faculty of Physical Science, University of Nigeria, Nsukka", year: 2024, placement: "Winner" },
  { title: "Secret Network Bounty", orgOrEvent: "Cosmos Hub Africa", year: 2024, placement: "Winner" },
  { title: "Rabble Fintech Ideathon", orgOrEvent: "Rabble", year: 2024, placement: "Winner" },
  { title: "BlockchainUNN Hackathon 3.0", orgOrEvent: "BlockchainUNN", year: 2024, placement: "Second Place" },
  { title: "SUI on Campus Hackathon", orgOrEvent: "SUI on Campus", year: 2024, placement: "Second Place" },
  { title: "Nextbridge Africa Hackathon", orgOrEvent: "Nextbridge Africa", year: 2024, placement: "Second Place" },
];

export const defaultAwards: AwardDoc[] = awardSeed.map((award, index) => ({
  ...award,
  order: index + 1,
  updatedAt: nowIso(),
}));
