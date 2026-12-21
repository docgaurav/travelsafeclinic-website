import { Link } from "react-router-dom";
import { Globe2, ShieldCheck, MapPin, Phone, MessageCircle, Mail, ExternalLink } from "lucide-react";
import { CLINIC_PHONE, CLINIC_WHATSAPP, CLINIC_EMAIL, DOCTOR_REG_NO } from "./Navbar";

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-12 text-slate-300 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Column 1: Medical Authority & NAP */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Globe2 className="w-5 h-5 text-teal-400" />
            <span>TravelSafe Clinic</span>
          </div>

          <p className="text-slate-300 leading-relaxed text-sm">
            A dedicated travel health, university immunization clearance, and adult vaccination clinic led by <strong className="text-white">Dr. Gaurav Gupta</strong>, DCH, DNB (Pediatrics), CTH® (ISTM). Operating at Charak Clinics, Mohali.
          </p>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1 text-xs sm:text-sm">
            <div className="text-white font-semibold flex items-center gap-1.5 pb-1 border-b border-slate-700">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Physician Regulatory Disclosure</span>
            </div>
            <div>Doctor: <strong className="text-slate-100">Dr. Gaurav Gupta, DCH, DNB</strong></div>
            <div>Council: <strong className="text-slate-100">Punjab Medical Council (PMC)</strong></div>
            <div>Registration No: <strong className="text-emerald-400">{DOCTOR_REG_NO}</strong></div>
            <div>Certifications: <strong className="text-slate-100">CTH® (ISTM) • Member, Indian Academy of Pediatrics (IAP)</strong></div>
          </div>
        </div>

        {/* Column 2: Clinical Services */}
        <div className="md:col-span-3 space-y-3">
          <div className="font-bold text-white text-sm uppercase tracking-wider">Clinical Services</div>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li>
              <Link to="/university-immunization-form" className="hover:text-teal-300 transition-colors">
                University Immunization Forms (USA/Canada/UK)
              </Link>
            </li>
            <li>
              <Link to="/yellow-fever-card-punjab" className="hover:text-teal-300 transition-colors">
                Yellow Fever Guidance (Punjab Centres)
              </Link>
            </li>
            <li>
              <Link to="/fake-yellow-fever-certificates" className="hover:text-teal-300 transition-colors">
                Fake Yellow Fever Certificates: Risks for Travellers
              </Link>
            </li>
            <li>
              <Link to="/student-exchange-health-checklist" className="hover:text-teal-300 transition-colors">
                Student Exchange Health Checklist
              </Link>
            </li>
            <li>
              <Link to="/study-abroad-2027-health-paperwork-timeline" className="hover:text-teal-300 transition-colors">
                Study Abroad 2027: Health Paperwork Timeline
              </Link>
            </li>
            <li>
              <Link to="/shingrix-adult-vaccines" className="hover:text-teal-300 transition-colors">
                Adult Vaccines & The Invisible Shield Book
              </Link>
            </li>
            <li>
              <Link to="/ladakh-ebc-altitude" className="hover:text-teal-300 transition-colors">
                High Altitude & Trekking Medicine (Diamox)
              </Link>
            </li>
            <li>
              <Link to="/hajj-umrah-vaccines" className="hover:text-teal-300 transition-colors">
                Hajj & Umrah Meningococcal ACWY
              </Link>
            </li>
            <li>
              <Link to="/about-dr-gupta" className="hover:text-teal-300 transition-colors">
                About Dr. Gaurav Gupta, DCH, DNB, CTH®
              </Link>
            </li>
            <li>
              <a
                href="https://drgauravgupta.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-300 transition-colors"
              >
                More about Dr Gaurav Gupta: drgauravgupta.org
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact & Facility Details */}
        <div className="md:col-span-3 space-y-3">
          <div className="font-bold text-white text-sm uppercase tracking-wider">Clinic & Scheduling</div>
          <div className="space-y-2.5 text-sm text-slate-300">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>Charak Clinics, SCF 30, Ground Floor, Phase 3B-2, Sector 60, SAS Nagar (Mohali), Punjab 160059</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Reception Desk: <strong className="text-white">{CLINIC_PHONE}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Staff WhatsApp: <strong className="text-emerald-400">+{CLINIC_WHATSAPP}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Inquiries: <strong className="text-slate-200">{CLINIC_EMAIL}</strong></span>
            </div>
          </div>
        </div>

        {/* Column 4: Primary Evidence & Trust */}
        <div className="md:col-span-2 space-y-3">
          <div className="font-bold text-white text-sm uppercase tracking-wider">Clinical Guidance</div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
            <li>• WHO International Travel & Health</li>
            <li>• CDC Yellow Book (Travel Medicine)</li>
            <li>• ACHA Student Immunization Rules</li>
            <li>• ACVIP / IAP Adult Vaccination</li>
            <li>• Wilderness Medical Society (WMS)</li>
          </ul>

          <div className="pt-2">
            <Link 
              to="/privacy-policy" 
              className="text-xs sm:text-sm text-teal-400 hover:text-teal-300 underline"
            >
              Privacy Policy & DPDP Notice
            </Link>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 mt-10 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-slate-400 gap-4">
        <div>
          © {new Date().getFullYear()} TravelSafe Clinic. All rights reserved. Registered under Punjab Medical Council Reg. No. {DOCTOR_REG_NO}.
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <Link to="/privacy-policy" className="hover:text-slate-200">Privacy Policy</Link>
          <span>•</span>
          <a href="https://ihpoe.mohfw.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-200 flex items-center gap-1">
            <span>MoHFW Yellow Fever Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
