import { ArticleLayout, H2, Bullets, TextLink } from "../components/ArticleLayout";

export function MersTravelHealthPage() {
  return (
    <ArticleLayout
      crumb="MERS & Holiday Travel Checklist"
      title="MERS in China & Holiday Travel: What Indian Families Going Abroad Need to Know"
      reviewed="December 2026"
    >
      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
        <img
          src="/images/mers-holiday-travel-travelsafe.jpg"
          alt="Travel-medicine physician consulting calmly with an Indian family preparing for international winter travel"
          className="w-full h-auto object-cover"
          loading="eager"
        />
      </figure>

      <p>
        Recent news reports of three MERS-CoV cases (including one death) in Urumqi, northwestern China, have understandably
        prompted questions from Indian families preparing for winter holidays, business trips, or student travel abroad.
      </p>

      <p>
        First, take a breath: according to the World Health Organization, global risk remains moderate with{" "}
        <strong>no sustained community spread and no travel restrictions</strong>. All 367 traced contacts tested negative.
        Still, headlines like these are a helpful reminder to plan your family&apos;s travel health basics calmly before departure.
      </p>

      <H2 id="is-there-a-vaccine">Is There a MERS Vaccine?</H2>
      <p>
        There is currently <strong>no licensed vaccine</strong> specifically for MERS-CoV. That makes everyday preventive
        habits—and staying current on vaccines that <em>are</em> available—your strongest protection on any international trip.
      </p>

      <H2 id="pre-travel-checklist">A Calm Pre-Travel Checklist for Indian Families</H2>
      <Bullets
        items={[
          <>
            <strong>Update seasonal influenza shots:</strong> Annual flu vaccination protects against common winter respiratory
            illnesses abroad and helps prevent look-alike fevers that can trigger unnecessary clinic visits or delays during travel.
          </>,
          <>
            <strong>Check destination-specific vaccines:</strong> Depending on where you are flying—whether for{" "}
            <TextLink to="/hajj-umrah-vaccines">Middle East travel / Umrah</TextLink>,{" "}
            <TextLink to="/yellow-fever-card-punjab">Africa or South America (yellow fever)</TextLink>, or{" "}
            <TextLink to="/university-immunization-form">university clearance abroad</TextLink>—review timing at least 2–4 weeks
            before departure.
          </>,
          <>
            <strong>Practice smart hygiene on the move:</strong> Wash or sanitise hands frequently, avoid close contact with
            anyone actively coughing, and carry a small pack of well-fitting masks for crowded airports or clinics.
          </>,
          <>
            <strong>Avoid camel exposure in risk regions:</strong> When travelling to areas where MERS circulates, skip camel
            farms, avoid close contact with camels, and do not drink raw or unpasteurised camel milk or eat undercooked camel meat.
          </>,
          <>
            <strong>Pack a simple family travel kit:</strong> Include thermometer, oral rehydration salts (ORS), routine
            prescription medicines with a doctor&apos;s note, and copies of your immunisation records.
          </>,
        ]}
      />

      <H2 id="after-you-return">What to Watch After Returning Home</H2>
      <p>
        If anyone in your family develops a <strong>fever, cough, or shortness of breath within 14 days</strong> of returning
        from international travel, seek prompt medical evaluation and always tell your doctor where you travelled. Sharing
        travel history early helps clinicians choose the right tests and care quickly.
      </p>

      <p>
        For personalised pre-travel vaccine advice before your next international flight, book a consultation at{" "}
        <strong>TravelSafe Clinic (inside Charak Clinics), SCF 30, Phase 3B2, Mohali</strong> (0172-5092585 / +91 80107 77722).
      </p>
    </ArticleLayout>
  );
}
