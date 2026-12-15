import { ArticleLayout, H2, TextLink, BookButton, Disclaimer } from "../components/ArticleLayout";

export function FakeYellowFeverPage() {
  return (
    <ArticleLayout
      crumb="Fake Yellow Fever Certificates"
      title="Fake Yellow Fever Certificates: Why a Bought Card Leaves You Unprotected"
      reviewed="December 2026"
    >
      <p>
        Every so often a traveller asks whether they can get the yellow fever card without the injection. The honest
        answer is no. A card without the vaccine protects you from nothing, and it can land you in more trouble than
        having no card at all.
      </p>

      <H2 id="uganda-2016">What happened in Uganda in 2016</H2>
      <p>
        In 2016, large yellow fever outbreaks in Angola and the Democratic Republic of Congo led Uganda to start
        checking certificates for travellers leaving and entering the country. Ugandan news reports that October
        described health officials at Entebbe airport finding forged yellow fever cards at check-in. A clinic manager
        at the airport told reporters that staff were seeing between 20 and 50 forged cards a day.
      </p>

      <H2 id="still-a-problem">Still happening in 2025 and 2026</H2>
      <p>
        In August 2026, a Telegraph investigation in Malawi found health officials at the Lilongwe and Blantyre
        airports selling yellow fever certificates to travellers who had never been vaccinated, for about US$21 each.
        The certificates carried an official Ministry of Health stamp. A spokesman for the WHO Regional Office for Africa
        told the paper that fraudulent certificates undermine a cornerstone of the International Health Regulations. In
        October 2025, an investigation by Daily Maverick reported border officials at the Kasindi crossing between Congo
        and Uganda selling fraudulent yellow fever documents for bribes.
      </p>
      <p>
        The clearest measurement of the problem comes from a peer-reviewed study in Sudan. Researchers checked the
        certificates of 400 travellers leaving Khartoum airport in late 2021 and found that 63% were counterfeit, even
        though 88% of the travellers said they had been vaccinated. The study was published in December 2022.
      </p>

      <H2 id="why-dangerous">Why a fake card is dangerous</H2>
      <p>
        <strong>You are not protected.</strong> Yellow fever spreads through mosquito bites. Severe illness can cause
        jaundice, bleeding and organ failure, and there is no medicine that cures the infection itself. One dose of the
        vaccine protects most people for life.
      </p>
      <p>
        <strong>You can be stopped at the border.</strong> The yellow fever certificate is an official document under
        the World Health Organization's International Health Regulations. A forged or doubtful certificate can mean
        being refused boarding, being vaccinated on the spot, being quarantined or facing legal action, depending on
        the country.
      </p>
      <p>
        <strong>Coming back to India matters too.</strong> Travellers who arrive in India from a country with a risk of
        yellow fever, without a valid certificate, can be quarantined until the certificate becomes valid or for up to
        six days.
      </p>

      <H2 id="genuine-certificate">How to get a genuine certificate in India</H2>
      <p>
        In India, the yellow fever vaccine and the international certificate are given only at centres designated by
        the Government of India. In Punjab, the Ministry of Health lists AIMS-Civil Hospital Mohali and AIIMS Bathinda.
        See our page on <TextLink to="/yellow-fever-card-punjab">getting a yellow fever card in Punjab</TextLink> for
        details.
      </p>
      <p>
        Plan to be vaccinated at least 10 days before you travel, because the certificate becomes valid 10 days after
        the dose. Since July 2016, the certificate is valid for life.
      </p>
      <p>
        If you have a medical reason not to take the vaccine, ask the doctor at the designated centre about an
        exemption letter. Do not travel on a card for a dose you never received.
      </p>

      <H2 id="how-we-help">How TravelSafe Clinic can help</H2>
      <p>
        TravelSafe Clinic does not give the yellow fever vaccine or issue government certificates. We review your
        itinerary, tell you whether you need yellow fever vaccination for your route, plan your other travel vaccines
        and medicines, and point you to the nearest designated centre.
      </p>
      <BookButton />

      <H2 id="sources">Sources</H2>
      <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600">
        <li>Mhango H. Officials selling yellow fever certificates to unvaccinated travellers. The Telegraph, 21 August 2026.</li>
        <li>Kyaswekera J. Corruption at Congo-Uganda border as health officials sell fraudulent yellow fever documents. Daily Maverick, 15 October 2025.</li>
        <li>Abdalla RO and colleagues. The global health challenge of counterfeit vaccination certificates: the case of yellow fever vaccination among travelers departing from Khartoum International Airport in Sudan. Public Health Challenges, 2022;1(4):e45.</li>
        <li>Ministry of Health and Family Welfare, Government of India. Yellow Fever Vaccination, IHR Points of Entry.</li>
        <li>Ugandan news reports on forged yellow fever cards at Entebbe airport, October 2016.</li>
      </ul>

      <Disclaimer>
        This page is general information for travellers and does not replace advice from a doctor who knows your
        health and your itinerary. Entry rules change, so check the latest requirements for each country on your route
        before you travel.
      </Disclaimer>
    </ArticleLayout>
  );
}
