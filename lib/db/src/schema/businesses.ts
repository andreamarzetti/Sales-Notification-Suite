import { pgTable, text, serial, integer, timestamp, numeric, unique, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const businessesTable = pgTable("businesses", {
  id: serial("id").primaryKey(),
  ownerId: integer("owner_id").notNull().references(() => usersTable.id),
  name: text("name").notNull(),
  sector: text("sector", {
    enum: ["restaurante", "kiosco", "dietetica", "ferreteria", "ropa", "distribuidora", "otro"],
  }).notNull(),
  plan: text("plan", { enum: ["starter", "pro"] }).notNull().default("starter"),
  status: text("status", { enum: ["active", "suspended", "trial", "cancelled"] }).notNull().default("trial"),
  trialEndsAt: timestamp("trial_ends_at"),
  slug: text("slug"),
  whatsappNumber: text("whatsapp_number"),
  mpAccessToken: text("mp_access_token"),
  shippingCost: numeric("shipping_cost", { precision: 10, scale: 2 }),
  cashDiscount: integer("cash_discount"),
  bankAlias: text("bank_alias"),
  bankHolder: text("bank_holder"),
  notifEnabled: boolean("notif_enabled").notNull().default(true),
  notifChannel: text("notif_channel", { enum: ["whatsapp", "email", "both", "none"] }).notNull().default("whatsapp"),
  notifEmail: text("notif_email"),
  cuit: text("cuit"),
  razonSocial: text("razon_social"),
  ivaCondition: text("iva_condition", {
    enum: ["responsable_inscripto", "monotributista", "exento", "consumidor_final"],
  }),
  fiscalAddress: text("fiscal_address"),
  logoUrl: text("logo_url"),
  bannerUrl: text("banner_url"),
  accentColor: text("accent_color").default("#00d488"),
  instagram: text("instagram"),
  facebook: text("facebook"),
  tiktok: text("tiktok"),
  website: text("website"),
  storeDescription: text("store_description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => [unique("businesses_slug_unique").on(t.slug)]);

export const insertBusinessSchema = createInsertSchema(businessesTable).omit({ id: true, createdAt: true });
export type InsertBusiness = z.infer<typeof insertBusinessSchema>;
export type Business = typeof businessesTable.$inferSelect;
