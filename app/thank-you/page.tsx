import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/data";
import { asset } from "@/lib/helpers";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Thank You — Big Rock Exchange",
  description:
    "Your Big Rock Exchange registration has been received. Our team will contact you shortly to help you get your ID.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="section thank-you-page" aria-labelledby="thank-you-title">
      <div className="thank-you-card">
        <Link className="thank-you-brand" href="/#top" aria-label={`${site.brand.name} home`}>
          <img src={asset(site.brand.logo)} alt="" width={52} height={52} />
          <span>{site.brand.name}</span>
        </Link>
        <span className="thank-you-icon">
          <Icon name="check" />
        </span>
        <span className="kicker">Registration complete</span>
        <h1 id="thank-you-title">
          Thank you for joining <span>Big Rock.</span>
        </h1>
        <p className="thank-you-copy">
          Your details have been received. Our team will contact you shortly to help you get your
          ID. Keep your phone handy.
        </p>
        <div className="social-row social-row--contact thank-you-contacts">
          <a
            className="social-btn social-btn-wa"
            href={site.contact.whatsapp}
            data-contact="whatsapp"
            target="_blank"
            rel="noopener"
          >
            <Icon name="whatsapp" />
            WhatsApp Now
          </a>
          <a
            className="social-btn social-btn-tg"
            href={site.contact.telegram}
            data-contact="telegram"
            target="_blank"
            rel="noopener"
          >
            <Icon name="telegram" />
            Join Telegram
          </a>
        </div>
        <div className="thank-you-links">
          <Link className="btn btn-gold thank-you-home" href="/#top">
            <Icon name="home" />
            Back to home
          </Link>
          <Link className="btn btn-ghost" href="/register/">
            Register another number
          </Link>
        </div>
        <p className="thank-you-fine">
          18+ only. Play responsibly and only stake what you can afford to lose.
        </p>
      </div>
    </section>
  );
}
