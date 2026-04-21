import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  weight?: "normal" | "bold" | "black";
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = "center",
  light = false,
  weight = "black",
}: SectionHeaderProps) {
  const weightClass =
    weight === "normal" ? "font-normal" : weight === "bold" ? "font-bold" : "font-black";

  return (
    <div className={cn("mb-12", align === "center" && "text-center")}>
      {label && (
        <span className="inline-block text-ole-red font-heading font-bold text-xs uppercase tracking-[0.2em] mb-3">
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-heading text-3xl md:text-4xl uppercase tracking-wide leading-tight",
          weightClass,
          light ? "text-white" : "text-ole-dark"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            light ? "text-white/70" : "text-ole-gray"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-5 flex items-center gap-2",
          align === "center" && "justify-center"
        )}
      >
        <div className="h-0.5 w-10 bg-ole-red" />
        <div className="h-1.5 w-1.5 rounded-full bg-ole-red" />
        <div className="h-0.5 w-10 bg-ole-red" />
      </div>
    </div>
  );
}
