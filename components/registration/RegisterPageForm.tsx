"use client";

import { useRouter } from "next/navigation";
import RegistrationForm from "./RegistrationForm";

export default function RegisterPageForm() {
  const router = useRouter();

  return <RegistrationForm onSuccess={() => router.replace("/thank-you/")} />;
}
