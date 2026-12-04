import { useState } from "react";
import { MessageCircle, ShieldCheck, Clock } from "lucide-react";
import { CLINIC_WHATSAPP, CLINIC_PHONE } from "./Navbar";

export function BookingSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Grandparents / Senior Visiting Family Abroad");
  const [travelDate, setTravelDate] = useState("");

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hello TravelSafe Clinic team, I would like to inquire about a teleconsultation / clinic appointment with Dr. Gaurav Gupta.\n- Name: ${name || "Traveler"}\n- Phone: ${phone || "Provided on WhatsApp"}\n- Category: ${category}\n- Planned Travel Date / Deadline: ${travelDate || "Upcoming"}\n\nPlease share available consultation slots.`;
    window.open(`https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="booking" className="py-20 md:py-28 bg-[#fbf8f3] border-t border-amber-200/50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
          
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-teal-800 tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4 text-teal-700" />
              <span>Direct Physician Scheduling</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Schedule Your Travel Health Consultation
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
              Book a dedicated Teleconsultation or visit in-person at Charak Clinics, Phase 3B2, Mohali.
            </p>
          </div>

          <form onSubmit={handleWhatsAppBooking} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-name" className="text-sm font-semibold text-slate-800 block mb-1.5">Your Full Name</label>
                <input 
                  id="booking-name"
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Gurpreet Singh / Priya Sharma"
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:border-teal-600 focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label htmlFor="booking-phone" className="text-sm font-semibold text-slate-800 block mb-1.5">WhatsApp / Phone Number</label>
                <input 
                  id="booking-phone"
                  type="tel" 
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 98723 00000"
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:border-teal-600 focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label htmlFor="booking-category" className="text-sm font-semibold text-slate-800 block mb-1.5">Your Primary Need</label>
                <select
                  id="booking-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:border-teal-600 focus:bg-white transition-colors"
                >
                  <option>Grandparents / Senior Visiting Family Abroad (USA/Canada/UK)</option>
                  <option>Student University Immunization Forms & TB IGRA (USA/Canada/UK)</option>
                  <option>Holiday, Safari (Kenya/Tanzania) & Yellow Fever Guidance</option>
                  <option>Saudi Arabia Hajj & Umrah Meningococcal ACWY</option>
                  <option>High Altitude & Trekking Medicine (Ladakh / EBC Diamox)</option>
                  <option>Adult Vaccines (Shingrix Shingles / Prevnar 20 / Boostrix)</option>
                </select>
              </div>

              <div>
                <label htmlFor="booking-date" className="text-sm font-semibold text-slate-800 block mb-1.5">Planned Departure Date / Form Deadline</label>
                <input 
                  id="booking-date"
                  type="date" 
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:border-teal-600 focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Reassuring 1-line Privacy & Medical Ethics Note */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex items-center gap-2.5 text-sm text-slate-700">
              <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" />
              <span>
                <strong>Confidential & Protected:</strong> Your medical details are handled in strict compliance with medical confidentiality ethics and the Digital Personal Data Protection (DPDP) Act.
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Confirm & Inquire on WhatsApp</span>
            </button>
          </form>

          {/* Quick Direct Contacts */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-sm sm:text-base text-slate-700 gap-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-700" />
              <span>In-Clinic Hours: Mon – Sat (10:30 AM – 2:00 PM, 4:30 PM – 7:00 PM)</span>
            </div>
            <div>
              Reception Desk: <a href={`tel:${CLINIC_PHONE}`} className="text-slate-900 font-bold hover:underline">{CLINIC_PHONE}</a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
