import { ArticleLayout, H2, Bullets, TextLink, Disclaimer } from "../components/ArticleLayout";

export function StudyAbroad2027Page() {
  return (
    <ArticleLayout
      crumb="Study Abroad 2027: Health Paperwork Timeline"
      title="Studying Abroad in 2027: A Health Paperwork Timeline"
      reviewed="December 2026"
    >
      <p>
        Most students plan the visa, the fees and the flight months ahead. The health paperwork usually gets done in
        the last fortnight. That is when a missing MMR record or an expired TB certificate becomes a problem.
      </p>
      <p>
        Here is the order I&apos;d do it in. Some vaccines need two doses at least four weeks apart, so the calendar
        matters more than the cost.
      </p>

      <H2 id="four-to-six-months">4 to 6 months before you fly</H2>
      <Bullets
        items={[
          <>
            <strong>Find the childhood vaccine card.</strong> Photograph every page. If it&apos;s lost, we can check
            immunity with a blood test instead of repeating every shot.
          </>,
          <>
            <strong>Download the university&apos;s health form.</strong> US universities usually ask for a signed
            immunisation form and a TB blood test. See our{" "}
            <TextLink to="/university-immunization-form">university immunization form guide</TextLink> for what each
            section means.
          </>,
          <>
            <strong>UK visa:</strong> if you&apos;re going for 6 months or more and have lived in India for the last 6
            months, you need a TB test at a UK-approved clinic. The certificate is valid for 6 months from the date of
            the X-ray, so don&apos;t do it too early.
          </>,
          <>
            <strong>Canada:</strong> India is on Canada&apos;s list, so a stay of more than 6 months means an
            immigration medical exam with an approved panel physician. Your own doctor can&apos;t do it. Results are
            valid for 12 months.
          </>,
        ]}
      />

      <H2 id="two-to-three-months">2 to 3 months before</H2>
      <Bullets
        items={[
          <>
            <strong>Start any two-dose catch-up now.</strong> MMR and chickenpox both need two doses at least four weeks
            apart if you missed them.
          </>,
          <>
            <strong>Meningitis vaccine.</strong> Many US universities ask for a MenACWY dose given at 16 or later, and
            some want it within the last five years. In the UK it&apos;s free on the NHS up to your 25th birthday if you
            missed it, and the NHS is running a one-off MenB catch-up for first-year students in 2026/27, international
            students included. If you start in January, ask the GP whether you qualify. Getting MenACWY before you fly
            saves you chasing a GP appointment in your first week.
          </>,
          <>
            <strong>Book the TB blood test</strong> if your US university asks for one.
          </>,
        ]}
      />

      <H2 id="four-to-six-weeks">4 to 6 weeks before</H2>
      <Bullets
        items={[
          <>
            <strong>Get the form signed and stamped</strong>, with the doctor&apos;s registration number. Forms without
            it come back.
          </>,
          <>
            <strong>Scan everything</strong> into one PDF and keep it on your phone and in your email.
          </>,
          <>
            <strong>Pack a small medicine kit.</strong> Our{" "}
            <TextLink to="/student-exchange-health-checklist">student exchange health checklist</TextLink> has the list.
          </>,
        ]}
      />

      <H2 id="january-intake">Flying in January? You&apos;re short on time</H2>
      <p>
        You can still do a lot in three or four weeks: the TB test, a first dose of anything missing, and the signed
        form with a note of when the second dose is due. Many forms have a line for a vaccine series that is still in
        progress, so check yours. Don&apos;t skip the first dose because you can&apos;t finish the series before you
        fly.
      </p>
      <p>If you&apos;d like us to look at your forms, send them on WhatsApp and we&apos;ll tell you what&apos;s missing.</p>

      <H2 id="sources">Sources</H2>
      <Bullets
        items={[
          <>
            UK Government.{" "}
            <a href="https://www.gov.uk/tb-test-visa/india" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline underline-offset-2">
              Tuberculosis tests for visa applicants: India
            </a>
            .
          </>,
          <>
            Immigration, Refugees and Citizenship Canada.{" "}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/medical-exams/requirements-temporary-residents.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline underline-offset-2"
            >
              Medical exams for visitors, students and workers
            </a>
            .
          </>,
          <>
            UK Department for Education.{" "}
            <a
              href="https://educationhub.blog.gov.uk/2026/02/vaccines-for-students-how-to-get-up-to-date"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline underline-offset-2"
            >
              Vaccines for students: how to get up to date
            </a>
            , 20 February 2026.
          </>,
          <>American College Health Association. Immunization Recommendations for College Students.</>,
        ]}
      />

      <Disclaimer>
        This page is general information for students and families and does not replace advice from a doctor who knows
        your health. University and visa requirements change, so check your own university&apos;s form and the latest
        visa rules before you book anything.
      </Disclaimer>
    </ArticleLayout>
  );
}
