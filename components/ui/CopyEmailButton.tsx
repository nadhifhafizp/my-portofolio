"use client";

import { useEffect, useRef, useState } from "react";
import { FaCheck, FaCopy } from "react-icons/fa";

interface CopyEmailButtonProps {
  email: string;
  fallbackUrl: string;
}

export default function CopyEmailButton({
  email,
  fallbackUrl,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(fallbackUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy email address"
      className="inline-flex items-center gap-2 px-4 min-h-11 py-3 rounded-xl bg-white/90 border border-[#18181B]/12 text-[#18181B] text-xs sm:text-sm font-bold hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <FaCheck size={12} className="text-[#15803D]" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <FaCopy size={12} />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
