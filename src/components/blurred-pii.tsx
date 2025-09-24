import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import Link from "next/link";
import { Lock } from "lucide-react";

type BlurredPiiProps = {
  children: React.ReactNode;
  isBlurred: boolean;
  className?: string;
};

export default function BlurredPii({ children, isBlurred, className }: BlurredPiiProps) {
  if (!isBlurred) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn("relative", className)}>
      <div className="blur-sm select-none">{children}</div>
      <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
        <Button asChild size="sm">
            <Link href="/login">
                <Lock className="mr-2 h-4 w-4"/>
                Sign in to view
            </Link>
        </Button>
      </div>
    </div>
  );
}
