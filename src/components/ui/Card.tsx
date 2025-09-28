import { cn } from "@/lib/utils";

export default function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}
