import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex min-h-screen flex-1 flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
      <p className="eyebrow relative">Error 404</p>
      <h1 className="relative mt-5 font-serif text-[clamp(3rem,10vw,6.5rem)] leading-[0.92] tracking-[-0.02em]">
        Lost in the{" "}
        <em className="italic text-amber-gradient">latent space</em>.
      </h1>
      <p className="relative mt-5 max-w-md text-[15px] leading-relaxed text-mute">
        The page you were looking for doesn&apos;t exist, or it moved somewhere else in the
        embedding.
      </p>
      <Link href="/" className="btn-primary relative mt-9">
        <ArrowLeft size={15} aria-hidden />
        Back to the portfolio
      </Link>
    </main>
  );
}
