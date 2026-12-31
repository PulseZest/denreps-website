import type { Metadata } from "next";
import { TextPage } from "@/components/text-page";
import { SupportEmail } from "@/components/to-be-added";

export const metadata: Metadata = {
  title: "Community rules",
  description: "The rules for everything on DenReps, and what we do when someone breaks them.",
};

export default function CommunityRules() {
  return (
    <TextPage
      title="Community rules"
      intro="These rules apply to everything on DenReps: profiles, posts, comments, chats, Dens and challenges."
    >
      <h2>Respect everyone</h2>
      <p>No bullying, hate, threats or sexual messages.</p>

      <h2>Keep it clean</h2>
      <p>No nudity, sexual content or graphic violence. Gym clothes are fine.</p>

      <h2>Be real</h2>
      <p>No fake accounts, fake Dens or spam.</p>

      <h2>Train safely</h2>
      <p>No dangerous dares. Use a spotter. Don&apos;t film people who did not agree.</p>

      <h2>Protect children</h2>
      <p>
        Sexual content about children, grooming, or anything that puts a child at risk is forbidden. We remove it, close
        the account and report it to the police. To report it, use Report in the app and choose &apos;A child is at
        risk&apos;, or write to <SupportEmail />. If a child is in danger now, call 112 or Childline 1098.
      </p>

      <h2>What we do</h2>
      <p>
        Photos, videos and public texts are checked automatically. Every report is looked at within 24 hours. We can
        remove content, warn, suspend or close an account.
      </p>

      <h2>Disagree with a decision?</h2>
      <p>
        Write to <SupportEmail />.
      </p>
    </TextPage>
  );
}
