import type { Metadata } from "next";
import Link from "next/link";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy · Introspect",
  description: "How Introspect handles what you share: nothing is stored, and reflections disappear when you close the tab.",
};

const UPDATED = "December 3, 2026";

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <main className={styles.column}>
        <Link href="/" className={styles.back}>
          ← Back to Introspect
        </Link>

        <h1 className={`${styles.title} display`}>Privacy Policy</h1>
        <p className={styles.updated}>Last updated {UPDATED}</p>

        <p className={styles.lede}>
          Introspect is a design prototype for self-reflection. It doesn&apos;t have accounts, doesn&apos;t keep a
          database of what you write, and only holds your reflections in your browser tab.
        </p>

        <section>
          <h2 className="display">The short version</h2>
          <ul>
            <li>No accounts, sign-ups, cookies, ads, or analytics tools.</li>
            <li>Introspect never saves your reflections to a server. They stay in your browser tab.</li>
            <li>To write each insight, your words are sent to Anthropic&apos;s Claude API.</li>
            <li>The site&apos;s logs never contain what you write.</li>
            <li>Please don&apos;t include names or other details that identify you or anyone else.</li>
          </ul>
        </section>

        <section>
          <h2 className="display">What happens to what you write</h2>
          <p>
            <strong>On your device.</strong> Your reflections, insights, and history are kept in your browser&apos;s
            session storage for this tab only. Reloading the page keeps them, and closing the tab normally clears
            them, though some browsers can bring them back if you reopen or duplicate the tab. Introspect never saves
            them to its own server, and other visitors can never see them.
          </p>
          <p>
            <strong>To generate an insight.</strong> When you tap Reflect or Dig deeper, the text of that reflection
            (including earlier messages in the same thread) is sent through Introspect&apos;s server to{" "}
            <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">
              Anthropic
            </a>
            , whose Claude model writes the response. Introspect&apos;s server passes it along and does not store it.
            Anthropic handles API data under its own commercial terms and privacy policy, which describe how long it
            is retained and how it may be used.
          </p>
        </section>

        <section>
          <h2 className="display">Voice input</h2>
          <p>
            Dictation uses your browser&apos;s built-in speech recognition, not Introspect&apos;s servers. Depending
            on your browser, audio may be processed by its maker: in Chrome, for example, it&apos;s sent to Google to
            be transcribed. If you&apos;d rather not, type instead.
          </p>
        </section>

        <section>
          <h2 className="display">Technical data</h2>
          <p>
            <strong>Usage limits.</strong> To keep this free prototype running, the number of requests from each
            visitor is limited. This uses a counter and a coded version of your IP address (a hash keyed with a
            secret, so it can&apos;t be turned back into your IP), stored briefly with{" "}
            <a href="https://upstash.com/privacy" target="_blank" rel="noopener noreferrer">
              Upstash
            </a>{" "}
            and deleted automatically within a day. It contains nothing you wrote.
          </p>
          <p>
            <strong>Hosting.</strong> The site is hosted on{" "}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
              Vercel
            </a>
            , which keeps standard request logs (such as IP address, time, and page requested) for a short period.
            These logs never include the content of your reflections.
          </p>
        </section>

        <section>
          <h2 className="display">Not therapy</h2>
          <p>
            Introspect offers possible perspectives, not diagnosis or treatment, and isn&apos;t monitored by anyone.
            If you&apos;re thinking about hurting yourself or someone else, please reach out now: in the US, call or
            text <a href="tel:988">988</a>; elsewhere, find a local line at{" "}
            <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
              findahelpline.com
            </a>
            . If you&apos;re in immediate danger, call your local emergency number.
          </p>
        </section>

        <section>
          <h2 className="display">Children</h2>
          <p>Introspect isn&apos;t intended for children under 13.</p>
        </section>

        <section>
          <h2 className="display">Changes and contact</h2>
          <p>
            If this policy changes, the date at the top will be updated. Questions? Reach the creator, Preston Page,
            on{" "}
            <a href="https://github.com/preston3399" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
