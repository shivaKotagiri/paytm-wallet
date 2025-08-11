import express from "express"
import db from "@repo/db/client";
const app = express();

app.use(express.json())

app.post("/hdfcWebhook", async (req, res) => {
  const { token, userId } = req.body;

  try {
    const onRamp = await db.onRampTransaction.findUnique({ where: { token } });
    if (!onRamp || onRamp.userId !== userId) {
      return res.status(400).json({ msg: "Invalid token or user" });
    }

    await db.$transaction([
      db.balance.upsert({
        where: { userId },
        update: { amount: { increment: onRamp.amount } },
        create: { userId, amount: onRamp.amount, locked: 0 },
      }),
      db.onRampTransaction.update({
        where: { token },
        data: { status: "Success" },
      }),
    ]);

    const updated = await db.balance.findUnique({ where: { userId } });
    res.json({ msg: "Captured", balance: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error while processing the webhook" });
  }
});

app.listen(3003);
