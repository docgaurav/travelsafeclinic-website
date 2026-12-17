import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Phone, MessageCircle, MapPin,
  Menu, X, ShieldAlert, GraduationCap, Mountain, BookOpen, User, Compass
} from "lucide-react";

export const CLINIC_WHATSAPP = "919653010203";
export const CLINIC_PHONE = "+918010777722";
export const CLINIC_EMAIL = "hello@travelsafeclinic.in";
export const VIDEO_CONSULT_FEE = "Teleconsultation Available";
export const DOCTOR_REG_NO = "PMC 39465";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname.length > 1 ? location.pathname.replace(/\/+$/, "") : location.pathname;
  const hasBookingSection = !["/about-dr-gupta", "/privacy-policy"].includes(currentPath);

  const navLinks = [
    { to: "/university-immunization-form", label: "Students Abroad", icon: GraduationCap },
    { to: "/yellow-fever-card-punjab", label: "Yellow Fever Punjab", icon: ShieldAlert },
    { to: "/shingrix-adult-vaccines", label: "Adult Vaccines & Book", icon: BookOpen },
    { to: "/ladakh-ebc-altitude", label: "High Altitude", icon: Mountain },
    { to: "/hajj-umrah-vaccines", label: "Hajj & Umrah", icon: Compass },
    { to: "/about-dr-gupta", label: "About Dr. Gupta", icon: User },
  ];

  const sendWhatsApp = () => {
    const text = `Hello TravelSafe Clinic team, I would like to inquire about a teleconsultation / clinic appointment with Dr. Gaurav Gupta. Please share available appointment slots.`;
    window.open(`https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <>
      {/* Top Clinical Credentials & Contact Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="font-medium text-[11px] sm:text-xs text-slate-200">
              Dr. Gaurav Gupta, DCH, DNB, CTH® (ISTM) • Punjab Medical Council Reg: <strong className="text-emerald-400">{DOCTOR_REG_NO}</strong> • <strong className="text-amber-300">Teleconsultation available</strong>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 text-slate-300 text-xs">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-teal-400" /> Charak Clinics, Phase 3B2, Mohali
            </span>
            <a href={`tel:${CLINIC_PHONE}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-teal-400" /> Reception: {CLINIC_PHONE}
            </a>
          </div>
        </div>
      </div>

      {/* Main Clean Light Navigation */}
      <header className="border-b border-amber-200/50 bg-[#fdfbf7]/95 backdrop-blur-md sticky top-8 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/images/dr-gaurav-gupta-mark.svg"
              alt="Dr. Gaurav Gupta emblem"
              className="w-10 h-10 rounded-lg border border-amber-200/60 shadow-2xs"
            />
            <div>
              <div className="font-bold text-lg text-slate-900 tracking-tight flex items-center gap-1.5">
                TravelSafe <span className="text-teal-800 font-semibold text-[10px] tracking-wider px-1.5 py-0.5 rounded border border-teal-200 bg-teal-50">CLINIC</span>
              </div>
              <div className="text-[11px] text-slate-500">By Dr. Gaurav Gupta • Charak Clinics, Mohali</div>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden xl:flex items-center gap-6 text-xs font-semibold text-slate-600">
            {navLinks.map((link) => {
              const active = currentPath === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`transition-colors py-1 ${
                    active ? "text-teal-700 border-b-2 border-teal-600" : "hover:text-teal-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a href="/media-kit.html" className="transition-colors py-1 hover:text-teal-700">
              Media Kit
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={sendWhatsApp}
              className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp</span>
            </button>

            {hasBookingSection ? (
              <a
                href="#booking"
                className="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs border border-slate-200 transition-colors"
              >
                Book Consultation
              </a>
            ) : (
              <Link
                to="/#booking"
                className="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs border border-slate-200 transition-colors"
              >
                Book Consultation
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 text-xs font-semibold"
                >
                  <Icon className="w-4 h-4 text-teal-600" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <div className="text-[11px] text-slate-500">
                Reception Desk: <a href={`tel:${CLINIC_PHONE}`} className="text-slate-900 font-semibold">{CLINIC_PHONE}</a>
              </div>
              <div className="text-[11px] text-slate-500">
                Staff WhatsApp: <a href={`https://wa.me/${CLINIC_WHATSAPP}`} className="text-emerald-700 font-semibold">+{CLINIC_WHATSAPP}</a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
