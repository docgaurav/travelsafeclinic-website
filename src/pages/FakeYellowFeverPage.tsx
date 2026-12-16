import { Link } from "react-router-dom";
import { ShieldAlert, ArrowRight, BookOpen } from "lucide-react";
import { DOCTOR_REG_NO } from "../components/Navbar";

export function FakeYellowFeverPage() {
  return (
    <div className="min-h-screen theme-light">
      {/* Breadcrumb Navigation */}
      <div className="bg-[#0a1222] border-b border-white/5 py-3 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-center gap-2 text-xs text-slate-400">
          <Link to="/" className="hover:text-emerald-400">
            Home
          </Link>
          <span>/</span>
          <span className="text-emerald-400 font-medium">
            Fake Yellow Fever Certificates
          </span>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        {/* Header Block */}
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-700 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5 text-yellow-600" />
            <span>Travel Health Advisory</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Fake Yellow Fever Certificates: Why a Bought Card Leaves You Unprotected
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1 border-b border-slate-200 pb-4">
            <span>
              <strong>Author:</strong> Dr. Gaurav Gupta, DNB (Pediatrics)
            </span>
            <span>•</span>
            <span>
              <strong>Punjab Medical Council Reg No:</strong> {DOCTOR_REG_NO}
            </span>
          </div>
        </header>

        {/* Featured Image */}
        <figure className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <img
            src="/images/fake-yellow-fever-certificates.jpg"
            alt="A yellow vaccination booklet beside a passport and stethoscope on a clinic desk"
            className="w-full h-auto max-h-[420px] object-cover"
          />
        </figure>

        {/* Intro */}
        <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
          Every so often a traveller asks whether they can get the yellow fever card without the injection. The honest answer is no. A card without the vaccine protects you from nothing, and it can land you in more trouble than having no card at all.
        </p>

        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            What happened in Uganda in 2016
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            In 2016, large yellow fever outbreaks in Angola and the Democratic Republic of Congo led Uganda to start checking certificates for travellers leaving and entering the country. Ugandan news reports that October described health officials at Entebbe airport finding forged yellow fever cards at check-in. A clinic manager at the airport told reporters that staff were seeing between 20 and 50 forged cards a day.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            Still happening in 2025 and 2026
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            In August 2026, a Telegraph investigation in Malawi found health officials at the Lilongwe and Blantyre airports selling yellow fever certificates to travellers who had never been vaccinated, for about US$21 each. The certificates carried an official Ministry of Health stamp. A spokesman for the WHO Regional Office for Africa told the paper that fraudulent certificates undermine a cornerstone of the International Health Regulations. In October 2025, an investigation by Daily Maverick reported border officials at the Kasindi crossing between Congo and Uganda selling fraudulent yellow fever documents for bribes.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            The clearest measurement of the problem comes from a peer-reviewed study in Sudan. Researchers checked the certificates of 400 travellers leaving Khartoum airport in late 2021 and found that 63% were counterfeit, even though 88% of the travellers said they had been vaccinated. The study was published in December 2022.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Why a fake card is dangerous
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            <strong className="text-slate-900">You are not protected.</strong> Yellow fever spreads through mosquito bites. Severe illness can cause jaundice, bleeding and organ failure, and there is no medicine that cures the infection itself. One dose of the vaccine protects most people for life.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            <strong className="text-slate-900">You can be stopped at the border.</strong> The yellow fever certificate is an official document under the World Health Organization&apos;s International Health Regulations. A forged or doubtful certificate can mean being refused boarding, being vaccinated on the spot, being quarantined or facing legal action, depending on the country.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            <strong className="text-slate-900">Coming back to India matters too.</strong> Travellers who arrive in India from a country with a risk of yellow fever, without a valid certificate, can be quarantined until the certificate becomes valid or for up to six days.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            How to get a genuine certificate in India
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            In India, the yellow fever vaccine and the international certificate are given only at centres designated by the Government of India. In Punjab, the Ministry of Health lists AIMS-Civil Hospital Mohali and AIIMS Bathinda. See our page on{" "}
            <Link
              to="/yellow-fever-card-punjab/"
              className="text-teal-700 hover:text-teal-800 font-semibold underline underline-offset-2"
            >
              getting a yellow fever card in Punjab
            </Link>{" "}
            for details.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            Plan to be vaccinated at least 10 days before you travel, because the certificate becomes valid 10 days after the dose. Since July 2016, the certificate is valid for life.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            If you have a medical reason not to take the vaccine, ask the doctor at the designated centre about an exemption letter. Do not travel on a card for a dose you never received.
          </p>
        </section>

        {/* Section 5 */}
        <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            How TravelSafe Clinic can help
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            TravelSafe Clinic does not give the yellow fever vaccine or issue government certificates. We review your itinerary, tell you whether you need yellow fever vaccination for your route, plan your other travel vaccines and medicines, and point you to the nearest designated centre.
          </p>
          <div className="pt-2">
            <Link
              to="/#booking"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-base transition-colors shadow-sm"
            >
              <span>Book a travel health consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Sources */}
        <section className="space-y-3 pt-4 border-t border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-700" />
            <span>Sources</span>
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-base text-slate-700 leading-relaxed">
            <li>
              Mhango H. Officials selling yellow fever certificates to unvaccinated travellers. The Telegraph, 21 August 2026.
            </li>
            <li>
              Kyaswekera J. Corruption at Congo-Uganda border as health officials sell fraudulent yellow fever documents. Daily Maverick, 15 October 2025.
            </li>
            <li>
              Abdalla RO and colleagues. The global health challenge of counterfeit vaccination certificates: the case of yellow fever vaccination among travelers departing from Khartoum International Airport in Sudan. Public Health Challenges, 2022;1(4):e45.
            </li>
            <li>
              Ministry of Health and Family Welfare, Government of India. Yellow Fever Vaccination, IHR Points of Entry.
            </li>
            <li>
              Ugandan news reports on forged yellow fever cards at Entebbe airport, October 2016.
            </li>
          </ul>
        </section>

        {/* Disclaimer */}
        <p className="text-sm italic text-slate-500 pt-4 border-t border-slate-200 leading-relaxed">
          This page is general information for travellers and does not replace advice from a doctor who knows your health and your itinerary. Entry rules change, so check the latest requirements for each country on your route before you travel.
        </p>
      </article>
    </div>
  );
}
