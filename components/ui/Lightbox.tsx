"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt?: string;
  title?: string;
  description?: string;
}

export default function Lightbox({
  isOpen,
  onClose,
  imageSrc,
  imageAlt = "Preview",
  title,
  description,
}: LightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-w-4xl w-full bg-[#071B33] border border-[#1E3A5F] rounded-2xl overflow-hidden shadow-2xl p-4 sm:p-6 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 text-white hover:text-[#D9A321] transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden rounded-xl bg-slate-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>

        {(title || description) && (
          <div className="mt-4 pt-3 border-t border-[#1E3A5F]">
            {title && (
              <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
            )}
            {description && (
              <p className="text-sm text-slate-300">{description}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
