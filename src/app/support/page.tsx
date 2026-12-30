import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/text-page";
import { SupportEmail, ToBeAdded } from "@/components/to-be-added";
import { rules, site } from "@/lib/site";

export const metadata: Metadata = { title: "Support", description: "Get help with the DenReps app." };

export default function Support() {
  return (
    <TextPage title="Support" intro="Stuck, or something looks wrong? Start here, or write to us.">
      <h2>Contact us</h2>
      <p>
        Email <SupportEmail />. Tell us your username, your phone model and what happened. A screenshot helps. Never send
        us a login code.
      </p>

      <h2>I don&apos;t get the login code</h2>
      <ul>
        <li>Check that the number is correct and that your phone has signal.</li>
        <li>Wait 30 seconds, then ask for a new code. Only the newest code works.</li>
        <li>After too many tries, wait a while before you try again.</li>
      </ul>

      <h2>Check-in does not work</h2>
      <ul>
        <li>You must be within {rules.radiusM} m of your gym. Stand near a window if the signal is weak.</li>
        <li>Allow location for DenReps in your phone&apos;s settings, with precise location on.</li>
        <li>Turn off any app that changes your location.</li>
        <li>You can check in once a day.</li>
      </ul>

      <h2>My Den is not on the map</h2>
      <p>A new Den appears at {rules.membersToGoLive} members. Until then, friends join with your invite code.</p>

      <h2>Nobody accepts my request to join</h2>
      <p>An Admin or Trainer of the Den has to accept it. Ask at your gym who runs the Den.</p>

      <h2>Report a post or a person</h2>
      <p>
        Open the menu on the post or profile and choose Report. You can block the person in the same menu. If someone is
        in danger, call your local emergency number first.
      </p>

      <h2 id="complaints">Complaints</h2>
      <p>
        For a complaint about content, a person or a decision we made, write to our Grievance Officer,{" "}
        {site.grievanceOfficer ?? <ToBeAdded what="Name of the Grievance Officer" />}, {site.operatorName}, at{" "}
        <SupportEmail />. Say what happened, where in the app, and how we can reach you. We confirm your complaint within
        24 hours and answer it within 7 days. The rules are in our{" "}
        <Link href="/community-guidelines/">community guidelines</Link>.
      </p>

      <h2>Your data and account</h2>
      <p>
        Read the <Link href="/privacy/">privacy policy</Link>, or see how to{" "}
        <Link href="/delete-account/">delete your account</Link>.
      </p>
    </TextPage>
  );
}
