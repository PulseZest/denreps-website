import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/text-page";
import { SupportEmail, ToBeAdded } from "@/components/to-be-added";
import { rules, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for using the DenReps app.",
};

export default function Terms() {
  return (
    <TextPage
      title="Terms of use"
      intro={`The agreement between you and us when you use DenReps. Last updated ${site.legalUpdated}.`}
    >
      <h2>The agreement</h2>
      <p>
        DenReps is run by {site.operatorName ?? <ToBeAdded what="Name of the person or company" />} in India. By creating
        an account or using the app you accept these terms, the{" "}
        <Link href="/community-guidelines/">community guidelines</Link> and the{" "}
        <Link href="/privacy/">privacy policy</Link>. If you do not agree, do not use the app.
      </p>

      <h2>Who can use DenReps</h2>
      <ul>
        <li>You must be {site.minimumAge} or older.</li>
        <li>Use your own phone number and keep your login codes to yourself.</li>
        <li>One person, one account. Do not pretend to be someone else.</li>
      </ul>

      <h2>Train safely</h2>
      <p>
        DenReps is a game around your training. It is not medical advice and not a training plan. Check with a doctor if
        you are unsure whether you are fit to train. Lift within your limits, use a spotter and follow the rules of your
        gym. You decide what you lift and which challenges you accept.
      </p>

      <h2>What you post</h2>
      <ul>
        <li>Your photos, videos, comments and messages stay yours.</li>
        <li>
          You allow us to store, copy, resize and show them, only to run DenReps and only to the people your settings and
          your Den allow. This ends when you delete them or your account, except for copies the law makes us keep.
        </li>
        <li>Post only what you made or may use. Ask people before you post them.</li>
      </ul>

      <h2>No tolerance for abuse</h2>
      <p>
        We do not tolerate objectionable content or abusive users. What is not allowed is listed in the{" "}
        <Link href="/community-guidelines/">community guidelines</Link>. You can report content and block people. We can
        remove content, and suspend or close an account that breaks these rules.
      </p>

      <h2>Dens, scores and challenges</h2>
      <ul>
        <li>
          A Den is a group made by members of a gym. Unless we say so, the gym does not run it and is not our partner.
        </li>
        <li>Reps, Plates, levels and rankings are only scores. They have no money value and cannot be sold or exchanged.</li>
        <li>Do not cheat, for example with a false location or fake results. We can correct scores.</li>
        <li>Do not bet money on challenges.</li>
        <li>During the beta, features and points can change and scores can be reset.</li>
      </ul>

      <h2>Do not misuse the app</h2>
      <p>
        Do not break into it, overload it, copy data from it with automated tools, send spam or use it for anything
        illegal.
      </p>

      <h2>Ending</h2>
      <p>
        You can <Link href="/delete-account/">delete your account</Link> whenever you want. We erase it after{" "}
        {rules.deleteAfterDays} days. We can end the service or your access to it if you break these terms or the law
        requires it.
      </p>

      <h2>Our responsibility</h2>
      <p>
        We work to keep DenReps running, but we offer it as it is and cannot promise that it is always available or free
        of errors. As far as the law allows, we are not responsible for injuries during training, for what other users do
        or post, or for indirect losses. Nothing here limits rights that the law does not let us limit.
      </p>

      <h2>If you got the app from Apple</h2>
      <ul>
        <li>These terms are between you and us, not Apple. We, not Apple, are responsible for the app and its content.</li>
        <li>
          You may use the app on Apple devices that you own or control, as the App Store&apos;s usage rules allow.
        </li>
        <li>
          Apple has no duty to maintain or support the app. If the app does not meet a warranty that applies, you can tell
          Apple, and Apple refunds the price you paid, if any. As far as the law allows, Apple has no other warranty duty.
        </li>
        <li>
          We, not Apple, handle claims about the app, including product liability, legal requirements, consumer protection
          and claims that the app infringes someone&apos;s rights.
        </li>
        <li>
          You confirm that you are not in a country under a US Government embargo, or on a US Government list of prohibited
          or restricted parties.
        </li>
        <li>Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you.</li>
      </ul>

      <h2>Law</h2>
      <p>The law of India applies, and the courts of India decide disputes. Please write to us first, so we can try to solve it.</p>

      <h2>Changes and contact</h2>
      <p>
        If we change something important, we tell you in the app before it applies. Questions? Email <SupportEmail />.
      </p>
    </TextPage>
  );
}
