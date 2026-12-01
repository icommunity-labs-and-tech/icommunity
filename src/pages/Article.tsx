import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import ContactModal from "@/components/home/ContactModal";
import PageSEO from "@/components/PageSEO";
import { breadcrumbs, articleSchema } from "@/lib/structuredData";
import { useLanguage } from "@/i18n/LanguageContext";
import { articles, getArticle } from "@/content/articles";
import { Button } from "@/components/ui/button";

const formatDate = (iso: string, lang: "en" | "es") =>
  new Date(iso).toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const ArticlePage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const article = getArticle(slug);

  if (!article) return <Navigate to="/recursos" replace />;

  const topical = (article.related ?? [])
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter((a): a is (typeof articles)[number] => Boolean(a));
  const related = [...topical, ...articles.filter((a) => a.slug !== article.slug && !topical.includes(a))].slice(0, 4);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageSEO
        title={article.title[lang]}
        description={article.description[lang]}
        path={`/recursos/${article.slug}`}
        lang={lang}
        ogType="article"
        jsonLd={[
          articleSchema({
            path: `/recursos/${article.slug}`,
            headline: article.title[lang],
            description: article.description[lang],
            date: article.date,
            lang,
            section: article.category[lang],
            sources: article.sources?.map((source) => source.url),
          }),
          breadcrumbs([
            { name: lang === "es" ? "Inicio" : "Home", path: "/" },
            { name: lang === "es" ? "Recursos" : "Resources", path: "/recursos" },
            { name: article.title[lang], path: `/recursos/${article.slug}` },
          ]),
        ]}
      />
      <Navbar onOpenModal={() => setModalOpen(true)} />

      <div className="hero pt-28 md:pt-36 pb-16 md:pb-20">
        <div className="hero-aurora" />
        <div className="hero-noise" />
        <div className="hero-content relative">
          <div className="ic-container max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs text-primary-foreground/50 mb-6">
              <Link to="/recursos" className="hover:text-primary-foreground transition-colors">
                {lang === "es" ? "Recursos" : "Resources"}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-primary-foreground/70">{article.category[lang]}</span>
            </nav>

            <div className="flex items-center gap-3 text-xs mb-4">
              <span className="font-mono uppercase tracking-widest text-primary/80">{article.category[lang]}</span>
              {article.date && <span className="text-primary-foreground/50">{formatDate(article.date, lang)}</span>}
              <span className="inline-flex items-center gap-1.5 text-primary-foreground/50">
                <Clock className="w-3.5 h-3.5" />
                {article.readingMinutes} {lang === "es" ? "min de lectura" : "min read"}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold text-primary-foreground tracking-tight leading-[1.15]">
              {article.title[lang]}
            </h1>
          </div>
        </div>
      </div>

      <main className="flex-1 py-16 md:py-20">
        <div className="ic-container max-w-3xl">
          <div className="space-y-5 mb-10">
            {article.sources && <p className="text-sm font-mono text-muted-foreground">{lang === "es" ? "Por iCommunity · Equipo editorial y técnico" : "By iCommunity · Editorial and technical team"}</p>}
            {article.intro[lang].map((p, i) => (
              <p key={i} className={i === 0 ? "text-lg text-foreground/90 leading-relaxed" : "text-muted-foreground leading-relaxed"}>
                {p}
              </p>
            ))}
          </div>

          <div className="space-y-10">
            {article.sections[lang].map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold text-foreground mb-4">{section.heading}</h2>
                <div className="space-y-4">
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed">{p}</p>
                  ))}
                </div>
                {section.code && <pre tabIndex={0} aria-label={section.heading} className="mt-5 max-w-full overflow-x-auto rounded-lg border border-border bg-secondary p-4 text-sm text-foreground leading-relaxed"><code>{section.code}</code></pre>}
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((b, i) => (
                      <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                        <span className="font-mono text-primary mt-0.5">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {article.sources && <section className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold mb-4">{lang === "es" ? "Fuentes y documentación" : "Sources and documentation"}</h2>
            <ul className="space-y-3">{article.sources.map((source) => <li key={source.url}><a href={source.url} className="text-primary underline underline-offset-4 break-words">{source.label[lang]}</a></li>)}</ul>
          </section>}
          {article.links && <nav aria-label={lang === "es" ? "Infraestructura relacionada" : "Related infrastructure"} className="mt-8">
            <h2 className="text-xl font-semibold mb-4">{lang === "es" ? "Infraestructura relacionada" : "Related infrastructure"}</h2>
            <ul className="space-y-3">{article.links.map((link) => <li key={link.url}><Link to={link.url} className="text-primary underline underline-offset-4">{link.label[lang]}</Link></li>)}</ul>
          </nav>}

          <div className="ic-card mt-14 flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div className="md:max-w-xl space-y-3">
              <p className="text-foreground/90 leading-relaxed">{article.cta[lang].text}</p>
              {article.product && (
                <a
                  href={article.product.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-medium ic-text-gradient hover:opacity-80 transition-opacity"
                >
                  {lang === "es" ? `Conoce ${article.product.name}` : `Discover ${article.product.name}`}
                  <ArrowRight className="w-4 h-4 text-primary" />
                </a>
              )}
            </div>
            <Button
              onClick={() => setModalOpen(true)}
              className="ic-gradient-cta h-auto whitespace-normal px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 shrink-0"
            >
              {article.cta[lang].button}
            </Button>
          </div>

          <div className="mt-14">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-5">
              {lang === "es" ? "Seguir leyendo" : "Keep reading"}
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {related.map((a) => (
                <article key={a.slug} className="ic-card flex flex-col gap-3">
                  <span className="font-mono uppercase tracking-widest text-xs text-accent-foreground">{a.category[lang]}</span>
                  <h4 className="text-base font-semibold text-foreground leading-snug">
                    <Link to={`/recursos/${a.slug}`} className="hover:text-primary transition-colors">
                      {a.title[lang]}
                    </Link>
                  </h4>
                  <Link
                    to={`/recursos/${a.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium ic-text-gradient hover:opacity-80 transition-opacity mt-auto"
                  >
                    {lang === "es" ? "Leer artículo" : "Read article"}
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenModal={() => setModalOpen(true)} />
      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
};

export default ArticlePage;
