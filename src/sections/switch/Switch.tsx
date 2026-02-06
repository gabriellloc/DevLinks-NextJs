"use client";
import { useTheme } from "next-themes";

import * as Switcher from "@radix-ui/react-switch";

import { MoonStar } from "lucide-react";
import { Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function Switch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const isDark = theme !== "dark";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex justify-center">
      <Switcher.Root
        className="relative h-6 w-16 cursor-pointer rounded-full backdrop:blur-xs bg-black/5 dark:bg-white/5 border border-black/50 dark:border-white/50 outline-none data-[state=checked]:bg-black/20"
        onClick={() => {
          setTheme(theme === "dark" ? "light" : "dark");
          console.log(theme);
        }}
        checked={isDark}
      >
        <Switcher.Thumb className="flex items-center justify-center size-8 -translate-y-1.5 rounded-full bg-white transition-transform duration-100 will-change-transform data-[state=checked]:translate-x-9 shadow-2xl">
          {theme === "dark" ? (
            <MoonStar className="text-black" />
          ) : (
            <Sun className="text-black" />
          )}
        </Switcher.Thumb>
      </Switcher.Root>
    </div>
  );
}
