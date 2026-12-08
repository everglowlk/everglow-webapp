import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  split?: boolean;
  className?: string;
};

/** Eyebrow + two-tone Righteous title (white + glow), as used throughout the brand guidelines. */
export function SectionHeading({ eyebrow, title, accent, intro, id, as: Tag = "h2", split = true, className }: Props) {
  return (
    <div className={["section-head", split && intro ? "section-head--split" : "", className].filter(Boolean).join(" ")}>
      <div style={{ display: "grid", gap: "1.2rem" }} data-reveal suppressHydrationWarning>
        <p className="eyebrow">{eyebrow}</p>
        <Tag id={id} className={Tag === "h1" ? "display" : "title"}>
          {title}
          {accent ? (
            <>
              {" "}
              <span className="accent">{accent}</span>
            </>
          ) : null}
        </Tag>
      </div>
      {intro ? (
        <p className="lead" style={{ maxWidth: "36rem" }} data-reveal suppressHydrationWarning>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
