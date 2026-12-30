import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/text-page";
import { SupportEmail } from "@/components/to-be-added";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Community guidelines",
  description: "What is allowed on DenReps, what is not, and how to report it.",
};

export default function CommunityGuidelines() {
  return (
    <TextPage
      title="Community guidelines"
      intro={`Treat people here as you would at your gym. These rules cover profiles, Dens, posts, comments and chats. Last updated ${site.legalUpdated}.`}
    >
      <h2>Be a good gym partner</h2>
      <ul>
        <li>Respect every level, body and goal.</li>
        <li>Ask before you film or post someone else.</li>
        <li>Judge challenges fairly.</li>
        <li>Share training that others can copy without getting hurt.</li>
      </ul>

      <h2>Not allowed</h2>
      <ul>
        <li>
          <strong>Sexual content:</strong> nudity, sexual photos or messages, or asking for them.
        </li>
        <li>
          <strong>Harm to children:</strong> any sexual content or behaviour that involves a child. See our{" "}
          <Link href="/child-safety/">child safety standards</Link>.
        </li>
        <li>
          <strong>Bullying and harassment:</strong> insults, body shaming, stalking, or messages someone does not want.
        </li>
        <li>
          <strong>Hate:</strong> attacks on people for religion, caste, race, gender, sexual orientation, disability or
          where they come from.
        </li>
        <li>
          <strong>Violence and self-harm:</strong> threats, or content that encourages violence, self-harm or eating
          disorders.
        </li>
        <li>
          <strong>Illegal or dangerous things:</strong> selling or promoting drugs, steroids or weapons.
        </li>
        <li>
          <strong>Other people&apos;s privacy:</strong> phone numbers, addresses or private photos without permission.
        </li>
        <li>
          <strong>Fakes and spam:</strong> false identities, edited photos or videos meant to deceive, scams and
          advertising.
        </li>
        <li>
          <strong>Cheating:</strong> false locations, fake results or a Den for a gym that does not exist.
        </li>
        <li>
          <strong>Stolen content:</strong> photos, videos or music you may not use.
        </li>
      </ul>

      <h2>Report and block</h2>
      <p>
        Open the menu on a post, Den or profile to report or block. You can also email <SupportEmail /> with the username
        and a screenshot. We do not tell the other person who reported them. If someone is in danger, call 112 first.
      </p>

      <h2>What we do</h2>
      <p>
        A person looks at each report. Depending on how serious it is, we remove the content, warn the user, or suspend or
        close the account. For serious cases we also inform the police.
      </p>

      <h2>Not happy with a decision?</h2>
      <p>
        See <Link href="/support/#complaints">how to make a complaint</Link>.
      </p>
    </TextPage>
  );
}
