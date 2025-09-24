import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import Link from "next/link";
import { Lock } from "lucide-react";

type BlurredPiiProps = {
  children: React.ReactNode;
  isBlurred: boolean;
  className?: string;
  displayType?: 'button' | 'icon' | 'none';
};

export default function BlurredPii({ children, isBlurred, className, displayType = 'button' }: BlurredPiiProps) {
  if (!isBlurred) {
    return <div className={className}>{children}</div>;
  }

  let promptContent;
  switch (displayType) {
    case 'button':
      promptContent = (
        <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
          <Button asChild size="sm">
              <Link href="/login">
                  <Lock className="mr-2 h-4 w-4"/>
                  Sign in to view
              </Link>
          </Button>
        </div>
      );
      break;
    case 'icon':
      promptContent = (
        <div className="absolute inset-0 flex items-center justify-start pointer-events-none">
            <Lock className="h-4 w-4 text-muted-foreground ml-1" />
        </div>
      );
      break;
    case 'none':
    default:
      promptContent = null;
      break;
  }


  return (
    <div className={cn("relative", className)}>
      <div className="blur-sm select-none pointer-events-none">{children}</div>
      {promptContent}
    </div>
  );
}
