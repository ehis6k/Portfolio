import { cn } from "@/lib/utils";
import * as React from "react";

/**
 * Typography components. Sizes come from base.css (h1, h2, h3, .lead).
 */

export function H1({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      className={cn(
        "text-ink",
        className
      )}
      {...props}
    />
  );
}

export function H2({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn(
        "text-ink",
        className
      )}
      {...props}
    />
  );
}

export function H3({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-ink",
        className
      )}
      {...props}
    />
  );
}

export function H4({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h4
      className={cn(
        "font-display text-xl text-ink",
        className
      )}
      {...props}
    />
  );
}

export function Lead({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "lead text-ink-2",
        className
      )}
      {...props}
    />
  );
}

export function Body({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-base text-ink-2",
        "max-w-prose",
        className
      )}
      {...props}
    />
  );
}

export function Small({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <small
      className={cn("text-xs text-muted md:text-sm", className)}
      {...props}
    />
  );
}

export function Code({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <code
      className={cn(
        "font-mono text-sm bg-paper-2 text-ink px-1.5 py-0.5 rounded",
        "border border-rule",
        className
      )}
      {...props}
    />
  );
}

export function Pre({
  className,
  ...props
}: React.HTMLAttributes<HTMLPreElement>) {
  return (
    <pre
      className={cn(
        "font-mono text-sm bg-paper-2 text-ink p-4 rounded-lg overflow-x-auto",
        "border border-rule",
        "max-w-full",
        className
      )}
      {...props}
    />
  );
}

