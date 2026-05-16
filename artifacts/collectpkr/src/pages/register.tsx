import { useState } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { register } from "@/lib/api";

export default function Register() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    whatsapp: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.username || !form.email || !form.password || !form.whatsapp) {
      toast({ title: "Error", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      toast({ title: "Error", description: "Please enter a valid email address.", variant: "destructive" });
      return;
    }
    if (form.password.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    const whatsapp = form.whatsapp.startsWith("+") ? form.whatsapp : `+92${form.whatsapp}`;
    const { error } = await register({ ...form, whatsapp });
    setIsLoading(false);
    if (error) {
      toast({ title: "Registration Failed", description: error, variant: "destructive" });
      return;
    }
    setLocation("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10" style={{ background: "hsl(var(--background))" }}>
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
          <Link href="/" data-testid="link-logo">
            <span className="text-2xl font-bold cursor-pointer" style={{ color: "hsl(var(--foreground))" }}>
              Collect<span style={{ color: "hsl(var(--primary))" }}>PKR</span>
            </span>
          </Link>
          <h1 className="text-3xl font-bold mt-4" style={{ color: "hsl(var(--foreground))" }}>Create Account</h1>
          <p className="mt-1 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
            Start earning 2% daily on your investment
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
                  placeholder="Choose a username"
                  value={form.username}
                  onChange={handleChange}
                  data-testid="input-username"
                  style={{
                    background: "hsl(var(--input))",
                    border: "1px solid hsl(var(--border))",
                    color: "hsl(var(--foreground))"
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" style={{ color: "hsl(var(--foreground))" }}>Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  data-testid="input-email"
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
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    data-testid="input-password"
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

              <div className="space-y-2">
                <Label htmlFor="whatsapp" style={{ color: "hsl(var(--foreground))" }}>WhatsApp Number</Label>
                <div className="flex gap-2">
                  <span
                    className="flex items-center px-3 rounded-md text-sm font-medium"
                    style={{
                      background: "hsl(var(--input))",
                      border: "1px solid hsl(var(--border))",
                      color: "hsl(var(--muted-foreground))"
                    }}
                  >
                    +92
                  </span>
                  <Input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    placeholder="3001234567"
                    value={form.whatsapp}
                    onChange={handleChange}
                    data-testid="input-whatsapp"
                    style={{
                      background: "hsl(var(--input))",
                      border: "1px solid hsl(var(--border))",
                      color: "hsl(var(--foreground))"
                    }}
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                data-testid="button-register"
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
                    Creating account...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 justify-center">
                    <UserPlus size={18} /> Create Account
                  </span>
                )}
              </Button>
            </form>

            <p className="text-center mt-6 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
              Already have an account?{" "}
              <Link href="/login" data-testid="link-login" className="font-semibold hover:underline" style={{ color: "hsl(var(--primary))" }}>
                Login here
              </Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
