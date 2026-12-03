import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, MapPin, Menu, Volume2, VolumeX, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TractoBadge, TractoEmblem } from "@/components/TractoLogo";
import { tractoAudio } from "@/lib/tractoAudio";
import videoAsset from "@/assets/tracto_video.mp4.asset.json";
import videoPoster from "@/assets/tracto_video_poster.jpg.asset.json";
import {
  BRANDS,
  FACILITY_PHOTOS,
  GALLERY,
  PRODUCTS,
  QUALITY_METRICS,
  QUALITY_STEPS,
  SERVICES,
  type ProductCategory,
} from "@/data/tractoData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tracto Diesel San Sebastián | Especialistas en Transporte Pesado" },
      {
        name: "description",
        content:
          "Mantenimiento integral, diagnóstico computarizado y refacciones para transporte pesado en Calpulalpan, Tlaxcala.",
      },
      { property: "og:title", content: "Tracto Diesel San Sebastián" },
      {
        property: "og:description",
        content:
          "Mantenimiento integral, diagnóstico computarizado y refacciones para transporte pesado en Calpulalpan, Tlaxcala.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#instalaciones", label: "Instalaciones" },
  { href: "#video", label: "Video" },
  { href: "#servicios", label: "Servicios" },
  { href: "#productos", label: "Refacciones" },
  { href: "#calidad", label: "Calidad" },
  { href: "#galeria", label: "Taller" },
];

const FILTER_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: "todos", label: "Todos (7)" },
  { id: "frenos", label: "Frenos ABS" },
  { id: "soportes", label: "Soportes de Motor" },
  { id: "motor", label: "Turbo y Enfriamiento" },
];

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProductCategory>("todos");
  const [audioEnabled, setAudioEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const filteredProducts =
    activeFilter === "todos"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  const handleToggleAudio = () => {
    setAudioEnabled(tractoAudio.toggle());
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    window.addEventListener("scroll", tractoAudio.handleScroll, { passive: true });

    const ctx = gsap.context(() => {
      gsap.to("#scroll-progress", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });

      gsap.from(".hero-stagger", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
      });

      gsap.from("#hero-logo-parallax", {
        scale: 0.88,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
      });

      gsap.from("#wrench-left", {
        rotation: -18,
        transformOrigin: "center center",
        duration: 1.2,
        ease: "back.out(1.7)",
      });

      gsap.from("#wrench-right", {
        rotation: 18,
        transformOrigin: "center center",
        duration: 1.2,
        ease: "back.out(1.7)",
      });

      gsap.to("#hero-logo-parallax", {
        y: 90,
        rotation: 4,
        scale: 0.94,
        ease: "none",
        scrollTrigger: {
          trigger: "#inicio",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.fromTo(
        ".marquee-scroll",
        { x: -35 },
        {
          x: 35,
          ease: "none",
          scrollTrigger: {
            trigger: ".marquee-scroll",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );

      [
        ".reveal-facility-header",
        ".reveal-video-header",
        ".reveal-header",
        ".reveal-products-header",
        ".reveal-gallery-header",
      ].forEach((selector) => {
        gsap.from(selector, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: selector, start: "top 85%" },
        });
      });

      gsap.from(".facility-card", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: ".facility-grid", start: "top 84%" },
      });

      gsap.from(".video-showcase-box", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: ".video-showcase-box", start: "top 82%" },
      });

      gsap.from(".service-card", {
        y: 45,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 82%" },
      });

      gsap.from(".product-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: ".products-grid", start: "top 84%" },
      });

      gsap.from(".reveal-quality-left", {
        x: -35,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: "#calidad", start: "top 80%" },
      });

      gsap.from(".quality-step", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: ".quality-steps-grid", start: "top 82%" },
      });

      document.querySelectorAll<HTMLElement>(".quality-bar").forEach((bar) => {
        const targetWidth = bar.dataset["width"] ?? "100%";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: targetWidth,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: { trigger: "#calidad", start: "top 78%" },
          },
        );
      });

      gsap.from(".gallery-item", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: ".gallery-grid", start: "top 82%" },
      });

      gsap.from(".reveal-banner", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: { trigger: "#ubicacion", start: "top 85%" },
      });

      document.querySelectorAll<HTMLElement>(".counter").forEach((counter) => {
        const target = Number(counter.dataset["target"] ?? "0");
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: counter, start: "top 90%", once: true },
          onUpdate: () => {
            counter.textContent = Math.floor(obj.val).toLocaleString("es-MX");
          },
        });
      });
    }, rootRef);

    const onHover = () => tractoAudio.playHover();
    const onDown = () => tractoAudio.playDrop(740, 260, 0.13);
    const triggers = rootRef.current?.querySelectorAll(
      "a, button, .service-card, .product-card, .facility-card, .gallery-item, .sound-trigger",
    );
    triggers?.forEach((el) => {
      el.addEventListener("mouseenter", onHover);
      el.addEventListener("pointerdown", onDown);
    });

    return () => {
      window.removeEventListener("scroll", tractoAudio.handleScroll);
      triggers?.forEach((el) => {
        el.removeEventListener("mouseenter", onHover);
        el.removeEventListener("pointerdown", onDown);
      });
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-background text-foreground antialiased selection:bg-brand-red selection:text-primary-foreground">
      <div id="scroll-progress" />
      <header className="fixed top-0 left-0 w-full z-50 glass-header border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <a href="#inicio" className="flex items-center gap-3">
              <TractoBadge />
              <div className="leading-tight">
                <span className="font-display font-bold text-lg tracking-wider text-foreground block">
                  TRACTO DIESEL <span className="text-brand-red">SAN SEBASTIÁN</span>
                </span>
                <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase block">
                  Calpulalpan, Tlax.
                </span>
              </div>
            </a>

            <nav className="hidden md:flex items-center space-x-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleToggleAudio}
                title="Activar efectos de sonido mecánicos"
                className="inline-flex items-center gap-2 border border-border hover:border-brand-red bg-muted text-foreground font-display text-[11px] uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-300 cursor-pointer"
              >
                {audioEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-brand-blue" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-brand-red" />
                )}
                <span>{audioEnabled ? "Sonido: On" : "Sonido: Off"}</span>
              </button>
            </nav>

            <div className="md:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleAudio}
                aria-label={audioEnabled ? "Desactivar sonido" : "Activar sonido"}
                className="border border-border bg-muted text-foreground px-3 py-2 rounded-full text-xs flex items-center gap-1.5 cursor-pointer"
              >
                {audioEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-brand-blue" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-brand-red" />
                )}
                <span className="font-display text-[10px] uppercase">{audioEnabled ? "On" : "Off"}</span>
              </button>
              <button
                type="button"
                aria-label="Abrir menú"
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="text-foreground p-2"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-b border-border px-6 pt-2 pb-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#ubicacion"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-foreground"
            >
              Ubicación
            </a>
          </div>
        )}
      </header>

      <main>
        <section id="inicio" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-7">
                <p className="hero-stagger inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                  Ingeniería Diésel Pesada • Calpulalpan, Tlax.
                </p>
                <h1 className="hero-stagger font-display font-bold text-4xl sm:text-6xl lg:text-[4.2rem] uppercase leading-[1.06] tracking-tight text-foreground">
                  Potencia y <br />
                  <span className="text-brand-blue">precisión mecánica</span> <br />
                  para tu flotilla.
                </h1>
                <p className="hero-stagger text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
                  Mantenimiento integral, diagnóstico computarizado y suministro de refacciones de
                  equipo pesado. Mantenemos tus tractocamiones trabajando al máximo rendimiento.
                </p>
                <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#instalaciones"
                    className="sound-trigger bg-brand-red hover:opacity-90 text-primary-foreground font-display font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 shadow-sm"
                  >
                    Ver Instalaciones
                  </a>
                  <a
                    href="#servicios"
                    className="sound-trigger border border-border hover:border-foreground text-foreground font-display font-semibold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300"
                  >
                    Explorar Especialidades
                  </a>
                </div>
                <div className="hero-stagger grid grid-cols-3 gap-6 pt-8 border-t border-border max-w-lg">
                  <div>
                    <div className="font-display font-bold text-2xl sm:text-3xl">
                      <span className="counter" data-target="15">0</span>+
                    </div>
                    <div className="text-[11px] text-muted-foreground uppercase tracking-wider mt-1">
                      Años de Experiencia
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl sm:text-3xl">
                      <span className="counter" data-target="1200">0</span>+
                    </div>
                    <div className="text-[11px] text-muted-foreground uppercase tracking-wider mt-1">
                      Unidades Atendidas
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl sm:text-3xl text-brand-red">24/7</div>
                    <div className="text-[11px] text-muted-foreground uppercase tracking-wider mt-1">
                      Soporte en Ruta
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <TractoEmblem />
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 border-y border-border bg-muted overflow-hidden">
          <div className="marquee-scroll max-w-6xl mx-auto px-6 flex flex-wrap justify-between items-center gap-6 opacity-75 hover:opacity-100 transition-opacity">
            {BRANDS.map((brand) => (
              <span key={brand} className="font-display font-bold text-xl tracking-widest text-muted-foreground">
                {brand}
              </span>
            ))}
          </div>
        </section>

        <section id="instalaciones" className="py-24 bg-background border-b border-border">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12 reveal-facility-header">
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-foreground">
                Conoce Tracto Diesel San Sebastián
              </h2>
              <p className="text-muted-foreground text-sm max-w-2xl mt-3 leading-relaxed">
                Instalaciones en Calpulalpan: bahías de servicio, tracto lavado ecológico,
                refaccionaria, restaurante Jade, regaderas y acceso carretero.
              </p>
            </div>

            <div className="facility-grid grid grid-cols-1 md:grid-cols-2 gap-6">
              {FACILITY_PHOTOS.map((item) => (
                <article
                  key={item.num}
                  className="facility-card bg-muted border border-border hover:border-brand-blue/50 rounded-2xl overflow-hidden flex flex-col transition-colors duration-300"
                >
                  <div className="aspect-video w-full overflow-hidden bg-muted">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span
                      className={`font-display font-bold text-lg ${
                        item.accent === "red" ? "text-brand-red" : "text-brand-blue"
                      }`}
                    >
                      {item.num}
                    </span>
                    <h3 className="font-display font-bold text-base uppercase text-foreground mt-1 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="video" className="py-24 bg-background border-b border-border">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10 reveal-video-header flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-foreground">
                  Nuestro <span className="text-brand-red">taller</span> en video
                </h2>
                <p className="text-muted-foreground text-sm max-w-2xl mt-3 leading-relaxed">
                  Recorrido de un minuto por las instalaciones de Tracto Diesel San Sebastián en
                  Calpulalpan: bahías de servicio, lavado ecológico y refaccionaria.
                </p>
              </div>
              <span className="text-[11px] uppercase tracking-widest text-muted-foreground shrink-0">
                Duración 1:06
              </span>
            </div>

            <div className="video-showcase-box rounded-2xl overflow-hidden border border-border bg-muted shadow-sm">
              <video
                className="w-full aspect-video object-cover bg-black"
                src={videoAsset.url}
                poster={videoPoster.url}
                controls
                playsInline
                preload="metadata"
              >
                Tu navegador no puede reproducir el video.
              </video>
            </div>
          </div>
        </section>

        <section id="servicios" className="py-24 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-14 reveal-header">
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-foreground">
                Especialidades Técnicas
              </h2>
              <p className="text-muted-foreground text-sm max-w-2xl mt-3 leading-relaxed">
                Soluciones integrales diseñadas para maximizar la disponibilidad operativa de cada
                unidad en carretera.
              </p>
            </div>

            <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="service-card bg-card border border-border hover:border-brand-blue/50 p-6 rounded-2xl flex flex-col justify-between shadow-sm transition-colors duration-300"
                >
                  <div>
                    <div className="h-40 w-full rounded-xl overflow-hidden mb-5 bg-muted">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[10px] font-display uppercase tracking-widest text-muted-foreground">
                      {service.tag}
                    </span>
                    <h3 className="font-display font-bold text-lg uppercase mt-1 mb-2 text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1.5 pt-4 border-t border-border">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-red shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="productos" className="py-24 border-t border-border bg-muted">
          <div className="max-w-6xl mx-auto px-6">
            <div className="reveal-products-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-foreground">
                Productos y Refacciones
              </h2>
              <div className="flex flex-wrap gap-2">
                {FILTER_OPTIONS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`font-display text-xs uppercase tracking-widest px-5 py-2.5 rounded-full transition-colors cursor-pointer ${
                      activeFilter === filter.id
                        ? "bg-brand-red text-primary-foreground"
                        : "bg-card border border-border text-foreground hover:border-foreground"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="products-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.title}
                  className="product-card bg-card border border-border hover:border-brand-red/60 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-sm"
                >
                  <div>
                    <div className="h-44 overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="part-img-enhanced w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[10px] uppercase tracking-widest text-brand-red font-semibold">
                        {product.eyebrow}
                      </span>
                      <h3 className="font-display font-bold text-base uppercase text-foreground mt-1 mb-2">
                        {product.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-border flex items-center justify-between text-[11px] bg-muted/60">
                    <span className="text-brand-blue font-medium">Disponible</span>
                    <span className="font-display uppercase tracking-wider text-muted-foreground">
                      {product.badge}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="calidad" className="py-24 border-t border-border bg-background">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 reveal-quality-left">
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-foreground leading-tight">
                Calidad de Mantenimiento sin Margen de Error
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Cada unidad que ingresa a nuestras bahías pasa por un protocolo estricto de
                verificación técnica, asegurando que regrese a carretera con confiabilidad total y
                garantía por escrito.
              </p>
              <div className="space-y-5 pt-2">
                {QUALITY_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between text-xs font-display uppercase tracking-wider mb-2">
                      <span className="text-foreground">{metric.label}</span>
                      <span className="text-brand-red font-bold">{metric.value}</span>
                    </div>
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="quality-bar h-full bg-brand-blue rounded-full"
                        data-width={metric.width}
                        style={{ width: "0%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 quality-steps-grid">
              {QUALITY_STEPS.map((step) => (
                <div key={step.num} className="quality-step bg-muted border border-border p-6 rounded-2xl">
                  <span className="font-display font-bold text-2xl text-brand-red block mb-2">
                    {step.num}
                  </span>
                  <h3 className="font-display font-bold text-sm uppercase text-foreground mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="galeria" className="py-24 border-t border-border bg-muted">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12 reveal-gallery-header">
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-foreground">
                Instalaciones y Trabajo en Taller
              </h2>
            </div>
            <div className="gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY.map((item) => (
                <figure
                  key={item.title}
                  className="gallery-item bg-card rounded-2xl overflow-hidden border border-border shadow-sm"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <figcaption className="p-4">
                    <span className="text-[10px] font-display uppercase tracking-widest text-brand-red">
                      {item.tag}
                    </span>
                    <p className="font-display text-base uppercase tracking-wider text-foreground">
                      {item.title}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="ubicacion" className="py-24 border-t border-border bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <div className="reveal-banner bg-muted border border-border rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div className="space-y-3 max-w-xl">
                <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-foreground">
                  Tracto Diesel San Sebastián
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Ubicados en un punto clave del corredor logístico del altiplano central para
                  brindar soporte inmediato al transporte de carga nacional.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:w-auto">
                <div className="bg-card border border-border p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-brand-red mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="font-display text-xs uppercase tracking-widest font-bold text-foreground">
                      Sede Principal
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Calpulalpan, Tlaxcala • Km 62.5 (junto a gasolinera, antes del Hospital General)
                  </p>
                </div>
                <div className="bg-card border border-border p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-brand-blue mb-2">
                    <Clock className="w-4 h-4" />
                    <span className="font-display text-xs uppercase tracking-widest font-bold text-foreground">
                      Operación
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Lun - Sáb: 8:00 AM - 6:00 PM | Rescate 24/7
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10 bg-muted text-xs text-muted-foreground">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; 2026 Tracto Diesel San Sebastián. Calpulalpan, Tlax.</span>
          <div className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-foreground transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
