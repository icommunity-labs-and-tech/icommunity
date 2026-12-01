import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, FileCheck2, Webhook, Layers, Scale, Server } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const texts = {
  en: {
    title: "Why <span>iCommunity</span>",
    subtitle: "Infrastructure designed to turn digital events into verifiable evidence with traceable certification data.",
    blocks: [
      { icon: ShieldCheck, title: "Separate evidence certification", description: "Evidence is certified separately from the system that executes the process, supporting third-party review." },
      { icon: FileCheck2, title: "Certification data for each evidence item", description: "iBS retrieves cryptographic fingerprint, timestamp and network data where available." },
      { icon: Webhook, title: "Integration alongside existing systems", description: "Integration via <strong>API</strong> and <strong>webhooks</strong> without replacing the systems that run your processes." },
      { icon: Layers, title: "Existing workflow integration", description: "API-based integration with existing KYC, onboarding and corporate systems." },
      { icon: Scale, title: "Designed for regulated evidence workflows", description: "Evidence can support oversight and audit processes; legal obligations remain specific to each deployment." },
      { icon: Server, title: "Documented API integration", description: "Versioned v2 API with JWT Bearer authentication and cursor-based list pagination." },
    ],
  },
  es: {
    title: "Por qué <span>iCommunity</span>",
    subtitle: "Infraestructura diseñada para convertir eventos digitales en evidencia verificable con datos de certificación trazables.",
    blocks: [
      { icon: ShieldCheck, title: "Certificación de evidencia separada", description: "La evidencia se certifica separadamente del sistema que ejecuta el proceso, facilitando su revisión por terceros." },
      { icon: FileCheck2, title: "Datos de certificación por evidencia", description: "iBS permite consultar la huella criptográfica, el sellado de tiempo y los datos de red cuando estén disponibles." },
      { icon: Webhook, title: "Integración con sistemas existentes", description: "Integración mediante <strong>API</strong> y <strong>webhooks</strong> sin sustituir los sistemas que ejecutan tus procesos." },
      { icon: Layers, title: "Integración con flujos existentes", description: "Integración por API con sistemas KYC, onboarding y sistemas corporativos existentes." },
      { icon: Scale, title: "Diseñada para flujos de evidencia regulados", description: "La evidencia puede apoyar supervisión y auditoría; las obligaciones legales dependen de cada despliegue." },
      { icon: Server, title: "Integración mediante API documentada", description: "API v2 versionada con autenticación JWT Bearer y paginación por cursor en los listados." },
    ],
  },
};

const WhyICommunity = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { lang } = useLanguage();
  const t = texts[lang];

  return (
    <section className="ic-section py-16 md:py-20 bg-background" ref={ref}>
      <div className="ic-container max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3" dangerouslySetInnerHTML={{ __html: t.title.replace("<span>", '<span class="text-primary">').replace("</span>", "</span>") }} />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-3">
          {t.blocks.map((b, i) => (
            <motion.div key={b.title} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 + i * 0.07 }} className="rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/20 hover:shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                  <b.icon className="text-primary w-[18px] h-[18px]" strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-foreground mb-1">{b.title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted-foreground [&_strong]:text-primary [&_strong]:font-semibold" dangerouslySetInnerHTML={{ __html: b.description }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyICommunity;
