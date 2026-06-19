import { useState, useEffect, useRef } from "react";
import { useRoute } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart, Bot, X, Minus, Plus, Send, Sparkles, ChevronRight,
  AlertCircle, Zap, Instagram, Facebook, Globe, Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Checkout from "./Checkout";

type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  category: string | null;
  stock: number | null;
  imageUrl: string | null;
  active: boolean;
};

type StoreInfo = {
  name: string;
  sector: string;
  whatsappNumber: string | null;
  shippingCost: number | null;
  cashDiscount: number | null;
  bankAlias: string | null;
  bankHolder: string | null;
  plan: string;
  hasMpEnabled: boolean;
  logoUrl: string | null;
  bannerUrl: string | null;
  accentColor: string;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  website: string | null;
  storeDescription: string | null;
};

type CartItem = { product: Product; quantity: number };

const SECTOR_SUGGESTIONS: Record<string, string[]> = {
  restaurante: ["Recomendame algo rico", "Tengo $10.000, ¿qué como?", "¿Cuál es el más pedido?", "¿Hacen envío?"],
  kiosco: ["¿Qué tienen para compartir?", "¿Cuál es el más barato?", "¿Aceptan tarjeta?", "¿Tienen algo sin azúcar?"],
  dietetica: ["Tengo $20.000 para proteína", "Soy principiante, ¿qué me recomendás?", "¿Qué me sirve para bajar de peso?", "¿Tienen vegano?"],
  ferreteria: ["¿Qué necesito para pintar?", "¿Tienen herramientas eléctricas?", "¿Hacen envío?", "Necesito arreglar una pérdida"],
  ropa: ["¿Qué tienen para una fiesta?", "Busco algo económico", "¿Tienen talles grandes?", "¿Cuáles son las novedades?"],
  distribuidora: ["¿Precio por mayor?", "¿Pedido mínimo?", "¿Hacen factura?", "¿Los más vendidos?"],
  otro: ["¿Qué me recomendás?", "¿Cuáles son los más vendidos?", "¿Hacen envío?", "¿Tienen descuentos?"],
};

const PROACTIVE_MESSAGES = [
  "¿Necesitás ayuda para elegir algún producto?",
  "¿Querés que te recomiende algo según tu presupuesto?",
  "¿Buscás algo en particular? Te ayudo a encontrarlo.",
];

function generateSmartReply(msg: string, products: Product[], store: StoreInfo): string {
  const m = msg.toLowerCase();
  const prices = products.map((p) => p.price);
  if (prices.length === 0) return `Hola! Soy el asistente de ${store.name}. En breve vas a ver nuestro catálogo completo.`;
  const minPrice = Math.min(...prices);

  const budgetMatch = m.match(/\$?\s*(\d[\d.,]*)/);
  if (budgetMatch && (m.includes("tengo") || m.includes("presupuesto") || m.includes("gasto"))) {
    const budget = parseFloat(budgetMatch[1].replace(/[.,]/g, ""));
    const affordable = [...products].filter((p) => p.price <= budget).sort((a, b) => b.price - a.price).slice(0, 3);
    if (affordable.length > 0) {
      return `Con $${budget.toLocaleString("es-AR")} te recomiendo: ${affordable.map((p) => `${p.name} ($${p.price.toLocaleString("es-AR")})`).join(", ")}. ¿Querés alguno?`;
    }
    return `Con ese presupuesto los más económicos empiezan en $${minPrice.toLocaleString("es-AR")}. ¿Querés ver las opciones?`;
  }
  if (m.includes("económic") || m.includes("barato") || m.includes("accesible")) {
    const cheap = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
    return `Los más económicos: ${cheap.map((p) => `${p.name} ($${p.price.toLocaleString("es-AR")})`).join(", ")}. ¿Te interesa alguno?`;
  }
  if (m.includes("recomendar") || m.includes("mejor") || m.includes("cuál") || m.includes("cual")) {
    const top = products.slice(0, 2);
    return `Te recomiendo ${top[0]?.name} ($${top[0]?.price.toLocaleString("es-AR")}). ${top[0]?.description ?? ""} ${top[1] ? `También está ${top[1].name}.` : ""} ¿Lo agregás?`;
  }
  if (m.includes("envío") || m.includes("delivery") || m.includes("entrega")) {
    const shipping = store.shippingCost ? `El envío cuesta $${store.shippingCost.toLocaleString("es-AR")}.` : "Consultanos por el envío.";
    return `Sí, hacemos envíos y también podés retirar gratis. ${shipping} ¿Cuál preferís?`;
  }
  if (m.includes("pago") || m.includes("efectivo") || m.includes("tarjeta") || m.includes("mercado")) {
    const methods = ["efectivo", "transferencia"];
    if (store.hasMpEnabled) methods.push("Mercado Pago");
    methods.push("débito y crédito");
    return `Aceptamos: ${methods.join(", ")}. ${store.cashDiscount ? `¡Con efectivo tenés ${store.cashDiscount}% de descuento!` : ""} ¿Cómo preferís pagar?`;
  }
  const words = m.split(/\s+/).filter((w) => w.length > 3);
  const match = products.find((p) => words.some((w) => p.name.toLowerCase().includes(w) || (p.category ?? "").toLowerCase().includes(w)));
  if (match) return `${match.name} cuesta $${match.price.toLocaleString("es-AR")}. ${match.description ?? ""} ¿Lo agregás al carrito?`;
  return `Tenemos ${products.length} productos desde $${minPrice.toLocaleString("es-AR")}. ¿Qué estás buscando?`;
}

function AIWidget({ store, products, slug, hidden }: { store: StoreInfo; products: Product[]; slug: string; hidden: boolean }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    { role: "assistant", content: `Hola! Soy la IA de ${store.name}. ¿En qué te puedo ayudar?` },
  ]);
  const [proactiveVisible, setProactiveVisible] = useState(false);
  const proactiveMsg = PROACTIVE_MESSAGES[Math.floor(Math.random() * PROACTIVE_MESSAGES.length)];
  const proactiveShown = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);
  const suggestions = SECTOR_SUGGESTIONS[store.sector] ?? SECTOR_SUGGESTIONS.otro;

  useEffect(() => {
    if (proactiveShown.current) return;
    const t = setTimeout(() => {
      if (!open && !hidden) { setProactiveVisible(true); proactiveShown.current = true; }
    }, 30000);
    return () => clearTimeout(t);
  }, [open, hidden]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  if (hidden) return null;

  function send(text?: string) {
    const msg = text ?? input;
    if (!msg.trim()) return;
    setInput("");
    const next = [...messages, { role: "user" as const, content: msg }];
    setMessages(next);
    setTimeout(() => {
      const reply = generateSmartReply(msg, products, store);
      setMessages((p) => [...p, { role: "assistant" as const, content: reply }]);
    }, 350);
  }

  return (
    <>
      <AnimatePresence>
        {proactiveVisible && !open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-24 right-6 z-40 bg-card border border-primary/30 rounded-2xl shadow-2xl p-4 max-w-xs"
          >
            <button onClick={() => setProactiveVisible(false)} className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
              <X className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold text-primary mb-1">Asistente IA</p>
                <p className="text-sm">{proactiveMsg}</p>
                <button onClick={() => { setProactiveVisible(false); setOpen(true); }} className="mt-2 text-xs text-primary font-medium hover:underline">
                  Sí, quiero ayuda
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => { setOpen(true); setProactiveVisible(false); }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:bg-primary/90 transition-all z-40"
      >
        <Bot className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="fixed bottom-24 right-6 w-[340px] bg-card border border-border rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden"
            style={{ height: 460 }}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Asistente IA</p>
                  <p className="text-xs text-primary">En linea</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground p-1">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-muted text-foreground rounded-bl-sm"}`}>
                    {m.content}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {suggestions.slice(0, 3).map((s) => (
                  <button key={s} onClick={() => send(s)} className="text-xs px-2.5 py-1.5 bg-primary/10 text-primary rounded-full border border-primary/20 hover:bg-primary/20 transition-colors text-left">
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="p-3 border-t border-border flex gap-2">
              <Input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Escribí tu consulta..." className="text-sm bg-background h-9" />
              <Button size="icon" onClick={() => send()} className="bg-primary text-primary-foreground shrink-0 h-9 w-9">
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function StoreFront() {
  const [, params] = useRoute("/tienda/:slug");
  const slug = params?.slug ?? "";

  const [store, setStore] = useState<StoreInfo | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(`cart_${slug}`) ?? "[]"); } catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutCart, setCheckoutCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("Todos");

  useEffect(() => {
    if (!slug) return;
    Promise.all([
      fetch(`/api/store/${slug}`).then((r) => r.ok ? r.json() : Promise.reject(r.status)),
      fetch(`/api/store/${slug}/products`).then((r) => r.ok ? r.json() : []),
    ])
      .then(([info, prods]) => {
        setStore(info);
        setProducts(prods);
        document.title = `${info.name} — Tienda Online`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute("content", info.storeDescription ?? `Comprá en ${info.name} — catálogo online con los mejores productos.`);
      })
      .catch((e) => { if (e === 404) setNotFound(true); })
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    localStorage.setItem(`cart_${slug}`, JSON.stringify(cart));
  }, [cart, slug]);

  function addToCart(product: Product) {
    setCart((c) => {
      const idx = c.findIndex((i) => i.product.id === product.id);
      if (idx >= 0) { const n = [...c]; n[idx] = { ...n[idx], quantity: n[idx].quantity + 1 }; return n; }
      return [...c, { product, quantity: 1 }];
    });
  }

  function updateQty(id: number, delta: number) {
    setCart((c) => c.map((i) => i.product.id === id ? { ...i, quantity: i.quantity + delta } : i).filter((i) => i.quantity > 0));
  }

  function buyNow(product: Product) {
    const existing = cart.find((i) => i.product.id === product.id);
    const buyCart: CartItem[] = existing ? cart : [...cart, { product, quantity: 1 }];
    if (!existing) setCart(buyCart);
    setCheckoutCart(buyCart);
    setCartOpen(false);
    setCheckoutOpen(true);
  }

  function openFullCheckout() {
    setCheckoutCart(cart);
    setCartOpen(false);
    setCheckoutOpen(true);
  }

  const cartTotal = cart.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);
  const categories = ["Todos", ...Array.from(new Set(products.map((p) => p.category).filter(Boolean) as string[]))];
  const filtered = activeCategory === "Todos" ? products : products.filter((p) => p.category === activeCategory);
  const overlayOpen = cartOpen || checkoutOpen;

  const hasSocials = store && (store.instagram || store.facebook || store.tiktok || store.website || store.whatsappNumber);

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (notFound || !store) return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-xl font-bold mb-2">Tienda no encontrada</h1>
        <p className="text-muted-foreground text-sm">La tienda que buscás no existe o fue desactivada.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Banner */}
      {store.bannerUrl && (
        <div className="w-full h-48 sm:h-64 overflow-hidden relative">
          <img
            src={store.bannerUrl.startsWith("/objects/") ? `/api/storage${store.bannerUrl}` : store.bannerUrl}
            alt={`Banner de ${store.name}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {store.logoUrl ? (
              <img
                src={store.logoUrl.startsWith("/objects/") ? `/api/storage${store.logoUrl}` : store.logoUrl}
                alt={`Logo de ${store.name}`}
                className="w-10 h-10 rounded-xl object-cover border border-border"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                <Store className="h-5 w-5 text-primary" />
              </div>
            )}
            <div>
              <h1 className="font-bold text-lg leading-tight">{store.name}</h1>
              <p className="text-xs text-muted-foreground capitalize">{store.sector}</p>
            </div>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:border-primary/50 transition-colors"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="text-sm font-medium hidden sm:block">Carrito</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Store description */}
      {store.storeDescription && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <p className="text-sm text-muted-foreground">{store.storeDescription}</p>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-4 py-6 pb-36">
        {/* Category filters */}
        {categories.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {products.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg font-medium mb-1">Catálogo en construcción</p>
            <p className="text-sm">El negocio todavía no cargó productos.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p, i) => {
              const inCart = cart.find((c) => c.product.id === p.id);
              const imgSrc = p.imageUrl
                ? (p.imageUrl.startsWith("/objects/") ? `/api/storage${p.imageUrl}` : p.imageUrl)
                : null;
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors group flex flex-col"
                >
                  <div className="w-full h-44 bg-muted/30 flex items-center justify-center overflow-hidden">
                    {imgSrc ? (
                      <img src={imgSrc} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <span className="text-5xl opacity-30">📦</span>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    {p.category && <Badge variant="secondary" className="text-xs mb-2 self-start">{p.category}</Badge>}
                    <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">{p.name}</h3>
                    {p.description && <p className="text-xs text-muted-foreground mb-3 line-clamp-2 flex-1">{p.description}</p>}
                    {p.stock !== null && p.stock <= 5 && p.stock > 0 && (
                      <p className="text-xs text-orange-400 mb-2">¡Solo {p.stock} disponibles!</p>
                    )}
                    {p.stock === 0 && (
                      <Badge variant="secondary" className="text-xs mb-2 self-start text-muted-foreground">Sin stock</Badge>
                    )}
                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="font-bold text-primary text-base">${p.price.toLocaleString("es-AR")}</span>
                          {store.cashDiscount && (
                            <span className="ml-2 text-xs text-green-400">{store.cashDiscount}% efectivo</span>
                          )}
                        </div>
                        {inCart ? (
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateQty(p.id, -1)} className="w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-muted/70">
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-sm font-semibold w-5 text-center">{inCart.quantity}</span>
                            <button onClick={() => addToCart(p)} className="w-7 h-7 rounded-full bg-primary flex items-center justify-center hover:bg-primary/80">
                              <Plus className="h-3 w-3 text-primary-foreground" />
                            </button>
                          </div>
                        ) : (
                          <button onClick={() => addToCart(p)} disabled={p.stock === 0} className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-muted text-muted-foreground rounded-lg hover:bg-muted/70 transition-colors disabled:opacity-50">
                            <ShoppingCart className="h-3 w-3" />
                            Agregar
                          </button>
                        )}
                      </div>
                      <button
                        onClick={() => buyNow(p)}
                        disabled={p.stock === 0}
                        className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
                      >
                        <Zap className="h-3.5 w-3.5" />
                        Comprar ahora
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer with social links */}
      <footer className="border-t border-border bg-card/50 mt-8">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {store.logoUrl ? (
                <img
                  src={store.logoUrl.startsWith("/objects/") ? `/api/storage${store.logoUrl}` : store.logoUrl}
                  alt={store.name}
                  className="w-8 h-8 rounded-lg object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                  <Store className="h-4 w-4 text-primary" />
                </div>
              )}
              <div>
                <p className="font-semibold text-sm">{store.name}</p>
                <p className="text-xs text-muted-foreground">Tienda online</p>
              </div>
            </div>
            {hasSocials && (
              <div className="flex items-center gap-3">
                {store.instagram && (
                  <a href={`https://instagram.com/${store.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
                {store.facebook && (
                  <a href={`https://facebook.com/${store.facebook.replace("@", "")}`} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                {store.tiktok && (
                  <a href={`https://tiktok.com/@${store.tiktok.replace("@", "")}`} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.49a8.27 8.27 0 004.83 1.55V7.59a4.85 4.85 0 01-1.06-.9z"/></svg>
                  </a>
                )}
                {store.website && (
                  <a href={store.website.startsWith("http") ? store.website : `https://${store.website}`} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
                    <Globe className="h-4 w-4" />
                  </a>
                )}
                {store.whatsappNumber && (
                  <a href={`https://wa.me/${store.whatsappNumber.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-green-400 hover:border-green-500/50 transition-colors">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="mt-6 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} {store.name}. Todos los derechos reservados.
            </p>
            <a href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Potenciado por <span className="text-primary font-medium">VektraHub</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating cart bar */}
      {cartCount > 0 && !cartOpen && !checkoutOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-30 p-4 bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none">
          <Button
            onClick={() => setCartOpen(true)}
            className="pointer-events-auto w-full max-w-sm mx-auto flex items-center justify-between gap-2 bg-primary text-primary-foreground h-12 rounded-xl shadow-lg"
          >
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              <span className="font-semibold">Ver carrito ({cartCount})</span>
            </div>
            <span className="font-bold">${cartTotal.toLocaleString("es-AR")}</span>
          </Button>
        </div>
      )}

      {/* Cart drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} className="fixed inset-0 bg-black/50 z-40" />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-card border-l border-border z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="font-semibold">Tu carrito ({cartCount})</h2>
                <button onClick={() => setCartOpen(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-8">El carrito está vacío</p>
                ) : cart.map((item) => {
                  const imgSrc = item.product.imageUrl
                    ? (item.product.imageUrl.startsWith("/objects/") ? `/api/storage${item.product.imageUrl}` : item.product.imageUrl)
                    : null;
                  return (
                    <div key={item.product.id} className="flex items-center gap-3 bg-muted/30 rounded-xl p-3">
                      {imgSrc && (
                        <img src={imgSrc} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">${item.product.price.toLocaleString("es-AR")} c/u</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => updateQty(item.product.id, -1)} className="w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-muted/70">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button onClick={() => addToCart(item.product)} className="w-6 h-6 rounded-full bg-primary flex items-center justify-center hover:bg-primary/80">
                          <Plus className="h-3 w-3 text-primary-foreground" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-primary shrink-0 w-20 text-right">
                        ${(item.product.price * item.quantity).toLocaleString("es-AR")}
                      </p>
                    </div>
                  );
                })}
              </div>

              {cart.length > 0 && (
                <div className="p-4 border-t border-border space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Subtotal</span>
                    <span className="font-bold text-lg">${cartTotal.toLocaleString("es-AR")}</span>
                  </div>
                  <Button
                    className="w-full bg-primary text-primary-foreground gap-2 h-12"
                    onClick={openFullCheckout}
                  >
                    <Zap className="h-4 w-4" />
                    Finalizar pedido <ChevronRight className="h-4 w-4" />
                  </Button>
                  {store.whatsappNumber && (
                    <a
                      href={`https://wa.me/${store.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(`Hola! Quiero hacer un pedido en ${store.name}.\n\n${cart.map((i) => `• ${i.quantity}x ${i.product.name} - $${(i.product.price * i.quantity).toLocaleString("es-AR")}`).join("\n")}\n\nTotal: $${cartTotal.toLocaleString("es-AR")}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                    >
                      Pedir por WhatsApp
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {checkoutOpen && (
          <Checkout
            cart={checkoutCart.length > 0 ? checkoutCart : cart}
            store={store}
            slug={slug}
            onClose={() => setCheckoutOpen(false)}
            onSuccess={() => { setCart([]); setCheckoutCart([]); setCheckoutOpen(false); }}
          />
        )}
      </AnimatePresence>

      <AIWidget store={store} products={products} slug={slug} hidden={overlayOpen} />
    </div>
  );
}
