import type { Metadata } from "next";
import { TextPage } from "@/components/text-page";
import { SupportEmail } from "@/components/to-be-added";
import { rules } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete account",
  description: "How to delete your DenReps account and what happens to your data.",
};

export default function DeleteAccount() {
  return (
    <TextPage title="Delete your DenReps account" intro="You can do this in the app, or by email if you can't log in.">
      <h2>In the app</h2>
      <ol>
        <li>Open Profile, then Settings.</li>
        <li>Choose Delete account.</li>
        <li>Enter the code we send to your phone.</li>
      </ol>
      <p>If you are the only Admin of a Den, first make someone else Admin or delete the Den.</p>

      <h2>Without the app</h2>
      <p>
        Email <SupportEmail /> with the subject &quot;Delete my account&quot; and your username. We will ask you to prove
        that the account is yours before we delete it.
      </p>

      <h2>What is deleted, and when</h2>
      <p>
        Your account closes at once: you are logged out, and nobody can see your profile or posts.{" "}
        {rules.deleteAfterDays} days later we erase your profile, phone number, photos, videos, posts, comments, messages,
        Reps, Plates and streak. Other players&apos; challenge history keeps the result with &apos;Deleted user&apos; in
        place of your name.
      </p>
      <p>
        Changed your mind? Log in again within those {rules.deleteAfterDays} days and tap Keep my account.
      </p>

      <h2>What we may keep</h2>
      <p>
        Only what the law requires, or what we need to handle an open report about abuse, and only for as long as that
        takes.
      </p>
    </TextPage>
  );
}
