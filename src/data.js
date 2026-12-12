export const skills = [
  { 
    category: "Languages & Frameworks", 
    items: ["JavaScript (ES6+)", "Python", "React", "Node.js", "PHP", "SQL", "Bash", "Laravel", "Django", "Flask", "FastAPI", "WordPress"] 
  },
  { 
    category: "Cloud & DevOps", 
    items: ["AWS", "GCP", "DigitalOcean", "Oracle Cloud / Linode", "Docker", "Podman", "Kubernetes", "Git", "GitHub Actions", "GitLab CI", "Linux Systems", "Nginx"] 
  },
  { 
    category: "AI / ML", 
    items: ["ComfyUI", "n8n", "TensorFlow", "PyTorch", "LLM Integration", "OpenAI", "Gemini API", "Ollama", "Agentic Pipelines", "Gradio / Streamlit", "LoRA / Fine-tuning"] 
  },
  { 
    category: "Databases & Security", 
    items: ["MySQL / MariaDB", "Redis", "S3", "ChromaDB", "SQLite", "Blockchain / Ethereum", "Security Hardening", "CompTIA Security+", "GrayLog / Grafana"] 
  },
  { 
    category: "Mobile & Self-Hosted", 
    items: ["Flutter (Android & TV)", "Dart", "FFmpeg", "libtorrent", "NTFY Push Notifications", "Android", "Self-Hosted Infrastructure"] 
  },
  { 
    category: "Automation & Other", 
    items: ["Selenium", "Playwright / Helium", "Web Scraping", "Telegram Bots", "IoT", "IPFS", "Smart Contracts"] 
  }
];

export const experience = [
  {
    role: "Research & Development Engineer · IT Infrastructure Lead",
    company: "Gyanmanjari Innovative University",
    date: "Feb 2023 – May 2025",
    points: [
      "Architected and deployed a full-stack College Management ERP serving 4,000+ students and 250+ faculty, integrating single sign-on (SSO), fee management, biometric attendance, and exam modules.",
      "Led blockchain and AI research, resulting in two publications presented at international conferences (Harvard Club of Boston, Delhi-NCR).",
      "Increased operational efficiency by 70% through custom automation tools, optimized ISO workflows, and IoT hardware integrations (eSSL biometric).",
      "Engineered and maintained the university's cloud infrastructure on AWS, implementing rigorous security hardening and CI/CD pipelines for production systems.",
      "Developed and deployed custom AI solutions across university workflows, including detection models, image generation pipelines, and LLM integrations."
    ]
  }
];

export const education = [
  {
    degree: "Bachelor of Engineering — IT",
    school: "Gujarat Technological University",
    meta: "Aug 2022 – May 2025 · CGPA 8.34 / 10"
  },
  {
    degree: "Diploma in Computer Engineering",
    school: "Gujarat Technological University",
    meta: "Jun 2019 – Jun 2022 · CGPA 8.75 / 10"
  }
];

export const research = [
  {
    title: "Ethereum-Based Result Management System with Lightweight Mining Algorithm",
    venue: "ARICEMS 2024 · Harvard Club of Boston, U.S.",
    desc: "Introduced a lightweight mining algorithm that reduces power consumption by 60% while maintaining absolute immutability for academic records."
  },
  {
    title: "Blockchain Court Document Management System",
    venue: "Int'l Conference on Sustainable Development · Gateway Institute, Delhi-NCR",
    desc: "Proposed a decentralized document management architecture using Ethereum and IPFS, utilizing smart contracts to ensure legal transparency and tamper-proof storage."
  }
];

export const projects = [
  {
    name: "StockDash",
    tech: "Python • FastAPI • HTMX • Alpine.js • SQLite",
    desc: "A self-hosted stock research and trading intelligence platform. Combines interactive charting, algorithmic strategy backtesting, stochastic risk modelling, IPO tracking, an AI assistant with a full tool-calling agent, built-in notifications, and a native MCP gateway.",
    tags: ["FinTech", "Self-Hosted", "AI Agent"],
    private: true
  },
  {
    name: "NSE Stock Breakout Screener",
    tech: "Python • Flask • WebSockets • pandas • NumPy • TA-Lib • yfinance",
    desc: "Full-stack quantitative stock screening, interactive chart analysis, and walk-forward OHLC backtesting platform for 2,675+ NSE-listed equities. Features algorithmic Macro Descending Trendline detection, VCP & Volume Profile scoring, intraday screening, and zero-lookahead simulation.",
    tags: ["FinTech", "Quant", "Self-Hosted"],
    private: true
  },
  {
    name: "Comfy Studio",
    tech: "React 19 • TypeScript • Express • Vite • Tailwind CSS • SSE • ComfyUI",
    desc: "Frontend and orchestration backend for ComfyUI featuring dedicated workflow forms, SHA-256 content-addressed upload deduplication, prompt graph compilation, SSE progress streaming, instance process supervision, and dynamic workflow/page plugin loading.",
    tags: ["Generative AI", "ComfyUI", "Web App"],
    private: true
  },
  {
    name: "SQLPilot",
    tech: "Python • FastAPI • sqlparse • OpenAI API",
    desc: "An AI-powered MySQL tool-calling toolkit with fine-grained security constraints. Provides LLMs with structured, constraint-enforced access to MySQL databases via OpenAI-compatible function calling. Features SQL Guard validation, column-level blocking, paginated results, and a pip-installable API.",
    tags: ["AI/ML", "Python Library"],
    private: true
  },
  {
    name: "Basalt",
    tech: "Python • ChromaDB • MarkItDown • OpenAI API",
    desc: "A model-agnostic dynamic knowledge base system designed for zero-hallucination responses. Integrates with any LLM provider via bounded context injection—delivering 200–800 tokens of highly relevant content rather than massive, noisy context dumps. Features dual-mode search and multi-round retrieval.",
    tags: ["AI/ML", "Python Library", "RAG"],
    private: true
  },
  {
    name: "Comfy Architect",
    tech: "Node.js • Vite • Vanilla JS • WebSockets",
    desc: "An advanced agentic workbench for building ComfyUI workflows through natural language. The AI autonomously discovers nodes, validates type-safe connections, and self-corrects errors. Features real-time WebSocket blueprint synchronization, diff highlighting, and interactive node mentions.",
    tags: ["Agentic AI", "Web App"],
    private: true
  },
  {
    name: "AI Agent Tools",
    tech: "Python • JavaScript • Tampermonkey • Docker",
    desc: "A universal agentic coding toolkit running on a local server, integrated with Tampermonkey userscripts for Claude, ChatGPT, and Arena. The script injects interactive controls and can execute operations autonomously in Auto Mode, supporting file manipulation, shell commands, and Docker isolation.",
    tags: ["AI/ML", "Browser Extension", "Developer Tool"],
    private: true
  },
  {
    name: "AI Generation Suite",
    tech: "ComfyUI • Python • CivitAI • FLUX / SDXL",
    desc: "A complete local AI ecosystem supporting FLUX, SDXL, and SD1.5 models. Includes advanced capabilities for image generation, inpainting, upscaling, face swapping, and multi-server workflow management, all orchestrated through a custom interactive GUI.",
    tags: ["Generative AI", "ComfyUI"],
    private: true
  },
  {
    name: "AI Detector & Paraphraser",
    tech: "Python • TensorFlow • NLP • PAN25 Dataset",
    desc: "An advanced AI content detection and intelligent paraphrasing tool. Features a custom classification model trained on the PAN 25 dataset (360k+ variants) to achieve GPTZero-level accuracy, paired with a paraphrasing engine capable of bypassing major detection systems.",
    tags: ["AI/ML", "NLP"],
    private: true
  },
  {
    name: "WatchList",
    tech: "Python • Flask • libtorrent • FFmpeg • Flutter",
    desc: "A self-hosted media watchlist featuring integrated torrent search, in-browser streaming via libtorrent, and on-the-fly FFmpeg transcoding. Includes TMDB integration and push notifications. Accessible via a web app, Android app, and a native Flutter TV app.",
    tags: ["Web App", "Android", "TV App", "Self-Hosted"],
    private: true
  },
  {
    name: "Vaultarr",
    tech: "Python • Flask • HTMX • Google Drive API",
    desc: "A unified self-hosted backup system equipped with a full web UI and CLI. Backs up local directories, GitHub repositories, and YouTube Music playlists to Local and Google Drive storage. Features hash-based change detection, FIFO retention, cron scheduling, and multi-instance synchronization.",
    tags: ["Self-Hosted", "Web UI", "CLI"],
    private: true
  },
  {
    name: "YTMusic Vault",
    tech: "Python • Flask • YouTube Data API • Gemini API",
    desc: "A privacy-focused local web application to backup, restore, sort, and manage YouTube Music playlists. Features diff comparison across backups, genre-based auto-sorting via Last.fm, and AI-powered merging and reclassification using the Gemini API.",
    tags: ["Web App", "AI-Powered", "Self-Hosted"],
    private: true
  },
  {
    name: "Log Sentinel",
    tech: "Python • systemd • NTFY • YAML",
    desc: "A lightweight Python daemon that monitors system logs for suspicious activity—including SSH brute-force attempts, Fail2ban events, and Nginx probes. Config-driven with regex pattern matching, fixed-window deduplication, persistent state tracking, and real-time NTFY push alerts.",
    tags: ["Security", "Self-Hosted", "Daemon"],
    private: true
  },
  {
    name: "University Management System",
    tech: "Laravel • MySQL • AWS (S3 + SES + EC2)",
    desc: "A full-stack ERP solution serving 4,000+ daily users across the student body, staff, and faculty. Features modules for fee management, biometric attendance tracking, examination scheduling, real-time analytics, and automated AWS SES email integration.",
    tags: ["Enterprise", "Laravel"],
    link: "https://erp.gmiu.edu.in"
  },
  {
    name: "Event Management Systems",
    tech: "PHP • MySQL • QR Code • Twilio SMS",
    desc: "A scalable event management platform featuring QR-based invitation and attendance verification, bulk communication tools, and real-time tracking. Successfully deployed for university tech fests and job fairs supporting up to 2,000+ concurrent participants.",
    tags: ["Web App", "QR Code"],
    private: true
  },
  {
    name: "Bird Species Classifier",
    tech: "Python • TensorFlow • EfficientNet • Gradio",
    desc: "A deep learning model utilizing the EfficientNet architecture to classify Indian exotic bird species. Trained on a meticulously curated dataset, achieving 95% classification accuracy. Packaged with a Gradio-based web interface for accessible inference.",
    tags: ["Deep Learning", "Research"],
    private: true
  },
  {
    name: "PHPLite Framework",
    tech: "PHP • JavaScript • MVC / MVR",
    desc: "A lightweight, high-performance PHP framework designed as an agile alternative to Laravel. Features a Model-View-Routes architecture with native Single Page Application (SPA) support, successfully reducing development time by 40% for small-to-medium enterprise projects.",
    tags: ["PHP", "SPA"],
    private: true
  },
  {
    name: "Transport & Logistics Apps",
    tech: "PHP • PHPLite • MySQL • Twilio SMS",
    desc: "A robust Transport Bid Management System connecting dispatchers with independent truckers, paired with a Vehicle Policy Management platform featuring automated Twilio SMS reminders for policy and documentation renewals.",
    tags: ["PHPLite", "Platform"],
    link: "https://thebharatparivahan.com/tbs/"
  },
  {
    name: "Aspire Public School",
    tech: "WordPress • PHP • MySQL",
    desc: "A modern institutional website equipped with interactive features, announcements, and comprehensive information management tailored for students and parents.",
    tags: ["WordPress", "Website"],
    link: "https://aspirepublicschool.in"
  },
  {
    name: "Samarth Dehydration & Spices",
    tech: "WordPress • WooCommerce • PHP",
    desc: "An international B2B e-commerce platform facilitating wholesale distribution of spice and dehydration products to clients across India and Germany.",
    tags: ["E-commerce", "B2B"],
    link: "https://samarthspices.de"
  },
  {
    name: "Belmora",
    tech: "WordPress • WooCommerce • PHP",
    desc: "A premium direct-to-consumer e-commerce platform featuring a modern design system and seamless user checkout experience built natively on WooCommerce.",
    tags: ["E-commerce", "WooCommerce"],
    link: "https://belmora.in"
  }
];