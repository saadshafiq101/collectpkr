import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  LayoutDashboard,
  LogOut,
  Eye,
  EyeOff,
  X,
  KeyRound,
  Menu,
  ChevronRight,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

type User = {
  id: number;
  username: string;
  email: string;
  whatsapp: string;
  joinedAt: string;
  status: "active" | "inactive";
};

const MOCK_USERS: User[] = [
  { id: 1, username: "ali_raza", email: "ali.raza@gmail.com", whatsapp: "+923001234567", joinedAt: "2026-05-10", status: "active" },
  { id: 2, username: "sana_khan", email: "sana.khan@outlook.com", whatsapp: "+923121234567", joinedAt: "2026-05-12", status: "active" },
  { id: 3, username: "bilal123", email: "bilal123@yahoo.com", whatsapp: "+923451234567", joinedAt: "2026-05-13", status: "inactive" },
  { id: 4, username: "fatima_noor", email: "fatima.noor@gmail.com", whatsapp: "+923331234567", joinedAt: "2026-05-14", status: "active" },
  { id: 5, username: "usman_tariq", email: "usman.tariq@hotmail.com", whatsapp: "+923211234567", joinedAt: "2026-05-15", status: "active" },
  { id: 6, username: "zara_malik", email: "zara.malik@gmail.com", whatsapp: "+923011234567", joinedAt: "2026-05-16", status: "inactive" },
];

type ActiveSection = "dashboard" | "users";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState<ActiveSection>("users");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem("admin_auth")) {
      setLocation("/admin/login");
    }
  }, [setLocation]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const filteredUsers = MOCK_USERS.filter(
    (u) =>
      u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.whatsapp.includes(searchQuery)
  );

  function openEdit(user: User) {
    setEditingUser(user);
    setNewPassword("");
    setConfirmPassword("");
    setShowNew(false);
    setShowConfirm(false);
  }

  function closeEdit() {
    setEditingUser(null);
  }

  function handleSavePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      toast({ title: "Error", description: "Please fill both fields.", variant: "destructive" });
      return;
    }
    if (newPassword.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters.", variant: "destructive" });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: "Error", description: "Passwords do not match.", variant: "destructive" });
      return;
    }
    setSavingPassword(true);
    setTimeout(() => {
      setSavingPassword(false);
      closeEdit();
      toast({ title: "Password Updated", description: `Password changed for ${editingUser?.username}.` });
    }, 1000);
  }

  const navItems = [
    { id: "dashboard" as ActiveSection, label: "Dashboard", icon: LayoutDashboard },
    { id: "users" as ActiveSection, label: "Users", icon: Users },
  ];

  return (
    <div className="flex min-h-screen" style={{ background: "hsl(var(--background))" }}>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-40 flex flex-col w-64 transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: "hsl(var(--card))", borderRight: "1px solid hsl(var(--border))" }}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid hsl(var(--border))" }}>
          <span className="text-xl font-bold" style={{ color: "hsl(var(--foreground))" }}>
            Collect<span style={{ color: "hsl(var(--primary))" }}>PKR</span>
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden opacity-60 hover:opacity-100"
            style={{ color: "hsl(var(--foreground))" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Admin badge */}
        <div className="px-6 py-4" style={{ borderBottom: "1px solid hsl(var(--border))" }}>
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: "hsla(43,96%,56%,0.2)", color: "hsl(var(--primary))" }}
            >
              A
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "hsl(var(--foreground))" }}>Admin</p>
              <p className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>Super Admin</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setActiveSection(id); setSidebarOpen(false); }}
              data-testid={`nav-${id}`}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all"
              style={{
                background: activeSection === id ? "hsla(43,96%,56%,0.15)" : "transparent",
                color: activeSection === id ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
              }}
            >
              <Icon size={18} />
              {label}
              {activeSection === id && <ChevronRight size={14} className="ml-auto" />}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4" style={{ borderTop: "1px solid hsl(var(--border))" }}>
          <button
            onClick={() => { sessionStorage.removeItem("admin_auth"); setLocation("/admin/login"); }}
            data-testid="button-admin-logout"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all hover:opacity-80"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar */}
        <header
          className="sticky top-0 z-20 flex items-center gap-4 px-4 sm:px-6 py-4"
          style={{ background: "hsl(var(--card))", borderBottom: "1px solid hsl(var(--border))" }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            data-testid="button-open-sidebar"
            className="lg:hidden opacity-70 hover:opacity-100"
            style={{ color: "hsl(var(--foreground))" }}
          >
            <Menu size={22} />
          </button>
          <h1 className="text-lg font-bold" style={{ color: "hsl(var(--foreground))" }}>
            Admin Panel
          </h1>
          <span
            className="ml-auto text-xs px-2 py-1 rounded-full font-medium"
            style={{ background: "hsla(43,96%,56%,0.15)", color: "hsl(var(--primary))" }}
          >
            Super Admin
          </span>
        </header>

        {/* Page body */}
        <main className="flex-1 p-4 sm:p-6">

          {/* Users Section */}
          {activeSection === "users" && (
            <motion.div
              key="users"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              {/* Section header */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
                <div>
                  <h2 className="text-2xl font-bold" style={{ color: "hsl(var(--foreground))" }}>Users</h2>
                  <p className="text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
                    {filteredUsers.length} registered user{filteredUsers.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <div className="sm:ml-auto relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" style={{ color: "hsl(var(--foreground))" }} />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-testid="input-search-users"
                    className="pl-9 w-full sm:w-64"
                    style={{
                      background: "hsl(var(--input))",
                      border: "1px solid hsl(var(--border))",
                      color: "hsl(var(--foreground))"
                    }}
                  />
                </div>
              </div>

              {/* Desktop table */}
              <div className="hidden md:block rounded-xl overflow-hidden" style={{ border: "1px solid hsl(var(--border))" }}>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: "hsl(var(--card))", borderBottom: "1px solid hsl(var(--border))" }}>
                      {["#", "Username", "Email", "WhatsApp", "Joined", "Status", "Action"].map((h) => (
                        <th
                          key={h}
                          className="text-left px-5 py-3 font-semibold"
                          style={{ color: "hsl(var(--muted-foreground))" }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user, i) => (
                      <tr
                        key={user.id}
                        data-testid={`row-user-${user.id}`}
                        style={{
                          background: i % 2 === 0 ? "hsl(var(--background))" : "hsl(var(--card))",
                          borderBottom: "1px solid hsl(var(--border))"
                        }}
                      >
                        <td className="px-5 py-4 font-mono text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                          {user.id}
                        </td>
                        <td className="px-5 py-4 font-medium" style={{ color: "hsl(var(--foreground))" }}>
                          <div className="flex items-center gap-2">
                            <div
                              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                              style={{ background: "hsla(43,96%,56%,0.15)", color: "hsl(var(--primary))" }}
                            >
                              {user.username[0].toUpperCase()}
                            </div>
                            {user.username}
                          </div>
                        </td>
                        <td className="px-5 py-4" style={{ color: "hsl(var(--foreground))" }}>{user.email}</td>
                        <td className="px-5 py-4" style={{ color: "hsl(var(--foreground))" }}>{user.whatsapp}</td>
                        <td className="px-5 py-4 text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>{user.joinedAt}</td>
                        <td className="px-5 py-4">
                          <span
                            className="px-2 py-1 rounded-full text-xs font-semibold"
                            style={{
                              background: user.status === "active" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
                              color: user.status === "active" ? "#22c55e" : "#ef4444"
                            }}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <Button
                            size="sm"
                            onClick={() => openEdit(user)}
                            data-testid={`button-edit-user-${user.id}`}
                            className="text-xs font-medium"
                            style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
                          >
                            Edit
                          </Button>
                        </td>
                      </tr>
                    ))}
                    {filteredUsers.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-5 py-10 text-center" style={{ color: "hsl(var(--muted-foreground))" }}>
                          No users found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="md:hidden space-y-3">
                {filteredUsers.map((user) => (
                  <Card
                    key={user.id}
                    data-testid={`card-user-${user.id}`}
                    style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                            style={{ background: "hsla(43,96%,56%,0.15)", color: "hsl(var(--primary))" }}
                          >
                            {user.username[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-sm" style={{ color: "hsl(var(--foreground))" }}>{user.username}</p>
                            <span
                              className="px-2 py-0.5 rounded-full text-xs font-semibold"
                              style={{
                                background: user.status === "active" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
                                color: user.status === "active" ? "#22c55e" : "#ef4444"
                              }}
                            >
                              {user.status}
                            </span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => openEdit(user)}
                          data-testid={`button-edit-mobile-user-${user.id}`}
                          className="text-xs font-medium flex-shrink-0"
                          style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
                        >
                          Edit
                        </Button>
                      </div>
                      <div className="space-y-1.5 text-sm">
                        <div className="flex gap-2">
                          <span style={{ color: "hsl(var(--muted-foreground))" }} className="w-20 flex-shrink-0">Email</span>
                          <span style={{ color: "hsl(var(--foreground))" }} className="break-all">{user.email}</span>
                        </div>
                        <div className="flex gap-2">
                          <span style={{ color: "hsl(var(--muted-foreground))" }} className="w-20 flex-shrink-0">WhatsApp</span>
                          <span style={{ color: "hsl(var(--foreground))" }}>{user.whatsapp}</span>
                        </div>
                        <div className="flex gap-2">
                          <span style={{ color: "hsl(var(--muted-foreground))" }} className="w-20 flex-shrink-0">Joined</span>
                          <span style={{ color: "hsl(var(--foreground))" }}>{user.joinedAt}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {filteredUsers.length === 0 && (
                  <p className="text-center py-10 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>No users found.</p>
                )}
              </div>
            </motion.div>
          )}

          {/* Dashboard placeholder section */}
          {activeSection === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="text-2xl font-bold mb-2" style={{ color: "hsl(var(--foreground))" }}>Dashboard</h2>
              <p style={{ color: "hsl(var(--muted-foreground))" }}>Admin dashboard overview coming soon.</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                {[
                  { label: "Total Users", value: MOCK_USERS.length },
                  { label: "Active Users", value: MOCK_USERS.filter(u => u.status === "active").length },
                  { label: "Inactive Users", value: MOCK_USERS.filter(u => u.status === "inactive").length },
                ].map(({ label, value }) => (
                  <Card key={label} style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
                    <CardContent className="p-5">
                      <p className="text-sm mb-1" style={{ color: "hsl(var(--muted-foreground))" }}>{label}</p>
                      <p className="text-3xl font-bold" style={{ color: "hsl(var(--foreground))" }}>{value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {/* Edit Password Modal */}
      <AnimatePresence>
        {editingUser && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/70"
              onClick={closeEdit}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="fixed z-50 inset-x-4 top-1/2 -translate-y-1/2 sm:inset-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-md"
            >
              <Card style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
                <CardContent className="p-6">
                  {/* Modal header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                        style={{ background: "hsla(43,96%,56%,0.15)", color: "hsl(var(--primary))" }}
                      >
                        {editingUser.username[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-sm" style={{ color: "hsl(var(--foreground))" }}>
                          {editingUser.username}
                        </p>
                        <p className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>{editingUser.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={closeEdit}
                      data-testid="button-close-modal"
                      className="opacity-60 hover:opacity-100 transition-opacity"
                      style={{ color: "hsl(var(--foreground))" }}
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div
                    className="flex items-center gap-2 px-3 py-2 rounded-lg mb-5 text-sm"
                    style={{ background: "hsla(43,96%,56%,0.1)", color: "hsl(var(--primary))" }}
                  >
                    <KeyRound size={15} />
                    Change Password
                  </div>

                  <form onSubmit={handleSavePassword} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label style={{ color: "hsl(var(--foreground))" }}>New Password</Label>
                      <div className="relative">
                        <Input
                          type={showNew ? "text" : "password"}
                          placeholder="Enter new password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          data-testid="input-new-password"
                          style={{
                            background: "hsl(var(--input))",
                            border: "1px solid hsl(var(--border))",
                            color: "hsl(var(--foreground))",
                            paddingRight: "2.75rem"
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowNew(!showNew)}
                          data-testid="button-toggle-new-password"
                          className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
                          style={{ color: "hsl(var(--foreground))" }}
                        >
                          {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label style={{ color: "hsl(var(--foreground))" }}>Confirm Password</Label>
                      <div className="relative">
                        <Input
                          type={showConfirm ? "text" : "password"}
                          placeholder="Re-enter new password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          data-testid="input-confirm-password"
                          style={{
                            background: "hsl(var(--input))",
                            border: "1px solid hsl(var(--border))",
                            color: "hsl(var(--foreground))",
                            paddingRight: "2.75rem"
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          data-testid="button-toggle-confirm-password"
                          className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
                          style={{ color: "hsl(var(--foreground))" }}
                        >
                          {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-1">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={closeEdit}
                        data-testid="button-cancel-edit"
                        className="flex-1"
                        style={{ border: "1px solid hsl(var(--border))", color: "hsl(var(--foreground))" }}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={savingPassword}
                        data-testid="button-save-password"
                        className="flex-1 font-semibold"
                        style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
                      >
                        {savingPassword ? (
                          <span className="flex items-center gap-2 justify-center">
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                            </svg>
                            Saving...
                          </span>
                        ) : "Save Password"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
