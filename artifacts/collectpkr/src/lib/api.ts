const BASE = "/api";

function getToken(): string | null {
  return localStorage.getItem("cpkr_token");
}

function setToken(token: string): void {
  localStorage.setItem("cpkr_token", token);
}

function setUser(user: object): void {
  localStorage.setItem("cpkr_user", JSON.stringify(user));
}

function getUser<T = Record<string, unknown>>(): T | null {
  try {
    const raw = localStorage.getItem("cpkr_user");
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function clearSession(): void {
  localStorage.removeItem("cpkr_token");
  localStorage.removeItem("cpkr_user");
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<{ data: T | null; error: string | null }> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  try {
    const res = await fetch(`${BASE}${path}`, { ...options, headers });
    const json = await res.json();
    if (!res.ok) {
      return { data: null, error: (json as { error?: string }).error ?? "Something went wrong" };
    }
    return { data: json as T, error: null };
  } catch {
    return { data: null, error: "Network error. Please try again." };
  }
}

export type AuthUser = { id: number; username: string; email: string; whatsapp: string };

export async function register(payload: {
  username: string;
  email: string;
  password: string;
  whatsapp: string;
}): Promise<{ user: AuthUser | null; error: string | null }> {
  const { data, error } = await apiFetch<{ token: string; user: AuthUser }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (error || !data) return { user: null, error: error ?? "Registration failed" };
  setToken(data.token);
  setUser(data.user);
  return { user: data.user, error: null };
}

export async function login(payload: {
  identifier: string;
  password: string;
}): Promise<{ user: AuthUser | null; error: string | null }> {
  const { data, error } = await apiFetch<{ token: string; user: AuthUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (error || !data) return { user: null, error: error ?? "Login failed" };
  setToken(data.token);
  setUser(data.user);
  return { user: data.user, error: null };
}

export type DashboardStats = {
  balance: number;
  totalDeposit: number;
  totalWithdrawal: number;
  referralEarnings: number;
  username: string;
  email: string;
  status: string;
};

export async function getDashboardStats(): Promise<{ data: DashboardStats | null; error: string | null }> {
  return apiFetch<DashboardStats>("/dashboard/stats");
}

export type ActivityItem = {
  id: number;
  type: string;
  label: string;
  amount: number;
  method: string | null;
  status: string;
  createdAt: string;
};

export async function getActivity(days: number): Promise<{ data: { activity: ActivityItem[] } | null; error: string | null }> {
  return apiFetch<{ activity: ActivityItem[] }>(`/dashboard/activity?days=${days}`);
}

export type AdminUser = {
  id: number;
  username: string;
  email: string;
  whatsapp: string;
  status: string;
  balance: number;
  totalDeposit: number;
  totalWithdrawal: number;
  referralEarnings: number;
  createdAt: string;
};

export async function getAdminUsers(): Promise<{ data: { users: AdminUser[] } | null; error: string | null }> {
  return apiFetch<{ users: AdminUser[] }>("/admin/users");
}

export async function adminChangePassword(userId: number, password: string): Promise<{ error: string | null }> {
  const { error } = await apiFetch(`/admin/users/${userId}/password`, {
    method: "PATCH",
    body: JSON.stringify({ password }),
  });
  return { error };
}

export async function adminChangeStatus(userId: number, status: "active" | "inactive"): Promise<{ error: string | null }> {
  const { error } = await apiFetch(`/admin/users/${userId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
  return { error };
}

export { getToken, getUser, clearSession };
