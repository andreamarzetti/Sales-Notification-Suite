import { Link } from "wouter";
import { ArrowLeft, Shield } from "lucide-react";

export default function Terminos() {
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
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-semibold">Términos y Condiciones</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-invert max-w-none">
          <h1 className="text-3xl font-bold mb-2">Términos y Condiciones de Uso</h1>
          <p className="text-muted-foreground mb-8">Última actualización: Junio 2025 · VektraHub</p>

          <div className="space-y-8">
            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">1. Aceptación de los términos</h2>
              <p className="text-muted-foreground leading-relaxed">
                Al acceder y utilizar la plataforma VektraHub, usted acepta estar vinculado por estos Términos y Condiciones.
                Si no está de acuerdo con alguna parte de estos términos, no podrá acceder al servicio.
                VektraHub se reserva el derecho de modificar estos términos en cualquier momento, notificando a los usuarios con al menos 30 días de anticipación.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">2. Descripción del servicio</h2>
              <p className="text-muted-foreground leading-relaxed">
                VektraHub es una plataforma SaaS (Software como Servicio) que permite a comercios argentinos crear y gestionar
                tiendas online con funcionalidades de comercio electrónico, gestión de pedidos, clientes y pagos.
                El servicio incluye acceso a herramientas de inteligencia artificial para asistencia al cliente y gestión del negocio.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">3. Planes y suscripciones</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                VektraHub ofrece los siguientes planes de suscripción:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-3">
                <li><strong className="text-foreground">Período de prueba:</strong> 14 días gratuitos con acceso completo a todas las funcionalidades.</li>
                <li><strong className="text-foreground">Plan Esencial:</strong> $19.990 ARS/mes o $191.904 ARS/año (20% de descuento).</li>
                <li><strong className="text-foreground">Plan Pro:</strong> $39.990 ARS/mes o $383.904 ARS/año (20% de descuento).</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                Al finalizar el período de prueba sin suscripción activa, el acceso al panel de administración será suspendido.
                Los datos del negocio no serán eliminados durante al menos 90 días.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">4. Responsabilidades del usuario</h2>
              <p className="text-muted-foreground leading-relaxed">
                El usuario es responsable de mantener la confidencialidad de sus credenciales de acceso, la veracidad de la información
                cargada en la plataforma, el cumplimiento de las leyes comerciales argentinas aplicables a su actividad,
                y el uso apropiado de las funcionalidades de comunicación con clientes.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">5. Limitación de responsabilidad</h2>
              <p className="text-muted-foreground leading-relaxed">
                VektraHub no se hace responsable por pérdidas económicas derivadas del uso de la plataforma, interrupciones del servicio
                por causas de fuerza mayor, errores en integraciones de terceros (Mercado Pago, WhatsApp, etc.), ni por el contenido
                publicado por los usuarios en sus tiendas.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">6. Propiedad intelectual</h2>
              <p className="text-muted-foreground leading-relaxed">
                El software, diseño, marcas y tecnologías de VektraHub son propiedad exclusiva de Vektra Tech.
                Los usuarios retienen la propiedad de sus datos y contenidos publicados en la plataforma.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">7. Jurisdicción</h2>
              <p className="text-muted-foreground leading-relaxed">
                Estos términos se rigen por las leyes de la República Argentina. Cualquier disputa se someterá a la jurisdicción de los
                tribunales ordinarios de la Ciudad Autónoma de Buenos Aires.
              </p>
            </section>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-3">8. Contacto</h2>
              <p className="text-muted-foreground leading-relaxed">
                Para consultas sobre estos términos, contactanos en{" "}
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
