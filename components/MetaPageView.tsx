"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackMetaPageView } from "@/lib/meta-pixel";

export default function MetaPageView() {
  const pathname = usePathname();
  const initialPathname = useRef(pathname);

  useEffect(() => {
    if (pathname === initialPathname.current) return;
    trackMetaPageView();
  }, [pathname]);

  return null;
}
