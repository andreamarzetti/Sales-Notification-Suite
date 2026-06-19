import { Router } from "express";
import { db, businessesTable, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/requireAuth";

const router = Router();

async function getUserBusiness(clerkId: string) {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId));
  if (!user) return null;
  const [business] = await db.select().from(businessesTable).where(eq(businessesTable.ownerId, user.id));
  return business ?? null;
}

function mapConfig(biz: any) {
  return {
    id: biz.id,
    name: biz.name,
    sector: biz.sector,
    plan: biz.plan,
    status: biz.status,
    trialEndsAt: biz.trialEndsAt ? biz.trialEndsAt.toISOString() : null,
    slug: biz.slug,
    whatsappNumber: biz.whatsappNumber,
    shippingCost: biz.shippingCost ? parseFloat(biz.shippingCost) : null,
    cashDiscount: biz.cashDiscount,
    bankAlias: biz.bankAlias,
    bankHolder: biz.bankHolder,
    hasMpToken: !!biz.mpAccessToken,
    notifEnabled: biz.notifEnabled,
    notifChannel: biz.notifChannel,
    notifEmail: biz.notifEmail ?? null,
    cuit: biz.cuit ?? null,
    razonSocial: biz.razonSocial ?? null,
    ivaCondition: biz.ivaCondition ?? null,
    fiscalAddress: biz.fiscalAddress ?? null,
    logoUrl: biz.logoUrl ?? null,
    bannerUrl: biz.bannerUrl ?? null,
    accentColor: biz.accentColor ?? "#00d488",
    instagram: biz.instagram ?? null,
    facebook: biz.facebook ?? null,
    tiktok: biz.tiktok ?? null,
    website: biz.website ?? null,
    storeDescription: biz.storeDescription ?? null,
  };
}

router.get("/me/business", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }
    res.json(mapConfig(biz));
  } catch (err) {
    req.log.error({ err }, "Error en GET /me/business");
    res.status(500).json({ error: "Error interno" });
  }
});

router.patch("/me/business", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const {
      slug, whatsappNumber, shippingCost, cashDiscount, bankAlias, bankHolder, mpAccessToken,
      notifEnabled, notifChannel, notifEmail, cuit, razonSocial, ivaCondition, fiscalAddress,
      logoUrl, bannerUrl, accentColor, instagram, facebook, tiktok, website, storeDescription,
    } = req.body;

    const update: Record<string, any> = {};
    if (slug !== undefined) update.slug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    if (whatsappNumber !== undefined) update.whatsappNumber = whatsappNumber;
    if (shippingCost !== undefined) update.shippingCost = shippingCost !== null ? String(shippingCost) : null;
    if (cashDiscount !== undefined) update.cashDiscount = cashDiscount;
    if (bankAlias !== undefined) update.bankAlias = bankAlias;
    if (bankHolder !== undefined) update.bankHolder = bankHolder;
    if (mpAccessToken !== undefined) update.mpAccessToken = mpAccessToken;
    if (notifEnabled !== undefined) update.notifEnabled = notifEnabled;
    if (notifChannel !== undefined) update.notifChannel = notifChannel;
    if (notifEmail !== undefined) update.notifEmail = notifEmail;
    if (cuit !== undefined) update.cuit = cuit;
    if (razonSocial !== undefined) update.razonSocial = razonSocial;
    if (ivaCondition !== undefined) update.ivaCondition = ivaCondition;
    if (fiscalAddress !== undefined) update.fiscalAddress = fiscalAddress;
    if (logoUrl !== undefined) update.logoUrl = logoUrl;
    if (bannerUrl !== undefined) update.bannerUrl = bannerUrl;
    if (accentColor !== undefined) update.accentColor = accentColor;
    if (instagram !== undefined) update.instagram = instagram;
    if (facebook !== undefined) update.facebook = facebook;
    if (tiktok !== undefined) update.tiktok = tiktok;
    if (website !== undefined) update.website = website;
    if (storeDescription !== undefined) update.storeDescription = storeDescription;

    const [updated] = await db.update(businessesTable).set(update).where(eq(businessesTable.id, biz.id)).returning();
    res.json(mapConfig(updated));
  } catch (err) {
    req.log.error({ err }, "Error en PATCH /me/business");
    res.status(500).json({ error: "Error interno" });
  }
});

export default router;
