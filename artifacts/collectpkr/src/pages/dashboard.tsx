import { motion } from "framer-motion";
import { TrendingUp, Wallet, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen" style={{ background: "hsl(var(--background))" }}>
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: "hsl(var(--card))", borderBottom: "1px solid hsl(var(--border))" }}
      >
        <span className="text-xl font-bold" style={{ color: "hsl(var(--foreground))" }}>
          Collect<span style={{ color: "hsl(var(--primary))" }}>PKR</span>
        </span>
        <Button
          variant="ghost"
          data-testid="button-logout"
          onClick={() => setLocation("/")}
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          Logout
        </Button>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold mb-2" style={{ color: "hsl(var(--foreground))" }}>
            Welcome to Dashboard
          </h1>
          <p style={{ color: "hsl(var(--muted-foreground))" }} className="mb-8">
            Your full dashboard is coming soon. Stay tuned!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Wallet, label: "Total Investment", value: "Rs. 0" },
              { icon: TrendingUp, label: "Total Earned", value: "Rs. 0" },
              { icon: Clock, label: "Daily Return (2%)", value: "Rs. 0" },
            ].map(({ icon: Icon, label, value }) => (
              <Card key={label} style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
                <CardContent className="p-6 flex items-center gap-4">
                  <div
                    className="p-3 rounded-full"
                    style={{ background: "hsla(43,96%,56%,0.15)" }}
                  >
                    <Icon size={22} style={{ color: "hsl(var(--primary))" }} />
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>{label}</p>
                    <p className="text-xl font-bold" style={{ color: "hsl(var(--foreground))" }}>{value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
