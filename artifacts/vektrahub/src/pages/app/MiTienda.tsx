import { useState, useRef } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useGetMe } from "@workspace/api-client-react";
import {
  Store, ExternalLink, Save, Loader2, Check, Upload, Instagram, Facebook, Globe,
  Image, Palette, X,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type BusinessConfig = {
  id: number; name: string; sector: string; plan: string; status: string;
  slug: string | null; whatsappNumber: string | null; shippingCost: number | null;
  cashDiscount: number | null; bankAlias: string | null; bankHolder: string | null; hasMpToken: boolean;
  logoUrl: string | null; bannerUrl: string | null; accentColor: string;
  instagram: string | null; facebook: string | null; tiktok: string | null;
  website: string | null; storeDescription: string | null;
};

function useBusinessConfig() {
  const [config, setConfig] = useState<BusinessConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useState(() => {
    fetch("/api/me/business", { credentials: "include" })
      .then((r) => r.ok ? r.json() : null)
      .then(setConfig)
      .finally(() => setLoading(false));
  });

  return { config, loading, setConfig };
}

async function uploadImage(file: File): Promise<string> {
  const res = await fetch("/api/storage/uploads/request-url", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
  });
  if (!res.ok) throw new Error("Error obteniendo URL de subida");
  const { uploadURL, objectPath } = await res.json();
  const uploadRes = await fetch(uploadURL, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": file.type },
  });
  if (!uploadRes.ok) throw new Error("Error subiendo imagen");
  return objectPath as string;
}

function ImageUploadField({
  label, hint, value, onUpload, onClear, accept = "image/*",
}: {
  label: string; hint: string; value: string | null;
  onUpload: (path: string) => void; onClear: () => void; accept?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const previewSrc = value
    ? (value.startsWith("/objects/") ? `/api/storage${value}` : value)
    : null;

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const path = await uploadImage(file);
      onUpload(path);
    } catch {
      alert("Error al subir la imagen. Intentá de nuevo.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <Label className="text-sm mb-2 block">{label}</Label>
      <div className="flex items-start gap-3">
        {previewSrc ? (
          <div className="relative shrink-0">
            <img src={previewSrc} alt={label} className="w-16 h-16 rounded-xl object-cover border border-border" />
            <button onClick={onClear} className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive text-white flex items-center justify-center hover:bg-destructive/80">
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <div className="w-16 h-16 rounded-xl border-2 border-dashed border-border flex items-center justify-center bg-muted/20 shrink-0">
            <Image className="h-5 w-5 text-muted-foreground" />
          </div>
        )}
        <div className="flex-1">
          <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={handleFile} />
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-2 mb-1"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
            {uploading ? "Subiendo..." : "Subir imagen"}
          </Button>
          <p className="text-xs text-muted-foreground">{hint}</p>
        </div>
      </div>
    </div>
  );
}

export default function MiTienda() {
  const { toast } = useToast();
  const { data: me } = useGetMe();
  const { config, loading, setConfig } = useBusinessConfig();

  const [form, setForm] = useState<{
    slug: string; whatsappNumber: string; shippingCost: string;
    cashDiscount: string; bankAlias: string; bankHolder: string; mpAccessToken: string;
    logoUrl: string | null; bannerUrl: string | null; accentColor: string;
    instagram: string; facebook: string; tiktok: string; website: string; storeDescription: string;
  }>({
    slug: "", whatsappNumber: "", shippingCost: "", cashDiscount: "",
    bankAlias: "", bankHolder: "", mpAccessToken: "",
    logoUrl: null, bannerUrl: null, accentColor: "#00d488",
    instagram: "", facebook: "", tiktok: "", website: "", storeDescription: "",
  });
  const [initialized, setInitialized] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!initialized && config) {
    setForm({
      slug: config.slug ?? "",
      whatsappNumber: config.whatsappNumber ?? "",
      shippingCost: config.shippingCost !== null ? String(config.shippingCost) : "",
      cashDiscount: config.cashDiscount !== null ? String(config.cashDiscount) : "",
      bankAlias: config.bankAlias ?? "",
      bankHolder: config.bankHolder ?? "",
      mpAccessToken: "",
      logoUrl: config.logoUrl ?? null,
      bannerUrl: config.bannerUrl ?? null,
      accentColor: config.accentColor ?? "#00d488",
      instagram: config.instagram ?? "",
      facebook: config.facebook ?? "",
      tiktok: config.tiktok ?? "",
      website: config.website ?? "",
      storeDescription: config.storeDescription ?? "",
    });
    setInitialized(true);
  }

  async function save() {
    setSaving(true);
    try {
      const body: Record<string, any> = {
        slug: form.slug || undefined,
        whatsappNumber: form.whatsappNumber || undefined,
        shippingCost: form.shippingCost ? parseFloat(form.shippingCost) : null,
        cashDiscount: form.cashDiscount ? parseInt(form.cashDiscount) : null,
        bankAlias: form.bankAlias || undefined,
        bankHolder: form.bankHolder || undefined,
        logoUrl: form.logoUrl,
        bannerUrl: form.bannerUrl,
        accentColor: form.accentColor,
        instagram: form.instagram || null,
        facebook: form.facebook || null,
        tiktok: form.tiktok || null,
        website: form.website || null,
        storeDescription: form.storeDescription || null,
      };
      if (form.mpAccessToken) body.mpAccessToken = form.mpAccessToken;

      const r = await fetch("/api/me/business", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!r.ok) throw new Error("Error");
      const updated = await r.json();
      setConfig(updated);
      setForm((f) => ({ ...f, mpAccessToken: "" }));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      toast({ title: "Configuración guardada", description: "Los cambios se aplicaron correctamente." });
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  const storeUrl = config?.slug ? `${window.location.origin}/tienda/${config.slug}` : null;

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AppSidebar />
      <main className="flex-1 md:ml-60 p-6 pt-20 md:pt-8 overflow-auto">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <Store className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Mi Tienda</h1>
              <p className="text-muted-foreground text-sm">Configurá tu tienda pública online</p>
            </div>
          </div>

          {storeUrl && (
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Tu tienda pública</p>
                <p className="text-sm font-medium text-primary break-all">{storeUrl}</p>
              </div>
              <a href={storeUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-2 shrink-0">
                  <ExternalLink className="h-3.5 w-3.5" /> Ver tienda
                </Button>
              </a>
            </div>
          )}

          {loading ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm">Cargando configuración...</span>
            </div>
          ) : (
            <div className="space-y-6">

              {/* URL de la tienda */}
              <section className="bg-card border border-border rounded-xl p-6 space-y-4">
                <h2 className="font-semibold">URL de la tienda</h2>
                <div>
                  <Label className="text-sm mb-1.5 block">Slug (identificador único)</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground shrink-0 hidden sm:block">vektratech.com/tienda/</span>
                    <Input
                      value={form.slug}
                      onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") }))}
                      placeholder="mi-negocio"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Solo letras minúsculas, números y guiones.</p>
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Descripción de la tienda</Label>
                  <Input
                    value={form.storeDescription}
                    onChange={(e) => setForm((f) => ({ ...f, storeDescription: e.target.value }))}
                    placeholder="Describí tu negocio en una línea..."
                  />
                  <p className="text-xs text-muted-foreground mt-1">Aparece debajo del nombre en tu tienda y en resultados de búsqueda.</p>
                </div>
              </section>

              {/* Branding visual */}
              <section className="bg-card border border-border rounded-xl p-6 space-y-5">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-primary" />
                  <h2 className="font-semibold">Identidad visual</h2>
                </div>

                <ImageUploadField
                  label="Logo del negocio"
                  hint="PNG o JPG cuadrado. Se muestra en el encabezado de tu tienda. Máx 2 MB."
                  value={form.logoUrl}
                  onUpload={(path) => setForm((f) => ({ ...f, logoUrl: path }))}
                  onClear={() => setForm((f) => ({ ...f, logoUrl: null }))}
                />

                <ImageUploadField
                  label="Banner de portada"
                  hint="Imagen horizontal (1200×400 px recomendado). Se muestra arriba en tu tienda. Máx 5 MB."
                  value={form.bannerUrl}
                  onUpload={(path) => setForm((f) => ({ ...f, bannerUrl: path }))}
                  onClear={() => setForm((f) => ({ ...f, bannerUrl: null }))}
                />

                <div>
                  <Label className="text-sm mb-1.5 block">Color de acento</Label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={form.accentColor}
                      onChange={(e) => setForm((f) => ({ ...f, accentColor: e.target.value }))}
                      className="w-10 h-10 rounded-lg border border-border cursor-pointer bg-transparent p-0.5"
                    />
                    <Input
                      value={form.accentColor}
                      onChange={(e) => setForm((f) => ({ ...f, accentColor: e.target.value }))}
                      placeholder="#00d488"
                      className="font-mono w-32"
                    />
                    <p className="text-xs text-muted-foreground">Color principal de botones y highlights.</p>
                  </div>
                </div>
              </section>

              {/* Redes sociales */}
              <section className="bg-card border border-border rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-primary" />
                  <h2 className="font-semibold">Redes sociales</h2>
                </div>
                <p className="text-xs text-muted-foreground -mt-2">Se muestran en el footer de tu tienda.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm mb-1.5 flex items-center gap-1.5 block">
                      <Instagram className="h-3.5 w-3.5" /> Instagram
                    </Label>
                    <Input
                      value={form.instagram}
                      onChange={(e) => setForm((f) => ({ ...f, instagram: e.target.value }))}
                      placeholder="@minegocio"
                    />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 flex items-center gap-1.5 block">
                      <Facebook className="h-3.5 w-3.5" /> Facebook
                    </Label>
                    <Input
                      value={form.facebook}
                      onChange={(e) => setForm((f) => ({ ...f, facebook: e.target.value }))}
                      placeholder="minegocio"
                    />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">TikTok</Label>
                    <Input
                      value={form.tiktok}
                      onChange={(e) => setForm((f) => ({ ...f, tiktok: e.target.value }))}
                      placeholder="@minegocio"
                    />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 flex items-center gap-1.5 block">
                      <Globe className="h-3.5 w-3.5" /> Sitio web
                    </Label>
                    <Input
                      value={form.website}
                      onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                      placeholder="www.minegocio.com"
                    />
                  </div>
                </div>
              </section>

              {/* WhatsApp */}
              <section className="bg-card border border-border rounded-xl p-6 space-y-4">
                <h2 className="font-semibold">WhatsApp y contacto</h2>
                <div>
                  <Label className="text-sm mb-1.5 block">Número de WhatsApp</Label>
                  <Input
                    value={form.whatsappNumber}
                    onChange={(e) => setForm((f) => ({ ...f, whatsappNumber: e.target.value }))}
                    placeholder="+54 11 1234-5678"
                    type="tel"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Los clientes podrán contactarte y vos recibís notificaciones de pedidos.</p>
                </div>
              </section>

              {/* Logística */}
              <section className="bg-card border border-border rounded-xl p-6 space-y-4">
                <h2 className="font-semibold">Logística y precios</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm mb-1.5 block">Costo de envío</Label>
                    <Input
                      value={form.shippingCost}
                      onChange={(e) => setForm((f) => ({ ...f, shippingCost: e.target.value }))}
                      placeholder="1500"
                      type="number" min="0"
                    />
                    <p className="text-xs text-muted-foreground mt-1">En pesos ARS.</p>
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Descuento por efectivo (%)</Label>
                    <Input
                      value={form.cashDiscount}
                      onChange={(e) => setForm((f) => ({ ...f, cashDiscount: e.target.value }))}
                      placeholder="10"
                      type="number" min="0" max="100"
                    />
                    <p className="text-xs text-muted-foreground mt-1">% descuento al pagar en efectivo.</p>
                  </div>
                </div>
              </section>

              {/* Datos bancarios */}
              <section className="bg-card border border-border rounded-xl p-6 space-y-4">
                <h2 className="font-semibold">Datos bancarios para transferencia</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm mb-1.5 block">Alias de transferencia</Label>
                    <Input
                      value={form.bankAlias}
                      onChange={(e) => setForm((f) => ({ ...f, bankAlias: e.target.value }))}
                      placeholder="mi.negocio.mp"
                    />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Titular de la cuenta</Label>
                    <Input
                      value={form.bankHolder}
                      onChange={(e) => setForm((f) => ({ ...f, bankHolder: e.target.value }))}
                      placeholder="Juan Pérez"
                    />
                  </div>
                </div>
              </section>

              {/* Mercado Pago */}
              <section className="bg-card border border-border rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">Mercado Pago</h2>
                  {config?.hasMpToken && (
                    <Badge className="bg-primary/15 text-primary border-primary/30">Conectado</Badge>
                  )}
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Access Token de Mercado Pago</Label>
                  <Input
                    value={form.mpAccessToken}
                    onChange={(e) => setForm((f) => ({ ...f, mpAccessToken: e.target.value }))}
                    placeholder={config?.hasMpToken ? "Token actual (oculto) — pegar nuevo para reemplazar" : "APP_USR-..."}
                    type="password"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Obtenelo en <a href="https://www.mercadopago.com.ar/developers/panel" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mercadopago.com.ar/developers/panel</a>.
                  </p>
                </div>
              </section>

              <Button
                className="w-full bg-primary text-primary-foreground gap-2 h-11"
                onClick={save}
                disabled={saving}
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                {saving ? "Guardando..." : saved ? "Guardado" : "Guardar configuración"}
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
