"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/helpers";
import { useApp } from "@/components/Providers";
import RegistrationForm from "@/components/registration/RegistrationForm";
import Icon from "@/components/ui/Icon";

export default function AuthModal({ open }: { open: boolean }) {
  const { closeModals, showToast } = useApp();
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      const target = panelRef.current?.querySelector<HTMLInputElement>(
        'input:not([type="hidden"]), select',
      );
      target?.focus({ preventScroll: true });
    }, 70);
    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <div
      className={`modal-backdrop${open ? " open" : ""}`}
      id="authModal"
      role="dialog"
      aria-modal="true"
      aria-label="Big Rock registration"
      aria-hidden={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeModals();
      }}
    >
      <div className="modal modal-auth">
        <button className="modal-close" type="button" onClick={closeModals} aria-label="Close dialog">
          <Icon name="close" />
        </button>
        <div className="auth-grid">
          <aside className="auth-aside">
            <img
              className="auth-aside-art"
              src={asset("Form Image/banner.jpeg")}
              alt="Big Rock welcome offer"
              width={1092}
              height={1441}
            />
          </aside>
          <div className="auth-main" ref={panelRef}>
            <div className="auth-panel active" id="signupPanel">
              <h3>Join the rock.</h3>
              <p className="modal-sub">30 seconds to sign up. Your welcome pack is waiting.</p>
              <RegistrationForm
                onSuccess={() => {
                  closeModals();
                  showToast("Thanks! Your registration details have been received.");
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
