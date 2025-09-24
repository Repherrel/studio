import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import Link from "next/link";
import { Lock } from "lucide-react";

type BlurredPiiProps = {
  children: React.ReactNode;
  isBlurred: boolean;
  className?: string;
  isLinked?: boolean;
};

export default function BlurredPii({ children, isBlurred, className, isLinked }: BlurredPiiProps) {
  if (!isBlurred) {
    return <div className={className}>{children}</div>;
  }

  const promptContent = (
    <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
      <Button asChild={!isLinked} size="sm">
          {isLinked ? (
            <div className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-9 px-3">
              <Lock className="mr-2 h-4 w-4" />
              Sign in to view
            </div>
          ) : (
            <Link href="/login">
                <Lock className="mr-2 h-4 w-4"/>
                Sign in to view
            </Link>
          )}
      </Button>
    </div>
  );

  return (
    <div className={cn("relative", className)}>
      <div className="blur-sm select-none">{children}</div>
      {promptContent}
    </div>
  );
}
