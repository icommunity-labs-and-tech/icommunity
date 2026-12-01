import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import ContactModal from "@/components/home/ContactModal";
import PageSEO from "@/components/PageSEO";
import { webPage, breadcrumbs } from "@/lib/structuredData";
import { useLanguage } from "@/i18n/LanguageContext";
import { articles } from "@/content/articles";
import { trustLandings } from "@/content/trustLandings";
import ComplianceGuide from "@/components/ComplianceGuide";

const texts = {
  en: {
    seoTitle: "Blockchain Resources & Guides",
    seoDesc: "iBS API tutorials and practical guides to blockchain evidence, timestamping, audit workflows, KYC/KYB and enterprise digital trust from iCommunity.",
    kicker: "Traceable evidence",
    h1: "Resources",
    sub: "Practical guides on blockchain, tokenization and digital trust, written by the team that builds the infrastructure.",
    read: "Read article",
    min: "min read",
  },
  es: {
    seoTitle: "Recursos y guías blockchain",
    seoDesc: "Tutoriales de la API iBS y guías de evidencia blockchain, sellado de tiempo, auditoría, KYC/KYB e infraestructura de confianza digital de iCommunity.",
    kicker: "Evidencia trazable",
    h1: "Recursos",
    sub: "Guías prácticas sobre blockchain, tokenización y confianza digital, escritas por el equipo que construye la infraestructura.",
    read: "Leer artículo",
    min: "min de lectura",
  },
};

const formatDate = (iso: string, lang: "en" | "es") =>
  new Date(iso).toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const Recursos = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { lang } = useLanguage();
  const t = texts[lang];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageSEO
        title={t.seoTitle}
        description={t.seoDesc}
        path="/recursos"
        lang={lang}
        jsonLd={[
          webPage({ path: "/recursos", name: t.seoTitle, description: t.seoDesc, lang, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: articles.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `https://icommunity.io/recursos/${a.slug}`,
              name: a.title[lang],
            })),
          },
          breadcrumbs([
            { name: lang === "es" ? "Inicio" : "Home", path: "/" },
            { name: lang === "es" ? "Recursos" : "Resources", path: "/recursos" },
          ]),
        ]}
      />
      <Navbar onOpenModal={() => setModalOpen(true)} />

      <div className="hero pt-28 md:pt-36 pb-20 md:pb-28">
        <div className="hero-aurora" />
        <div className="hero-noise" />
        <div className="hero-content relative">
          <div className="ic-container max-w-5xl">
            <p className="text-xs font-mono uppercase tracking-widest text-primary-foreground/50 mb-3">{t.kicker}</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground tracking-tight leading-[1.1] mb-5">{t.h1}</h1>
            <p className="text-base md:text-lg text-primary-foreground/60 leading-relaxed max-w-2xl">{t.sub}</p>
          </div>
        </div>
      </div>

      <main className="flex-1 py-20">
        <div className="ic-container">
          <section className="mb-16 border-b border-border pb-12">
            <h2 className="text-3xl font-bold text-foreground mb-8">{lang === "es" ? "Infraestructura y evidencia digital" : "Digital trust and evidence infrastructure"}</h2>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              {trustLandings.map((page) => <div key={page.path}>
                <h3 className="text-lg font-semibold mb-3"><Link to={page.path} className="text-primary underline underline-offset-4">{page.copy[lang].h1}</Link></h3>
                <p className="text-muted-foreground leading-relaxed">{page.copy[lang].intro}</p>
              </div>)}
            </div>
          </section>
          <div className="grid md:grid-cols-3 gap-8">
            {articles.map((a) => (
              <article key={a.slug} className="ic-card flex flex-col gap-4">
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono uppercase tracking-widest text-accent-foreground">{a.category[lang]}</span>
                  {a.date && <span className="text-muted-foreground">{formatDate(a.date, lang)}</span>}
                </div>
                <h2 className="text-lg font-semibold text-foreground leading-snug">
                  <Link to={`/recursos/${a.slug}`} className="hover:text-primary transition-colors">
                    {a.title[lang]}
                  </Link>
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">{a.description[lang]}</p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    {a.readingMinutes} {t.min}
                  </span>
                  <Link
                    to={`/recursos/${a.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium ic-text-gradient hover:opacity-80 transition-opacity"
                  >
                    {t.read}
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        <ComplianceGuide />
      </main>

      <Footer onOpenModal={() => setModalOpen(true)} />
      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
};

export default Recursos;
