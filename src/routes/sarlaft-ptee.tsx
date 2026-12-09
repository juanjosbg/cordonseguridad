import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Send, ShieldCheck } from "lucide-react";
import { PageHero, PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
const heroImage = "/photos/DSC08865.jpg";

export const Route = createFileRoute("/sarlaft-ptee")({
  head: () => ({
    meta: [
      {
        title: "SARLAFT y PTEE — Reporte de situaciones irregulares | Cordón de Seguridad",
      },
      {
        name: "description",
        content:
          "Canal institucional para reportar situaciones inusuales o irregulares relacionadas con SARLAFT y PTEE, corrupción, soborno y conflictos de interés.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/sarlaft-ptee" },
    ],
    links: [{ rel: "canonical", href: "/sarlaft-ptee" }],
  }),
  component: SarlaftPteePage,
});

function SarlaftPteePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="SARLAFT y PTEE"
        title="Reporte de situaciones irregulares"
        subtitle="Un canal institucional para comunicar hechos inusuales o contrarios a nuestros principios, a la ley y a las políticas de la organización."
        image={heroImage}
      />

      <section className="bg-gray-50 py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <div className="mx-auto max-w-5xl rounded-[2rem] border border-gray-200 bg-white p-7 shadow-xl shadow-black/5 md:p-12">
              <div className="flex flex-col gap-8 md:flex-row md:items-start">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand-red text-white">
                  <ShieldCheck className="h-8 w-8" />
                </div>

                <div>
                  <h2 className="text-3xl font-black tracking-tight text-brand-ink md:text-4xl">
                    Reporte de situaciones irregulares
                  </h2>

                  <div className="mt-6 space-y-5 text-[15px] leading-7 text-muted-foreground">
                    <p>
                      En nuestra empresa de vigilancia y seguridad privada entendemos que la
                      seguridad no solo se ejerce en la operación, sino también en la forma en que
                      actuamos. Por ello, el Sistema de Administración del Riesgo de Lavado de
                      Activos y Financiación del Terrorismo (SARLAFT) y el Programa de Transparencia
                      y Ética Empresarial (PTEE) hacen parte fundamental de nuestro compromiso con
                      la legalidad, la transparencia y la integridad institucional.
                    </p>
                    <p>
                      Más allá del cumplimiento normativo, estos sistemas reflejan nuestros valores
                      corporativos. Actuamos con <strong>vocación de servicio</strong>,
                      comprendiendo el impacto de nuestra labor en la sociedad. Actuamos con{" "}
                      <strong>respeto</strong>, aceptando y valorando a cada persona, y con{" "}
                      <strong>responsabilidad</strong>, asumiendo las consecuencias de nuestras
                      decisiones. Obramos con <strong>honestidad</strong> y promovemos la
                      solidaridad y el trato digno con <strong>humanidad</strong>.
                    </p>
                    <p>
                      Este espacio está destinado a la recepción confidencial de reportes de buena
                      fe por parte de colaboradores, clientes, proveedores y terceros sobre
                      situaciones inusuales, irregulares o contrarias a nuestros principios, a la
                      ley o a las políticas institucionales, especialmente las relacionadas con
                      lavado de activos, financiación del terrorismo, corrupción o soborno.
                    </p>
                    <p>
                      Cada reporte responsable fortalece nuestra cultura de cumplimiento y
                      contribuye a una organización íntegra, transparente y comprometida con la
                      seguridad y la confianza.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col items-start gap-5 border-t border-gray-200 pt-6 lg:flex-row lg:items-center">
                    <div className="flex w-full grow items-start gap-3 rounded-xl lg:w-auto border border-red-100 bg-red-50 px-4 py-3 text-sm leading-6 text-red-950">
                      <AlertTriangle
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-red"
                      />
                      <p>
                        <strong>Si existe peligro inmediato,</strong> comunícate primero con las
                        autoridades competentes.
                      </p>
                    </div>

                    <a
                      href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=-Zigx9mXLk2NBb7LGaOs8VQTNIq9WWhBrk-X-lqCnNpURjBXWllIRjcxR0JKOUVMVk9HMEQ3Nk9VVC4u"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand-red px-7 py-4 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-red-600/20 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red sm:w-auto"
                    >
                      Realizar denuncia
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
