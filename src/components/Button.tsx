import { ComponentProps } from "react";

interface ButtonProps extends ComponentProps<"button"> {}

export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className="cursor-pointer py-4 px-6 text-center rounded-md border dark:border-white/50 dark:bg-white/5 backdrop:blur-xs text-4 hover:brightness-55 border-black/50 bg-black/5"
    >
      {children}
    </button>
  );
}
