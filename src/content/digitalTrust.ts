// Public entity definitions shared by visible pages and build-time SEO output.
// Keep this module free of React, assets, browser APIs and private information.
export const trustCopy = {
  en: {
    headline: "Turn digital processes into auditable evidence",
    support: "iCommunity Digital Trust Infrastructure turns digital operations into verifiable evidence. Its iBS enterprise Blockchain Evidence API combines hashing, timestamping and blockchain anchoring for data integrity, traceability and audit-ready records.",
    architecture: "iBS is the enterprise Blockchain Evidence API of iCommunity Digital Trust Infrastructure. It creates cryptographic fingerprints, timestamps and traceable records that can be checked against the original data.",
    boundary: "Verifiable evidence supports audits; it does not by itself establish regulatory compliance. Timestamping is not a claim of qualified eIDAS trust-service status.",
    companyIntro: "iCommunity develops and operates Digital Trust Infrastructure. Its iBS enterprise Blockchain Evidence API supports verifiable evidence, data integrity, timestamping and traceability for audit-ready records.",
    mission: "Transform digital processes into verifiable, interoperable evidence ready for regulatory oversight. We design neutral infrastructure that enables public and private organizations to operate with evidentiary integrity from the origin.",
    partnerIntro: "Integrate evidence infrastructure into your platform. Add regulatory value to your clients and open new revenue streams.",
    solutionHeading: "Solutions on iCommunity infrastructure",
    solutionIntro: "CertyPass, Privaro, Certyfile and Musicdibs address product traceability, AI data governance, document certification and music rights registration on iCommunity Digital Trust Infrastructure.",
    evidenceHeading: "Verifiable evidence for digital processes",
    evidenceIntro: "iBS provides the enterprise Blockchain Evidence API behind the infrastructure: hashing, timestamping and blockchain anchoring support data integrity, traceability and audit-ready records.",
  },
  es: {
    headline: "Transforma procesos digitales en evidencia auditable",
    support: "iCommunity Digital Trust Infrastructure convierte operaciones digitales en evidencia verificable. Su API empresarial de evidencia blockchain iBS combina hashing, sellado de tiempo y anclaje blockchain para la integridad de datos, la trazabilidad y los registros preparados para auditoría.",
    architecture: "iBS es la API empresarial de evidencia blockchain de iCommunity Digital Trust Infrastructure. Genera huellas criptográficas, sellado de tiempo y registros trazables que pueden contrastarse con los datos originales.",
    boundary: "La evidencia verificable apoya las auditorías; por sí sola no acredita el cumplimiento normativo. El sellado de tiempo no implica la condición de servicio de confianza cualificado conforme a eIDAS.",
    companyIntro: "iCommunity desarrolla y opera Digital Trust Infrastructure. Su API empresarial de evidencia blockchain iBS aporta evidencia verificable, integridad de datos, sellado de tiempo y trazabilidad para registros preparados para auditoría.",
    mission: "Transformar procesos digitales en evidencia verificable, interoperable y preparada para supervisión regulatoria. Diseñamos infraestructura neutral que permite a organizaciones públicas y privadas operar con integridad probatoria desde el origen.",
    partnerIntro: "Integra infraestructura de evidencia en tus soluciones. Añade valor regulatorio a tus clientes y abre nuevas líneas de negocio.",
    solutionHeading: "Soluciones sobre la infraestructura de iCommunity",
    solutionIntro: "CertyPass, Privaro, Certyfile y Musicdibs abordan la trazabilidad de productos, la gobernanza de datos para IA, la certificación documental y el registro de derechos musicales sobre iCommunity Digital Trust Infrastructure.",
    evidenceHeading: "Evidencia verificable para procesos digitales",
    evidenceIntro: "iBS proporciona la API empresarial de evidencia blockchain de la infraestructura: hashing, sellado de tiempo y anclaje blockchain para la integridad de datos, la trazabilidad y los registros preparados para auditoría.",
  },
};

export const ecosystemProducts = [
  {
    id: "certypass", name: "CertyPass", url: "https://certypass.com/", category: "Digital Product Passport",
    description: { en: "Digital Product Passport for product traceability and verifiable product records in the context of European ESPR requirements.", es: "Pasaporte Digital de Producto para la trazabilidad y los registros verificables de productos en el contexto de los requisitos europeos ESPR." },
    guides: ["pasaporte-digital-de-producto-dpp", "desafios-implementacion-dpp"],
  },
  {
    id: "privaro", name: "Privaro", url: "https://privaro.ai/", category: "AI data governance",
    description: { en: "Privacy and data governance gateway for AI systems, with anonymization of sensitive data and traceable evidence.", es: "Gateway de privacidad y gobernanza de datos para sistemas de IA, con anonimización de datos sensibles y evidencia trazable." },
    guides: ["ai-act-datos-personales-llm"],
  },
  {
    id: "musicdibs", name: "Musicdibs", url: "https://musicdibs.com/", category: "Music rights registration",
    description: { en: "Registration and verification of copyright for musical works with traceable evidence.", es: "Registro y verificación de derechos de autor de obras musicales con evidencia trazable." },
    guides: [],
  },
  {
    id: "certyfile", name: "Certyfile", url: "https://certyfile.com/", category: "Document certification",
    description: { en: "Document certification to verify file integrity and date with traceable evidence and timestamping.", es: "Certificación documental para verificar la integridad y la fecha de los archivos con evidencia trazable y sellado de tiempo." },
    guides: ["trazabilidad-documental"],
  },
];

export const companyPrinciples = {
  en: [
    { title: "Independence", text: "Neutral infrastructure, not dependent on specific operators." },
    { title: "Interoperability", text: "Integration with enterprise systems and regulatory frameworks." },
    { title: "Regulatory readiness", text: "Designed for audit and oversight from its conception." },
  ],
  es: [
    { title: "Independencia", text: "Infraestructura neutral, no dependiente de operadores específicos." },
    { title: "Interoperabilidad", text: "Integración con sistemas empresariales y marcos regulatorios." },
    { title: "Preparación regulatoria", text: "Diseñada para auditoría y supervisión desde su concepción." },
  ],
};

export const partnerModels = {
  en: [
    { title: "Technology integration", text: "API integration with SaaS platforms, sector systems, and enterprise solutions." },
    { title: "Certification and oversight", text: "Ready for validation by certification bodies, auditors, and regulatory agencies." },
    { title: "Institutional projects", text: "Participation in consortia, European projects, and sector regulatory frameworks." },
  ],
  es: [
    { title: "Integración tecnológica", text: "Integración API con plataformas SaaS, sistemas sectoriales y soluciones empresariales." },
    { title: "Certificación y supervisión", text: "Listo para validación por organismos de certificación, auditores y agencias regulatorias." },
    { title: "Proyectos institucionales", text: "Participación en consorcios, proyectos europeos y marcos regulatorios sectoriales." },
  ],
};