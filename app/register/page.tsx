import type { Metadata } from "next";
import { asset } from "@/lib/helpers";
import RegisterPageForm from "@/components/registration/RegisterPageForm";

export const metadata: Metadata = {
  title: "Register — Big Rock Exchange",
  description:
    "Create your Big Rock Exchange account with your name and mobile number, or get your ID instantly on WhatsApp.",
};

export default function RegisterPage() {
  return (
    <section className="section register-page" aria-labelledby="register-title">
      <div className="register-card">
        <div className="register-visual">
          <img
            src={asset("Form Image/banner.jpeg")}
            alt="Big Rock welcome offer"
            width={1092}
            height={1441}
            decoding="async"
          />
        </div>
        <div className="register-panel">
          <span className="register-eyebrow">New player registration</span>
          <h1 id="register-title">Get your Big Rock ID.</h1>
          <p className="register-sub">
            Join in 30 seconds. Add your details below and our team will help you get started.
          </p>
          <RegisterPageForm />
        </div>
      </div>
    </section>
  );
}
