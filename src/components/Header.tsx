import { Briefcase, LogOut } from "lucide-react";
import { useAuth } from "@/app/auth/auth-provider";
import { auth } from "@/app/auth/firebase";
import { Button } from "./ui/button";
import Link from "next/link";
import { signOut } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";

export function Header() {
  const { user, loading } = useAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      toast({ title: "Signed Out", description: "You have been successfully signed out." });
    } catch (error: any) {
      toast({ title: "Error", description: `Failed to sign out: ${error.message}`, variant: "destructive" });
    }
  };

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
          <div className="flex items-center gap-4">
            {loading ? null : user ? (
              <>
                <span className="text-sm text-muted-foreground hidden sm:inline">Welcome, {user.email}</span>
                <Button variant="ghost" size="icon" onClick={handleSignOut} aria-label="Sign out">
                  <LogOut className="h-5 w-5" />
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="ghost">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
