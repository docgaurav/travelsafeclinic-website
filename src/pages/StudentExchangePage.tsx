import { ArticleLayout, H2, Bullets, TextLink, BookButton, Disclaimer } from "../components/ArticleLayout";

export function StudentExchangePage() {
  return (
    <ArticleLayout
      crumb="Student Exchange Health Checklist"
      title="Student Exchange Programme: Health Checklist Before You Leave"
      reviewed="December 2026"
    >
      <p>
        An exchange year or semester abroad is exciting, and the last thing a student or parent wants is a health
        problem far from home with no plan. Most of these problems are preventable with a few weeks of preparation.
        This checklist covers what to sort out before departure.
      </p>
      <p>
        <strong>Book a travel health consultation 4 to 6 weeks before you fly.</strong> Some vaccines need more than
        one dose, and forms from host schools or universities can take time.
      </p>

      <H2 id="see-a-travel-health-doctor-early">1. See a travel health doctor early</H2>
      <p>
        Bring your passport details, the host country and city, your travel dates, any trips you plan during the
        exchange, and your vaccination records. The doctor will check which vaccines and documents your destination and
        host programme need, and look at any ongoing health condition you will manage abroad.
      </p>

      <H2 id="vaccines">2. Get your vaccines up to date</H2>
      <Bullets
        items={[
          <><strong>Routine vaccines:</strong> make sure your childhood and adolescent vaccines are complete. Many host schools and universities ask for proof of measles, mumps and rubella (MMR), chickenpox, tetanus-diphtheria-pertussis (Tdap), hepatitis B and meningococcal vaccines.</>,
          <><strong>Destination vaccines:</strong> depending on where you go, these may include typhoid, hepatitis A, Japanese encephalitis or rabies.</>,
          <><strong>Yellow fever:</strong> some countries in Africa and South America require a yellow fever certificate for entry. In India the vaccine and the official certificate are given only at government-designated centres. See our <TextLink to="/yellow-fever-card-punjab">yellow fever guide for Punjab</TextLink>.</>,
          <><strong>Forms:</strong> if your host institution sends an immunization form or asks for a TB test, see our <TextLink to="/university-immunization-form">university immunization form guide</TextLink>, and for when to do what, our <TextLink to="/study-abroad-2027-health-paperwork-timeline">month-by-month health paperwork timeline</TextLink>.</>,
        ]}
      />

      <H2 id="health-insurance-emergency-contacts">3. Health insurance and emergency contacts</H2>
      <p>
        Always have health insurance for the whole time you are abroad. Check that it covers hospital care,
        emergencies and medical evacuation, and carry the policy number and the insurer's 24-hour helpline.
      </p>
      <p>
        Carry the emergency contact details of your local hosts (host family, exchange coordinator or host school) and
        of your family at home. Keep them on your phone and on paper, because phones get lost or run out of charge.
      </p>

      <H2 id="medicines-first-aid">4. Medicines and a small first aid kit</H2>
      <Bullets
        items={[
          "Carry enough of any regular medicine for your whole stay, or a plan for getting more abroad.",
          "Keep medicines in their original packaging, with a copy of the prescription and a doctor's letter for anything important, such as asthma inhalers, insulin or epilepsy medicines.",
          "If you wear glasses or contact lenses, pack a spare pair and your prescription.",
          "A basic first aid kit: plasters, antiseptic, a thermometer, oral rehydration salts, paracetamol, and anything your doctor suggests for your destination.",
        ]}
      />

      <H2 id="staying-well">5. Staying well while you are there</H2>
      <Bullets
        items={[
          "Take care with food and water in places where traveller's diarrhoea is common.",
          "Protect yourself from mosquito bites where mosquito-borne diseases occur.",
          "Avoid touching stray or unfamiliar animals, and seek care the same day after any bite or scratch.",
          "Avoid risky behaviour, including alcohol, drugs, and unsafe road travel. Know the local emergency number.",
          "Tell your host family or coordinator if you feel unwell. Don't wait it out alone.",
        ]}
      />

      <H2 id="documents">6. Documents to carry</H2>
      <p>Keep copies on paper and on your phone, separate from the originals:</p>
      <Bullets
        items={[
          "Passport and visa",
          "Health insurance card and policy details",
          "Flight tickets and itinerary",
          "Vaccination records and any yellow fever certificate",
          "Prescriptions and doctor's letters",
          "Contact details for your host family, exchange coordinator or sponsoring organisation, and your family at home",
        ]}
      />

      <H2 id="book">Book a pre-departure consultation</H2>
      <p>
        TravelSafe Clinic is led by Dr. Gaurav Gupta, DCH, DNB (Pediatrics), CTH® (ISTM), at Charak Clinics, Phase 3B2,
        Mohali. Teleconsultation is available.
      </p>
      <BookButton />

      <Disclaimer>
        This page gives general information for students and families. It does not replace a consultation with a
        doctor who knows your health history and travel plans.
      </Disclaimer>
    </ArticleLayout>
  );
}
