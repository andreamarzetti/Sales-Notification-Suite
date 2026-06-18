import { Router } from "express";
import { db, businessesTable, usersTable, comprobantesTable, ordersTable } from "@workspace/db";
import { eq, and, desc, gte, lte, sql } from "drizzle-orm";
import { requireAuth } from "../middlewares/requireAuth";

const router = Router();

async function getUserBusiness(clerkId: string) {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId));
  if (!user) return null;
  const [business] = await db.select().from(businessesTable).where(eq(businessesTable.ownerId, user.id));
  return business ?? null;
}

function mapComprobante(c: any) {
  return {
    id: c.id,
    businessId: c.businessId,
    orderId: c.orderId ?? null,
    tipo: c.tipo,
    nroComprobante: c.nroComprobante ?? null,
    customerName: c.customerName,
    customerCuit: c.customerCuit ?? null,
    customerRazonSocial: c.customerRazonSocial ?? null,
    customerIvaCondition: c.customerIvaCondition ?? "consumidor_final",
    customerAddress: c.customerAddress ?? null,
    items: c.items,
    subtotal: parseFloat(c.subtotal),
    ivaAmount: parseFloat(c.ivaAmount ?? "0"),
    total: parseFloat(c.total),
    status: c.status,
    caeNumber: c.caeNumber ?? null,
    caeExpiry: c.caeExpiry ?? null,
    notes: c.notes ?? null,
    createdAt: c.createdAt,
  };
}

router.get("/me/business/fiscal", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }
    res.json({
      cuit: biz.cuit ?? null,
      razonSocial: biz.razonSocial ?? null,
      ivaCondition: biz.ivaCondition ?? null,
      fiscalAddress: biz.fiscalAddress ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Error en GET /me/business/fiscal");
    res.status(500).json({ error: "Error interno" });
  }
});

router.patch("/me/business/fiscal", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const { cuit, razonSocial, ivaCondition, fiscalAddress } = req.body;
    const update: Record<string, any> = {};
    if (cuit !== undefined) update.cuit = cuit;
    if (razonSocial !== undefined) update.razonSocial = razonSocial;
    if (ivaCondition !== undefined) update.ivaCondition = ivaCondition;
    if (fiscalAddress !== undefined) update.fiscalAddress = fiscalAddress;

    const [updated] = await db.update(businessesTable).set(update).where(eq(businessesTable.id, biz.id)).returning();
    res.json({
      cuit: updated.cuit ?? null,
      razonSocial: updated.razonSocial ?? null,
      ivaCondition: updated.ivaCondition ?? null,
      fiscalAddress: updated.fiscalAddress ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Error en PATCH /me/business/fiscal");
    res.status(500).json({ error: "Error interno" });
  }
});

router.get("/billing/comprobantes", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const { month, year, tipo, status } = req.query as Record<string, string>;
    let query = db.select().from(comprobantesTable).where(eq(comprobantesTable.businessId, biz.id)).$dynamic();

    if (month && year) {
      const from = new Date(parseInt(year), parseInt(month) - 1, 1);
      const to = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59);
      query = query.where(and(
        eq(comprobantesTable.businessId, biz.id),
        gte(comprobantesTable.createdAt, from),
        lte(comprobantesTable.createdAt, to),
      ));
    }

    const rows = await query.orderBy(desc(comprobantesTable.createdAt));
    const filtered = rows.filter(r =>
      (!tipo || r.tipo === tipo) &&
      (!status || r.status === status)
    );
    res.json(filtered.map(mapComprobante));
  } catch (err) {
    req.log.error({ err }, "Error en GET /billing/comprobantes");
    res.status(500).json({ error: "Error interno" });
  }
});

router.post("/billing/comprobantes", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const {
      orderId, tipo, nroComprobante, customerName, customerCuit, customerRazonSocial,
      customerIvaCondition, customerAddress, items, subtotal, ivaAmount, total, notes,
    } = req.body;

    const [comp] = await db.insert(comprobantesTable).values({
      businessId: biz.id,
      orderId: orderId ?? null,
      tipo: tipo ?? "factura_b",
      nroComprobante: nroComprobante ?? null,
      customerName,
      customerCuit: customerCuit ?? null,
      customerRazonSocial: customerRazonSocial ?? null,
      customerIvaCondition: customerIvaCondition ?? "consumidor_final",
      customerAddress: customerAddress ?? null,
      items,
      subtotal: String(subtotal),
      ivaAmount: String(ivaAmount ?? 0),
      total: String(total),
      status: "draft",
      notes: notes ?? null,
    }).returning();

    res.status(201).json(mapComprobante(comp));
  } catch (err) {
    req.log.error({ err }, "Error en POST /billing/comprobantes");
    res.status(500).json({ error: "Error interno" });
  }
});

router.patch("/billing/comprobantes/:id", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const { status, nroComprobante, caeNumber, caeExpiry, notes } = req.body;
    const update: Record<string, any> = {};
    if (status !== undefined) update.status = status;
    if (nroComprobante !== undefined) update.nroComprobante = nroComprobante;
    if (caeNumber !== undefined) update.caeNumber = caeNumber;
    if (caeExpiry !== undefined) update.caeExpiry = new Date(caeExpiry);
    if (notes !== undefined) update.notes = notes;

    const [comp] = await db.update(comprobantesTable)
      .set(update)
      .where(and(eq(comprobantesTable.id, Number(req.params.id)), eq(comprobantesTable.businessId, biz.id)))
      .returning();
    if (!comp) { res.status(404).json({ error: "Comprobante no encontrado" }); return; }
    res.json(mapComprobante(comp));
  } catch (err) {
    req.log.error({ err }, "Error en PATCH /billing/comprobantes/:id");
    res.status(500).json({ error: "Error interno" });
  }
});

router.get("/billing/comprobantes/export", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const { format = "csv", month, year } = req.query as Record<string, string>;
    let query = db.select().from(comprobantesTable).where(eq(comprobantesTable.businessId, biz.id)).$dynamic();

    if (month && year) {
      const from = new Date(parseInt(year), parseInt(month) - 1, 1);
      const to = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59);
      query = query.where(and(
        eq(comprobantesTable.businessId, biz.id),
        gte(comprobantesTable.createdAt, from),
        lte(comprobantesTable.createdAt, to),
      ));
    }

    const rows = await query.orderBy(desc(comprobantesTable.createdAt));
    const data = rows.map(mapComprobante);

    if (format === "csv") {
      const headers = ["ID", "Fecha", "Tipo", "Nro Comprobante", "Cliente", "CUIT", "Razón Social", "Condición IVA", "Subtotal", "IVA", "Total", "Estado", "CAE"];
      const csvRows = data.map(d => [
        d.id,
        new Date(d.createdAt).toLocaleDateString("es-AR"),
        d.tipo,
        d.nroComprobante ?? "",
        d.customerName,
        d.customerCuit ?? "",
        d.customerRazonSocial ?? "",
        d.customerIvaCondition,
        d.subtotal.toFixed(2),
        d.ivaAmount.toFixed(2),
        d.total.toFixed(2),
        d.status,
        d.caeNumber ?? "",
      ]);
      const csv = [headers, ...csvRows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", `attachment; filename="comprobantes.csv"`);
      res.send("\uFEFF" + csv);
    } else {
      const XLSX = await import("xlsx");
      const ws = XLSX.utils.json_to_sheet(data.map(d => ({
        ID: d.id,
        Fecha: new Date(d.createdAt).toLocaleDateString("es-AR"),
        Tipo: d.tipo,
        "Nro Comprobante": d.nroComprobante ?? "",
        Cliente: d.customerName,
        CUIT: d.customerCuit ?? "",
        "Razón Social": d.customerRazonSocial ?? "",
        "Condición IVA": d.customerIvaCondition,
        Subtotal: d.subtotal,
        IVA: d.ivaAmount,
        Total: d.total,
        Estado: d.status,
        CAE: d.caeNumber ?? "",
      })));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Comprobantes");
      const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
      res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      res.setHeader("Content-Disposition", `attachment; filename="comprobantes.xlsx"`);
      res.send(buf);
    }
  } catch (err) {
    req.log.error({ err }, "Error en GET /billing/comprobantes/export");
    res.status(500).json({ error: "Error interno" });
  }
});

router.get("/billing/reports/monthly", requireAuth, async (req, res) => {
  try {
    const clerkId = (req as any).clerkId as string;
    const biz = await getUserBusiness(clerkId);
    if (!biz) { res.status(404).json({ error: "Negocio no encontrado" }); return; }

    const { year } = req.query as Record<string, string>;
    const targetYear = parseInt(year ?? String(new Date().getFullYear()));

    const from = new Date(targetYear, 0, 1);
    const to = new Date(targetYear, 11, 31, 23, 59, 59);

    const orders = await db.select().from(ordersTable).where(
      and(
        eq(ordersTable.businessId, biz.id),
        gte(ordersTable.createdAt, from),
        lte(ordersTable.createdAt, to),
      )
    );

    const comprobantes = await db.select().from(comprobantesTable).where(
      and(
        eq(comprobantesTable.businessId, biz.id),
        gte(comprobantesTable.createdAt, from),
        lte(comprobantesTable.createdAt, to),
      )
    );

    const monthlyData = Array.from({ length: 12 }, (_, i) => {
      const monthOrders = orders.filter(o => new Date(o.createdAt).getMonth() === i);
      const monthComps = comprobantes.filter(c => new Date(c.createdAt).getMonth() === i);
      const revenue = monthOrders.reduce((acc, o) => acc + parseFloat(o.total as any), 0);
      const invoiced = monthComps.reduce((acc, c) => acc + parseFloat(c.total as any), 0);
      const iva = monthComps.reduce((acc, c) => acc + parseFloat(c.ivaAmount as any), 0);
      return {
        month: i + 1,
        monthName: new Date(targetYear, i, 1).toLocaleString("es-AR", { month: "long" }),
        ordersCount: monthOrders.length,
        revenue: Math.round(revenue * 100) / 100,
        invoiced: Math.round(invoiced * 100) / 100,
        ivaAmount: Math.round(iva * 100) / 100,
        comprobantesCount: monthComps.length,
      };
    });

    const totals = monthlyData.reduce((acc, m) => ({
      totalRevenue: acc.totalRevenue + m.revenue,
      totalInvoiced: acc.totalInvoiced + m.invoiced,
      totalIva: acc.totalIva + m.ivaAmount,
      totalOrders: acc.totalOrders + m.ordersCount,
      totalComprobantes: acc.totalComprobantes + m.comprobantesCount,
    }), { totalRevenue: 0, totalInvoiced: 0, totalIva: 0, totalOrders: 0, totalComprobantes: 0 });

    res.json({ year: targetYear, months: monthlyData, totals });
  } catch (err) {
    req.log.error({ err }, "Error en GET /billing/reports/monthly");
    res.status(500).json({ error: "Error interno" });
  }
});

export default router;
