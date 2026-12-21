import { ArticleLayout, H2, Bullets, TextLink } from "../components/ArticleLayout";

export function AdultsOver50VaccinesPage() {
  return (
    <ArticleLayout
      crumb="Adult Vaccine Check-In After 50"
      title="Why Adults Over 50 Need a Vaccine Check-In (And Where to Start)"
      reviewed="December 2026"
    >
      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
        <img
          src="/images/adult-vaccine-over-50.jpg"
          alt="Older Indian couple in a preventive-care consultation with Dr. Gaurav Gupta at TravelSafe Clinic"
          className="w-full h-auto object-cover"
          loading="eager"
        />
      </figure>

      <p>
        Vaccination is often treated as something that ends in childhood. Yet in over two decades of pediatric practice,
        I have seen just as many grandparents fall ill from vaccine-preventable diseases as children—often because
        nobody ever brought up adult immunization with them.
      </p>

      <p>
        That experience is what led me to focus on <strong>lifecycle immunization</strong>—protecting health from birth
        through old age—and to write{" "}
        <em>Invisible Shield: A Doctor&apos;s Guide to Four Life-Saving Vaccines After 50</em>.
      </p>

      <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-slate-800">
        <strong>Featured Interview:</strong> This article is a companion to my recent interview on Featured News,{" "}
        <a
          href="https://news.featured.com/adults-over-50-need-vaccine-discussions-says-dr-gaurav-gupta"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950"
        >
          &ldquo;Interview with Gaurav Gupta, Senior Consultant Pediatrician&rdquo;
        </a>
        .
      </div>

      <H2 id="where-to-start">A Practical Starting Point After Age 50</H2>
      <p>
        When I speak with adults over 50 or their family members, the biggest barrier is rarely reluctance—it is simply
        not knowing where to begin. Here is how we approach it in the clinic:
      </p>

      <Bullets
        items={[
          <>
            <strong>Don&apos;t worry if you&apos;ve lost your records:</strong> Almost no adult has their childhood or
            past vaccination card handy. We start by asking what you remember (even if it was just a tetanus shot) and
            reviewing your current health conditions and medications.
          </>,
          <>
            <strong>Focus on the core four after 50:</strong> Shingles (recombinant zoster), pneumococcal disease,
            annual influenza, and Tdap (tetanus, diphtheria, and pertussis).
          </>,
          <>
            <strong>Time it around life moments:</strong> Planning international travel or preparing to meet a new
            grandchild are two of the best triggers to review your immunization status.
          </>,
        ]}
      />

      <H2 id="next-steps">Read the Full Interview &amp; Plan Your Visit</H2>
      <p>
        You can read the full Q&amp;A on{" "}
        <a
          href="https://news.featured.com/adults-over-50-need-vaccine-discussions-says-dr-gaurav-gupta"
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-700 underline underline-offset-2 hover:text-teal-900"
        >
          Featured News
        </a>
        , or explore our detailed clinical guide on{" "}
        <TextLink to="/shingrix-adult-vaccines">adult vaccines in Mohali (Shingrix, PCV20, Tdap &amp; HPV)</TextLink>.
      </p>
      <p>
        If you or a family member over 50 would like to review your vaccination status—whether for everyday protection
        or upcoming travel—book a consultation with us at TravelSafe Clinic below.
      </p>
    </ArticleLayout>
  );
}
