import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/text-page";
import { SupportEmail, ToBeAdded } from "@/components/to-be-added";
import { rules, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What the DenReps app collects, why, who sees it and how to delete it.",
};

export default function Privacy() {
  return (
    <TextPage
      title="Privacy policy"
      intro={`What DenReps collects, why, who sees it and how you delete it. Last updated ${site.legalUpdated}.`}
    >
      <h2>Who we are</h2>
      <p>
        DenReps is run by {site.operatorName ?? <ToBeAdded what="Name of the person or company" />} in India. For any
        question or complaint about your data, write to <SupportEmail />.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Account:</strong> your phone number, username, name, gender (you can choose not to say), and avatar or
          photo.
        </li>
        <li>
          <strong>Training details, if you add them:</strong> birth year, height, weight, how long you have trained, your
          usual gym time and a short bio. You can skip all of these.
        </li>
        <li>
          <strong>What you do in the app:</strong> your Den, check-ins, streak, Reps, Plates, challenges, friends and
          buddy.
        </li>
        <li>
          <strong>What you share:</strong> photos, videos, captions, comments, likes and chat messages.
        </li>
        <li>
          <strong>Technical data:</strong> a notification token and whether it is an iPhone or Android, and the logs our servers need for
          security and to fix errors.
        </li>
      </ul>

      <h2>Your location</h2>
      <p>
        We use your precise location only when you check in, create a Den or look for Dens near you. The app sends it, the
        server compares it with the gym, and we do not store it. We do store that you checked in, with the day and the
        Den. We never read your location in the background. When you create a Den, the gym&apos;s address and map position
        are saved and shown to others.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>To log you in and keep your account safe.</li>
        <li>To run the game: scores, levels, rankings and challenges.</li>
        <li>To show your posts and messages to the people you share them with.</li>
        <li>To send notifications, which you can turn off in your phone&apos;s settings.</li>
        <li>
          To check photos, videos and public texts for nudity, violence and abuse before others see them.
        </li>
        <li>To handle reports, stop cheating and fix problems.</li>
      </ul>
      <p>We do not sell your data, and we do not show ads.</p>

      <h2>Who can see it</h2>
      <ul>
        <li>
          <strong>Other players</strong> can see your username, name, picture, level, scores and Den. A private profile
          shows less.
        </li>
        <li>
          <strong>Your Den</strong> can see your posts. Whether people outside can see them depends on the Den&apos;s
          setting: only members, everyone, or each member decides. If a Den changes to public, its older posts can become
          public too, except those you set to private yourself.
        </li>
        <li>
          <strong>Chats</strong> are for you and the other person. They are not end-to-end encrypted. Photos in chats
          are checked automatically. We read a message only to handle a report or when the law requires it.
        </li>
        <li>
          <strong>Your phone number</strong> is never shown to other players. Your privacy settings decide who sees your
          age, height, weight and gym time.
        </li>
      </ul>

      <h2>Companies that work for us</h2>
      <ul>
        <li>Google Firebase: login codes and notifications.</li>
        <li>Cloudflare: storage of photos and videos.</li>
        <li>Railway: servers and database.</li>
        <li>
          OpenAI: automatic check of photos and of single pictures taken from videos. We send the picture without your
          name, number or location.
        </li>
        <li>OpenStreetMap: the map pictures. It receives your IP address and the part of the map you look at.</li>
      </ul>
      <p>
        They process data only to provide these services, and some of it may be processed outside India. We also share data
        when the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        As long as you have an account. After you <Link href="/delete-account/">delete your account</Link>, we erase it
        within {rules.deleteAfterDays} days, except what the law makes us keep. If something was reported, we keep a copy
        until the report is closed.
      </p>

      <h2>Your rights</h2>
      <p>
        You can see and correct your details in the app, ask us for a copy, withdraw your consent, or delete your account.
        Write to us and we will answer. If you are not satisfied, you can complain to the Data Protection Board of India.
      </p>

      <h2>Age</h2>
      <p>
        DenReps is for people aged {site.minimumAge} and over. If you think a younger person has an account, tell us and
        we will remove it.
      </p>

      <h2>Changes</h2>
      <p>If we change something important, we tell you in the app before it applies. The date at the top always shows the latest version.</p>
    </TextPage>
  );
}
