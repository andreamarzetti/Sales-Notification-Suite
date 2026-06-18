import { pgTable, text, serial, integer, numeric, json, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { businessesTable } from "./businesses";
import { ordersTable } from "./orders";

export const comprobantesTable = pgTable("comprobantes", {
  id: serial("id").primaryKey(),
  businessId: integer("business_id").notNull().references(() => businessesTable.id),
  orderId: integer("order_id").references(() => ordersTable.id),
  tipo: text("tipo", {
    enum: ["factura_a", "factura_b", "factura_c", "nota_credito_a", "nota_credito_b", "nota_credito_c", "recibo"],
  }).notNull().default("factura_b"),
  nroComprobante: text("nro_comprobante"),
  customerName: text("customer_name").notNull(),
  customerCuit: text("customer_cuit"),
  customerRazonSocial: text("customer_razon_social"),
  customerIvaCondition: text("customer_iva_condition", {
    enum: ["responsable_inscripto", "monotributista", "exento", "consumidor_final"],
  }).default("consumidor_final"),
  customerAddress: text("customer_address"),
  items: json("items").notNull().$type<Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>>(),
  subtotal: numeric("subtotal", { precision: 12, scale: 2 }).notNull(),
  ivaAmount: numeric("iva_amount", { precision: 12, scale: 2 }).notNull().default("0"),
  total: numeric("total", { precision: 12, scale: 2 }).notNull(),
  status: text("status", { enum: ["draft", "emitido", "anulado"] }).notNull().default("draft"),
  caeNumber: text("cae_number"),
  caeExpiry: timestamp("cae_expiry"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertComprobanteSchema = createInsertSchema(comprobantesTable).omit({ id: true, createdAt: true });
export type InsertComprobante = z.infer<typeof insertComprobanteSchema>;
export type Comprobante = typeof comprobantesTable.$inferSelect;
