import type { HTMLAttributes } from "react";
import { useInView } from "../hooks/useInView";

type RevealProps = HTMLAttributes<HTMLDivElement>;

export function Reveal({ className, ...props }: RevealProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal${isVisible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      {...props}
    />
  );
}
