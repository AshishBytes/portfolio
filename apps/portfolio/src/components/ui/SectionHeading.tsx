import { cn } from "../../lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  indexLabel?: string;
  title: string;
  titleId?: string;
  description?: string;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  indexLabel,
  title,
  titleId,
  description,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {(eyebrow || indexLabel) && (
        <p className="eyebrow flex items-center gap-2.5">
          {indexLabel && (
            <span
              aria-hidden="true"
              className="font-mono text-[0.68rem] font-semibold tracking-[0.14em] text-subtle"
            >
              [ {indexLabel} ]
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <h2
        id={titleId}
        className={cn(
          "display-heading mt-3 text-3xl leading-tight sm:text-4xl",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
