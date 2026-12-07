import { useState, type ReactNode } from "react";

type Language = "ar" | "en";

const publicImage = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`;

const copy = {
  ar: {
    nav: ["الرئيسية", "تشكيلتنا", "خدماتنا", "تواصل معنا"],
    heroEyebrow: "خياطة نسائية في أم صلال علي",
    heroTitle: "أناقة تُفصّل خصيصاً لكِ",
    heroBody:
      "من العبايات والجلابيات إلى الزي المدرسي والمهني، نقدم تصاميم متقنة بخبرة ولمسة شخصية تناسب كل مناسبة.",
    browse: "اكتشفي التشكيلة",
    whatsapp: "تواصلي عبر واتساب",
    call: "اتصلي الآن",
    since: "خياطة وتجارة نسائية",
    quality: "تفصيل متقن",
    styles: "تشكيلة متنوعة",
    service: "خدمة شخصية",
    collectionEyebrow: "تشكيلتنا",
    collectionTitle: "مصممة لكل لحظة",
    collectionBody: "اكتشفي مجموعتنا المختارة من الأزياء والتفصيل النسائي.",
    inquire: "استفسري عن هذا التصميم",
    servicesEyebrow: "لماذا الصالحة؟",
    servicesTitle: "نهتم بأدق التفاصيل",
    serviceCards: [
      ["تفصيل حسب الطلب", "مقاسات دقيقة وتشطيبات راقية لتصميم يليق بكِ."],
      ["تشكيلة لكل المناسبات", "أزياء يومية، مناسبات، مدارس وزي موحد للشركات."],
      ["خدمة قريبة منكِ", "زورينا في أم صلال علي أو تواصلي معنا مباشرة."],
    ],
    visitEyebrow: "زورينا",
    visitTitle: "نرحب بكِ في متجرنا",
    visitBody: "أم صلال علي، قطر",
    directions: "افتحي الموقع على الخريطة",
    contact: "تواصلي معنا",
    email: "البريد الإلكتروني",
    phone: "واتساب وموبايل",
    footer: "الصالحة للتجارة والخياطة",
    rights: "جميع الحقوق محفوظة",
    language: "English",
    close: "إغلاق القائمة",
    open: "فتح القائمة",
  },
  en: {
    nav: ["Home", "Collection", "Services", "Contact"],
    heroEyebrow: "Ladies tailoring in Umm Salal Ali",
    heroTitle: "Elegance, tailored just for you",
    heroBody:
      "From abayas and jalabiyas to school and professional uniforms, discover carefully crafted pieces with a personal touch for every occasion.",
    browse: "Explore the collection",
    whatsapp: "Chat on WhatsApp",
    call: "Call now",
    since: "Ladies tailoring & trading",
    quality: "Fine tailoring",
    styles: "Diverse styles",
    service: "Personal service",
    collectionEyebrow: "Our collection",
    collectionTitle: "Designed for every moment",
    collectionBody: "Explore our curated selection of ladieswear and custom tailoring.",
    inquire: "Ask about this design",
    servicesEyebrow: "Why Al Salha?",
    servicesTitle: "Care in every detail",
    serviceCards: [
      ["Made to measure", "Precise sizing and refined finishes, made to suit you."],
      ["Styles for every occasion", "Everyday wear, occasions, school and company uniforms."],
      ["Close to you", "Visit us in Umm Salal Ali or contact us directly."],
    ],
    visitEyebrow: "Visit us",
    visitTitle: "You are always welcome",
    visitBody: "Umm Salal Ali, Qatar",
    directions: "Open in Google Maps",
    contact: "Get in touch",
    email: "Email",
    phone: "WhatsApp & mobile",
    footer: "Al Salha Trading & Tailoring",
    rights: "All rights reserved",
    language: "العربية",
    close: "Close menu",
    open: "Open menu",
  },
};

const products = [
  { ar: "عباية معطف طويلة", en: "Long Coat Abaya", image: publicImage("long-coat-abaya.png") },
  {
    ar: "بدلة نسائية باكستانية",
    en: "Pakistani Ladies’ Suit",
    image: publicImage("pakistani-suit.png"),
  },
  {
    ar: "عباية بياقة معطف",
    en: "Coat Collar Abaya",
    image: publicImage("coat-collar-abaya.png"),
  },
  { ar: "فستان", en: "Fustan", image: publicImage("fustan.png") },
  { ar: "زي مدرسي للبنات", en: "School Girls’ Uniform", image: publicImage("school-uniform.png") },
  { ar: "زي الخادمة", en: "Zee Al Khaddama", image: publicImage("staff-uniform.png") },
  { ar: "مصلّاة", en: "Prayer Garment", image: publicImage("prayer-garment.png") },
  { ar: "جلابية", en: "Jalabiya", image: publicImage("jalabiya.png") },
  {
    ar: "زي موحد للشركات النسائية",
    en: "Ladies’ Company Uniform",
    image: publicImage("staff-uniform.png"),
  },
];

const navLinks = ["home", "collection", "services", "contact"];
const whatsappNumber = "97472232270";
const mapUrl = "https://www.google.com/maps?q=25.4750391,51.394885&z=17&hl=en";

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    ),
    whatsapp: (
      <path
        fill="currentColor"
        stroke="none"
        d="M12.04 2a9.84 9.84 0 0 0-8.52 14.75L2 22l5.39-1.41A9.86 9.86 0 1 0 12.04 2Zm0 17.98a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.2.84.85-3.12-.2-.32a8.12 8.12 0 1 1 6.98 3.91Zm4.45-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.12-.16.25-.63.79-.77.95-.14.17-.28.19-.52.07-.24-.12-1.03-.38-1.96-1.21a7.4 7.4 0 0 1-1.35-1.68c-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.17.04-.31-.02-.43-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.46c-.16 0-.42.06-.65.3-.22.25-.85.84-.85 2.04s.87 2.36.99 2.52c.12.16 1.72 2.63 4.17 3.69.58.25 1.04.4 1.39.51.59.19 1.12.16 1.54.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"
      />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    ruler: (
      <>
        <path d="m14.5 4.5 5 5-10 10-5-5 10-10Z" />
        <path d="m12 7 2 2m-5 1 2 2m-5 1 2 2" />
      </>
    ),
    sparkle: (
      <>
        <path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z" />
        <path d="m18 14 .7 2.3L21 17l-2.3.7L18 20l-.7-2.3L15 17l2.3-.7L18 14Z" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>("ar");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const isArabic = lang === "ar";
  const message = encodeURIComponent(
    isArabic
      ? "مرحباً، أود الاستفسار عن منتجاتكم."
      : "Hello, I would like to inquire about your products.",
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className={isArabic ? "font-arabic" : "font-english"}>
      <div className="bg-ink px-5 py-2 text-center text-[11px] tracking-[.16em] text-cream/75 sm:text-xs">
        <span>CR 204807</span>
        <span className="mx-3 text-gold">•</span>
        <span>{isArabic ? "أم صلال علي، قطر" : "Umm Salal Ali, Qatar"}</span>
      </div>
      <header className="sticky top-0 z-50 border-b border-ink/8 bg-cream/92 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label={t.footer}>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-lg font-semibold text-forest">
              ص
            </span>
            <span className="leading-tight">
              <strong className="block text-lg font-semibold text-ink">
                {isArabic ? "الصالحة" : "Al Salha"}
              </strong>
              <span className="text-[10px] uppercase tracking-[.15em] text-ink/55">
                {isArabic ? "للتجارة والخياطة" : "Trading & Tailoring"}
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navLinks.map((link, index) => (
              <a
                key={link}
                href={`#${link}`}
                className="nav-link text-sm text-ink/70 hover:text-forest"
              >
                {t.nav[index]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(isArabic ? "en" : "ar")}
              className="rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink transition hover:border-forest hover:text-forest"
            >
              {t.language}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
              aria-label={menuOpen ? t.close : t.open}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-ink/8 bg-cream px-5 py-5 lg:hidden">
            {navLinks.map((link, index) => (
              <a
                key={link}
                href={`#${link}`}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-ink/8 py-3 text-base text-ink"
              >
                {t.nav[index]}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-cream">
          <div className="decorative-ring -start-52 -top-56" />
          <div className="mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:py-20">
            <div className="relative z-10 max-w-xl">
              <p className="eyebrow">{t.heroEyebrow}</p>
              <h1 className="mt-5 text-5xl font-semibold leading-[1.18] text-ink sm:text-6xl lg:text-7xl">
                {t.heroTitle}
              </h1>
              <p className="mt-7 max-w-lg text-base leading-8 text-ink/65 sm:text-lg">
                {t.heroBody}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#collection" className="button-primary">
                  {t.browse}
                  <Icon name="arrow" size={18} />
                </a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-secondary">
                  <Icon name="whatsapp" size={18} />
                  {t.whatsapp}
                </a>
                <a href={`tel:+${whatsappNumber}`} className="button-secondary">
                  <Icon name="phone" size={17} />
                  {t.call}
                </a>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-3 border-t border-ink/10 pt-7 text-sm text-ink/65">
                {[t.quality, t.styles, t.service].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-2xl">
              <div className="absolute -inset-3 translate-x-5 translate-y-5 rounded-[2.5rem] border border-gold/35" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] bg-stone">
                <img
                  src={publicImage("storefront-hero.png")}
                  alt={
                    isArabic
                      ? "واجهة متجر الصالحة للتجارة والخياطة"
                      : "Al Salha Trading and Tailoring storefront"
                  }
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-7 text-white sm:p-9">
                  <p className="text-xs uppercase tracking-[.22em] text-white/70">{t.since}</p>
                  <p className="mt-2 text-2xl font-medium">
                    {isArabic ? "تصاميم تجمع الأصالة والأناقة" : "Tradition, styled with elegance"}
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -start-5 grid h-24 w-24 place-items-center rounded-full bg-gold text-center text-xs font-bold leading-5 text-ink shadow-xl sm:h-28 sm:w-28">
                {isArabic ? (
                  <>
                    تفصيل
                    <br />
                    حسب الطلب
                  </>
                ) : (
                  <>
                    CUSTOM
                    <br />
                    TAILORING
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="collection" className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">{t.collectionEyebrow}</p>
                <h2 className="section-title">{t.collectionTitle}</h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-ink/55 sm:text-base">
                {t.collectionBody}
              </p>
            </div>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => {
                const productName = product[lang];
                const productMessage = encodeURIComponent(
                  isArabic
                    ? `مرحباً، أود الاستفسار عن ${productName}.`
                    : `Hello, I would like to inquire about the ${productName}.`,
                );
                return (
                  <article key={`${product.en}-${index}`} className="product-card group">
                    <div className="aspect-[4/5] overflow-hidden bg-stone">
                      <img
                        src={product.image}
                        alt={productName}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 p-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-[.18em] text-gold-dark">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold text-ink">{productName}</h3>
                      </div>
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${productMessage}`}
                        target="_blank"
                        rel="noreferrer"
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-forest hover:bg-forest hover:text-white"
                        aria-label={`${t.inquire}: ${productName}`}
                      >
                        <Icon name="arrow" size={18} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="services"
          className="relative overflow-hidden bg-forest py-24 text-white sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <p className="eyebrow text-gold">{t.servicesEyebrow}</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">{t.servicesTitle}</h2>
            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/15 lg:grid-cols-3">
              {t.serviceCards.map((card, index) => (
                <article key={card[0]} className="bg-forest-light p-8 sm:p-10">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ink">
                    <Icon name={["ruler", "sparkle", "heart"][index]} />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold">{card[0]}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{card[1]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-sand py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
            <div className="relative min-h-[540px] overflow-hidden rounded-[2rem]">
              <img
                src={publicImage("storefront.png")}
                alt={isArabic ? "متجر الصالحة في أم صلال علي" : "Al Salha store in Umm Salal Ali"}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
              <div className="absolute bottom-0 p-8 text-white sm:p-10">
                <p className="text-sm text-gold">{t.visitEyebrow}</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.visitTitle}</h2>
                <p className="mt-3 flex items-center gap-2 text-white/75">
                  <Icon name="pin" />
                  {t.visitBody}
                </p>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm font-semibold"
                >
                  {t.directions}
                  <Icon name="arrow" size={17} />
                </a>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <p className="eyebrow">{t.contact}</p>
              <h2 className="section-title">
                {isArabic ? "يسعدنا تواصلكِ معنا" : "We would love to hear from you"}
              </h2>
              <p className="mt-5 max-w-md text-base leading-8 text-ink/60">
                {isArabic
                  ? "للاستفسار عن التصاميم، المقاسات أو طلبات التفصيل، تواصلي معنا وسنكون سعداء بخدمتكِ."
                  : "For questions about designs, sizing, or custom orders, get in touch and our team will be happy to help."}
              </p>
              <div className="mt-9 space-y-4">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="contact-row">
                  <span className="contact-icon">
                    <Icon name="phone" />
                  </span>
                  <span>
                    <small>{t.phone}</small>
                    <strong dir="ltr">+974 7223 2270</strong>
                  </span>
                </a>
                <a href="mailto:salhatrading2024@gmail.com" className="contact-row">
                  <span className="contact-icon">
                    <Icon name="mail" />
                  </span>
                  <span>
                    <small>{t.email}</small>
                    <strong>salhatrading2024@gmail.com</strong>
                  </span>
                </a>
                <a href={mapUrl} target="_blank" rel="noreferrer" className="contact-row">
                  <span className="contact-icon">
                    <Icon name="pin" />
                  </span>
                  <span>
                    <small>{t.visitEyebrow}</small>
                    <strong>{t.visitBody}</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 py-10 text-cream/65">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center text-xs sm:flex-row sm:text-start">
          <div>
            <p className="text-base font-semibold text-white">{t.footer}</p>
            <p className="mt-1">
              CR 204807 · © {new Date().getFullYear()} {t.rights}
            </p>
          </div>
          <p dir="ltr">
            Made by{" "}
            <a
              href="https://www.xenosysweb.com/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-gold hover:text-white"
            >
              @Xenosys Qatar
            </a>
            {" · "}
            <a href="tel:+97470643918" className="hover:text-white">
              +974 7064 3918
            </a>
          </p>
        </div>
      </footer>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:-translate-y-1"
        aria-label={t.whatsapp}
      >
        <Icon name="whatsapp" size={28} />
      </a>
    </div>
  );
}
