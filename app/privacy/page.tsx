import LegalPage from "../components/legal/LegalPage";

export const metadata = { title: "Privacy notice | NOT ALONE" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      intro="This website introduces NOT ALONE. It has no accounts, chat or posting of its own."
    >
      <h2>What this website collects</h2>
      <p>
        This site is a static page. Hosting providers may process standard technical data such as IP address, browser
        information, and request logs to operate and secure it. The games on the home page run in your browser and nothing you
        play is sent anywhere.
      </p>
      <h2>The NOT ALONE app</h2>
      <p>
        Accounts, chats and community posts happen in the NOT ALONE app, a separate site. What the app collects and how it is used
        is explained there.
      </p>
      <h2>Do not share sensitive information</h2>
      <p>Please don&apos;t share passwords, ID numbers or other sensitive personal information in any chat.</p>
    </LegalPage>
  );
}
