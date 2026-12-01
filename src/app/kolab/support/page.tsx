import type { Metadata } from "next";
import Link from "next/link";

// Kolab support page: the App Store support URL (kolab-spec KOL-151).
// Every address and number here comes from kolab-spec copy/contacts.md. The
// Equals Money contacts are quoted exactly from the Equals terms in the app's
// combined terms (UK and EEA). Change an address there first.

export const metadata: Metadata = {
  title: "Kolab Support",
  description: "How to get help with the Kolab app, your Kolab account and your card.",
};

const SUPPORT_EMAIL = "support@tribesystems.io";

export default function KolabSupportPage() {
  return (
    <div className="min-h-screen bg-[#0F0A1F] text-white">
      <main className="mx-auto max-w-4xl px-6 pb-24 pt-32">
        <h1 className="mb-4 text-4xl font-bold">Kolab Support</h1>
        <p className="mb-14 text-lg text-zinc-400">Help with the KOLAB from Veloce app, your account and your card</p>

        <section aria-labelledby="contact" className="border-t border-white/10 pt-9">
          <h2 id="contact" className="mb-5 text-2xl font-semibold">Contact us</h2>
          <p className="mb-5 leading-relaxed text-zinc-300">
            Email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}?subject=Kolab%20support`} className="text-[#e06c2a] underline-offset-4 hover:underline">
              {SUPPORT_EMAIL}
            </a>
            . In the app, open <span className="text-white">Profile</span> and tap{" "}
            <span className="text-white">PITStop</span>: it starts an email to us with your Kolab account number and
            app version already filled in.
          </p>
          <p className="mb-5 leading-relaxed text-zinc-300">
            We will acknowledge your email within 5 business days.
          </p>
          <ul className="list-disc space-y-3 pl-6 leading-relaxed text-zinc-300 marker:text-[#e06c2a]">
            <li>Write from the email address you use for Kolab, and include your Kolab account number if you can.</li>
            <li>
              Never send your card number, security code, PIN, password or a sign-in code. We will never ask for them.
            </li>
          </ul>
        </section>

        <section aria-labelledby="card" className="mt-14 border-t border-white/10 pt-9">
          <h2 id="card" className="mb-5 text-2xl font-semibold">Lost or stolen card</h2>
          <p className="mb-5 leading-relaxed text-zinc-300">
            Freeze your card straight away in the app: open your card and use <span className="text-white">Card Controls</span>.
            You can unfreeze it if you find it.
          </p>
          <p className="leading-relaxed text-zinc-300">
            Then tell Equals Money, who provide your account and card, using the details below. If you think someone has
            used your card or account without your permission, contact them immediately.
          </p>
        </section>

        <section aria-labelledby="account" className="mt-14 border-t border-white/10 pt-9">
          <h2 id="account" className="mb-5 text-2xl font-semibold">Your account and card: Equals Money</h2>
          <p className="mb-8 leading-relaxed text-zinc-300">
            Kolab is not a bank. Your Kolab account and card are provided by Equals Money. For your account, card,
            payments or a complaint about them, you can contact Equals Money directly.
          </p>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 text-lg font-semibold text-white">UK members</h3>
              <dl className="space-y-3 leading-relaxed text-zinc-300">
                <div>
                  <dt className="font-semibold text-white">General enquiries</dt>
                  <dd>solutions@equalsmoney.com · +44 (0)20 7778 9302</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Complaints</dt>
                  <dd>complaints@equalsmoney.com · +44 (0)20 3977 1335</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">If you are not happy with the outcome</dt>
                  <dd>
                    The Financial Ombudsman Service:{" "}
                    <a href="https://help.financial-ombudsman.org.uk/help" className="text-[#e06c2a] underline-offset-4 hover:underline">
                      help.financial-ombudsman.org.uk
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold text-white">EEA members</h3>
              <dl className="space-y-3 leading-relaxed text-zinc-300">
                <div>
                  <dt className="font-semibold text-white">General enquiries</dt>
                  <dd>solutions@equalsmoney.com · +32 0800 13 526</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Complaints</dt>
                  <dd>complaints@equalsmoney.com · +32 0800 13 526</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">If you are not happy with the outcome</dt>
                  <dd>
                    Ombudsfin:{" "}
                    <a href="https://www.ombudsfin.be/en/introduce-a-complaint" className="text-[#e06c2a] underline-offset-4 hover:underline">
                      ombudsfin.be
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section aria-labelledby="close" className="mt-14 border-t border-white/10 pt-9">
          <h2 id="close" className="mb-5 text-2xl font-semibold">Ending your plan or closing your account</h2>
          <ul className="list-disc space-y-4 pl-6 leading-relaxed text-zinc-300 marker:text-[#e06c2a]">
            <li>
              To end your plan, open <span className="text-white">Profile</span>, then{" "}
              <span className="text-white">Settings</span>, then <span className="text-white">Plan &amp; subscription</span>,
              and use the withdrawal button. In the first 14 days you can end it straight away with a full refund.
            </li>
            <li>
              To close your account, open <span className="text-white">Profile</span>, then{" "}
              <span className="text-white">Settings</span>, then <span className="text-white">Close account</span>. We email you to confirm, and again when it is closed.
            </li>
            <li>You can also email us: any clear message that you want to cancel is enough.</li>
          </ul>
        </section>

        <section aria-labelledby="legal" className="mt-14 border-t border-white/10 pt-9">
          <h2 id="legal" className="mb-5 text-2xl font-semibold">Terms and privacy</h2>
          <ul className="space-y-3 text-zinc-300">
            <li>
              <Link href="/terms" className="text-[#e06c2a] underline-offset-4 hover:underline">App Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link href="/privacy" className="text-[#e06c2a] underline-offset-4 hover:underline">Privacy notice</Link>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
