import { Briefcase } from "lucide-react";

export function Header() {
  return (
    <header className="bg-card border-b sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Briefcase className="h-8 w-8 text-primary" />
            <span className="ml-3 text-2xl font-bold text-foreground font-headline">
              ResumeAce
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
