"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-primary px-5 py-2.5 text-[13px]">
      <Printer size={14} aria-hidden />
      Save as PDF
    </button>
  );
}
