import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  Gift,
  Camera,
  LogOut,
  Activity,
  TrendingUp,
  TrendingDown,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

type FilterOption = "2" | "10" | "30";

type ActivityItem = {
  id: number;
  type: "deposit" | "withdrawal" | "referral" | "earning";
  label: string;
  amount: number;
  date: string;
  daysAgo: number;
  status: "completed" | "pending";
};

const MOCK_ACTIVITY: ActivityItem[] = [
  { id: 1, type: "deposit",    label: "Deposit via Easypaisa",   amount: 5000,  date: "May 16, 2026", daysAgo: 0,  status: "completed" },
  { id: 2, type: "earning",    label: "Daily Return (2%)",       amount: 100,   date: "May 16, 2026", daysAgo: 0,  status: "completed" },
  { id: 3, type: "referral",   label: "Referral Bonus",          amount: 250,   date: "May 15, 2026", daysAgo: 1,  status: "completed" },
  { id: 4, type: "earning",    label: "Daily Return (2%)",       amount: 100,   date: "May 15, 2026", daysAgo: 1,  status: "completed" },
  { id: 5, type: "withdrawal", label: "Withdrawal via JazzCash", amount: -2000, date: "May 13, 2026", daysAgo: 3,  status: "completed" },
  { id: 6, type: "deposit",    label: "Deposit via Bank",        amount: 10000, date: "May 10, 2026", daysAgo: 6,  status: "completed" },
  { id: 7, type: "earning",    label: "Daily Return (2%)",       amount: 200,   date: "May 10, 2026", daysAgo: 6,  status: "completed" },
  { id: 8, type: "referral",   label: "Referral Bonus",          amount: 500,   date: "May 8, 2026",  daysAgo: 8,  status: "completed" },
  { id: 9, type: "deposit",    label: "Deposit via Binance",     amount: 8000,  date: "May 5, 2026",  daysAgo: 11, status: "completed" },
  { id: 10,type: "withdrawal", label: "Withdrawal via Easypaisa",amount: -3000, date: "Apr 25, 2026", daysAgo: 21, status: "completed" },
  { id: 11,type: "earning",    label: "Daily Return (2%)",       amount: 160,   date: "Apr 20, 2026", daysAgo: 26, status: "completed" },
  { id: 12,type: "referral",   label: "Referral Bonus",          amount: 300,   date: "Apr 18, 2026", daysAgo: 28, status: "completed" },
];

const ACTIVITY_ICONS = {
  deposit:    { icon: ArrowDownCircle, color: "#22c55e",  bg: "rgba(34,197,94,0.12)"  },
  withdrawal: { icon: ArrowUpCircle,   color: "#ef4444",  bg: "rgba(239,68,68,0.12)"  },
  referral:   { icon: Gift,            color: "#a855f7",  bg: "rgba(168,85,247,0.12)" },
  earning:    { icon: TrendingUp,      color: "#f59e0b",  bg: "rgba(245,158,11,0.12)" },
};

const FILTER_DAYS: { label: string; value: FilterOption }[] = [
  { label: "Last 2 Days",  value: "2"  },
  { label: "Last 10 Days", value: "10" },
  { label: "Last 30 Days", value: "30" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }),
};

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [avatar, setAvatar] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterOption>("10");
  const [filterOpen, setFilterOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const user = { username: "ali_raza", email: "ali.raza@gmail.com" };

  const stats = [
    { label: "Total Balance",     value: "Rs. 18,910", icon: Wallet,          color: "#f59e0b", bg: "rgba(245,158,11,0.12)"  },
    { label: "Total Deposit",     value: "Rs. 23,000", icon: ArrowDownCircle, color: "#22c55e", bg: "rgba(34,197,94,0.12)"   },
    { label: "Total Withdrawal",  value: "Rs. 5,000",  icon: ArrowUpCircle,   color: "#ef4444", bg: "rgba(239,68,68,0.12)"   },
    { label: "Referral Earnings", value: "Rs. 1,050",  icon: Gift,            color: "#a855f7", bg: "rgba(168,85,247,0.12)"  },
  ];

  const filteredActivity = MOCK_ACTIVITY.filter((a) => a.daysAgo <= Number(filter));
  const activeFilterLabel = FILTER_DAYS.find((f) => f.value === filter)?.label ?? "Last 10 Days";

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <div className="min-h-screen" style={{ background: "hsl(var(--background))" }}>

      {/* Navbar */}
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6 py-4"
        style={{ background: "hsl(var(--card))", borderBottom: "1px solid hsl(var(--border))" }}
      >
        <span className="text-xl font-bold" style={{ color: "hsl(var(--foreground))" }}>
          Collect<span style={{ color: "hsl(var(--primary))" }}>PKR</span>
        </span>
        <button
          onClick={() => setLocation("/")}
          data-testid="button-logout"
          className="flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-lg transition-opacity hover:opacity-70"
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* ── Profile Section ── */}
        <motion.div
          initial="hidden" animate="visible" custom={0} variants={fadeUp}
        >
          <Card style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
            <CardContent className="p-5 sm:p-7">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden flex items-center justify-center text-3xl font-bold"
                    style={{ background: "hsla(43,96%,56%,0.18)", color: "hsl(var(--primary))", border: "3px solid hsl(var(--primary))" }}
                    data-testid="img-avatar"
                  >
                    {avatar
                      ? <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                      : user.username[0].toUpperCase()
                    }
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    data-testid="button-upload-avatar"
                    className="absolute bottom-0 right-0 w-7 h-7 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                    style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
                    title="Upload profile picture"
                  >
                    <Camera size={13} />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                    data-testid="input-avatar-upload"
                  />
                </div>

                {/* User info */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "hsl(var(--foreground))" }}>
                    {user.username}
                  </h2>
                  <p className="text-sm mt-0.5" style={{ color: "hsl(var(--muted-foreground))" }}>
                    {user.email}
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-2 mt-3">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: "rgba(34,197,94,0.15)", color: "#22c55e" }}
                    >
                      Active Investor
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: "hsla(43,96%,56%,0.15)", color: "hsl(var(--primary))" }}
                    >
                      2% Daily
                    </span>
                  </div>
                </div>

                {/* Settings button */}
                <Button
                  variant="outline"
                  size="sm"
                  data-testid="button-settings"
                  className="sm:ml-auto text-xs"
                  style={{ border: "1px solid hsl(var(--border))", color: "hsl(var(--muted-foreground))" }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera size={13} className="mr-1.5" />
                  Change Photo
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Stats Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map(({ label, value, icon: Icon, color, bg }, i) => (
            <motion.div key={label} initial="hidden" animate="visible" custom={i + 1} variants={fadeUp}>
              <Card
                data-testid={`card-stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
                style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                className="h-full"
              >
                <CardContent className="p-4 sm:p-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: bg }}
                  >
                    <Icon size={20} style={{ color }} />
                  </div>
                  <p className="text-xs sm:text-sm font-medium mb-1" style={{ color: "hsl(var(--muted-foreground))" }}>
                    {label}
                  </p>
                  <p className="text-base sm:text-lg font-bold leading-tight" style={{ color: "hsl(var(--foreground))" }}>
                    {value}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ── Recent Activity ── */}
        <motion.div initial="hidden" animate="visible" custom={6} variants={fadeUp}>
          <Card style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
            <CardContent className="p-5 sm:p-7">

              {/* Section header */}
              <div className="flex items-center justify-between mb-5 gap-3">
                <div className="flex items-center gap-2">
                  <Activity size={18} style={{ color: "hsl(var(--primary))" }} />
                  <h3 className="font-bold text-base sm:text-lg" style={{ color: "hsl(var(--foreground))" }}>
                    Recent Activity
                  </h3>
                </div>

                {/* Filter dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setFilterOpen(!filterOpen)}
                    data-testid="button-filter-toggle"
                    className="flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-2 rounded-lg transition-colors"
                    style={{
                      background: "hsla(43,96%,56%,0.12)",
                      color: "hsl(var(--primary))",
                      border: "1px solid hsla(43,96%,56%,0.25)"
                    }}
                  >
                    {activeFilterLabel}
                    <ChevronDown size={14} className={`transition-transform ${filterOpen ? "rotate-180" : ""}`} />
                  </button>
                  {filterOpen && (
                    <div
                      className="absolute right-0 top-full mt-1 rounded-lg shadow-xl z-10 overflow-hidden min-w-[140px]"
                      style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                    >
                      {FILTER_DAYS.map(({ label, value }) => (
                        <button
                          key={value}
                          onClick={() => { setFilter(value); setFilterOpen(false); }}
                          data-testid={`filter-option-${value}`}
                          className="w-full text-left px-4 py-2.5 text-sm transition-colors hover:opacity-80"
                          style={{
                            background: filter === value ? "hsla(43,96%,56%,0.12)" : "transparent",
                            color: filter === value ? "hsl(var(--primary))" : "hsl(var(--foreground))",
                            fontWeight: filter === value ? 600 : 400
                          }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Activity list */}
              <div className="space-y-3">
                {filteredActivity.length === 0 ? (
                  <div className="text-center py-10">
                    <TrendingDown size={32} className="mx-auto mb-2 opacity-30" style={{ color: "hsl(var(--muted-foreground))" }} />
                    <p className="text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>No activity found for this period.</p>
                  </div>
                ) : (
                  filteredActivity.map((item, i) => {
                    const { icon: Icon, color, bg } = ACTIVITY_ICONS[item.type];
                    const isNegative = item.amount < 0;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.3 }}
                        data-testid={`activity-item-${item.id}`}
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl"
                        style={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))" }}
                      >
                        <div
                          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: bg }}
                        >
                          <Icon size={17} style={{ color }} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate" style={{ color: "hsl(var(--foreground))" }}>
                            {item.label}
                          </p>
                          <p className="text-xs mt-0.5" style={{ color: "hsl(var(--muted-foreground))" }}>
                            {item.date}
                          </p>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <p
                            className="text-sm font-bold"
                            style={{ color: isNegative ? "#ef4444" : "#22c55e" }}
                          >
                            {isNegative ? `-Rs. ${Math.abs(item.amount).toLocaleString()}` : `+Rs. ${item.amount.toLocaleString()}`}
                          </p>
                          <span
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{
                              background: item.status === "completed" ? "rgba(34,197,94,0.12)" : "rgba(245,158,11,0.12)",
                              color: item.status === "completed" ? "#22c55e" : "#f59e0b"
                            }}
                          >
                            {item.status}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>

              {filteredActivity.length > 0 && (
                <p className="text-xs text-center mt-4" style={{ color: "hsl(var(--muted-foreground))" }}>
                  Showing {filteredActivity.length} transaction{filteredActivity.length !== 1 ? "s" : ""} from the {activeFilterLabel.toLowerCase()}
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
