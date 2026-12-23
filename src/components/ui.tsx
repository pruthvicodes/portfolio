import type { ComponentProps, ReactNode } from "react";

// Shared building blocks: buttons, tags, page sections.

const buttonBase =
  "inline-flex items-center justify-center rounded-[10px] px-5 py-3 text-[15px] font-semibold transition-colors";

const buttonVariants = {
  // Ink text on orange: white text would be too faint on this orange.
  primary: "bg-accent text-ink hover:bg-ink hover:text-cream",
  secondary: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-cream",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof buttonVariants }) {
  return <a className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...props} />;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">{children}</li>
  );
}

export function TextLink(props: ComponentProps<"a">) {
  return (
    <a
      className="font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
      {...props}
    />
  );
}

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-6 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-lg text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
