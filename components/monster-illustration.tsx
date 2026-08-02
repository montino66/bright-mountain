"use client";

import Image from "next/image";
import { Ghost } from "lucide-react";
import { useState } from "react";

export function MonsterIllustration({
  className,
  size = "lg",
}: {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const [errored, setErrored] = useState(false);
  const dims = { sm: 60, md: 200, lg: 260, xl: 360 };
  const d = dims[size];

  if (errored) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-muted ${className}`}
        style={{ width: d, height: d }}
      >
        <Ghost
          className="text-muted-foreground"
          style={{ width: d * 0.4, height: d * 0.4 }}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: d, height: d }}
    >
      <Image
        src="/images/monster-logo-1.jpg"
        alt="Monster illustration"
        fill
        className="object-contain"
        priority
        onError={() => setErrored(true)}
      />
    </div>
  );
}
