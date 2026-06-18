import { useState, useEffect } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Save, Loader2, Check, MessageCircle, Mail, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type NotifSettings = {
  notifEnabled: boolean;
  notifChannel: "whatsapp" | "email" | "both" | "none";
  notifEmail: string | null;
  whatsappNumber: string | null;
};

export default function Notificaciones() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<NotifSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    notifEnabled: true,
    notifChannel: "both" as NotifSettings["notifChannel"],
    notifEmail: "vektrahub@gmail.com",
    whatsappNumber: "1122631648",
  });

  useEffect(() => {
    fetch("/api/me/business/notifications", { credentials: "include" })
      .then((r) => r.ok ? r.json() : null)
      .then((data: NotifSettings | null) => {
        if (data) {
          setSettings(data);
          setForm({
            notifEnabled: data.notifEnabled,
            notifChannel: data.notifChannel,
            notifEmail: data.notifEmail ?? "",
            whatsappNumber: data.whatsappNumber ?? "",
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function save() {
    setSaving(true);
    try {
      const r = await fetch("/api/me/business/notifications", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notifEnabled: form.notifEnabled,
          notifChannel: form.notifChannel,
          notifEmail: form.notifEmail || null,
          whatsappNumber: form.whatsappNumber || null,
        }),
      });
      if (!r.ok) throw new Error("Error");
      const updated: NotifSettings = await r.json();
      setSettings(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      toast({ title: "Configuracion guardada", description: "Las notificaciones se actualizaron." });
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  const showWhatsapp = form.notifChannel === "whatsapp" || form.notifChannel === "both";
  const showEmail = form.notifChannel === "email" || form.notifChannel === "both";

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AppSidebar />
      <main className="flex-1 md:ml-60 p-8 pt-20 md:pt-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <Bell className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Notificaciones</h1>
              <p className="text-muted-foreground text-sm">Configurá cuándo y cómo recibís alertas de nuevos pedidos</p>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm">Cargando...</span>
            </div>
          ) : (
            <div className="space-y-6">
              <section className="bg-card border border-border rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold">Notificaciones activas</h2>
                    <p className="text-sm text-muted-foreground mt-0.5">Recibir alertas cuando llegue un nuevo pedido</p>
                  </div>
                  <Switch
                    checked={form.notifEnabled}
                    onCheckedChange={(v) => setForm((f) => ({ ...f, notifEnabled: v }))}
                  />
                </div>
              </section>

              <section className={`bg-card border border-border rounded-xl p-6 space-y-5 transition-opacity ${!form.notifEnabled ? "opacity-40 pointer-events-none" : ""}`}>
                <h2 className="font-semibold">Canal de notificación</h2>

                <div>
                  <Label className="text-sm mb-2 block">¿Cómo querés recibir las alertas?</Label>
                  <Select value={form.notifChannel} onValueChange={(v) => setForm((f) => ({ ...f, notifChannel: v as any }))}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="whatsapp">
                        <span className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-green-400" /> Solo WhatsApp</span>
                      </SelectItem>
                      <SelectItem value="email">
                        <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-blue-400" /> Solo Email</span>
                      </SelectItem>
                      <SelectItem value="both">
                        <span className="flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /> WhatsApp y Email</span>
                      </SelectItem>
                      <SelectItem value="none">
                        <span className="flex items-center gap-2 text-muted-foreground">Ninguno</span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {showWhatsapp && (
                  <div>
                    <Label className="text-sm mb-1.5 block flex items-center gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5 text-green-400" />
                      Número de WhatsApp para notificaciones
                    </Label>
                    <Input
                      value={form.whatsappNumber}
                      onChange={(e) => setForm((f) => ({ ...f, whatsappNumber: e.target.value }))}
                      placeholder="+54 11 1234-5678"
                      type="tel"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      El número que ya usás en Mi Tienda. Las notificaciones se abren como links de WhatsApp.
                    </p>
                  </div>
                )}

                {showEmail && (
                  <div>
                    <Label className="text-sm mb-1.5 block flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-blue-400" />
                      Email para notificaciones
                    </Label>
                    <Input
                      value={form.notifEmail}
                      onChange={(e) => setForm((f) => ({ ...f, notifEmail: e.target.value }))}
                      placeholder="tu@email.com"
                      type="email"
                    />
                  </div>
                )}
              </section>

              <div className="bg-muted/20 border border-border rounded-xl p-4 flex gap-3">
                <Info className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">¿Cómo funciona?</p>
                  <p>Cuando llegue un nuevo pedido, el botón <strong>"Contactar por WhatsApp"</strong> en la lista de pedidos generará automáticamente un mensaje con los detalles del pedido listo para enviarle al cliente. Las notificaciones te avisan vía el canal configurado.</p>
                </div>
              </div>

              <Button
                className="w-full bg-primary text-primary-foreground gap-2 h-11"
                onClick={save}
                disabled={saving}
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                {saving ? "Guardando..." : saved ? "Guardado" : "Guardar configuracion"}
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
