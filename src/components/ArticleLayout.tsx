import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { DOCTOR_REG_NO } from "./Navbar";
import { BookingSection } from "./BookingSection";

export function ArticleLayout({
  crumb,
  title,
  reviewed,
  children,
}: {
  crumb: string;
  title: string;
  reviewed: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen theme-light">
      <div className="bg-[#0a1222] border-b border-white/5 py-3 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <Link to="/" className="hover:text-emerald-400">Home</Link>
          <span>/</span>
          <span className="text-emerald-400 font-medium">{crumb}</span>
        </div>
      </div>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <header className="space-y-4 border-b border-slate-200 pb-6 mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">{title}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span><strong>Written & Medically Reviewed by:</strong> Dr. Gaurav Gupta, DCH, DNB (Pediatrics), CTH® (ISTM)</span>
            <span><strong>Punjab Medical Council Reg No:</strong> {DOCTOR_REG_NO}</span>
            <span><strong>Last Clinical Review:</strong> {reviewed}</span>
          </div>
        </header>
        <div className="article-body space-y-5 text-base leading-relaxed text-slate-700 break-words">{children}</div>
      </article>

      <BookingSection />
    </div>
  );
}

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return <h2 id={id} className="text-xl sm:text-2xl font-bold text-slate-900 pt-4 scroll-mt-24">{children}</h2>;
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="text-teal-700 underline underline-offset-2 hover:text-teal-900">{children}</Link>;
}

export function BookButton() {
  return (
    <p className="pt-2">
      <Link to="/#booking" className="inline-block px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition-colors">
        Book a travel health consultation
      </Link>
    </p>
  );
}

export function Disclaimer({ children }: { children: ReactNode }) {
  return <p className="text-sm italic text-slate-500 border-t border-slate-200 pt-5 mt-8">{children}</p>;
}
