import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";

const DEMOS = [
  {
    href: "/demos/restaurante",
    label: "Restaurante / Comidas",
    desc: "Menú digital, pedidos por delivery, retiro o consumo en el local. IA que recomienda platos.",
    emoji: "🍔",
    color: "from-orange-500/20 to-amber-500/5",
    border: "hover:border-orange-300",
    tags: ["Delivery", "Menú digital", "Comandas"],
  },
  {
    href: "/demos/ropa",
    label: "Tienda de Ropa",
    desc: "Catálogo de indumentaria con talles, colores y colecciones. Carrito y checkout completo.",
    emoji: "👕",
    color: "from-slate-500/20 to-slate-500/5",
    border: "hover:border-slate-400",
    tags: ["Catálogo", "Talles", "Moda"],
  },
  {
    href: "/demos/dietetica",
    label: "Dietética / Suplementos",
    desc: "Productos naturales, suplementos y snacks saludables. IA nutricional integrada.",
    emoji: "💊",
    color: "from-green-500/20 to-emerald-500/5",
    border: "hover:border-green-400",
    tags: ["Salud", "Suplementos", "IA nutricional"],
  },
  {
    href: "/demos/tecnologia",
    label: "Tecnología / Electrónica",
    desc: "Smartphones, notebooks, accesorios y gadgets. Especificaciones técnicas y comparativas.",
    emoji: "💻",
    color: "from-blue-500/20 to-cyan-500/5",
    border: "hover:border-blue-400",
    tags: ["Tech", "Gadgets", "Cuotas"],
  },
  {
    href: "/demos/cosmetica",
    label: "Cosmética / Belleza",
    desc: "Maquillaje, skincare y fragancias. IA que recomienda productos según el tipo de piel.",
    emoji: "💄",
    color: "from-pink-500/20 to-rose-500/5",
    border: "hover:border-pink-400",
    tags: ["Skincare", "Maquillaje", "Perfumes"],
  },
];

export default function Demos() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-600 border border-blue-100 mb-5">
              <Zap className="h-3 w-3" /> Demos interactivas — sin registro
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">
              Probá VektraHub en acción
            </h1>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Entrá a cualquier demo y recorré el proceso de compra completo.
              Así experientan tus clientes tu tienda desde el primer día.
            </p>
          </motion.div>

          <div className="space-y-4 mb-12">
            {DEMOS.map((d, i) => (
              <motion.div key={d.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                <Link href={d.href}>
                  <div className={`relative bg-white border border-slate-200 ${d.border} rounded-2xl p-6 cursor-pointer group overflow-hidden transition-all hover:shadow-lg`}>
                    <div className={`absolute inset-0 bg-gradient-to-r ${d.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                    <div className="relative flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-3xl">
                        {d.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="font-bold text-lg text-slate-900 mb-1">{d.label}</h2>
                        <p className="text-sm text-slate-500 mb-2">{d.desc}</p>
                        <div className="flex gap-2 flex-wrap">
                          {d.tags.map((tag) => (
                            <span key={tag} className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">{tag}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:block text-sm font-semibold text-blue-600">Probar demo</span>
                        <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-blue-600 to-violet-700 rounded-3xl p-8 text-center text-white">
            <h2 className="text-2xl font-extrabold mb-2">¿Te gustó lo que viste?</h2>
            <p className="text-blue-100 mb-6 max-w-md mx-auto">
              Tu tienda puede verse igual en menos de 2 minutos. Sin tarjeta de crédito. 14 días gratis.
            </p>
            <Link href="/sign-up">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-bold gap-2 px-8 shadow-lg">
                Crear mi tienda gratis <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <p className="text-xs text-blue-200 mt-3">Sin tarjeta · Sin contrato · Cancelá cuando quieras</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
