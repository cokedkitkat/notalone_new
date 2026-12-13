import LegalPage from "../components/legal/LegalPage";

export const metadata = { title: "Terms of use | NOT ALONE" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" intro="Effective date: November 10, 2026">
      <p>NOT ALONE is an informational product preview. It is provided as-is and may change or be removed at any time.</p>
      <p>
        The preview does not provide professional medical, mental-health, legal, financial, or emergency services. Do not rely on it
        for urgent support or safety decisions. In an emergency, contact local emergency services or a qualified professional.
      </p>
      <p>
        Features described on this site are concepts unless and until they are released with their own applicable terms and notices.
      </p>
    </LegalPage>
  );
}
