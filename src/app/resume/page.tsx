import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Mail } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Résumé of Shivansh — AI / ML engineer and computer science undergraduate. Experience with PyTorch, transformers, FastAPI, Flask, React and full-stack AI systems.",
};

const skills = [
  { label: "Languages", items: "Python, C++, JavaScript, SQL, HTML, CSS" },
  {
    label: "AI & ML",
    items: "PyTorch, Transformers, NLP, CNNs, scikit-learn, Hugging Face, SpeechBrain",
  },
  {
    label: "Frameworks",
    items: "FastAPI, Flask, Node.js, Express, Streamlit, REST APIs",
  },
  {
    label: "Data & Tools",
    items:
      "NumPy, Pandas, PostgreSQL, MongoDB, SQLite, Supabase, Git, GitHub, Linux, CUDA, Docker, Ollama, Jupyter, uv, Conda",
  },
];

const resumeProjects = [
  {
    title: "Ella — 46M GPT From Scratch",
    stack: "Python, PyTorch, CUDA, FastAPI",
    period: "2026",
    bullets: [
      "Built a 46.1M-parameter decoder-only Transformer with 12 layers, width 512, 8 attention heads, RoPE, pre-LayerNorm, and tied embeddings.",
      "Developed a custom 16,384-token byte-level BPE tokenizer and memory-mapped pipeline for a 475M-token TinyStories corpus.",
      "Achieved validation loss of 1.416 at 8,000 steps and training throughput of approximately 35,500 tokens/s on a T4 GPU using mixed precision and resumable checkpoints.",
      "Built a FastAPI story studio with SSE streaming, configurable sampling, and story continuation.",
    ],
  },
  {
    title: "Voice-ID",
    stack: "Python, PyTorch, SpeechBrain, Faster-Whisper, Flask",
    period: "Aug 2026",
    bullets: [
      "Engineered a speaker intelligence pipeline combining voice activity detection, ECAPA-TDNN embeddings, known-speaker identification, unknown-speaker clustering, and speech recognition.",
      "Aligned diarization and transcription outputs to produce timestamped, speaker-attributed transcripts.",
      "Built a retrieval-based AI assistant with structured notes, topic deep dives, local and cloud LLMs, streaming responses, and text-to-speech synthesis.",
    ],
  },
  {
    title: "Sophon — Language Model From Scratch",
    stack: "Python, PyTorch, CUDA",
    period: "2026",
    bullets: [
      "Built and trained a 40M-parameter decoder-only language model for conversational generation on an RTX 3050 GPU.",
      "Processed 30,000+ conversations (4.84M text tokens) with response masking, sequence packing, and conversation-level validation splits; analyzed training and overfitting across experiments.",
    ],
  },
  {
    title: "GeoFlare",
    stack: "Python, FastAPI, NASA FIRMS, Machine Learning, React",
    period: "Jul 2026",
    bullets: [
      "Developed a geospatial system for detecting and classifying thermal events using VIIRS satellite data and geographic context.",
      "Integrated Random Forest classification, uncertainty estimation, risk scoring, FastAPI endpoints, and GIS visualization.",
    ],
  },
];

const training = [
  {
    title: "Cyber Security Awareness Drive",
    org: "WNS Cares Foundation",
    period: "Jun 2025",
    note: "Trained 40 participants on phishing prevention, password hygiene, and two-factor authentication.",
  },
  {
    title: "Robotics and Artificial Intelligence",
    org: "IIT Mandi",
    period: "Jul 2022",
    note: "Completed 22-day training in robotics, IoT, sensor integration (IR, ultrasonic, LiDAR), and drone control.",
  },
];

const certificates = [
  { name: "AI & ML Basics to Advanced", issuer: "TheEduBootCamp", year: "Jul 2026" },
  { name: "Programming Using C++", issuer: "Infosys", year: "Aug 2025" },
  { name: "Robotics and Artificial Intelligence", issuer: "IIT Mandi", year: "Jul 2022" },
];

const education = [
  {
    school: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "B.Tech — Computer Science and Engineering; CGPA: 7.68/10",
    period: "Aug 2024 — Present",
  },
  {
    school: "Jawahar Navodaya Vidyalaya, Pandoh",
    location: "Mandi, Himachal Pradesh",
    degree: "Intermediate — 75%",
    period: "Apr 2021 — Jun 2022",
  },
  {
    school: "Jawahar Navodaya Vidyalaya, Pandoh",
    location: "Mandi, Himachal Pradesh",
    degree: "Matriculation — 79%",
    period: "Apr 2019 — Mar 2020",
  },
];

function SheetHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 border-b border-[#17181c]/20 pb-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a4b0f]">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <main id="main" className="flex-1">
      <div className="no-print border-b border-white/8 bg-ink/80 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-amber"
          >
            <ArrowLeft size={15} aria-hidden />
            Back to portfolio
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.15em] text-faint sm:inline">
              Résumé · updated Dec 2026
            </span>
            <PrintButton />
          </div>
        </div>
      </div>

      <div className="shell py-8 md:py-12">
        <article className="resume-sheet mx-auto max-w-[900px] rounded-[20px] p-7 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] sm:p-10 md:p-14">
          {/* header */}
          <header className="flex flex-col gap-4 border-b-2 border-[#17181c] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-[2.9rem] leading-none tracking-[-0.02em] text-[#17181c]">
                Shivansh
              </h1>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8a4b0f]">
                AI / ML Engineer · Full-stack developer
              </p>
            </div>
            <div className="grid gap-1.5 text-[12px] text-[#3d3f45] sm:text-right">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8a4b0f] sm:justify-end"
              >
                <Mail size={12} aria-hidden />
                {site.email}
              </a>
              <a
                href="https://www.linkedin.com/in/shivansh-x911"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8a4b0f] sm:justify-end"
              >
                <ExternalLink size={12} aria-hidden />
                linkedin.com/in/shivansh-x911
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8a4b0f] sm:justify-end"
              >
                <ExternalLink size={12} aria-hidden />
                github.com/Phinix-Morgan
              </a>
            </div>
          </header>

          {/* summary */}
          <section className="mt-6">
            <p className="text-[13px] leading-relaxed text-[#2c2e34]">
              Computer science undergraduate who builds GPT-style language models from scratch
              in PyTorch and ships full-stack AI systems with FastAPI, Flask, Express and
              React. Comfortable owning a project from tokenizer and training loop to
              deployment.
            </p>
          </section>

          {/* skills */}
          <section className="mt-7">
            <SheetHeading>Skills</SheetHeading>
            <dl className="grid gap-x-6 gap-y-2 text-[12.5px] leading-relaxed sm:grid-cols-[7.5rem_1fr]">
              {skills.map((group) => (
                <div key={group.label} className="contents">
                  <dt className="font-semibold text-[#17181c]">{group.label}</dt>
                  <dd className="text-[#2c2e34]">{group.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* projects */}
          <section className="mt-7">
            <SheetHeading>Projects</SheetHeading>
            <div className="space-y-5">
              {resumeProjects.map((project) => (
                <div key={project.title} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-[13.5px] font-bold text-[#17181c]">
                      {project.title}{" "}
                      <span className="font-normal text-[#5a5d64]">
                        <span className="mx-1.5 text-[#8a4b0f]">|</span>
                        <span className="italic">{project.stack}</span>
                      </span>
                    </h3>
                    <span className="font-mono text-[10px] text-[#5a5d64]">{project.period}</span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-[#2c2e34] marker:text-[#8a4b0f]">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* training */}
          <section className="mt-7">
            <SheetHeading>Training</SheetHeading>
            <div className="space-y-3">
              {training.map((entry) => (
                <div key={entry.title} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-[13px] font-bold text-[#17181c]">
                      {entry.title}{" "}
                      <span className="font-normal text-[#5a5d64]">
                        <span className="mx-1.5 text-[#8a4b0f]">|</span>
                        {entry.org}
                      </span>
                    </h3>
                    <span className="font-mono text-[10px] text-[#5a5d64]">{entry.period}</span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#2c2e34]">
                    {entry.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* certificates */}
          <section className="mt-7">
            <SheetHeading>Certificates</SheetHeading>
            <div className="grid gap-1.5 text-[12.5px] text-[#2c2e34]">
              {certificates.map((cert) => (
                <div key={cert.name} className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span>
                    {cert.name}{" "}
                    <span className="text-[#5a5d64]">| {cert.issuer}</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#5a5d64]">{cert.year}</span>
                </div>
              ))}
            </div>
          </section>

          {/* education */}
          <section className="mt-7">
            <SheetHeading>Education</SheetHeading>
            <div className="space-y-3">
              {education.map((entry) => (
                <div
                  key={`${entry.school}-${entry.degree}`}
                  className="break-inside-avoid"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-[13px] font-bold text-[#17181c]">{entry.school}</h3>
                    <span className="font-mono text-[10px] text-[#5a5d64]">{entry.period}</span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-[#2c2e34]">
                    {entry.degree}{" "}
                    <span className="text-[#5a5d64]">· {entry.location}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>

        <p className="no-print mx-auto mt-6 max-w-[900px] text-center font-mono text-[9.5px] uppercase tracking-[0.13em] text-faint">
          Use “Save as PDF” to export a print-ready copy. Phone number is omitted online —
          available on request.
        </p>
      </div>
    </main>
  );
}
