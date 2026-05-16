import { Router, type IRouter } from "express";
import { eq, and, gte } from "drizzle-orm";
import { db, usersTable, transactionsTable } from "@workspace/db";
import { requireAuth, type AuthRequest } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/dashboard/stats", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const userId = req.userId!;

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, userId))
    .limit(1);

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json({
    balance: user.balance,
    totalDeposit: user.totalDeposit,
    totalWithdrawal: user.totalWithdrawal,
    referralEarnings: user.referralEarnings,
    username: user.username,
    email: user.email,
    status: user.status,
  });
});

router.get("/dashboard/activity", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const userId = req.userId!;
  const days = Number(req.query["days"]) || 10;
  const since = new Date();
  since.setDate(since.getDate() - days);

  const rows = await db
    .select()
    .from(transactionsTable)
    .where(
      and(
        eq(transactionsTable.userId, userId),
        gte(transactionsTable.createdAt, since)
      )
    )
    .orderBy(transactionsTable.createdAt);

  const activity = rows.map((t) => ({
    id: t.id,
    type: t.type,
    label: formatLabel(t.type, t.method),
    amount: t.amount,
    method: t.method,
    status: t.status,
    createdAt: t.createdAt,
  }));

  res.json({ activity });
});

function formatLabel(type: string, method: string | null): string {
  const m = method ? ` via ${capitalize(method)}` : "";
  switch (type) {
    case "deposit":    return `Deposit${m}`;
    case "withdrawal": return `Withdrawal${m}`;
    case "referral":   return "Referral Bonus";
    case "earning":    return "Daily Return (2%)";
    default:           return type;
  }
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default router;
