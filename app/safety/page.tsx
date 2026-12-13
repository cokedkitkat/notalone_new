import LegalPage from "../components/legal/LegalPage";

export const metadata = { title: "Safety and product status | NOT ALONE" };

export default function SafetyPage() {
  return (
    <LegalPage title="Safety and product status">
      <p>
        NOT ALONE is currently a product preview. The companion profiles and chat screens are illustrative and are not live services.
        The two games on the home page, chess and Tic Tac Toe, run in your browser and are playable.
      </p>
      <p>
        The preview does not currently offer authentication, AI conversations, voice features, community moderation, end-to-end
        encryption, or controls for storing and deleting chat history.
      </p>
      <p>
        Before releasing a product that handles personal or conversation data, we will publish the relevant safety practices,
        moderation approach, privacy notice, and support channels.
      </p>
      <p>
        If you are in immediate danger or need urgent mental-health support, contact local emergency services or a qualified
        professional.
      </p>
    </LegalPage>
  );
}
