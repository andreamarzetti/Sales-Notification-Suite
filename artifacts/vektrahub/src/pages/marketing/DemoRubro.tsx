import { useState, useRef } from "react";
import { useRoute, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart, Send, Bot, X, Minus, Plus, ArrowLeft, Sparkles,
  Search, MapPin, Clock, Star, MessageCircle, Check, ChevronRight,
  ChevronLeft, User, CreditCard, ClipboardList, Zap, Store,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  badge?: string;
  stock?: number;
  image: string;
};

type RubroData = {
  name: string;
  sector: string;
  logo: string;
  banner: string;
  bannerImg: string;
  accentColor: string;
  address: string;
  hours: string;
  whatsapp: string;
  shippingCost: number;
  cashDiscount: number;
  bankAlias: string;
  products: Product[];
  suggestions: string[];
};

const RUBROS: Record<string, RubroData> = {
  restaurante: {
    name: "Burger House",
    sector: "Restaurante",
    logo: "🍔",
    banner: "Hamburguesas artesanales y combos irresistibles",
    bannerImg: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&h=500&fit=crop&auto=format",
    accentColor: "#EA580C",
    address: "Av. Corrientes 1234, CABA",
    hours: "Lun-Dom: 11:00 - 00:00",
    whatsapp: "5491100000001",
    shippingCost: 1500,
    cashDiscount: 10,
    bankAlias: "burgerhouse.mp",
    products: [
      { id: 1, name: "Burger Clásica", price: 4800, category: "Hamburguesas", description: "200g de carne angus, lechuga, tomate, queso cheddar y salsa especial", badge: "Más vendida", stock: 20, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=280&fit=crop" },
      { id: 2, name: "Burger BBQ Bacon", price: 6200, category: "Hamburguesas", description: "Doble medallón, bacon crocante, cheddar y salsa BBQ ahumada", stock: 15, image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=280&fit=crop" },
      { id: 3, name: "Burger Veggie", price: 5400, category: "Hamburguesas", description: "Medallón de garbanzos, aguacate, lechuga y mostaza dijon", stock: 8, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=280&fit=crop" },
      { id: 4, name: "Combo Burger + Papas + Gaseosa", price: 8900, category: "Combos", description: "Cualquier burger + papas fritas medianas + gaseosa 500ml", badge: "Promo", stock: 30, image: "https://images.unsplash.com/photo-1561758033-48d52648ae8e?w=400&h=280&fit=crop" },
      { id: 5, name: "Papas Fritas Medianas", price: 2200, category: "Acompañamientos", description: "Papas cortadas a mano, crocantes, con sal marina", stock: 50, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=280&fit=crop" },
      { id: 6, name: "Papas con Cheddar y Bacon", price: 3100, category: "Acompañamientos", description: "Papas fritas bañadas en salsa cheddar y bacon crocante", stock: 25, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=280&fit=crop" },
      { id: 7, name: "Coca-Cola 500ml", price: 900, category: "Bebidas", description: "Fría, con o sin azúcar", stock: 100, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=280&fit=crop" },
      { id: 8, name: "Agua Mineral", price: 700, category: "Bebidas", description: "Con o sin gas, 500ml", stock: 80, image: "https://images.unsplash.com/photo-1616118132534-381148898bdc?w=400&h=280&fit=crop" },
      { id: 9, name: "Porción de Nuggets x8", price: 3600, category: "Acompañamientos", description: "Nuggets de pollo con salsa de tu elección", stock: 4, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=280&fit=crop" },
    ],
    suggestions: ["Tengo hambre y quiero gastar menos de $10.000", "Recomendame un combo", "¿Cuál hamburguesa es la más vendida?", "¿Hacen envío?"],
  },
  ropa: {
    name: "Urban Style",
    sector: "Indumentaria",
    logo: "👕",
    banner: "Moda urbana para hombre y mujer",
    bannerImg: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1400&h=500&fit=crop&auto=format",
    accentColor: "#0F172A",
    address: "Florida 850, Microcentro",
    hours: "Lun-Sáb: 10:00 - 20:00",
    whatsapp: "5491100000004",
    shippingCost: 2500,
    cashDiscount: 0,
    bankAlias: "urbanstyle.mp",
    products: [
      { id: 1, name: "Remera Oversize Premium", price: 6500, category: "Remeras", description: "100% algodón peinado, corte relaxed, disponible S-XXL", badge: "Novedad", stock: 18, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=280&fit=crop" },
      { id: 2, name: "Jean Slim Fit Elastizado", price: 15800, category: "Pantalones", description: "Denim premium con 2% elastano, talle 28-38, varios lavados", stock: 12, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=280&fit=crop" },
      { id: 3, name: "Campera de Abrigo Relleno", price: 22500, category: "Abrigos", description: "Relleno fibra sintética, impermeable, capucha desmontable", stock: 5, image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=280&fit=crop" },
      { id: 4, name: "Zapatillas Lifestyle Blancas", price: 26000, category: "Calzado", description: "Suela EVA, capellada cuero ecológico, talle 36-45", badge: "Top", stock: 3, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=280&fit=crop" },
      { id: 5, name: "Buzo Canguro con Capucha", price: 12500, category: "Buzos", description: "Interior afelpado, bolsillo frontal, colores neutros y vivos", stock: 20, image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=280&fit=crop" },
      { id: 6, name: "Jogger Cargo Tela", price: 11000, category: "Pantalones", description: "Bolsillos laterales con cierre, elástico en tobillo", stock: 15, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4ae3?w=400&h=280&fit=crop" },
      { id: 7, name: "Gorra Panel Plano Bordada", price: 5200, category: "Accesorios", description: "Cierre snapback, tela ripstop, logotipo bordado", stock: 25, image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&h=280&fit=crop" },
      { id: 8, name: "Camiseta de Lino Slim", price: 8900, category: "Camisas", description: "Fresca y liviana, ideal verano, talle S-XL", stock: 10, image: "https://images.unsplash.com/photo-1596463269096-5f09ec640d00?w=400&h=280&fit=crop" },
    ],
    suggestions: ["Necesito un outfit para una fiesta", "Busco algo económico", "¿Tienen talles grandes?", "¿Qué hay de nuevo?"],
  },
  dietetica: {
    name: "NutriLife Market",
    sector: "Dietética",
    logo: "💊",
    banner: "Suplementos, orgánicos y snacks saludables",
    bannerImg: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1400&h=500&fit=crop&auto=format",
    accentColor: "#16A34A",
    address: "Av. Santa Fe 2890, Palermo",
    hours: "Lun-Sáb: 09:00 - 20:00",
    whatsapp: "5491100000002",
    shippingCost: 1200,
    cashDiscount: 5,
    bankAlias: "nutrilife.mp",
    products: [
      { id: 1, name: "Proteína Whey 1kg Chocolate", price: 18500, category: "Proteínas", description: "25g de proteína por porción, baja en lactosa, sabor chocolate belga", badge: "Top ventas", stock: 12, image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400&h=280&fit=crop" },
      { id: 2, name: "Proteína Whey 1kg Vainilla", price: 18500, category: "Proteínas", description: "25g de proteína por porción, sabor vainilla suave", stock: 8, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=280&fit=crop" },
      { id: 3, name: "Creatina Monohidrato 300g", price: 9800, category: "Rendimiento", description: "Creatina pura, 3g por porción, sin sabor, mezcla fácil", stock: 20, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=280&fit=crop" },
      { id: 4, name: "BCAA 2:1:1 200g", price: 7200, category: "Rendimiento", description: "Aminoácidos ramificados para recuperación muscular, sabor cítrico", stock: 15, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=280&fit=crop" },
      { id: 5, name: "Avena Orgánica sin TACC 1kg", price: 3200, category: "Alimentos", description: "Copos finos, certificado orgánico y sin gluten", stock: 30, image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=280&fit=crop" },
      { id: 6, name: "Granola Artesanal 400g", price: 2800, category: "Alimentos", description: "Miel, avena tostada, frutos secos y arándanos, sin azúcar agregada", stock: 25, image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400&h=280&fit=crop" },
      { id: 7, name: "Barras Proteicas x12", price: 8400, category: "Snacks", description: "20g de proteína por barra, varios sabores, sin azúcar", badge: "Promo", stock: 3, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=280&fit=crop" },
      { id: 8, name: "Colágeno Hidrolizado 300g", price: 6500, category: "Suplementos", description: "Péptidos de colágeno tipo I y III, sin sabor, disuelve en frío", stock: 18, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=280&fit=crop" },
      { id: 9, name: "Omega 3 1000mg x60", price: 4200, category: "Suplementos", description: "EPA y DHA en proporciones óptimas, cápsulas blandas", stock: 22, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=280&fit=crop" },
    ],
    suggestions: ["Tengo $20.000 para proteína", "Soy principiante, ¿qué me recomiendan?", "Quiero aumentar masa muscular", "¿Tienen productos veganos?"],
  },
  tecnologia: {
    name: "TechStore",
    sector: "Tecnología",
    logo: "💻",
    banner: "Smartphones, notebooks y accesorios tech",
    bannerImg: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&h=500&fit=crop&auto=format",
    accentColor: "#2563EB",
    address: "Av. Santa Fe 3100, Recoleta",
    hours: "Lun-Sáb: 10:00 - 20:00",
    whatsapp: "5491100000007",
    shippingCost: 0,
    cashDiscount: 8,
    bankAlias: "techstore.mp",
    products: [
      { id: 1, name: "Smartphone Samsung Galaxy A55", price: 189000, category: "Smartphones", description: "6.6\" AMOLED, 8GB RAM, 256GB, triple cámara 50MP, 5G", badge: "Más vendido", stock: 15, image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=280&fit=crop" },
      { id: 2, name: "iPhone 15 128GB", price: 420000, category: "Smartphones", description: "Chip A16 Bionic, cámara de 48MP, Dynamic Island, USB-C", badge: "Top", stock: 7, image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400&h=280&fit=crop" },
      { id: 3, name: "Auriculares Bluetooth ANC", price: 42000, category: "Auriculares", description: "Cancelación activa de ruido, 30hs batería, estuche carga", stock: 20, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=280&fit=crop" },
      { id: 4, name: "Notebook Lenovo 15\" i5 16GB", price: 589000, category: "Computadoras", description: "Intel Core i5 13a gen, 16GB RAM, 512GB SSD, Windows 11", stock: 5, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=280&fit=crop" },
      { id: 5, name: "Smart TV 55\" 4K Android", price: 445000, category: "TV & Displays", description: "55 pulgadas, 4K HDR, Android TV, Dolby Vision, Voice Remote", stock: 6, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=400&h=280&fit=crop" },
      { id: 6, name: "Tablet Samsung Galaxy Tab A9", price: 125000, category: "Tablets", description: "10.5\" LCD, 4GB RAM, 64GB, Android 13, S Pen compatible", stock: 12, image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=280&fit=crop" },
      { id: 7, name: "Teclado Mecánico RGB", price: 38000, category: "Periféricos", description: "Switches blue, layout español, retroiluminación RGB por tecla", stock: 18, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=280&fit=crop" },
      { id: 8, name: "Smartwatch GPS Sport", price: 67000, category: "Wearables", description: "Monitor cardíaco, GPS integrado, 7 días batería, water resist 5ATM", stock: 9, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=280&fit=crop" },
      { id: 9, name: "Mouse Gamer 16000 DPI", price: 22000, category: "Periféricos", description: "16.000 DPI ajustable, 7 botones programables, RGB, cable trenzado", stock: 25, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=280&fit=crop" },
    ],
    suggestions: ["Busco un celular por menos de $200.000", "¿Qué notebook me recomendás?", "¿Tienen auriculares con cancelación de ruido?", "¿Aceptan cuotas?"],
  },
  cosmetica: {
    name: "Glam Beauty",
    sector: "Cosmética",
    logo: "💄",
    banner: "Maquillaje, skincare y fragancias premium",
    bannerImg: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&h=500&fit=crop&auto=format",
    accentColor: "#DB2777",
    address: "Av. Alvear 1820, Recoleta",
    hours: "Lun-Sáb: 10:00 - 20:00",
    whatsapp: "5491100000008",
    shippingCost: 1800,
    cashDiscount: 0,
    bankAlias: "glambeauty.mp",
    products: [
      { id: 1, name: "Perfume Mujer 100ml EDP", price: 38000, category: "Fragancias", description: "Notas florales y amaderadas, larga duración, packaging premium", badge: "Más vendido", stock: 14, image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=280&fit=crop" },
      { id: 2, name: "Base de Maquillaje Full Cover", price: 18500, category: "Maquillaje", description: "Alta cobertura, 24hs resistencia, 18 tonos disponibles, FPS 15", stock: 20, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=280&fit=crop" },
      { id: 3, name: "Paleta Sombras 18 Tonos", price: 24000, category: "Ojos", description: "Mix mate y brillante, súper pigmentadas, espejo incluido", badge: "Novedad", stock: 11, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=280&fit=crop" },
      { id: 4, name: "Sérum Vitamina C 30ml", price: 15200, category: "Skincare", description: "Vitamina C 20%, antioxidante, unifica el tono, apta piel sensible", stock: 16, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=280&fit=crop" },
      { id: 5, name: "Crema Hidratante FPS 50", price: 12800, category: "Skincare", description: "Hidratación 24hs, protección solar alta, sin residuo graso", stock: 22, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=280&fit=crop" },
      { id: 6, name: "Máscara de Pestañas Volumen+", price: 9500, category: "Ojos", description: "Fórmula waterproof, cepillo de fibras, alarga y voluminiza", stock: 30, image: "https://images.unsplash.com/photo-1631214500004-a64b2b4e75d7?w=400&h=280&fit=crop" },
      { id: 7, name: "Labial Matte Liquido", price: 7800, category: "Labiales", description: "Acabado matte aterciopelado, duración 12hs, 12 tonos disponibles", stock: 35, image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=280&fit=crop" },
      { id: 8, name: "Kit Contorno & Iluminador", price: 21000, category: "Maquillaje", description: "Contorno + iluminador en duo, colores universales, acabado profesional", stock: 8, image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=280&fit=crop" },
    ],
    suggestions: ["¿Qué base me queda bien con piel clara?", "Busco skincare para pieles grasas", "¿Tienen perfumes importados?", "¿Hacen envío?"],
  },
};

const CHECKOUT_STEPS = [
  { label: "Datos", icon: User },
  { label: "Entrega", icon: MapPin },
  { label: "Pago", icon: CreditCard },
  { label: "Resumen", icon: ClipboardList },
];

type CartItem = { product: Product; qty: number };

function DemoCheckout({
  cart, store, onClose, onSuccess,
}: {
  cart: CartItem[];
  store: RubroData;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const [personalData, setPersonalData] = useState({ name: "", phone: "", email: "", notes: "" });
  const [deliveryType, setDeliveryType] = useState<"pickup" | "local" | "delivery">("pickup");
  const [address, setAddress] = useState({ street: "", number: "", city: "" });
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "transfer" | "mercadopago" | "debit" | "credit">("cash");

  const subtotal = cart.reduce((a, i) => a + i.product.price * i.qty, 0);
  const cashDiscount = paymentMethod === "cash" && store.cashDiscount ? Math.round(subtotal * store.cashDiscount / 100) : 0;
  const shipping = deliveryType === "delivery" && store.shippingCost ? store.shippingCost : 0;
  const total = subtotal - cashDiscount + shipping;

  const fakeOrderId = Math.floor(1000 + Math.random() * 8999);

  function canAdvance() {
    if (step === 0) return !!personalData.name.trim() && !!personalData.phone.trim();
    if (step === 1 && deliveryType === "delivery") return !!address.street && !!address.number && !!address.city;
    return true;
  }

  function submit() {
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setDone(true); }, 1200);
  }

  if (done) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl w-full max-w-md p-8 text-center shadow-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.1 }}
            className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5"
          >
            <Check className="h-10 w-10 text-green-600" />
          </motion.div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">¡Pedido simulado!</h2>
          <p className="text-slate-500 text-sm mb-1">Pedido #{fakeOrderId}</p>
          <p className="text-3xl font-extrabold text-blue-600 mb-4">${total.toLocaleString("es-AR")}</p>

          <div className="bg-slate-50 rounded-2xl p-4 mb-6 text-left text-sm space-y-1">
            {cart.map((i) => (
              <div key={i.product.id} className="flex justify-between text-slate-700">
                <span>{i.qty}x {i.product.name}</span>
                <span className="font-semibold">${(i.product.price * i.qty).toLocaleString("es-AR")}</span>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-6 text-left">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <p className="font-bold text-blue-700 text-sm">¿Te gustó la experiencia?</p>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Así recibiría el dueño de <strong>{store.name}</strong> este pedido en tiempo real, con notificación por WhatsApp y en su panel de gestión.
            </p>
          </div>

          <Link href="/sign-up">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2 h-12 font-bold text-base mb-3">
              <Zap className="h-4 w-4" />
              Crear mi tienda gratis →
            </Button>
          </Link>
          <Button variant="ghost" className="w-full text-slate-400" onClick={onSuccess}>
            Seguir explorando la demo
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-lg flex flex-col shadow-2xl"
        style={{ maxHeight: "92dvh" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100 shrink-0">
          <div>
            <h2 className="font-extrabold text-slate-900 text-lg">Finalizar pedido</h2>
            <p className="text-xs text-slate-400">Demo — sin cobros reales</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Steps */}
        <div className="px-5 py-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-1">
            {CHECKOUT_STEPS.map((s, i) => (
              <div key={i} className="flex items-center gap-1 flex-1">
                <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold transition-colors ${
                  i < step ? "bg-blue-600 text-white" : i === step ? "bg-blue-100 text-blue-600 border-2 border-blue-400" : "bg-slate-100 text-slate-400"
                }`}>
                  {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </div>
                <span className={`text-xs hidden sm:block ${i === step ? "text-blue-600 font-medium" : "text-slate-400"}`}>{s.label}</span>
                {i < CHECKOUT_STEPS.length - 1 && <div className={`h-px flex-1 ${i < step ? "bg-blue-600" : "bg-slate-200"}`} />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div>
                  <Label className="text-sm mb-1.5 block text-slate-700">Nombre y apellido *</Label>
                  <Input value={personalData.name} onChange={(e) => setPersonalData((p) => ({ ...p, name: e.target.value }))} placeholder="Juan Pérez" className="border-slate-200 focus:border-blue-400" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block text-slate-700">Teléfono *</Label>
                  <Input value={personalData.phone} onChange={(e) => setPersonalData((p) => ({ ...p, phone: e.target.value }))} placeholder="+54 11 1234-5678" type="tel" className="border-slate-200 focus:border-blue-400" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block text-slate-700">Email (opcional)</Label>
                  <Input value={personalData.email} onChange={(e) => setPersonalData((p) => ({ ...p, email: e.target.value }))} placeholder="correo@ejemplo.com" type="email" className="border-slate-200 focus:border-blue-400" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block text-slate-700">Observaciones</Label>
                  <Input value={personalData.notes} onChange={(e) => setPersonalData((p) => ({ ...p, notes: e.target.value }))} placeholder="Sin picante, sin cebolla..." className="border-slate-200 focus:border-blue-400" />
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-3">
                {[
                  { value: "pickup", label: "Retiro en el local", desc: "Sin costo adicional", icon: "🏪" },
                  { value: "local", label: "Consumo en el local", desc: "Para comer/usar en el lugar", icon: "🪑" },
                  { value: "delivery", label: "Envío a domicilio", desc: store.shippingCost ? `+$${store.shippingCost.toLocaleString("es-AR")}` : "Consultar costo", icon: "🛵" },
                ].map((opt) => (
                  <button key={opt.value} onClick={() => setDeliveryType(opt.value as typeof deliveryType)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left w-full transition-colors ${deliveryType === opt.value ? "border-blue-400 bg-blue-50" : "border-slate-200 hover:border-blue-200"}`}
                  >
                    <span className="text-2xl">{opt.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-800">{opt.label}</p>
                      <p className="text-xs text-slate-500">{opt.desc}</p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${deliveryType === opt.value ? "border-blue-600" : "border-slate-300"}`}>
                      {deliveryType === opt.value && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                    </div>
                  </button>
                ))}
                {deliveryType === "delivery" && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-3 pt-2">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <Label className="text-xs mb-1 block">Calle *</Label>
                        <Input value={address.street} onChange={(e) => setAddress((a) => ({ ...a, street: e.target.value }))} placeholder="Av. Corrientes" className="border-slate-200" />
                      </div>
                      <div>
                        <Label className="text-xs mb-1 block">Número *</Label>
                        <Input value={address.number} onChange={(e) => setAddress((a) => ({ ...a, number: e.target.value }))} placeholder="1234" className="border-slate-200" />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs mb-1 block">Localidad *</Label>
                      <Input value={address.city} onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))} placeholder="Buenos Aires" className="border-slate-200" />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-3">
                {[
                  { value: "cash", label: "Efectivo", desc: store.cashDiscount ? `${store.cashDiscount}% de descuento` : "Pago en mano", icon: "💵" },
                  { value: "transfer", label: "Transferencia bancaria", desc: store.bankAlias, icon: "🏦" },
                  { value: "mercadopago", label: "Mercado Pago", desc: "Pago online seguro", icon: "💳" },
                  { value: "debit", label: "Tarjeta de débito", desc: "Visa, Mastercard, Maestro", icon: "💳" },
                  { value: "credit", label: "Tarjeta de crédito", desc: "Hasta 12 cuotas", icon: "💳" },
                ].map((opt) => (
                  <button key={opt.value} onClick={() => setPaymentMethod(opt.value as typeof paymentMethod)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border-2 text-left w-full transition-colors ${paymentMethod === opt.value ? "border-blue-400 bg-blue-50" : "border-slate-200 hover:border-blue-200"}`}
                  >
                    <span className="text-xl">{opt.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-800">{opt.label}</p>
                      <p className="text-xs text-slate-500">{opt.desc}</p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${paymentMethod === opt.value ? "border-blue-600" : "border-slate-300"}`}>
                      {paymentMethod === opt.value && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                    </div>
                  </button>
                ))}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div className="bg-slate-50 rounded-2xl p-4 space-y-2">
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-2 font-semibold">Productos</p>
                  {cart.map((i) => (
                    <div key={i.product.id} className="flex justify-between text-sm">
                      <span className="text-slate-600">{i.qty}x {i.product.name}</span>
                      <span className="font-semibold text-slate-800">${(i.product.price * i.qty).toLocaleString("es-AR")}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span><span>${subtotal.toLocaleString("es-AR")}</span>
                  </div>
                  {cashDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Descuento efectivo ({store.cashDiscount}%)</span><span>-${cashDiscount.toLocaleString("es-AR")}</span>
                    </div>
                  )}
                  {shipping > 0 && (
                    <div className="flex justify-between text-slate-600">
                      <span>Envío</span><span>+${shipping.toLocaleString("es-AR")}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-extrabold text-base border-t border-slate-200 pt-2">
                    <span>Total</span><span className="text-blue-600">${total.toLocaleString("es-AR")}</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Cliente</span>
                    <span className="font-medium">{personalData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Teléfono</span>
                    <span className="font-medium">{personalData.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Entrega</span>
                    <span className="font-medium">{{ pickup: "Retiro", local: "En el local", delivery: "Domicilio" }[deliveryType]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Pago</span>
                    <span className="font-medium">{{ cash: "Efectivo", transfer: "Transferencia", mercadopago: "Mercado Pago", debit: "Débito", credit: "Crédito" }[paymentMethod]}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t border-slate-100 shrink-0">
          {step > 0 && (
            <Button variant="outline" onClick={() => setStep((s) => s - 1)} className="gap-1 border-slate-200">
              <ChevronLeft className="h-4 w-4" /> Atrás
            </Button>
          )}
          {step < 3 ? (
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white gap-1 h-11" onClick={() => setStep((s) => s + 1)} disabled={!canAdvance()}>
              Continuar <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white gap-1 h-11 font-bold" onClick={submit} disabled={submitting}>
              {submitting ? "Confirmando..." : <><Check className="h-4 w-4" /> Confirmar pedido</>}
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

const PROACTIVE_MESSAGES = [
  "¿Necesitás ayuda para elegir?",
  "¿Querés que te recomiende algo según tu presupuesto?",
  "¿Buscás algo en particular o querés ver lo más vendido?",
];

function ChatWidget({ sector, name, products, suggestions }: {
  sector: string; name: string; products: Product[]; suggestions: string[];
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    { role: "assistant", content: `Hola! Soy la IA vendedora de **${name}**. ¿En qué te puedo ayudar hoy?` },
  ]);
  const [proactiveVisible, setProactiveVisible] = useState(false);
  const [proactiveMsg] = useState(() => PROACTIVE_MESSAGES[Math.floor(Math.random() * PROACTIVE_MESSAGES.length)]);
  const proactiveShownRef = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);

  void sector;

  useState(() => {
    const t = setTimeout(() => { if (!proactiveShownRef.current) { setProactiveVisible(true); proactiveShownRef.current = true; } }, 30000);
    return () => clearTimeout(t);
  });

  function generateReply(msg: string): string {
    const m = msg.toLowerCase();
    const prices = products.map((p) => p.price);
    const minPrice = Math.min(...prices);
    const budgetMatch = m.match(/\$?\s*(\d[\d.,]*)/);
    if (budgetMatch && (m.includes("tengo") || m.includes("presupuesto") || m.includes("alcanza"))) {
      const budget = parseFloat(budgetMatch[1].replace(/[.,]/g, ""));
      const affordable = [...products].filter((p) => p.price <= budget).sort((a, b) => b.price - a.price).slice(0, 3);
      if (affordable.length > 0) return `Con $${budget.toLocaleString("es-AR")} te alcanza para: ${affordable.map((p) => `**${p.name}** ($${p.price.toLocaleString("es-AR")})`).join(", ")}. ¿Cuál te interesa?`;
      return `Con ese presupuesto está un poco ajustado. Los más accesibles empiezan en $${minPrice.toLocaleString("es-AR")}. ¿Querés ver opciones?`;
    }
    if (m.includes("económic") || m.includes("barato") || m.includes("accesible")) {
      const cheap = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
      return `Las opciones más económicas son: ${cheap.map((p) => `**${p.name}** ($${p.price.toLocaleString("es-AR")})`).join(", ")}. ¿Te interesa alguno?`;
    }
    if (m.includes("recomendar") || m.includes("conviene") || m.includes("cuál") || m.includes("cual")) {
      const featured = products.filter((p) => p.badge).slice(0, 2);
      const recs = featured.length > 0 ? featured : products.slice(0, 2);
      return `Te recomiendo **${recs[0]?.name}** ($${recs[0]?.price.toLocaleString("es-AR")}) — ${recs[0]?.description}. ${recs[1] ? `También está buenísimo **${recs[1].name}**.` : ""} ¿Lo agregás?`;
    }
    if (m.includes("vendido") || m.includes("popular") || m.includes("más pedido")) {
      const star = products.find((p) => p.badge) ?? products[0];
      return `El más pedido es **${star.name}** ($${star.price.toLocaleString("es-AR")}). ${star.description}. ¡Lo eligen la mayoría!`;
    }
    if (m.includes("envío") || m.includes("delivery") || m.includes("llega")) {
      return `Sí, hacemos envíos y también podés pasar a retirar sin costo. ¿Querés armar tu pedido?`;
    }
    if (m.includes("pago") || m.includes("cobro") || m.includes("transferencia") || m.includes("cuota")) {
      return `Aceptamos efectivo, transferencia bancaria, Mercado Pago, débito y crédito hasta 12 cuotas. ¿Querés armar tu pedido?`;
    }
    const words = m.split(/\s+/).filter((w) => w.length > 3);
    const match = products.find((p) => words.some((w) => p.name.toLowerCase().includes(w) || p.category.toLowerCase().includes(w)));
    if (match) return `**${match.name}** cuesta $${match.price.toLocaleString("es-AR")}. ${match.description}. ¿Lo querés agregar al carrito?`;
    const cats = [...new Set(products.map((p) => p.category))].slice(0, 4);
    return `Tenemos **${products.length} productos** en ${cats.join(", ")} y más. Desde $${minPrice.toLocaleString("es-AR")}. ¿Buscás algo en particular?`;
  }

  function send(text?: string) {
    const msg = text ?? input;
    if (!msg.trim()) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user" as const, content: msg }]);
    setTimeout(() => {
      const reply = generateReply(msg);
      setMessages((prev) => [...prev, { role: "assistant" as const, content: reply }]);
    }, 400);
  }

  useRef(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); });

  return (
    <>
      <AnimatePresence>
        {proactiveVisible && !open && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-24 right-6 z-50 bg-white border border-slate-200 rounded-2xl shadow-xl p-4 max-w-xs">
            <button onClick={() => setProactiveVisible(false)} className="absolute top-2 right-2 text-slate-400 hover:text-slate-700">
              <X className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-blue-600 mb-1">IA Vendedora</p>
                <p className="text-sm text-slate-700">{proactiveMsg}</p>
                <button onClick={() => { setProactiveVisible(false); setOpen(true); }} className="mt-2 text-xs text-blue-600 font-semibold hover:underline">
                  Sí, necesito ayuda
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button onClick={() => { setOpen(true); setProactiveVisible(false); }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all z-50">
        <Bot className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="fixed bottom-24 right-6 w-[340px] bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
            style={{ height: 480 }}>
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-blue-600">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">IA Vendedora</p>
                  <p className="text-xs text-blue-100">{name}</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user" ? "bg-blue-600 text-white rounded-br-sm" : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm"}`}>
                    {m.content.replace(/\*\*(.*?)\*\*/g, "$1")}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>
            {messages.length <= 1 && (
              <div className="px-4 pt-2 pb-1 bg-white flex flex-wrap gap-1.5">
                {suggestions.slice(0, 3).map((s) => (
                  <button key={s} onClick={() => send(s)}
                    className="text-xs px-2.5 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors text-left">
                    {s.slice(0, 32)}{s.length > 32 ? "..." : ""}
                  </button>
                ))}
              </div>
            )}
            <div className="p-3 border-t border-slate-100 bg-white flex gap-2">
              <Input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Consultá lo que quieras..." className="text-sm h-9 bg-slate-50 border-slate-200" />
              <Button size="icon" onClick={() => send()} className="bg-blue-600 text-white hover:bg-blue-700 shrink-0 h-9 w-9">
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function DemoRubro() {
  const [, params] = useRoute("/demos/:rubro");
  const rubro = params?.rubro ?? "";
  const data = RUBROS[rubro];

  const [cart, setCart] = useState<Record<number, number>>({});
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [bannerErr, setBannerErr] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Demo no encontrada</h1>
          <Link href="/demos"><Button>Ver todas las demos</Button></Link>
        </div>
      </div>
    );
  }

  const categories = ["Todos", ...Array.from(new Set(data.products.map((p) => p.category)))];
  const filtered = data.products
    .filter((p) => activeCategory === "Todos" || p.category === activeCategory)
    .filter((p) => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  const addToCart = (id: number) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const removeFromCart = (id: number) => setCart((c) => {
    const n = (c[id] ?? 0) - 1;
    if (n <= 0) { const { [id]: _, ...rest } = c; return rest; }
    return { ...c, [id]: n };
  });

  const cartItems: CartItem[] = Object.entries(cart)
    .map(([id, qty]) => ({ product: data.products.find((p) => p.id === Number(id))!, qty }))
    .filter((i) => i.product);
  const cartTotal = cartItems.reduce((a, i) => a + i.product.price * i.qty, 0);
  const cartCount = cartItems.reduce((a, i) => a + i.qty, 0);

  const overlayOpen = cartOpen || checkoutOpen;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      {/* Demo promo bar */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-blue-600 text-white text-center text-xs py-2 px-4 flex items-center justify-center gap-3">
        <Sparkles className="h-3.5 w-3.5 shrink-0" />
        <span>Estás viendo una demo de <strong>VektraHub</strong> — Todos los datos son simulados</span>
        <Link href="/sign-up">
          <span className="bg-white text-blue-600 font-bold px-3 py-1 rounded-full text-xs hover:bg-blue-50 transition-colors cursor-pointer shrink-0">
            Crear mi tienda gratis →
          </span>
        </Link>
      </div>

      {/* BANNER */}
      <div className="relative pt-16 h-64 sm:h-72 overflow-hidden" style={{ marginTop: "28px" }}>
        {!bannerErr ? (
          <img src={data.bannerImg} alt={data.name} className="w-full h-full object-cover" onError={() => setBannerErr(true)} />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-600 to-violet-700" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="max-w-5xl mx-auto flex items-end gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-xl shrink-0">
              <span className="text-3xl">{data.logo}</span>
            </div>
            <div className="flex-1">
              <Badge className="bg-white/20 text-white border-white/30 mb-1 backdrop-blur-sm">{data.sector}</Badge>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{data.name}</h1>
              <p className="text-white/80 text-sm">{data.banner}</p>
            </div>
          </div>
        </div>
        <div className="absolute top-4 left-4">
          <Link href="/demos">
            <Button variant="ghost" size="sm" className="gap-2 text-white hover:bg-white/20 backdrop-blur-sm">
              <ArrowLeft className="h-4 w-4" /> Volver
            </Button>
          </Link>
        </div>
      </div>

      {/* INFO BAR */}
      <div className="bg-white border-b border-slate-200 sticky top-[28px] z-20">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap gap-4 items-center text-sm text-slate-600">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />{data.address}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400" />{data.hours}
          </div>
          <div className="flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
            <span className="font-semibold">4.8</span><span className="text-slate-400">(127 reseñas)</span>
          </div>
          <button onClick={() => { if (cartCount > 0) setCartOpen(true); }}
            className={`ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-colors ${
              cartCount > 0 ? "border-blue-300 bg-blue-50 text-blue-700 font-semibold" : "border-slate-200 text-slate-500"}`}>
            <ShoppingCart className="h-4 w-4" />
            <span>Carrito</span>
            {cartCount > 0 && <span className="bg-blue-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>}
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-5xl mx-auto px-4 pb-32 pt-6">
        <div className="mb-5 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar productos..."
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 placeholder-slate-400" />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat ? "bg-blue-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <Search className="h-10 w-10 mx-auto mb-3 text-slate-300" />
            <p className="font-medium">No encontramos productos para "{search}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-md transition-all group">
                <div className="relative overflow-hidden h-48">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy"
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=280&fit=crop"; }} />
                  {p.badge && (
                    <span className="absolute top-3 left-3 text-xs bg-blue-600 text-white px-2.5 py-1 rounded-full font-semibold shadow">{p.badge}</span>
                  )}
                  {p.stock !== undefined && p.stock <= 5 && p.stock > 0 && (
                    <span className="absolute top-3 right-3 text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full font-medium">¡Quedan {p.stock}!</span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-slate-400 mb-1">{p.category}</p>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5 group-hover:text-blue-600 transition-colors line-clamp-1">{p.name}</h3>
                  <p className="text-xs text-slate-500 mb-3 line-clamp-2 leading-relaxed">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-blue-600 text-lg">${p.price.toLocaleString("es-AR")}</span>
                    {cart[p.id] ? (
                      <div className="flex items-center gap-2">
                        <button onClick={() => removeFromCart(p.id)} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-sm font-bold w-5 text-center">{cart[p.id]}</span>
                        <button onClick={() => addToCart(p.id)} className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-700">
                          <Plus className="h-3.5 w-3.5 text-white" />
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => addToCart(p.id)}
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                        <ShoppingCart className="h-3.5 w-3.5" /> Agregar
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Floating cart button */}
      {cartCount > 0 && !overlayOpen && (
        <div className="fixed bottom-24 left-0 right-0 px-4 z-30 flex justify-center pointer-events-none">
          <button onClick={() => setCartOpen(true)}
            className="pointer-events-auto flex items-center justify-between gap-3 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-2xl hover:bg-blue-700 transition-all w-full max-w-sm">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              <span className="font-bold">Ver carrito ({cartCount})</span>
            </div>
            <span className="font-extrabold">${cartTotal.toLocaleString("es-AR")}</span>
          </button>
        </div>
      )}

      {/* Cart drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/50 z-40" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl">
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <h2 className="font-extrabold text-slate-900">Tu carrito ({cartCount})</h2>
                <button onClick={() => setCartOpen(false)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cartItems.length === 0 ? (
                  <p className="text-slate-400 text-sm text-center py-8">El carrito está vacío</p>
                ) : cartItems.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                    <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate text-slate-900">{item.product.name}</p>
                      <p className="text-xs text-slate-500">${item.product.price.toLocaleString("es-AR")} c/u</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button onClick={() => removeFromCart(item.product.id)} className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                      <button onClick={() => addToCart(item.product.id)} className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <Plus className="h-3 w-3 text-white" />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-blue-600 shrink-0 w-20 text-right">
                      ${(item.product.price * item.qty).toLocaleString("es-AR")}
                    </p>
                  </div>
                ))}
              </div>
              {cartItems.length > 0 && (
                <div className="p-5 border-t border-slate-100 space-y-3">
                  <div className="flex justify-between font-extrabold text-lg text-slate-900">
                    <span>Total</span><span>${cartTotal.toLocaleString("es-AR")}</span>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 font-bold gap-2"
                    onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>
                    <Zap className="h-4 w-4" /> Finalizar pedido <ChevronRight className="h-4 w-4" />
                  </Button>
                  <a href={`https://wa.me/${data.whatsapp}?text=${encodeURIComponent(`Hola ${data.name}! Quiero hacer un pedido:\n\n${cartItems.map((i) => `• ${i.product.name} x${i.qty} = $${(i.product.price * i.qty).toLocaleString("es-AR")}`).join("\n")}\n\nTotal: $${cartTotal.toLocaleString("es-AR")}`)}`}
                    target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                    <MessageCircle className="h-4 w-4 text-green-500" /> Pedir por WhatsApp
                  </a>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {checkoutOpen && (
          <DemoCheckout
            cart={cartItems}
            store={data}
            onClose={() => setCheckoutOpen(false)}
            onSuccess={() => { setCart({}); setCheckoutOpen(false); }}
          />
        )}
      </AnimatePresence>

      {!overlayOpen && <ChatWidget sector={data.sector} name={data.name} products={data.products} suggestions={data.suggestions} />}
    </div>
  );
}
