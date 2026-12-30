import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/text-page";
import { SupportEmail, ToBeAdded } from "@/components/to-be-added";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Child safety standards",
  description: "DenReps' standards against child sexual abuse and exploitation, and how to report it.",
};

export default function ChildSafety() {
  return (
    <TextPage
      title="Child safety standards"
      intro={`DenReps has zero tolerance for child sexual abuse and exploitation (CSAE). Last updated ${site.legalUpdated}.`}
    >
      <h2>Our standard</h2>
      <p>
        These standards apply to the DenReps app, run by{" "}
        {site.operatorName ?? <ToBeAdded what="Name of the person or company" />}. DenReps is only for people aged{" "}
        {site.minimumAge} and over. If we learn that a younger person has an account, we remove it.
      </p>

      <h2>What is forbidden</h2>
      <p>Everywhere in the app, including private chats:</p>
      <ul>
        <li>Child sexual abuse material (CSAM), real, drawn, edited or made with AI.</li>
        <li>Sexual comments about a child, or content that sexualises a child.</li>
        <li>Grooming: building contact with a child for sexual purposes.</li>
        <li>Threatening or blackmailing a child with sexual images.</li>
        <li>Trafficking of children, or offering or asking for any of the above.</li>
      </ul>

      <h2>How to report it</h2>
      <ul>
        <li>In the app, open the menu on the post or profile and choose Report.</li>
        <li>
          Or email <SupportEmail /> with the subject &quot;Child safety&quot; and the username. Do not send or share the
          image itself.
        </li>
        <li>
          In India you can also report at <a href="https://cybercrime.gov.in">cybercrime.gov.in</a>, or call Childline on
          1098. If a child is in danger now, call 112.
        </li>
      </ul>

      <h2>What we do</h2>
      <ul>
        <li>We handle these reports before all others.</li>
        <li>We remove the content and close the account.</li>
        <li>We report it to the police or the responsible authority, and keep the evidence the law asks for.</li>
        <li>We follow the child safety laws that apply to us, including the POCSO Act in India.</li>
      </ul>

      <h2>Contact for child safety</h2>
      <p>
        App stores, authorities and anyone else can reach the person responsible at <SupportEmail />. Our other rules are
        in the <Link href="/community-guidelines/">community guidelines</Link>.
      </p>
    </TextPage>
  );
}
