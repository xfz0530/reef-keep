import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground p-4">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-6xl font-bold tracking-tighter glow-text">
          Reef Keep
        </h1>
        <p className="text-xl text-muted-foreground">
          The ultimate maintenance companion for your saltwater aquarium.
          Track equipment, schedule tasks, and monitor water parameters.
        </p>
        
        <div className="flex gap-4 justify-center pt-8">
          <Link href="/dashboard">
            <Button size="lg" className="text-lg px-8 glow-card hover:bg-primary/20 border-primary text-primary">
              Go to Dashboard
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg" variant="outline" className="text-lg px-8">
              View Pricing
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
