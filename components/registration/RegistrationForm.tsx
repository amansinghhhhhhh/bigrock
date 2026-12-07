"use client";

import { useId, useState, type FormEvent } from "react";
import { site } from "@/lib/data";
import {
  RegistrationError,
  isValidIndianMobile,
  submitRegistration,
} from "@/lib/registration";
import { trackMetaLead } from "@/lib/meta-pixel";
import Icon from "@/components/ui/Icon";

type FormErrors = Partial<Record<"name" | "mobile" | "consent" | "submit", string>>;

const nameInvalidPattern = new RegExp("[^\\p{L}\\p{M}\\s.'’-]", "gu");

function sanitizeName(value: string): string {
  return value.replace(nameInvalidPattern, "").replace(/\s{2,}/g, " ").slice(0, 80);
}

export default function RegistrationForm({ onSuccess }: { onSuccess?: () => void }) {
  const uid = useId().replace(/:/g, "");
  const nameId = `register-name-${uid}`;
  const mobileId = `register-mobile-${uid}`;
  const nameErrorId = `${nameId}-error`;
  const mobileErrorId = `${mobileId}-error`;
  const consentErrorId = `register-consent-${uid}-error`;
  const formId = `register-form-${uid}`;

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const clearError = (field: "name" | "mobile" | "consent") => {
    setErrors((previous) => {
      if (!previous[field] && !previous.submit) return previous;
      return { ...previous, [field]: undefined, submit: undefined };
    });
  };

  const handleMobileChange = (value: string) => {
    const digits = value.replace(/\D/g, "");
    let local = digits;
    if (local.length === 12 && local.startsWith("91")) local = local.slice(2);
    else if (local.length === 11 && local.startsWith("0")) local = local.slice(1);
    setMobile(local.slice(0, 10));
    clearError("mobile");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!isValidIndianMobile(mobile)) {
      nextErrors.mobile = "Enter a valid 10-digit mobile number starting with 6–9.";
    }
    if (!consent) nextErrors.consent = "Please confirm you are 18+ and accept the terms.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSending(true);
    setErrors({});

    try {
      await submitRegistration({ name, mobile });
      trackMetaLead();
      setName("");
      setMobile("");
      setConsent(false);
      if (onSuccess) onSuccess();
      else setSubmitted(true);
    } catch (error) {
      const message =
        error instanceof RegistrationError && error.code === "not_configured"
          ? "Registration is temporarily unavailable. Please"
          : "We couldn't submit your registration. Please try again or";
      setErrors({ submit: message });
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="register-success" role="status">
        <span className="register-success-icon">
          <Icon name="check" />
        </span>
        <h2>Registration received.</h2>
        <p>
          Thanks! Your details are in. For an instant ID, contact our team on WhatsApp or join
          Telegram.
        </p>
        <div className="social-row social-row--contact">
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
        <button
          className="btn btn-ghost btn-block register-again"
          type="button"
          onClick={() => setSubmitted(false)}
        >
          Register another number
        </button>
      </div>
    );
  }

  return (
    <>
      <form id={formId} noValidate aria-busy={sending} onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor={nameId}>Name</label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? nameErrorId : undefined}
            onChange={(event) => {
              setName(sanitizeName(event.target.value));
              clearError("name");
            }}
            required
          />
          {errors.name ? (
            <p className="field-error" id={nameErrorId} role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor={mobileId}>Mobile number</label>
          <div className={`phone-input${errors.mobile ? " invalid" : ""}`}>
            <span className="phone-prefix" aria-hidden="true">
              +91
            </span>
            <input
              id={mobileId}
              name="mobile"
              type="tel"
              autoComplete="tel-national"
              inputMode="numeric"
              placeholder="98765 43210"
              value={mobile}
              pattern="[6-9][0-9]{9}"
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? mobileErrorId : undefined}
              onChange={(event) => handleMobileChange(event.target.value)}
              required
            />
          </div>
          {errors.mobile ? (
            <p className="field-error" id={mobileErrorId} role="alert">
              {errors.mobile}
            </p>
          ) : null}
        </div>
        <label className={`checkline${errors.consent ? " has-error" : ""}`}>
          <input
            type="checkbox"
            checked={consent}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? consentErrorId : undefined}
            onChange={(event) => {
              setConsent(event.target.checked);
              clearError("consent");
            }}
            required
          />
          <span>
            I&apos;m 18 or older and agree to the <a href="/#faq">Terms</a>,{" "}
            <a href="/#faq">Privacy Policy</a> and responsible-play rules.
          </span>
        </label>
        {errors.consent ? (
          <p className="field-error" id={consentErrorId} role="alert">
            {errors.consent}
          </p>
        ) : null}
        {errors.submit ? (
          <p className="form-error" role="alert">
            {errors.submit}{" "}
            <a href={site.contact.whatsapp} target="_blank" rel="noopener">
              contact support on WhatsApp
            </a>
            .
          </p>
        ) : null}
        <button className="btn btn-gold btn-block" type="submit" disabled={sending}>
          {sending ? (
            "Creating..."
          ) : (
            <>
              Create my account <Icon name="spark" />
            </>
          )}
        </button>
      </form>
      <div className="or-line">or get your ID on</div>
      <div className="social-row social-row--contact">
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
    </>
  );
}
