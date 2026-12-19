import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import { useReducedMotion } from "motion/react";
import {
  ArrowUpRightIcon,
  ArrowRightIcon,
  GithubLogoIcon,
  SunIcon,
  MoonIcon,
  ListIcon,
  CheckIcon,
  ShieldCheckIcon,
  BookOpenTextIcon,
  BookmarkSimpleIcon,
  FileTextIcon,
  LockKeyIcon,
  WindowsLogoIcon,
  LinuxLogoIcon,
  AndroidLogoIcon,
  GlobeIcon,
  ArrowDownIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { BackToTop } from "@/components/zenoread/BackToTop";
import { BrandLogo, HOURGLASS_FLIP_DURATION_MS } from "@/components/zenoread/BrandLogo";
import { RsvpDemo } from "@/components/zenoread/rsvp-demo";
import { zenoI18n } from "@/lib/zenoread-i18n";
import { ZenoLogoBase } from "@/components/zenoread/ZenoLogoBase";

const WEB = "https://zenoread.vercel.app/";
const GITHUB = "https://github.com/ReynerCr/zenoread";
const FLIP_COOLDOWN_MS = HOURGLASS_FLIP_DURATION_MS + 200;
const FEATURES = [
  { id: "rsvp", icon: BookOpenTextIcon },
  { id: "progress", icon: BookmarkSimpleIcon },
  {
    id: "files",
    icon: FileTextIcon,
    extra: (
      <div className="file-types">
        <span>.txt</span>
        <span>.pdf</span>
      </div>
    ),
  },
  {
    id: "privacy",
    icon: LockKeyIcon,
    extra: (
      <div className="privacy-detail">
        <ShieldCheckIcon size={14} />
        100% local
      </div>
    ),
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZenoRead | Read faster. Stay focused." },
      {
        name: "description",
        content:
          "Read TXT and PDF files with ZenoRead, a free, open-source RSVP reader. Find your reading rhythm, with your documents kept on your device.",
      },
      { property: "og:title", content: "ZenoRead | Read faster. Stay focused." },
      {
        property: "og:description",
        content:
          "Read one word at a time, without distractions. Try ZenoRead, a free RSVP reader that keeps your documents on your device.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ZenoReadPage,
});

function ZenoReadPage() {
  return (
    <I18nextProvider i18n={zenoI18n}>
      <ZenoReadContent />
    </I18nextProvider>
  );
}

function ZenoReadContent() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === "es" ? "es" : "en";
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [turns, setTurns] = useState(0);
  const flipUntil = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const storedLanguage = localStorage.getItem("zenoread-language");
    const detectedLanguage = storedLanguage ?? navigator.language;
    void i18n.changeLanguage(detectedLanguage.startsWith("es") ? "es" : "en");
    const storedTheme = localStorage.getItem("zenoread-theme");
    setTheme(
      storedTheme === "light" || storedTheme === "dark"
        ? storedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
    );
  }, [i18n]);

  useEffect(() => {
    let maxScroll = 0;
    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };
    measure();
    let frame = 0;
    let sandTop = -1;
    let sandBottom = -1;
    let hourglass: SVGElement | null = null;
    const hourglassTarget = (): SVGElement | null => {
      if (hourglass?.isConnected) return hourglass;
      hourglass = document.querySelector(".sand-fill")?.closest("g.hourglass") ?? null;
      return hourglass;
    };
    const update = () => {
      frame = 0;
      const target = hourglassTarget();
      if (!target) return;
      const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      const top = Math.round((1 - progress) * 100);
      const bottom = 100 - top;
      if (top !== sandTop) {
        sandTop = top;
        target.style.setProperty("--sand-top-fill", `${top}%`);
      }
      if (bottom !== sandBottom) {
        sandBottom = bottom;
        target.style.setProperty("--sand-bottom-fill", `${bottom}%`);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    update();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(lang: "es" | "en") {
    localStorage.setItem("zenoread-language", lang);
    void i18n.changeLanguage(lang);
  }

  function changeTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("zenoread-theme", next);
  }

  const toTop = useCallback(() => {
    if (performance.now() >= flipUntil.current) {
      setTurns((v) => v + 1);
      flipUntil.current = performance.now() + FLIP_COOLDOWN_MS;
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  }, [reducedMotion]);

  const features = t("featureList", { returnObjects: true });
  const navigation = [
    { id: "demo", label: t("demo") },
    { id: "features", label: t("features") },
    { id: "download", label: t("download") },
  ];

  return (
    <TooltipProvider delayDuration={200}>
      <header className="site-header">
        <div className="header-inner">
          <Button variant="ghost" onClick={toTop} className="brand-button" aria-label="ZenoRead">
            <BrandLogo theme={theme} turns={turns} withBackground={false} />
            <span>ZenoRead</span>
          </Button>
          <nav aria-label={t("navLabel")} className="desktop-navigation">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="language-switch" role="group" aria-label="Language / Idioma">
              {(["es", "en"] as const).map((lang) => (
                <Button
                  key={lang}
                  variant="ghost"
                  size="sm"
                  aria-pressed={language === lang}
                  onClick={() => changeLanguage(lang)}
                  className={language === lang ? "language-active" : ""}
                >
                  {lang.toUpperCase()}
                </Button>
              ))}
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={changeTheme}
                  aria-label={`${t("theme")}: ${theme === "dark" ? t("light") : t("dark")}`}
                >
                  {theme === "dark" ? <SunIcon size={19} /> : <MoonIcon size={19} />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{theme === "dark" ? t("light") : t("dark")}</TooltipContent>
            </Tooltip>
            <Button variant="ghost" size="icon" asChild className="header-github">
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubLogoIcon size={21} />
              </a>
            </Button>
            <Button asChild className="header-web">
              <a href={WEB} target="_blank" rel="noopener noreferrer">
                {t("web")}
                <ArrowUpRightIcon />
              </a>
            </Button>
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="mobile-menu" aria-label={t("menu")}>
                  <ListIcon size={23} />
                </Button>
              </SheetTrigger>
              <SheetContent className="mobile-sheet" closeLabel={t("close")}>
                <SheetTitle>ZenoRead</SheetTitle>
                <SheetDescription className="sr-only">{t("menu")}</SheetDescription>
                <nav className="flex flex-col gap-2 mt-8">
                  {navigation.map((item) => (
                    <Button key={item.id} asChild variant="ghost" className="justify-start h-12">
                      <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                        {item.label}
                        <ArrowUpRightIcon />
                      </a>
                    </Button>
                  ))}
                </nav>
                <div className="flex flex-col gap-3 mt-8">
                  <Button asChild>
                    <a href={WEB} target="_blank" rel="noopener noreferrer">
                      {t("web")}
                      <ArrowUpRightIcon />
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                      <GithubLogoIcon />
                      GitHub
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main>
        <section className="hero-section">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-brand">
              <ZenoLogoBase theme={theme} withBackground={false} />
              <span>ZenoRead</span>
            </div>
            <div className="eyebrow hero-eyebrow">
              <span className="small-amber-dot" />
              {t("eyebrow")}
            </div>
            <h1>
              <span className="text-primary">{t("headline")}</span>
              <br />
              {t("headlineRest")}
            </h1>
            <p className="hero-subtitle">{t("subtitle")}</p>
            <div className="hero-ctas">
              <Button size="lg" asChild>
                <a href={WEB} target="_blank" rel="noopener noreferrer">
                  {t("try")}
                  <ArrowUpRightIcon size={19} />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                  <GithubLogoIcon size={19} />
                  {t("github")}
                </a>
              </Button>
            </div>
            <div className="hero-proof">
              <span>
                <ShieldCheckIcon />
                {t("local")}
              </span>
              <span>
                <GithubLogoIcon />
                {t("open")}
              </span>
              <span>
                <CheckIcon />
                {t("free")}
              </span>
            </div>
          </div>
          <a href="#demo" className="hero-scroll" aria-label={t("demo")}>
            <ArrowDownIcon size={17} />
          </a>
          <span className="hero-side-label" aria-hidden="true">
            RSVP · RAPID SERIAL VISUAL PRESENTATION
          </span>
        </section>
        <section id="demo" className="demo-section section-shell">
          <div className="section-heading">
            <span className="eyebrow">{t("demoLabel")}</span>
            <h2>{t("demoTitle")}</h2>
            <p>{t("demoSubtitle")}</p>
          </div>
          <RsvpDemo />
          <p className="reader-footnote">
            <span className="text-primary">+</span> {t("focal")}
            <span className="sm:hidden block mt-2">{t("fixed")}</span>
          </p>
        </section>
        <section id="features" className="feature-section section-shell">
          <div className="section-heading feature-heading">
            <span className="eyebrow">{t("featureLabel")}</span>
            <h2>
              {t("featureTitle")}
              <br />
              <span className="text-muted-foreground">{t("featureTitleRest")}</span>
            </h2>
            <p>{t("featureSubtitle")}</p>
          </div>
          <div className="feature-grid">
            {FEATURES.map((meta, i) => {
              const { id, icon: Icon } = meta;
              const extra = "extra" in meta ? meta.extra : null;
              const feature = features[id];
              return (
                <div key={id} className="feature-card">
                  <div className="feature-card-top">
                    <span className="feature-icon">
                      <Icon size={24} weight="duotone" />
                    </span>
                    <span className="feature-number">0{i + 1}</span>
                  </div>
                  <h3>{feature.name}</h3>
                  <p>{feature.text}</p>
                  {extra}
                </div>
              );
            })}
          </div>
        </section>
        <section id="download" className="download-section">
          <div className="section-shell download-inner">
            <ZenoLogoBase theme={theme} className="download-logo" />
            <span className="eyebrow">{t("downloadLabel")}</span>
            <h2>{t("downloadTitle")}</h2>
            <p className="download-subtitle">{t("downloadSubtitle")}</p>
            <Button asChild size="lg">
              <a href={WEB} target="_blank" rel="noopener noreferrer">
                {t("try")}
                <ArrowUpRightIcon />
              </a>
            </Button>
            <span className="browser-note">
              <GlobeIcon size={14} />
              {t("browser")}
            </span>
            <div className="platforms">
              {[
                { name: "Windows", icon: WindowsLogoIcon },
                { name: "Linux", icon: LinuxLogoIcon },
                { name: "Android", icon: AndroidLogoIcon },
              ].map(({ name, icon: Icon }) => (
                <Tooltip key={name}>
                  <TooltipTrigger asChild>
                    <span tabIndex={0} className="platform-badge">
                      <Icon size={21} />
                      {name}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-72">{t("platformNote")}</TooltipContent>
                </Tooltip>
              ))}
            </div>
            <p className="platform-note">{t("platformNote")}</p>
            <Button variant="link" asChild>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                <GithubLogoIcon />
                {t("source")}
                <ArrowRightIcon />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <a
            href="#"
            className="footer-brand"
            onClick={(e) => {
              e.preventDefault();
              toTop();
            }}
          >
            <ZenoLogoBase theme={theme} withBackground={false} />
            <span>ZenoRead</span>
          </a>
          <p>
            ZenoRead, {t("project")}{" "}
            <a href="https://github.com/ReynerCr" target="_blank" rel="noopener noreferrer">
              ReynerCr
              <ArrowUpRightIcon size={12} />
            </a>
          </p>
          <span className="footer-note">{t("made")}</span>
          <Button variant="ghost" size="icon" asChild>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubLogoIcon size={21} />
            </a>
          </Button>
        </div>
      </footer>
      <BackToTop reducedMotion={reducedMotion} onTop={toTop} />
    </TooltipProvider>
  );
}
