import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { UniversityFormsPage } from "./pages/UniversityFormsPage";
import { YellowFeverPage } from "./pages/YellowFeverPage";
import { FakeYellowFeverPage } from "./pages/FakeYellowFeverPage";
import { StudentExchangePage } from "./pages/StudentExchangePage";
import { StudyAbroad2027Page } from "./pages/StudyAbroad2027Page";
import { AltitudeExpeditionPage } from "./pages/AltitudeExpeditionPage";
import { HajjUmrahPage } from "./pages/HajjUmrahPage";
import { AdultVaccinesPage } from "./pages/AdultVaccinesPage";
import { AdultsOver50VaccinesPage } from "./pages/AdultsOver50VaccinesPage";
import { MersTravelHealthPage } from "./pages/MersTravelHealthPage";
import { AboutDoctorPage } from "./pages/AboutDoctorPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { RouteSeo } from "./components/RouteSeo";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-32 text-center">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-4 text-slate-600">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="inline-block mt-8 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition-colors">
        Back to home
      </Link>
    </section>
  );
}

export function AppShell() {
  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-800 font-sans selection:bg-teal-500 selection:text-white flex flex-col justify-between">
      <ScrollToTop />
      <RouteSeo />
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/university-immunization-form" element={<UniversityFormsPage />} />
          <Route path="/yellow-fever-card-punjab" element={<YellowFeverPage />} />
          <Route path="/fake-yellow-fever-certificates" element={<FakeYellowFeverPage />} />
          <Route path="/student-exchange-health-checklist" element={<StudentExchangePage />} />
          <Route path="/study-abroad-2027-health-paperwork-timeline" element={<StudyAbroad2027Page />} />
          <Route path="/ladakh-ebc-altitude" element={<AltitudeExpeditionPage />} />
          <Route path="/hajj-umrah-vaccines" element={<HajjUmrahPage />} />
          <Route path="/shingrix-adult-vaccines" element={<AdultVaccinesPage />} />
          <Route path="/adults-over-50-vaccine-check-in" element={<AdultsOver50VaccinesPage />} />
          <Route path="/mers-china-holiday-travel-health-checklist" element={<MersTravelHealthPage />} />
          <Route path="/about-dr-gupta" element={<AboutDoctorPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
