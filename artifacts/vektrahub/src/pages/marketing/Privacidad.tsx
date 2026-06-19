import { Link } from "wouter";
import { ArrowLeft, Lock } from "lucide-react";

export default function Privacidad() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link href="/">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
              <ArrowLeft className="h-4 w-4" />
              Volver
            </button>
          </Link>
          <div className="flex items-center gap-2 ml-4">
            <Lock className="h-5 w-5 text-primary" />
            <span className="font-semibold">Política de Privacidad</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-invert max-w-none">
          <h1 className="text-3xl font-bold mb-2">Política de Privacidad</h1>
          <p className="text-muted-foreground mb-8">Última actualización: Junio 2025 · VektraHub</p>

          <div className="space-y-8">
            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">1. Información que recopilamos</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                VektraHub recopila la siguiente información al usar nuestra plataforma:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li><strong className="text-foreground">Datos de registro:</strong> nombre, email y datos de perfil de Clerk (nuestro proveedor de autenticación).</li>
                <li><strong className="text-foreground">Datos del negocio:</strong> nombre, sector, información fiscal y de contacto ingresada en el panel.</li>
                <li><strong className="text-foreground">Datos de pedidos:</strong> información de clientes y transacciones procesadas a través de la plataforma.</li>
                <li><strong className="text-foreground">Datos de uso:</strong> logs de acceso y actividad para mejorar el servicio (no incluyen contenido de mensajes).</li>
              </ul>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">2. Cómo usamos tu información</h2>
              <p className="text-muted-foreground leading-relaxed">
                Usamos la información recopilada para: proveer y mejorar el servicio de VektraHub, procesar pagos y gestionar suscripciones,
                enviar notificaciones relevantes al negocio, brindar soporte técnico y atención al cliente, y cumplir con obligaciones legales aplicables.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">3. Compartir información</h2>
              <p className="text-muted-foreground leading-relaxed">
                VektraHub no vende ni alquila datos personales a terceros. Podemos compartir información con:
                proveedores de servicios necesarios para operar la plataforma (Clerk para autenticación, Google Cloud para almacenamiento),
                autoridades competentes cuando sea requerido por ley, y terceros con consentimiento explícito del usuario.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">4. Seguridad de los datos</h2>
              <p className="text-muted-foreground leading-relaxed">
                Implementamos medidas de seguridad técnicas y organizativas para proteger tu información, incluyendo:
                cifrado de datos en tránsito (HTTPS/TLS), almacenamiento seguro en Google Cloud con cifrado en reposo,
                autenticación de dos factores disponible, y acceso restringido a datos sensibles como tokens de pago.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">5. Retención de datos</h2>
              <p className="text-muted-foreground leading-relaxed">
                Conservamos los datos del negocio durante la vigencia de la suscripción más un período de 90 días post-cancelación.
                Los usuarios pueden solicitar la eliminación de sus datos enviando una solicitud a contacto@vektra-tech.com.
                Los datos fiscales se retienen por 10 años según lo exige la legislación argentina (Ley 11.683).
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">6. Tus derechos</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                De acuerdo con la Ley de Protección de Datos Personales N° 25.326, tenés derecho a:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Acceder a tus datos personales almacenados.</li>
                <li>Rectificar datos incorrectos o desactualizados.</li>
                <li>Solicitar la supresión de tus datos (derecho al olvido).</li>
                <li>Oponerte al tratamiento de tus datos para fines específicos.</li>
              </ul>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">7. Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                VektraHub utiliza cookies técnicas estrictamente necesarias para el funcionamiento del servicio (sesión de usuario, preferencias).
                No utilizamos cookies de rastreo publicitario ni de terceros con fines comerciales.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">8. Contacto</h2>
              <p className="text-muted-foreground leading-relaxed">
                Para ejercer tus derechos o consultas sobre privacidad, contactanos en{" "}
                <a href="mailto:contacto@vektra-tech.com" className="text-primary hover:underline">contacto@vektra-tech.com</a>
                {" "}o por WhatsApp al <a href="https://wa.me/5491122631648" className="text-primary hover:underline">+54 11 2263-1648</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
