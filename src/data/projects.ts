export type VisualName =
  | "deepTravel"
  | "geoFlare"
  | "voiceId"
  | "recruiterAgent"
  | "ella"
  | "sophon"
  | "summarizer"
  | "imdb"
  | "housePrice";

export type ProjectLink = {
  label: string;
  href: string;
  kind: "github" | "live";
};

export type FeaturedProject = {
  slug: string;
  index: string;
  title: string;
  subtitle?: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  badges: string[];
  stack: string[];
  links: ProjectLink[];
  visual: VisualName;
};

export type LabProject = {
  slug: string;
  title: string;
  category: string;
  blurb: string;
  metrics: { value: string; label: string }[];
  spec: string;
  stack: string[];
  visual: VisualName;
  span: 7 | 5 | 4;
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "deeptravel",
    index: "01",
    title: "DeepTravel",
    subtitle: "Hubsafari",
    category: "Full-stack travel platform",
    tagline:
      "A production travel booking platform with real payments, seat holds and an operator console.",
    description:
      "DeepTravel — branded Hubsafari — lets travellers discover tour packages, hold seats on scheduled departures, pay through Razorpay and manage their trips end to end, while operators run the catalogue, bookings and custom-trip quotes from a single admin panel.",
    highlights: [
      "Booking lifecycle with time-boxed seat holds, server-verified Razorpay payments and automatic refunds on cancellation.",
      "Operator console for packages, departures, bookings, payments, custom-trip quotes, roles and live metrics.",
      "Hardened Express API — JWT and Google OAuth, email verification, rate limiting, strict CORS and background jobs.",
    ],
    badges: ["In production", "Payments", "Admin console"],
    stack: ["React 19", "Vite", "Express 5", "MongoDB", "Razorpay", "JWT", "Nodemailer"],
    links: [
      { label: "Live app", href: "https://deep-travel-alpha.vercel.app", kind: "live" },
      { label: "Source", href: "https://github.com/Phinix-Morgan/DeepTravel", kind: "github" },
    ],
    visual: "deepTravel",
  },
  {
    slug: "geoflare",
    index: "02",
    title: "GeoFlare",
    category: "Geospatial thermal intelligence",
    tagline: "Turning satellite thermal anomalies into explainable, map-ready fire risk.",
    description:
      "GeoFlare ingests NASA FIRMS / VIIRS satellite observations, classifies thermal anomalies, enriches them with geographic context and surfaces the result as risk scores on an interactive globe and map dashboard.",
    highlights: [
      "FastAPI ingestion pipeline persists thermal events, location history and enriched context in PostgreSQL / Supabase.",
      "Random Forest event classification with uncertainty estimation and model-backed risk scoring.",
      "React + Vite frontend built around a three.js globe, Leaflet detail maps and a live event feed.",
    ],
    badges: ["Satellite data", "ML risk scoring", "3D globe"],
    stack: [
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Supabase",
      "scikit-learn",
      "React",
      "Three.js",
      "Leaflet",
      "Rasterio",
    ],
    links: [{ label: "Source", href: "https://github.com/Phinix-Morgan/GeoFlare", kind: "github" }],
    visual: "geoFlare",
  },
  {
    slug: "voice-id",
    index: "03",
    title: "Voice ID",
    category: "Speaker intelligence",
    tagline: "Understand who said what in any recording — including voices it has never met.",
    description:
      "Voice ID analyses an audio recording, recognises registered speakers, discovers unknown ones, transcribes the speech and aligns every line of the transcript with the person who spoke it.",
    highlights: [
      "Diarization and ECAPA-TDNN embeddings match known voices and cluster unknown speakers into new identities.",
      "Gemini transcription aligned to speaker turns produces timestamped, speaker-attributed transcripts.",
      "Flask interface packaged in Docker and deployed as a live demo on Google Cloud Run.",
    ],
    badges: ["Live demo", "Diarization", "Unknown-speaker clustering"],
    stack: [
      "Python",
      "PyTorch",
      "SpeechBrain",
      "ECAPA-TDNN",
      "Gemini",
      "Flask",
      "Docker",
      "Cloud Run",
    ],
    links: [
      {
        label: "Live demo",
        href: "https://voice-id-193447150189.asia-south1.run.app",
        kind: "live",
      },
      { label: "Source", href: "https://github.com/Phinix-Morgan/voice-id", kind: "github" },
    ],
    visual: "voiceId",
  },
  {
    slug: "recruiter-agent",
    index: "04",
    title: "Recruiter Agent",
    category: "LLM recruiting automation",
    tagline: "An inbox-to-decision hiring pipeline that keeps humans in the loop.",
    description:
      "A Flask service that screens incoming resumes with Gemini, scores candidates against the role, auto-rejects clear mismatches and holds every acceptance for one-click human approval.",
    highlights: [
      "Two intake paths — a Gmail inbox over OAuth and a public upload form — parse PDF / DOCX resumes into clean text.",
      "Gemini returns a 0–100 match score with reasoning; candidates above the threshold queue for approval while rejections send automatically.",
      "SQLite persistence, service-layer tests, a Docker image and a Render blueprint for deployment.",
    ],
    badges: ["Human-in-the-loop", "Gmail OAuth", "Auto-reject"],
    stack: ["Flask", "Gemini", "Gmail API", "SQLite", "Docker", "Render"],
    links: [
      {
        label: "Source",
        href: "https://github.com/Phinix-Morgan/recruiter-agent",
        kind: "github",
      },
    ],
    visual: "recruiterAgent",
  },
];

export const labProjects: LabProject[] = [
  {
    slug: "ella",
    title: "Ella",
    category: "Story language model",
    blurb:
      "A 46.1M-parameter GPT trained from scratch on TinyStories — rotary position embeddings, tied embeddings and a streaming FastAPI story studio.",
    metrics: [
      { value: "46.1M", label: "parameters" },
      { value: "1.3406", label: "best val loss" },
      { value: "16,384", label: "BPE vocab" },
    ],
    spec: "12 layers · 512 width · 8 heads · RoPE · 512-token context · best checkpoint at 11,000 steps",
    stack: ["PyTorch", "CUDA", "FastAPI", "SSE", "Colab T4"],
    visual: "ella",
    span: 7,
  },
  {
    slug: "sophon-chat-max",
    title: "Sophon / Chat Max",
    category: "Conversational language model",
    blurb:
      "A 40M-parameter decoder-only chat model trained from zero on everyday dialogue, with four training notebooks and a family of browser chat UIs.",
    metrics: [
      { value: "40M", label: "parameters" },
      { value: "28,333", label: "train conversations" },
      { value: "16,002", label: "BPE tokens" },
    ],
    spec: "DailyDialog + PersonaChat · response masking · sequence packing · FastAPI SSE chat",
    stack: ["PyTorch", "Tokenizers", "FastAPI", "CUDA", "Colab T4"],
    visual: "sophon",
    span: 5,
  },
  {
    slug: "text-summarizer",
    title: "Text Summarizer",
    category: "Abstractive summarization",
    blurb:
      "A 7.5M-parameter GPT-style transformer trained from scratch to read news articles and generate their highlights.",
    metrics: [
      { value: "7.5M", label: "parameters" },
      { value: "1,024", label: "token context" },
      { value: "287K", label: "CNN/DailyMail articles" },
    ],
    spec: "16k BPE · 30k train subset · 18,750 optimizer steps · best val loss 5.4895",
    stack: ["PyTorch", "Tokenizers", "CNN/DailyMail", "Jupyter"],
    visual: "summarizer",
    span: 4,
  },
  {
    slug: "imdb-sentiment",
    title: "IMDB Sentiment",
    category: "Binary text classification",
    blurb:
      "Sentiment over 50k movie reviews — a from-scratch vocabulary, preprocessing pipeline, PyTorch model and saved inference artifacts.",
    metrics: [
      { value: "89.03%", label: "test accuracy" },
      { value: "30,002", label: "vocabulary" },
      { value: "49,582", label: "reviews after dedupe" },
    ],
    spec: "Embedding(30k, 128) → masked mean pool → MLP · 400-token sequences · best val loss 0.2707",
    stack: ["PyTorch", "Pandas", "Jupyter"],
    visual: "imdb",
    span: 4,
  },
  {
    slug: "house-price",
    title: "House Price",
    category: "Tabular regression",
    blurb:
      "An end-to-end PyTorch regression workflow — EDA, preprocessing, a feed-forward network and honest baselines to beat.",
    metrics: [
      { value: "3,137", label: "trainable parameters" },
      { value: "1,000", label: "dataset rows" },
      { value: "7", label: "input features" },
    ],
    spec: "MLP 7 → 64 → 32 → 16 → 1 · MSE + Adam · benchmarked against mean and linear baselines",
    stack: ["PyTorch", "Pandas", "scikit-learn", "Jupyter"],
    visual: "housePrice",
    span: 4,
  },
];
