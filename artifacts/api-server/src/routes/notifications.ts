import { Router } from "express";
import { db, businessesTable, usersTable, ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/requireAuth";

const router = Router();

async function getUserBusiness(clerkId: string) {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId));
  if (!user) return null;
  const [business] = await db.select().from(businessesTable).where(eq(businessesTable.ownerId, user.id));
  return business ?? null;
}

function buildWhatsappNotificationUrl(
  whatsappNumber: string | null | undefined,
  order: any,
): string | null {
  if (!whatsappNumber) return null;
  const phone = whatsappNumber.replace(/\D/g, "");
  const items = (order.items as any[]) ?? [];
  const itemsList = items
    .map((i: any) => `• ${i.quantity}x ${i.productName} ($${(i.unitPrice * i.quantity).toLocaleString("es-AR")})`)
    .join("\n");
  const msg =
    `🛒 NUEVO PEDIDO #${order.id}\n\n` +
    `Cliente: ${order.customerName}\n` +
    `Teléfono: ${order.customerPhone ?? "-"}\n\n` +
    `Productos:\n${itemsList}\n\n` +
    `Total: $${parseFloat(order.total).toLocaleString("es-AR")}\n\n` +
    `Ver pedido en el panel de VektraHub.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

export function buildOrderEventWhatsappUrl(
  whatsappNumber: string | null | undefined,
  order: any,
  event: "approved" | "cancelled" | "refunded",
): string | null {
  if (!whatsappNumber) return null;
  const phone = whatsappNumber.replace(/\D/g, "");
  const eventMessages: Record<string, string> = {
    approved: `✅ PAGO APROBADO — Pedido #${order.id}\nCliente: ${order.customerName}\nTotal: $${parseFloat(order.total).toLocaleString("es-AR")}`,
    cancelled: `❌ PEDIDO CANCELADO — #${order.id}\nCliente: ${order.customerName}\nTotal: $${parseFloat(order.total).toLocaleString("es-AR")}`,
    refunded: `🔄 DEVOLUCIÓN REGISTRADA — Pedido #${order.id}\nCliente: ${order.customerName}\nTotal: $${parseFloat(order.total).toLocaleString("es-AR")}`,
  };
  const msg = eventMessages[event];
  if (!msg) return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

router.get("/me/business/notifications", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }
    res.json({
      notifEnabled: biz.notifEnabled,
      notifChannel: biz.notifChannel,
      notifEmail: biz.notifEmail ?? null,
      whatsappNumber: biz.whatsappNumber ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Error en GET /me/business/notifications");
    res.status(500).json({ error: "Error interno" });
  }
});

router.patch("/me/business/notifications", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const { notifEnabled, notifChannel, notifEmail, whatsappNumber } = req.body;
    const update: Record<string, any> = {};
    if (notifEnabled !== undefined) update.notifEnabled = notifEnabled;
    if (notifChannel !== undefined) update.notifChannel = notifChannel;
    if (notifEmail !== undefined) update.notifEmail = notifEmail;
    if (whatsappNumber !== undefined) update.whatsappNumber = whatsappNumber;

    const [updated] = await db.update(businessesTable).set(update).where(eq(businessesTable.id, biz.id)).returning();
    res.json({
      notifEnabled: updated.notifEnabled,
      notifChannel: updated.notifChannel,
      notifEmail: updated.notifEmail ?? null,
      whatsappNumber: updated.whatsappNumber ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Error en PATCH /me/business/notifications");
    res.status(500).json({ error: "Error interno" });
  }
});

router.get("/me/business/notifications/preview/:orderId", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, Number(req.params.orderId)));
    if (!order || order.businessId !== biz.id) { res.status(404).json({ error: "Pedido no encontrado" }); return; }

    const whatsappUrl = buildWhatsappNotificationUrl(biz.whatsappNumber, order);
    res.json({ whatsappUrl });
  } catch (err) {
    req.log.error({ err }, "Error en GET /me/business/notifications/preview/:orderId");
    res.status(500).json({ error: "Error interno" });
  }
});

export default router;
