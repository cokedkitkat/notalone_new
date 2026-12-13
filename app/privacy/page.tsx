import LegalPage from "../components/legal/LegalPage";

export const metadata = { title: "Privacy notice | NOT ALONE" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      intro="NOT ALONE is currently a product-preview site. This preview does not provide accounts, chat, voice, or community posting features."
    >
      <h2>What this preview collects</h2>
      <p>
        The site itself is designed as a static preview. Hosting providers may process standard technical data such as IP address,
        browser information, and request logs to operate and secure the service.
      </p>
      <h2>Before a product launch</h2>
      <p>
        We will publish a complete, product-specific privacy notice before collecting account, conversation, or profile data. That
        notice will explain data categories, purposes, retention, sharing, security measures, and available choices.
      </p>
      <h2>Do not share sensitive information</h2>
      <p>
        Please do not submit sensitive personal information through any preview or external links until a production privacy notice
        and support channel are available.
      </p>
    </LegalPage>
  );
}
