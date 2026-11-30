import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageSEO from "@/components/PageSEO";
import { webPage, breadcrumbs, productList } from "@/lib/structuredData";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import ContactModal, { type OrganizationType } from "@/components/home/ContactModal";

import { ecosystemProducts, trustCopy } from "@/content/digitalTrust";
import { articles } from "@/content/articles";
import { TRUST_METADATA } from "@/seo/site";

const Solutions = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { lang } = useLanguage();
  const seo = TRUST_METADATA["/soluciones"][lang];
  const copy = trustCopy[lang];
  const solutions = ecosystemProducts.map((p) => ({
    ...p,
    description: p.description[lang],
    cta: `${lang === "es" ? "Visitar" : "Visit"} ${p.name}`,
    guides: p.guides.flatMap((slug) => {
      const guide = articles.find((a) => a.slug === slug);
      return guide ? [{ label: guide.title[lang], to: `/recursos/${slug}` }] : [];
    }),
  }));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageSEO
        title={seo.title}
        description={seo.description}
        path="/soluciones"
        lang={lang}
        jsonLd={[
          webPage({ path: "/soluciones", name: seo.title, description: seo.description, lang, type: "CollectionPage" }),
          productList(
            solutions.map((s) => ({
              name: s.name,
              description: s.description,
              url: s.url,
              category: s.category,
            })),
          ),
          breadcrumbs([
            { name: lang === "es" ? "Inicio" : "Home", path: "/" },
            { name: lang === "es" ? "Soluciones" : "Solutions", path: "/soluciones" },
          ]),
        ]}
      />
      <Navbar solid onOpenModal={() => setModalOpen(true)} />

      <main className="flex-1 pt-28 pb-20">
        <div className="ic-container">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            {copy.solutionHeading}
          </h1>
          <p className="text-muted-foreground max-w-2xl mb-14">
            {copy.solutionIntro}
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
            {solutions.map((s) => (
              <div key={s.name} className="ic-card flex flex-col justify-between gap-6">
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">{s.name}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
                  {s.guides.length > 0 && (
                    <ul className="mt-4 space-y-1.5">
                      {s.guides.map((g) => (
                        <li key={g.to}>
                          <Link to={g.to} className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors">
                            {g.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium ic-text-gradient hover:opacity-80 transition-opacity w-fit"
                >
                  {s.cta}
                  <ArrowUpRight className="w-4 h-4 text-primary" />
                </a>
              </div>
            ))}
          </div>

          <section className="mt-16 max-w-3xl">
            <h2 className="text-xl font-semibold text-foreground mb-3">{copy.evidenceHeading}</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">{copy.evidenceIntro}</p>
            <Link to="/blockchain-evidence-api" className="inline-block text-primary underline underline-offset-4 mt-3">{lang === "es" ? "Conocer la API iBS" : "Explore the iBS API"}</Link>
            <p className="text-muted-foreground text-sm leading-relaxed mt-3">{copy.boundary}</p>
            <p className="text-muted-foreground text-sm leading-relaxed mt-3">
              <Link to="/recursos/trazabilidad-documental" className="underline underline-offset-4 hover:text-foreground">{lang === "es" ? "Trazabilidad documental" : "Document traceability"}</Link>{" · "}
              <Link to="/recursos/verifactu-blockchain" className="underline underline-offset-4 hover:text-foreground">{lang === "es" ? "Registros de facturación Verifactu" : "Verifactu invoicing records"}</Link>
            </p>
          </section>

          <Link to="/" className="inline-block mt-14 text-sm text-muted-foreground hover:text-foreground transition-colors">
            {lang === "es" ? "← Volver al inicio" : "← Back to homepage"}
          </Link>
        </div>
      </main>

      <Footer />
      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
};

export default Solutions;
