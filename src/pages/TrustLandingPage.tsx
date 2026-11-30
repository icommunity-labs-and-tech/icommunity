import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import ContactModal from "@/components/home/ContactModal";
import { Button } from "@/components/ui/button";
import PageSEO from "@/components/PageSEO";
import { useLanguage } from "@/i18n/LanguageContext";
import { findTrustLanding, type TrustLanding } from "@/content/trustLandings";
import { trustLandingSchemas } from "@/seo/trustLandingSeo";
import infrastructureImage from "@/assets/hero-empresa.png";
import { IBS_DOCS_URL } from "@/content/ibsDocumentation";

const TrustLandingPage = ({ page }: { page: TrustLanding }) => {
  const { lang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const copy = page.copy[lang];
  const openContact = () => setModalOpen(true);
  const labels = lang === "es"
    ? { how: "Cómo funciona", limits: "Alcance y límites", faq: "Preguntas frecuentes", resources: "Guías y casos documentados", related: "Infraestructura relacionada", contact: "Hablemos de tu proceso" }
    : { how: "How it works", limits: "Scope and limitations", faq: "Frequently asked questions", resources: "Guides and documented cases", related: "Related infrastructure", contact: "Let's discuss your process" };

  return (
    <div className="min-h-screen bg-background">
      <PageSEO title={copy.title} description={copy.description} path={page.path} lang={lang} jsonLd={trustLandingSchemas(page, lang)} />
      <Navbar onOpenModal={openContact} />
      <main>
        <header className="hero relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
          <img src={infrastructureImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-ic-navy/90" />
          <div className="hero-content ic-container relative">
            <p className="font-mono text-xs uppercase text-primary-foreground/70 mb-5">{copy.eyebrow}</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-primary-foreground max-w-4xl mb-6">{copy.h1}</h1>
            <p className="text-base md:text-lg text-primary-foreground/90 max-w-3xl leading-relaxed mb-8">{copy.intro}</p>
            <Button onClick={openContact} className="ic-gradient-cta text-primary-foreground h-auto whitespace-normal text-left py-3 px-5 gap-3">
              {copy.cta}<ArrowRight className="h-4 w-4 shrink-0" />
            </Button>
            {page.documentation && <a href={IBS_DOCS_URL} className="block mt-5 text-primary-foreground underline underline-offset-4">{lang === "es" ? "Documentación oficial iBS v2" : "Official iBS v2 documentation"}</a>}
          </div>
        </header>

        {copy.sections.map((section, index) => (
          <section key={section.title} className={`ic-section ${index % 2 ? "bg-secondary/30" : "bg-background"}`}>
            <div className="ic-container max-w-5xl">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 max-w-4xl">{section.title}</h2>
              <div className="max-w-3xl space-y-5 text-muted-foreground leading-relaxed">
                {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
                {section.bullets && <ul className="space-y-4 list-disc pl-5 marker:text-primary">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              </div>
            </div>
          </section>
        ))}

        <section className="ic-section border-y border-border">
          <div className="ic-container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">{labels.how}</h2>
            <ol className="grid md:grid-cols-2 gap-8">
              {copy.steps.map((step, index) => <li key={step.title} className="border-l-2 border-primary/30 pl-5">
                <span className="font-mono text-sm text-primary">0{index + 1}</span>
                <h3 className="text-lg font-semibold text-foreground mt-2 mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.text}</p>
              </li>)}
            </ol>
          </div>
        </section>

        <section className="ic-section bg-secondary/30">
          <div className="ic-container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{labels.limits}</h2>
            <ul className="space-y-4 list-disc pl-5 text-muted-foreground leading-relaxed max-w-3xl">{copy.limitations.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        <section className="ic-section">
          <div className="ic-container max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{labels.faq}</h2>
            <div className="max-w-3xl divide-y divide-border border-y border-border">
              {copy.faqs.map((faq) => <details key={faq.question} className="group py-5" open>
                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none text-foreground font-semibold">
                  {faq.question}<ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-muted-foreground leading-relaxed mt-4">{faq.answer}</p>
              </details>)}
            </div>
          </div>
        </section>

        <section className="ic-section bg-secondary/30">
          <div className="ic-container max-w-5xl grid md:grid-cols-2 gap-12">
            <div><h2 className="text-2xl font-bold text-foreground mb-6">{labels.resources}</h2>
              <ul className="space-y-4">{page.links.map((link) => <li key={link.path}><Link to={link.path} className="text-primary underline underline-offset-4">{link.label[lang]}</Link></li>)}</ul>
            </div>
            <div><h2 className="text-2xl font-bold text-foreground mb-6">{labels.related}</h2>
              <ul className="space-y-4">{page.related.map((path) => {
                const related = findTrustLanding(path);
                return related ? <li key={path}><Link to={path} className="text-primary underline underline-offset-4">{related.copy[lang].h1}</Link></li> : null;
              })}</ul>
            </div>
          </div>
        </section>

        <section className="ic-section">
          <div className="ic-container max-w-5xl">
            <h2 className="text-3xl font-bold text-foreground mb-6">{labels.contact}</h2>
            <Button onClick={openContact} className="ic-gradient-cta text-primary-foreground h-auto whitespace-normal text-left py-3 px-5 gap-3">{copy.cta}<ArrowRight className="h-4 w-4 shrink-0" /></Button>
          </div>
        </section>
      </main>
      <Footer onOpenModal={openContact} />
      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
};

export default TrustLandingPage;