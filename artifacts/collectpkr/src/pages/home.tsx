import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ShieldCheck, 
  Zap, 
  Clock, 
  Headset, 
  ArrowRight, 
  TrendingUp, 
  Wallet, 
  Building2 
} from "lucide-react";
import { SiBinance } from "react-icons/si";
import { Link } from "wouter";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold font-serif text-xl">
              C
            </div>
            <span className="font-serif font-bold text-xl tracking-tight text-white">
              Collect<span className="text-primary">PKR</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" data-testid="link-login">
              <Button variant="outline" className="hidden sm:inline-flex border-primary/50 text-primary hover:bg-primary/10 hover:text-primary" data-testid="button-login">
                Login
              </Button>
            </Link>
            <Link href="/register" data-testid="link-register">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold" data-testid="button-register">
                Register
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Secure Daily Returns
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl lg:text-7xl font-bold font-serif mb-6 leading-tight text-white">
                Make Your Wealth <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">
                  Work For You
                </span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Join Pakistan's premium investment platform. Start with as little as Rs. 2,000 and earn a consistent 2% daily return, securely and transparently.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/register" data-testid="link-hero-register">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-hero-get-started">
                    Get Started Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-14 px-8 text-lg border-white/20 text-white hover:bg-white/5"
                  data-testid="button-hero-learn-more"
                  onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                >
                  How it works
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="text-center py-4 md:py-0"
            >
              <div className="text-4xl font-bold font-serif text-white mb-2">Rs. 2,000</div>
              <div className="text-muted-foreground font-medium uppercase tracking-wider text-sm">Minimum Investment</div>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="text-center py-4 md:py-0"
            >
              <div className="text-4xl font-bold font-serif text-primary mb-2">2.0%</div>
              <div className="text-muted-foreground font-medium uppercase tracking-wider text-sm">Daily Return</div>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.4 }}
              className="text-center py-4 md:py-0"
            >
              <div className="text-4xl font-bold font-serif text-white mb-2">4+</div>
              <div className="text-muted-foreground font-medium uppercase tracking-wider text-sm">Withdrawal Methods</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 lg:py-32 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Simple, Transparent Process</h2>
            <p className="text-muted-foreground text-lg">Start building your portfolio in three straightforward steps. No hidden fees, no complicated terms.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            {[
              {
                step: "01",
                title: "Create Account",
                desc: "Sign up in less than a minute. Secure your account and access your dashboard.",
                icon: ShieldCheck
              },
              {
                step: "02",
                title: "Make Deposit",
                desc: "Invest starting from Rs. 2,000 using your preferred local or crypto payment method.",
                icon: Wallet
              },
              {
                step: "03",
                title: "Earn & Withdraw",
                desc: "Watch your investment grow by 2% daily. Withdraw your earnings at any time.",
                icon: TrendingUp
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.2 }}
                className="relative bg-card/50 backdrop-blur-sm border border-white/5 p-8 rounded-2xl text-center group hover:bg-card hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto bg-background border border-white/10 rounded-full flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300 shadow-xl">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-primary font-serif font-bold text-xl mb-2 opacity-50">Step {item.step}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Flexible Withdrawals</h2>
              <p className="text-muted-foreground text-lg">Access your funds through Pakistan's most trusted payment gateways and global crypto networks.</p>
            </div>
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground" data-testid="button-view-limits">
              View Limits & Fees
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { name: "Easypaisa", icon: Zap, color: "text-green-500" },
              { name: "JazzCash", icon: Zap, color: "text-red-500" }, // Using Zap as placeholder for local wallets
              { name: "Bank Transfer", icon: Building2, color: "text-blue-400" },
              { name: "Binance", icon: SiBinance, color: "text-yellow-400" }
            ].map((method, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.1 }}
                className="bg-background border border-white/10 p-6 rounded-xl flex flex-col items-center justify-center gap-4 hover:border-white/30 transition-colors"
              >
                <method.icon className={`h-10 w-10 ${method.color}`} />
                <span className="font-semibold text-white">{method.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Why Choose CollectPKR</h2>
            <p className="text-muted-foreground text-lg">We prioritize security, transparency, and consistent returns for our investors.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Bank-Grade Security", desc: "Your funds and data are protected with industry-leading encryption.", icon: ShieldCheck },
              { title: "Lightning Fast", desc: "Automated withdrawal processing ensures you get your money quickly.", icon: Zap },
              { title: "Transparent Metrics", desc: "Track your daily earnings and portfolio growth in real-time.", icon: TrendingUp },
              { title: "24/7 Support", desc: "Our dedicated team is always ready to assist you with any queries.", icon: Headset }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-card/30 border-white/5 h-full hover:bg-card/80 transition-colors duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Ready to start earning?</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of Pakistanis who are already growing their wealth with CollectPKR.
          </p>
          <Link href="/register" data-testid="link-bottom-cta">
            <Button size="lg" className="h-14 px-10 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-bottom-cta">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary font-bold font-serif text-xl">
                C
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight text-white">
                Collect<span className="text-primary">PKR</span>
              </span>
            </div>
            <p className="text-muted-foreground font-medium">
              Premium investment platform for a modern Pakistan.
            </p>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground/60">
            <p>&copy; {new Date().getFullYear()} CollectPKR. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
