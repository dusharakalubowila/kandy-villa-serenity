import SectionReveal from "./SectionReveal";

type Align = "center" | "left";

const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: Align;
}) => {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const ornamentJustify = align === "center" ? "justify-center" : "justify-start";
  return (
    <SectionReveal className={`max-w-3xl ${alignClass}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <div className={`ornament ${ornamentJustify}`}>
        <span className="ornament-dot" />
      </div>
      <h2 className="font-heading text-[2.25rem] md:text-5xl lg:text-[3.5rem] font-medium text-primary leading-[1.05] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 font-body text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
          {subtitle}
        </p>
      )}
    </SectionReveal>
  );
};

export default SectionHeader;
