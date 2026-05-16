import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground flex-col gap-6 p-4">
      <h1 className="text-6xl font-serif font-bold text-primary">404</h1>
      <p className="text-muted-foreground text-center text-lg">The page you're looking for doesn't exist or has been moved.</p>
      <Link href="/">
        <Button size="lg" className="font-semibold" data-testid="button-return-home">
          Return Home
        </Button>
      </Link>
    </div>
  );
}
