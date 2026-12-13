import LegalPage from "../components/legal/LegalPage";

export const metadata = { title: "Safety | NOT ALONE" };

export default function SafetyPage() {
  return (
    <LegalPage title="Safety">
      <p>
        This website introduces NOT ALONE. The chat, accounts and community live in the NOT ALONE app, which is a separate site.
        The two games on the home page, chess and Tic Tac Toe, run in your browser and are playable here.
      </p>
      <p>
        NOT ALONE companions are AI, not people. They can be warm and they can be wrong. They are not a doctor, therapist or
        emergency service, so please don&apos;t rely on them for urgent support or safety decisions.
      </p>
      <p>
        If you are in immediate danger or need urgent mental-health support, contact local emergency services or a crisis line, or
        a qualified professional.
      </p>
      <p>Please don&apos;t share passwords, ID numbers or other sensitive details in any chat.</p>
    </LegalPage>
  );
}
