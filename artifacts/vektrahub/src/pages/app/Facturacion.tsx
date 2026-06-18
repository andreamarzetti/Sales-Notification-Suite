import { useState, useEffect } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  FileText, Save, Loader2, Check, Download, Plus, Building2, TrendingUp,
  ChevronDown, FileCheck, FileX, AlertCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type FiscalData = {
  cuit: string | null;
  razonSocial: string | null;
  ivaCondition: string | null;
  fiscalAddress: string | null;
};

type Comprobante = {
  id: number;
  tipo: string;
  nroComprobante: string | null;
  customerName: string;
  customerCuit: string | null;
  customerIvaCondition: string;
  subtotal: number;
  ivaAmount: number;
  total: number;
  status: "draft" | "emitido" | "anulado";
  caeNumber: string | null;
  createdAt: string;
};

type MonthlyReportMonth = {
  month: number;
  monthName: string;
  ordersCount: number;
  revenue: number;
  invoiced: number;
  ivaAmount: number;
  comprobantesCount: number;
};

const TIPO_LABELS: Record<string, string> = {
  factura_a: "Factura A",
  factura_b: "Factura B",
  factura_c: "Factura C",
  nota_credito_a: "Nota de Crédito A",
  nota_credito_b: "Nota de Crédito B",
  nota_credito_c: "Nota de Crédito C",
  recibo: "Recibo",
};

const IVA_LABELS: Record<string, string> = {
  responsable_inscripto: "Responsable Inscripto",
  monotributista: "Monotributista",
  exento: "Exento",
  consumidor_final: "Consumidor Final",
};

const STATUS_COLORS: Record<string, string> = {
  draft: "bg-muted/50 text-muted-foreground border-border",
  emitido: "bg-primary/15 text-primary border-primary/30",
  anulado: "bg-destructive/15 text-destructive border-destructive/30",
};

const STATUS_LABELS: Record<string, string> = {
  draft: "Borrador",
  emitido: "Emitido",
  anulado: "Anulado",
};

function FiscalSection() {
  const { toast } = useToast();
  const [fiscal, setFiscal] = useState<FiscalData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ cuit: "", razonSocial: "", ivaCondition: "", fiscalAddress: "" });
  const [init, setInit] = useState(false);

  useEffect(() => {
    fetch("/api/me/business/fiscal", { credentials: "include" })
      .then((r) => r.ok ? r.json() : null)
      .then((data: FiscalData | null) => {
        if (data) {
          setFiscal(data);
          setForm({
            cuit: data.cuit ?? "",
            razonSocial: data.razonSocial ?? "",
            ivaCondition: data.ivaCondition ?? "",
            fiscalAddress: data.fiscalAddress ?? "",
          });
          setInit(true);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function save() {
    setSaving(true);
    try {
      const r = await fetch("/api/me/business/fiscal", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cuit: form.cuit || null,
          razonSocial: form.razonSocial || null,
          ivaCondition: form.ivaCondition || null,
          fiscalAddress: form.fiscalAddress || null,
        }),
      });
      if (!r.ok) throw new Error("Error");
      const updated: FiscalData = await r.json();
      setFiscal(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      toast({ title: "Datos fiscales guardados", description: "Tu información fiscal fue actualizada." });
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <Building2 className="h-4 w-4 text-primary" />
        <h2 className="font-semibold">Datos Fiscales (ARCA)</h2>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /><span className="text-sm">Cargando...</span></div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm mb-1.5 block">CUIT</Label>
              <Input
                value={form.cuit}
                onChange={(e) => setForm((f) => ({ ...f, cuit: e.target.value }))}
                placeholder="20-12345678-9"
              />
            </div>
            <div>
              <Label className="text-sm mb-1.5 block">Razón Social</Label>
              <Input
                value={form.razonSocial}
                onChange={(e) => setForm((f) => ({ ...f, razonSocial: e.target.value }))}
                placeholder="Mi Negocio S.R.L."
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm mb-1.5 block">Condición IVA</Label>
              <Select value={form.ivaCondition} onValueChange={(v) => setForm((f) => ({ ...f, ivaCondition: v }))}>
                <SelectTrigger className="bg-background border-input">
                  <SelectValue placeholder="Seleccioná..." />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {Object.entries(IVA_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm mb-1.5 block">Domicilio Fiscal</Label>
              <Input
                value={form.fiscalAddress}
                onChange={(e) => setForm((f) => ({ ...f, fiscalAddress: e.target.value }))}
                placeholder="Av. Corrientes 1234, CABA"
              />
            </div>
          </div>
          <Button
            className="bg-primary text-primary-foreground gap-2 h-10"
            onClick={save}
            disabled={saving}
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {saving ? "Guardando..." : saved ? "Guardado" : "Guardar datos fiscales"}
          </Button>

          <div className="bg-muted/20 border border-dashed border-border rounded-lg p-3 flex gap-2">
            <AlertCircle className="h-4 w-4 text-yellow-400 shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              La integración automática con ARCA (ex-AFIP) estará disponible próximamente. Por ahora podés registrar comprobantes manualmente y exportarlos.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

function ReporteSection() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [report, setReport] = useState<{ months: MonthlyReportMonth[]; totals: any } | null>(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const r = await fetch(`/api/billing/reports/monthly?year=${year}`, { credentials: "include" });
      if (r.ok) setReport(await r.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [year]);

  function downloadCSV() {
    const params = new URLSearchParams({ format: "csv" });
    window.open(`/api/billing/comprobantes/export?${params}`, "_blank");
  }

  function downloadXLSX() {
    const params = new URLSearchParams({ format: "xlsx" });
    window.open(`/api/billing/comprobantes/export?${params}`, "_blank");
  }

  const months = report?.months?.filter(m => m.comprobantesCount > 0 || m.revenue > 0) ?? [];

  return (
    <section className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h2 className="font-semibold">Reporte Mensual</h2>
        </div>
        <div className="flex items-center gap-2">
          <Select value={String(year)} onValueChange={(v) => setYear(parseInt(v))}>
            <SelectTrigger className="w-28 bg-background border-input h-8 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {[2024, 2025, 2026].map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="gap-1.5 h-8" onClick={downloadCSV}>
            <Download className="h-3.5 w-3.5" /> CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 h-8" onClick={downloadXLSX}>
            <Download className="h-3.5 w-3.5" /> Excel
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground py-4"><Loader2 className="h-4 w-4 animate-spin" /><span className="text-sm">Cargando...</span></div>
      ) : report ? (
        <>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-background rounded-lg p-3">
              <p className="text-xs text-muted-foreground">Ingresos</p>
              <p className="text-lg font-bold">${(report.totals.totalRevenue ?? 0).toLocaleString("es-AR")}</p>
            </div>
            <div className="bg-background rounded-lg p-3">
              <p className="text-xs text-muted-foreground">Facturado</p>
              <p className="text-lg font-bold">${(report.totals.totalInvoiced ?? 0).toLocaleString("es-AR")}</p>
            </div>
            <div className="bg-background rounded-lg p-3">
              <p className="text-xs text-muted-foreground">IVA acumulado</p>
              <p className="text-lg font-bold">${(report.totals.totalIva ?? 0).toLocaleString("es-AR")}</p>
            </div>
          </div>

          {months.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 text-muted-foreground font-medium">Mes</th>
                    <th className="text-right py-2 text-muted-foreground font-medium">Pedidos</th>
                    <th className="text-right py-2 text-muted-foreground font-medium">Ingresos</th>
                    <th className="text-right py-2 text-muted-foreground font-medium">Comprobantes</th>
                    <th className="text-right py-2 text-muted-foreground font-medium">IVA</th>
                  </tr>
                </thead>
                <tbody>
                  {months.map(m => (
                    <tr key={m.month} className="border-b border-border/50 last:border-0">
                      <td className="py-2.5 capitalize">{m.monthName}</td>
                      <td className="text-right py-2.5">{m.ordersCount}</td>
                      <td className="text-right py-2.5 font-medium">${m.revenue.toLocaleString("es-AR")}</td>
                      <td className="text-right py-2.5">{m.comprobantesCount}</td>
                      <td className="text-right py-2.5">${m.ivaAmount.toLocaleString("es-AR")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {months.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">Sin actividad en {year}.</p>
          )}
        </>
      ) : null}
    </section>
  );
}

function ComprobantesSection() {
  const { toast } = useToast();
  const [comprobantes, setComprobantes] = useState<Comprobante[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [filterTipo, setFilterTipo] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [submitting, setSubmitting] = useState(false);

  const [newForm, setNewForm] = useState({
    tipo: "factura_b",
    customerName: "",
    customerCuit: "",
    customerIvaCondition: "consumidor_final",
    subtotal: "",
    ivaAmount: "",
    total: "",
    notes: "",
  });

  async function load() {
    setLoading(true);
    try {
      const r = await fetch("/api/billing/comprobantes", { credentials: "include" });
      if (r.ok) setComprobantes(await r.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function create() {
    setSubmitting(true);
    try {
      const r = await fetch("/api/billing/comprobantes", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo: newForm.tipo,
          customerName: newForm.customerName,
          customerCuit: newForm.customerCuit || null,
          customerIvaCondition: newForm.customerIvaCondition,
          items: [],
          subtotal: parseFloat(newForm.subtotal) || 0,
          ivaAmount: parseFloat(newForm.ivaAmount) || 0,
          total: parseFloat(newForm.total) || 0,
          notes: newForm.notes || null,
        }),
      });
      if (!r.ok) throw new Error("Error");
      toast({ title: "Comprobante creado", description: "Guardado como borrador." });
      setShowNew(false);
      setNewForm({ tipo: "factura_b", customerName: "", customerCuit: "", customerIvaCondition: "consumidor_final", subtotal: "", ivaAmount: "", total: "", notes: "" });
      await load();
    } catch {
      toast({ title: "Error al crear", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  async function updateStatus(id: number, status: string) {
    try {
      const r = await fetch(`/api/billing/comprobantes/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!r.ok) throw new Error("Error");
      await load();
      toast({ title: "Comprobante actualizado" });
    } catch {
      toast({ title: "Error al actualizar", variant: "destructive" });
    }
  }

  const filtered = comprobantes.filter(c =>
    (filterTipo === "all" || c.tipo === filterTipo) &&
    (filterStatus === "all" || c.status === filterStatus)
  );

  return (
    <section className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          <h2 className="font-semibold">Comprobantes</h2>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground gap-1.5 h-8" onClick={() => setShowNew(true)}>
          <Plus className="h-3.5 w-3.5" /> Nuevo
        </Button>
      </div>

      {showNew && (
        <div className="bg-background border border-border rounded-xl p-5 mb-5 space-y-4">
          <h3 className="font-medium">Nuevo comprobante</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs mb-1 block">Tipo</Label>
              <Select value={newForm.tipo} onValueChange={(v) => setNewForm((f) => ({ ...f, tipo: v }))}>
                <SelectTrigger className="bg-card border-input h-9"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {Object.entries(TIPO_LABELS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1 block">Condición IVA cliente</Label>
              <Select value={newForm.customerIvaCondition} onValueChange={(v) => setNewForm((f) => ({ ...f, customerIvaCondition: v }))}>
                <SelectTrigger className="bg-card border-input h-9"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {Object.entries(IVA_LABELS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1 block">Nombre/Razón Social cliente</Label>
              <Input value={newForm.customerName} onChange={(e) => setNewForm((f) => ({ ...f, customerName: e.target.value }))} placeholder="Juan Pérez" className="h-9" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">CUIT cliente (opcional)</Label>
              <Input value={newForm.customerCuit} onChange={(e) => setNewForm((f) => ({ ...f, customerCuit: e.target.value }))} placeholder="20-12345678-9" className="h-9" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">Subtotal</Label>
              <Input value={newForm.subtotal} onChange={(e) => setNewForm((f) => ({ ...f, subtotal: e.target.value }))} type="number" placeholder="0.00" className="h-9" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">IVA</Label>
              <Input value={newForm.ivaAmount} onChange={(e) => setNewForm((f) => ({ ...f, ivaAmount: e.target.value }))} type="number" placeholder="0.00" className="h-9" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">Total</Label>
              <Input value={newForm.total} onChange={(e) => setNewForm((f) => ({ ...f, total: e.target.value }))} type="number" placeholder="0.00" className="h-9" />
            </div>
            <div>
              <Label className="text-xs mb-1 block">Notas (opcional)</Label>
              <Input value={newForm.notes} onChange={(e) => setNewForm((f) => ({ ...f, notes: e.target.value }))} placeholder="..." className="h-9" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" className="bg-primary text-primary-foreground gap-1" onClick={create} disabled={submitting || !newForm.customerName}>
              {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
              Guardar borrador
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setShowNew(false)}>Cancelar</Button>
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-4">
        <Select value={filterTipo} onValueChange={setFilterTipo}>
          <SelectTrigger className="w-44 bg-background border-input h-8 text-sm"><SelectValue placeholder="Tipo" /></SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">Todos los tipos</SelectItem>
            {Object.entries(TIPO_LABELS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40 bg-background border-input h-8 text-sm"><SelectValue placeholder="Estado" /></SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="draft">Borrador</SelectItem>
            <SelectItem value="emitido">Emitido</SelectItem>
            <SelectItem value="anulado">Anulado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map(i => <div key={i} className="h-12 bg-background rounded-lg animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <FileText className="h-10 w-10 mx-auto mb-2 opacity-20" />
          <p className="text-sm">Sin comprobantes. Creá el primero con el botón "Nuevo".</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">#</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Tipo</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Cliente</th>
                <th className="text-right py-2 text-muted-foreground font-medium">Total</th>
                <th className="text-center py-2 text-muted-foreground font-medium">Estado</th>
                <th className="text-center py-2 text-muted-foreground font-medium">Fecha</th>
                <th className="text-right py-2 text-muted-foreground font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} className="border-b border-border/50 last:border-0">
                  <td className="py-3 text-muted-foreground">{c.id}</td>
                  <td className="py-3 font-medium">{TIPO_LABELS[c.tipo] ?? c.tipo}</td>
                  <td className="py-3">{c.customerName}</td>
                  <td className="py-3 text-right">${c.total.toLocaleString("es-AR")}</td>
                  <td className="py-3 text-center">
                    <Badge className={`text-xs ${STATUS_COLORS[c.status]}`}>{STATUS_LABELS[c.status]}</Badge>
                  </td>
                  <td className="py-3 text-center text-muted-foreground text-xs">
                    {new Date(c.createdAt).toLocaleDateString("es-AR")}
                  </td>
                  <td className="py-3 text-right">
                    {c.status === "draft" && (
                      <div className="flex gap-1 justify-end">
                        <Button size="sm" variant="ghost" className="h-7 px-2 text-xs gap-1 text-primary" onClick={() => updateStatus(c.id, "emitido")}>
                          <FileCheck className="h-3 w-3" /> Emitir
                        </Button>
                        <Button size="sm" variant="ghost" className="h-7 px-2 text-xs gap-1 text-destructive" onClick={() => updateStatus(c.id, "anulado")}>
                          <FileX className="h-3 w-3" /> Anular
                        </Button>
                      </div>
                    )}
                    {c.status === "emitido" && (
                      <Button size="sm" variant="ghost" className="h-7 px-2 text-xs gap-1 text-destructive" onClick={() => updateStatus(c.id, "anulado")}>
                        <FileX className="h-3 w-3" /> Anular
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function Facturacion() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AppSidebar />
      <main className="flex-1 md:ml-60 p-8 pt-20 md:pt-8">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Facturación</h1>
              <p className="text-muted-foreground text-sm">Comprobantes, datos fiscales ARCA y reportes mensuales</p>
            </div>
          </div>

          <div className="space-y-6">
            <FiscalSection />
            <ReporteSection />
            <ComprobantesSection />
          </div>
        </div>
      </main>
    </div>
  );
}
