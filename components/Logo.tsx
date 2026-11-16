import { LOGO } from "@/content/generated/logo";

/** SG monogram traced from the original logo. Colours come from --logo-s / --logo-g. */
export default function Logo({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${LOGO.w} ${LOGO.h}`} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={LOGO.s} fill="var(--logo-s)" fillRule="evenodd" />
      <path d={LOGO.g} fill="var(--logo-g)" fillRule="evenodd" />
    </svg>
  );
}
