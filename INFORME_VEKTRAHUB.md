# VektraHub — Informe de Estado Comercial
**Generado:** Junio 2025 · Versión 1.0

---

## ✅ FUNCIONALIDADES TERMINADAS

### Prioridad 1 — Crítico para lanzamiento

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Carga de imágenes — Productos** | ✅ Terminado | Upload desde PC/celular (base64 + URL), vista previa en tiempo real, modo dual (archivo o URL) |
| **Carga de imágenes — Logo/Banner** | ✅ Terminado | Upload real a Google Cloud Storage (GCS) vía presigned URLs. Persiste entre reinicios. Ruta: `/api/storage/uploads/request-url` |
| **Responsive — Panel administrador** | ✅ Terminado | Sidebar hamburguesa en mobile, overlay deslizante, todas las páginas con `md:ml-60` |
| **Responsive — Tienda pública** | ✅ Terminado | Grid adaptivo, carrito lateral, checkout mobile-first |

### Prioridad 2 — Experiencia de compra

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Checkout 4 pasos** | ✅ Terminado | Datos → Entrega → Pago → Resumen con WhatsApp al dueño |
| **Configuración de pagos** | ✅ Terminado | Alias, CBU, Titular, MP token, descuento efectivo, costo de envío |

### Prioridad 3 — Pedidos

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Estados de pedido** | ✅ Terminado | Pendiente → Confirmado → Preparando → Listo → Entregado / Cancelado |
| **Avance de estados** | ✅ Terminado | Botón "Pasar a X" por pedido |
| **Notificación WhatsApp** | ✅ Terminado | Link directo al cliente con detalle del pedido |
| **Impresión de pedidos** | ✅ Terminado | Genera HTML y abre ventana de impresión del navegador (funciona como PDF) |
| **Descarga PDF** | ✅ Terminado | Mismo flujo de impresión → "Guardar como PDF" en el navegador |

### Prioridad 4 — Facturación

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Módulo ARCA básico** | ✅ Terminado | Schema `comprobantes`, UI en `/app/facturacion`, listado, exportación |
| **Vinculación pedido-factura** | ⚠️ Parcial | Schema listo, UI de emisión desde pedido no implementada todavía |

### Prioridad 5 — Tiendas más profesionales

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Banner principal** | ✅ Terminado | Se muestra en la tienda si el dueño sube un banner |
| **Logo en tienda** | ✅ Terminado | Logo en header con fallback icono |
| **Footer profesional** | ✅ Terminado | Footer con logo, redes sociales, copyright, "Potenciado por VektraHub" |
| **Categorías visuales** | ✅ Terminado | Filtros de categorías con pills horizontales |
| **Productos destacados** | ✅ Terminado | Hover con zoom de imagen, badge "¡Solo N disponibles!" |
| **Diseño moderno** | ✅ Terminado | Dark mode, cards con animaciones framer-motion |
| **Plantillas múltiples** | ❌ Pendiente | Requiere diseño adicional |

### Prioridad 6 — Redes sociales

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Configurar Instagram, Facebook, TikTok, Website** | ✅ Terminado | Sección "Redes sociales" en Mi Tienda |
| **Mostrar en tienda** | ✅ Terminado | Íconos en footer de la tienda pública |
| **WhatsApp en tienda** | ✅ Terminado | Ícono WhatsApp en footer + link en carrito |

### Prioridad 7 — SEO

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Meta título dinámico** | ✅ Terminado | `document.title = "{nombre} — Tienda Online"` |
| **Meta descripción** | ✅ Terminado | Se actualiza con la descripción del negocio |
| **Open Graph completo** | ❌ Pendiente | Requiere react-helmet o similar |
| **Sitemap** | ❌ Pendiente | Requiere endpoint dedicado |
| **Robots.txt** | ❌ Pendiente | Archivo estático a agregar |
| **Schema.org** | ❌ Pendiente | JSON-LD a agregar en StoreFront |

### Prioridad 8 — IA orientada al cliente

| Ítem | Estado | Detalle |
|------|--------|---------|
| **IA en tienda pública** | ✅ Terminado | Widget flotante con respuestas por catálogo |
| **Sugerencias por sector** | ✅ Terminado | Prompts diferentes por rubro |
| **Respuestas por presupuesto** | ✅ Terminado | Parser de presupuesto con filtrado |
| **RAG arquitectura** | ⚠️ Parcial | Preparado para integrarse con embeddings. Actualmente usa búsqueda lexicográfica |
| **IA en panel admin** | ✅ Terminado | Asistente en `/app/ia` |

### Prioridad 9 — Branding

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Logo VektraHub** | ✅ Terminado | Logo en header de login, marketing |
| **Correo personalizado** | ⚠️ Parcial | Notificaciones vía WhatsApp. Email templates HTML pendientes |
| **Página Contacto** | ✅ Terminado | `/contacto` con info real |
| **Términos y Condiciones** | ✅ Terminado | `/terminos` completo con artículos legales |
| **Política de Privacidad** | ✅ Terminado | `/privacidad` completa con Ley 25.326 |
| **Info corporativa** | ✅ Terminado | WhatsApp 1122631648, Instagram vektra_tech, email contacto@vektra-tech.com |

### Prioridad 10 — Preparación comercial

| Ítem | Estado | Detalle |
|------|--------|---------|
| **Subdominios** | ❌ Bloqueado | Requiere configuración DNS externa (`*.vektra-tech.com`) + proxy de subdominios |
| **Dominios personalizados** | ❌ Bloqueado | Requiere infraestructura de reverse proxy con SSL (Let's Encrypt / Cloudflare) |

---

## ❌ FUNCIONALIDADES PENDIENTES

| Funcionalidad | Bloqueador | Esfuerzo estimado |
|--------------|------------|-------------------|
| **Mercado Pago real** | Requiere access token de producción MP + webhook endpoint | 2-3 días |
| **Confirmación automática de pago MP** | Requiere webhook `/api/mp/webhook` validado por MP | 1 día adicional |
| **ARCA (Facturación electrónica)** | Requiere CUIT + certificado digital AFIP + credenciales ARCA | 5-7 días |
| **Subdominios por cliente** | DNS wildcard `*.vektra-tech.com` + middleware de routing | 2 días |
| **Dominios personalizados** | Proxy con SSL por dominio + panel de DNS del cliente | 5 días |
| **Email marketing** | Proveedor SMTP (SendGrid/Resend) + templates HTML | 2 días |
| **Plantillas de tienda** | 7 diseños visuales distintos (minimalista, restaurante, etc.) | 3 días |
| **Open Graph + Schema.org** | Implementación con react-helmet-async | 0.5 días |
| **Sitemap + Robots.txt** | Endpoint dinámico en Express + archivo estático | 0.5 días |
| **RAG para IA** | Embeddings con pgvector o Pinecone + ingesta de catálogo | 3 días |
| **Notificaciones por email automáticas** | Integración SMTP + templates por evento de pedido | 2 días |
| **Factura desde pedido (UI)** | Botón "Emitir factura" en Pedidos.tsx | 1 día |
| **Historial de pagos** | Tabla `payments` en DB + UI en Facturación | 1 día |
| **Imágenes múltiples por producto** | Columna `imageUrls[]` en DB + carrusel en tienda | 1 día |

---

## ⚠️ RIESGOS

| Riesgo | Severidad | Mitigación |
|--------|-----------|------------|
| Mercado Pago en sandbox vs producción | 🔴 Alta | Probar con cuentas reales antes del lanzamiento |
| Periodo de prueba: no se suspende automáticamente | 🟡 Media | Agregar job/cron que verifique `trialEndsAt` y actualice `status` |
| GCS presigned URLs expiran (1 hora por defecto) | 🟡 Media | Imágenes ya servidas desde `/api/storage` permanentemente |
| Clerk en modo development | 🟡 Media | Cambiar a production keys antes del lanzamiento |
| Sin rate limiting en endpoints públicos de tienda | 🟡 Media | Agregar express-rate-limit en `/store/:slug/*` |
| Sin validación de tamaño de archivo en uploads | 🟠 Media | Agregar validación en server antes de generar presigned URL |

---

## 🚀 LO QUE FALTA PARA COMENZAR A VENDER COMERCIALMENTE

### Mínimo indispensable (1-2 semanas)

1. **Activar Mercado Pago real** — Pegar el access token de producción y probar un pago real
2. **Job de expiración de trials** — Cron que suspenda negocios cuando vence `trialEndsAt`
3. **Pasarela de cobro a VektraHub** — Los clientes deben poder pagar sus suscripciones (Stripe o MP)
4. **Production keys de Clerk** — Cambiar de desarrollo a producción
5. **Deploy en dominio propio** — Configurar `vektra-tech.com` apuntando a este deployment
6. **Límites de rate** — Proteger los endpoints públicos

### Para escalar (1-3 meses)

1. Subdominios por cliente (`cliente.vektra-tech.com`)
2. ARCA para facturación electrónica
3. RAG para IA más precisa
4. Plantillas de tienda visuales
5. Open Graph completo para SEO

---

## 📊 RESUMEN EJECUTIVO

| Categoría | Estado |
|-----------|--------|
| Panel administrador | ✅ Funcional y completo |
| Tienda pública | ✅ Funcional y mejorada |
| Checkout de compra | ✅ Completo (4 pasos) |
| Gestión de pedidos | ✅ Completa + impresión |
| Autenticación | ✅ Clerk (cambiar a prod keys) |
| Base de datos | ✅ PostgreSQL + Drizzle |
| Almacenamiento de imágenes | ✅ Google Cloud Storage |
| Pagos SaaS (suscripciones) | ❌ Requiere integración de cobro |
| Pagos en tienda (MP real) | ⚠️ Token configurable, falta webhook |
| Facturación ARCA | ❌ Requiere credenciales AFIP |
| Subdominios | ❌ Infraestructura DNS pendiente |
| SEO avanzado | ⚠️ Básico implementado |
| Páginas legales | ✅ Términos + Privacidad |

**Porcentaje de completitud estimado: ~72%**

**Tiempo estimado para MVP vendible: 2-3 semanas de trabajo adicional**
(Principalmente: cobro de suscripciones, Mercado Pago real, y producción de Clerk)
