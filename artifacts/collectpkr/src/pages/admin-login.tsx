import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const ADMIN_USERNAME = "admin101";
const ADMIN_PASSWORD = "Amijan101?";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.username || !form.password) {
      toast({ title: "Error", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      if (form.username === ADMIN_USERNAME && form.password === ADMIN_PASSWORD) {
        sessionStorage.setItem("admin_auth", "true");
        setLocation("/admin");
      } else {
        toast({ title: "Access Denied", description: "Invalid username or password.", variant: "destructive" });
        setIsLoading(false);
      }
    }, 800);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "hsl(var(--background))" }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 80% 60% at 50% 0%, hsla(43,96%,56%,0.08) 0%, transparent 70%)"
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: "hsla(43,96%,56%,0.15)" }}
          >
            <ShieldCheck size={28} style={{ color: "hsl(var(--primary))" }} />
          </div>
          <h1 className="text-3xl font-bold" style={{ color: "hsl(var(--foreground))" }}>Admin Login</h1>
          <p className="mt-1 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
            Restricted access — authorized personnel only
          </p>
        </div>

        <Card style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="username" style={{ color: "hsl(var(--foreground))" }}>Username</Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Enter admin username"
                  value={form.username}
                  onChange={handleChange}
                  data-testid="input-admin-username"
                  style={{
                    background: "hsl(var(--input))",
                    border: "1px solid hsl(var(--border))",
                    color: "hsl(var(--foreground))"
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: "hsl(var(--foreground))" }}>Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter admin password"
                    value={form.password}
                    onChange={handleChange}
                    data-testid="input-admin-password"
                    style={{
                      background: "hsl(var(--input))",
                      border: "1px solid hsl(var(--border))",
                      color: "hsl(var(--foreground))",
                      paddingRight: "2.75rem"
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    data-testid="button-toggle-password"
                    className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity"
                    style={{ color: "hsl(var(--foreground))" }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                data-testid="button-admin-login"
                className="w-full font-semibold py-3 text-base"
                style={{
                  background: "hsl(var(--primary))",
                  color: "hsl(var(--primary-foreground))"
                }}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 justify-center">
                    <ShieldCheck size={18} /> Login as Admin
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
