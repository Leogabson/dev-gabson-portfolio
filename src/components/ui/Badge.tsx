import { cn } from "@/lib/utils";

export default function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "px-3 py-1 text-sm bg-slate-100 text-slate-800 rounded-full dark:bg-slate-700 dark:text-slate-200",
        className
      )}
    >
      {children}
    </span>
  );
}
