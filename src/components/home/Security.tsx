import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Fingerprint, ClipboardList, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const texts = {
  en: {
    badge: "Documented capabilities for evidence workflows",
    title: "Evidence & <span>Auditability</span>",
    subtitle: "iBS API capabilities for verifiable evidence and audit workflows; regulatory obligations and data governance depend on each deployment",
    layers: [
      { icon: Fingerprint, title: "Cryptographic integrity", properties: ["Cryptographic fingerprint for certified evidence", "Certification timestamp and network data where available", "Evidence retrieval for integrity verification"] },
      { icon: ClipboardList, title: "Auditability", properties: ["Evidence and event retrieval through the API", "Cursor-paginated event history", "Checker or explorer links where available"] },
      { icon: ShieldCheck, title: "Integration responsibilities", properties: ["Minimize personal data submitted to the API", "Protect JWT Bearer credentials", "Define retention, access and deletion for each deployment"] },
    ],
    link: "View technical details →",
  },
  es: {
    badge: "Capacidades documentadas para flujos de evidencia",
    title: "Evidencia & <span>Auditabilidad</span>",
    subtitle: "Capacidades de la API iBS para evidencia verificable y auditoría; las obligaciones regulatorias y la gobernanza de datos dependen de cada despliegue",
    layers: [
      { icon: Fingerprint, title: "Integridad criptográfica", properties: ["Huella criptográfica de la evidencia certificada", "Sellado de tiempo y datos de red cuando estén disponibles", "Recuperación de evidencia para verificar su integridad"] },
      { icon: ClipboardList, title: "Auditabilidad", properties: ["Consulta de evidencias y eventos mediante la API", "Historial de eventos con paginación por cursor", "Enlaces de verificación o explorador cuando estén disponibles"] },
      { icon: ShieldCheck, title: "Responsabilidades de integración", properties: ["Minimizar los datos personales enviados a la API", "Proteger las credenciales JWT Bearer", "Definir retención, acceso y eliminación en cada despliegue"] },
    ],
    link: "Ver detalles técnicos →",
  },
};

const Security = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { lang } = useLanguage();
  const t = texts[lang];

  return (
    <section id="security" className="ic-section bg-secondary/30" ref={ref}>
      <div className="ic-container max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" dangerouslySetInnerHTML={{ __html: t.title.replace("<span>", '<span class="text-primary">').replace("</span>", "</span>") }} />
          <p className="text-muted-foreground text-lg max-w-4xl mx-auto">{t.subtitle}</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-10">
          {t.layers.map((layer, i) => (
            <motion.div key={layer.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }} className="border-l-2 border-primary/15 pl-6">
              <div className="w-11 h-11 rounded-lg bg-accent flex items-center justify-center mb-5"><layer.icon className="w-5 h-5 text-primary" strokeWidth={1.5} /></div>
              <h3 className="text-sm font-semibold text-foreground mb-5 tracking-tight">{layer.title}</h3>
              <ul className="space-y-3">
                {layer.properties.map((prop) => (
                  <li key={prop} className="flex items-start gap-2.5"><div className="w-1 h-1 rounded-full bg-primary/40 mt-2 flex-shrink-0" /><span className="text-[14px] leading-relaxed text-muted-foreground">{prop}</span></li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Security;
