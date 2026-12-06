"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ColorFormat } from "@/app/lib/colorFormats";

interface PaletteContextValue {
  format: ColorFormat;
  setFormat: (format: ColorFormat) => void;
  /** Which thing was just copied, so it can say "Copied" for a moment. */
  copiedKey: string | null;
  /** The last message, for the screen reader and the status line. */
  status: string;
  copy: (text: string, message: string, key: string) => Promise<void>;
}

const PaletteContext = createContext<PaletteContextValue | null>(null);

/**
 * One color format and one copy status shared by every palette section, so
 * switching to RGB changes the palette, the study and the ramps together.
 */
export const PaletteProvider = ({ children }: { children: ReactNode }) => {
  const [format, setFormatState] = useState<ColorFormat>("hex");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const setFormat = useCallback((next: ColorFormat) => {
    setFormatState(next);
    setCopiedKey(null);
  }, []);

  const copy = useCallback(
    async (text: string, message: string, key: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        setStatus(
          "We couldn't reach your clipboard. Select the value and copy it.",
        );
        return;
      }
      setCopiedKey(key);
      setStatus(message);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopiedKey(null), 1400);
    },
    [],
  );

  return (
    <PaletteContext.Provider
      value={{ format, setFormat, copiedKey, status, copy }}
    >
      {children}
    </PaletteContext.Provider>
  );
};

export function usePalette() {
  const value = useContext(PaletteContext);
  if (!value) throw new Error("usePalette must be used inside PaletteProvider");
  return value;
}
