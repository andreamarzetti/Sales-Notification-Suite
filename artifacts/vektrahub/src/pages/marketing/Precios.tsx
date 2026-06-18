import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X, ArrowRight, Zap, Shield, Headphones, Star } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";

const PLANS = [
  {
    name: "Esencial",
    tagline: "Para dar tus primeros pasos digitales",
    monthlyPrice: 19990,
    annualPrice: 15992,
    highlight: false,
    badge: null,
    features: [
      "Catálogo hasta 100 productos",
      "Tienda online con URL personalizada",
      "Gestión de pedidos",
      "Checkout con WhatsApp",
      "Cupones de descuento",
      "1 usuario administrador",
      "Reportes básicos",
      "Soporte por email",
    ],
    excluded: [
      "Asistente IA 24/7",
      "CRM de clientes",
      "Notificaciones automáticas",
      "Mercado Pago integrado",
      "Reportes avanzados",
      "Usuarios múltiples",
    ],
    cta: "Empezar gratis 14 días",
    href: "/sign-up",
  },
  {
    name: "Pro",
    tagline: "Para negocios que quieren crecer con IA",
    monthlyPrice: 39990,
    annualPrice: 31992,
    highlight: true,
    badge: "Más popular",
    features: [
      "Catálogo ilimitado de productos",
      "Tienda online con URL personalizada",
      "Gestión avanzada de pedidos",
      "Checkout completo (MP, transferencia, efectivo)",
      "Asistente IA integrado 24/7",
      "CRM completo de clientes",
      "Notificaciones WhatsApp automáticas",
      "Mercado Pago Connect",
      "Cupones y promociones",
      "Reportes avanzados y analítica",
      "Hasta 5 usuarios",
      "Soporte prioritario",
      "Onboarding personalizado",
    ],
    excluded: [],
    cta: "Empezar gratis 14 días",
    href: "/sign-up",
  },
];

const FAQS = [
  { q: "¿Hay período de prueba?", a: "Sí, los dos planes incluyen 14 días de prueba gratuita sin tarjeta de crédito." },
  { q: "¿Puedo cambiar de plan?", a: "Podés cambiar de plan en cualquier momento. El cambio es inmediato y se proratea el costo." },
  { q: "¿Cómo funciona el plan anual?", a: "Con el plan anual ahorrás 20% y se factura un pago único por 12 meses. Podés cancelar con 30 días de aviso." },
  { q: "¿Los precios incluyen IVA?", a: "Los precios mostrados no incluyen IVA. Se agrega en la factura según tu condición impositiva." },
  { q: "¿Qué pasa cuando vence el trial?", a: "Recibís un aviso 3 días antes. Si no elegís un plan, tu tienda pasa a modo lectura hasta que activés el pago." },
  { q: "¿Puedo cancelar en cualquier momento?", a: "Sí. Sin penalidades ni letras chicas. Cancelás desde el panel y listo." },
];

function formatPrice(n: number) {
  return n.toLocaleString("es-AR");
}

export default function Precios() {
  const [annual, setAnnual] = useState(false);

  const annualSavings = PLANS[1].monthlyPrice * 12 - PLANS[1].annualPrice * 12;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-5xl mx-auto">

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-100 mb-4">
              <Star className="h-3 w-3" /> Precios simples y transparentes
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Dos planes, todo incluido
            </h1>
            <p className="text-slate-500 text-lg max-w-xl mx-auto mb-8">
              Sin costos ocultos. Sin comisiones por venta. Cancelá cuando quieras.
            </p>

            <div className="inline-flex items-center gap-3 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setAnnual(false)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${!annual ? "bg-white shadow-sm text-slate-900" : "text-slate-500"}`}
              >
                Mensual
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${annual ? "bg-white shadow-sm text-slate-900" : "text-slate-500"}`}
              >
                Anual
                <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  -20%
                </span>
              </button>
            </div>
            {annual && (
              <p className="text-sm text-emerald-600 font-medium mt-3">
                ¡Con el plan anual Pro ahorrás ${formatPrice(annualSavings)} por año!
              </p>
            )}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-3xl mx-auto">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative bg-white rounded-3xl border-2 p-8 flex flex-col ${
                  plan.highlight
                    ? "border-blue-500 shadow-2xl shadow-blue-100"
                    : "border-slate-200 shadow-sm"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-5 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg shadow-blue-200">
                      ✦ Más popular
                    </span>
                  </div>
                )}

                <div className="mb-7">
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-1">{plan.name}</h2>
                  <p className="text-sm text-slate-500 mb-6">{plan.tagline}</p>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-5xl font-extrabold text-slate-900">
                      ${formatPrice(annual ? plan.annualPrice : plan.monthlyPrice)}
                    </span>
                    <span className="text-slate-400 text-base">/mes</span>
                  </div>
                  {annual ? (
                    <p className="text-xs text-slate-400 mt-1.5">
                      ${formatPrice((annual ? plan.annualPrice : plan.monthlyPrice) * 12)} facturado anualmente
                    </p>
                  ) : (
                    <p className="text-xs text-emerald-600 font-medium mt-1.5">
                      Con anual: ${formatPrice(plan.annualPrice)}/mes (ahorrás 20%)
                    </p>
                  )}
                </div>

                <Link href={plan.href} className="mb-7">
                  <Button
                    size="lg"
                    className={`w-full gap-2 font-bold text-base ${
                      plan.highlight
                        ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200"
                        : "border-2 border-slate-200 text-slate-800 hover:bg-slate-50 bg-transparent"
                    }`}
                    variant={plan.highlight ? "default" : "outline"}
                  >
                    {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>

                <div className="space-y-2.5 flex-1">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-start gap-2.5 text-sm">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${plan.highlight ? "bg-blue-100" : "bg-emerald-50"}`}>
                        <Check className={`h-2.5 w-2.5 ${plan.highlight ? "text-blue-600" : "text-emerald-600"}`} />
                      </div>
                      <span className="text-slate-700 leading-snug">{f}</span>
                    </div>
                  ))}
                  {plan.excluded.map((f) => (
                    <div key={f} className="flex items-start gap-2.5 text-sm">
                      <X className="h-4 w-4 shrink-0 mt-0.5 text-slate-300" />
                      <span className="text-slate-400 leading-snug">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            {[
              { icon: Zap, title: "Setup en minutos", desc: "Tu tienda queda lista en minutos, sin necesidad de conocimientos técnicos." },
              { icon: Shield, title: "Datos protegidos", desc: "Toda tu información encriptada y con backups automáticos diarios." },
              { icon: Headphones, title: "Soporte real", desc: "Personas reales que responden rápido por WhatsApp. Sin bots." },
            ].map((b) => (
              <div key={b.title} className="flex items-start gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-5">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                  <b.icon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm mb-1">{b.title}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-2xl font-bold text-center text-slate-900 mb-8">Preguntas frecuentes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {FAQS.map((faq) => (
                <div key={faq.q} className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                  <h3 className="font-semibold text-slate-900 mb-2 text-sm">{faq.q}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="text-center bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-12 shadow-xl shadow-blue-200">
            <h2 className="text-3xl font-extrabold text-white mb-3">
              Empezá gratis hoy
            </h2>
            <p className="text-blue-100 mb-8 max-w-md mx-auto text-lg">
              14 días de prueba completa. Sin tarjeta de crédito. Sin compromisos.
            </p>
            <Link href="/sign-up">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-bold px-10 text-base shadow-lg">
                Crear mi tienda gratis
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
