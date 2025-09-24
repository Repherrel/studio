import { cn } from "@/lib/utils";

type BlurredPiiProps = {
  children: React.ReactNode;
  isBlurred: boolean;
  className?: string;
  text?: string;
};

export default function BlurredPii({ children, isBlurred, className, text = "sign in with work email to unlimited view profiles freely" }: BlurredPiiProps) {
  if (!isBlurred) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn("relative", className)}>
      <div className="blur-sm select-none">{children}</div>
      <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
        <p className="text-xs font-semibold text-foreground/70 p-1 rounded-md bg-secondary text-center">
          {text}
        </p>
      </div>
    </div>
  );
}
