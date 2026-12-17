import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Car, ChevronDown, Clock3, Gift, Lock,
  Mail, ShieldCheck, Sparkles, Trophy, UtensilsCrossed, Users,
} from "lucide-react";

const AFFILIATE =
  "https://afflat3d3.com/trk/lnk/7F7B1077-1474-4532-857F-37462E310115/?o=33718&c=918273&a=377969&k=6B30A52646682665CD70C9925D8EB6A5&l=40024&s1=ubergiftcard.us";

const tiers = [
  { value: "$1,000", label: "Grand Prize", detail: "One top prize", featured: true },
  { value: "$500", label: "Second Prize", detail: "Rides + Eats", featured: false },
  { value: "$250", label: "Third Prize", detail: "Weekly draw", featured: false },
  { value: "$100", label: "Bonus Prize", detail: "More chances", featured: false },
];

const prizes = [
  {
    title: "Uber Gift Card",
    copy: "A flexible uber gift card for rides across town, airport trips, nights out, and everyday travel.",
    tag: "Rides first",
    icon: Car,
  },
  {
    title: "Uber Eats Gift Card",
    copy: "An uber eats gift card for restaurant delivery, groceries, late-night favourites, and family dinners.",
    tag: "Food delivery",
    icon: UtensilsCrossed,
  },
  {
    title: "Gift Certificate for Uber",
    copy: "A gift certificate for uber that makes a simple, useful present for commuters, students, and new drivers.",
    tag: "Easy to gift",
    icon: Gift,
  },
  {
    title: "Uber Gift Certificate",
    copy: "An uber gift certificate that can go toward rides or Uber Eats, depending on what the winner needs most.",
    tag: "Rides + Eats",
    icon: Sparkles,
  },
];

const faqs = [
  {
    q: "Is it free to enter?",
    a: "Yes. Entry is free. No purchase is necessary to enter or to win. Follow the entry steps after selecting Claim Your Entry.",
  },
  {
    q: "How do I redeem an Uber gift card?",
    a: "Winners receive redemption instructions with their prize. The card can be applied to eligible rides or Uber Eats orders, subject to the prize terms shown during entry.",
  },
  {
    q: "When are winners picked?",
    a: "Winners are announced weekly during the promotional period. Check the entry confirmation and official winner notices for the current draw schedule.",
  },
  {
    q: "Is this affiliated with Uber?",
    a: "No. This is an independent promotional portal. It is not affiliated with or endorsed by Uber Technologies, Inc.",
  },
];

function pad(n: number) { return String(Math.max(0, n)).padStart(2, "0"); }

export default function App() {
  const [email, setEmail] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const target = useMemo(
    () => Date.now() + (2 * 24 * 60 * 60 + 11 * 60 * 60 + 24 * 60 + 18) * 1000,
    []
  );
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const siteUrl = "https://ubergiftcard.us/";
    const pageTitle = "Win an Uber Gift Card worth up to $1,000 | UberGiftCard.us";
    const ogTitle = "Win an Uber Gift Card worth up to $1,000";
    const description =
      "Enter to win an Uber Gift Card worth up to $1,000. Free promotional contest for Uber gift cards, Uber Eats gift cards & gift certificates for Uber. Enter now at ubergiftcard.us";
    const keywords =
      "uber card gift, gift certificate uber, gift certificate for uber, uber gift certificate, uber eats gift card, uber gift card, win uber gift card";
    const ogImage = "https://ubergiftcard.us/images/gift_voucher-13.png";
    const favicon = "images/images-logo.png";

    document.title = pageTitle;

    const setMetaByName = (name: string, content: string) => {
      const el = document.querySelector(`meta[name="${name}"]`) || document.createElement("meta");
      el.setAttribute("name", name);
      el.setAttribute("content", content);
      if (!el.isConnected) document.head.appendChild(el);
    };
    const setMetaByProperty = (property: string, content: string) => {
      const el = document.querySelector(`meta[property="${property}"]`) || document.createElement("meta");
      el.setAttribute("property", property);
      el.setAttribute("content", content);
      if (!el.isConnected) document.head.appendChild(el);
    };
    const setLink = (rel: string, href: string) => {
      const el = document.querySelector(`link[rel="${rel}"]`) || document.createElement("link");
      el.setAttribute("rel", rel);
      el.setAttribute("href", href);
      if (!el.isConnected) document.head.appendChild(el);
    };

    if (!document.querySelector('meta[charset]')) {
      const charset = document.createElement("meta");
      charset.setAttribute("charset", "utf-8");
      document.head.prepend(charset);
    }
    if (!document.querySelector('meta[name="viewport"]')) {
      setMetaByName("viewport", "width=device-width, initial-scale=1");
    }

    setMetaByName("description", description);
    setMetaByName("keywords", keywords);
    setMetaByName("robots", "index, follow");
    setMetaByName("author", "ubergiftcard.us");
    setMetaByName("theme-color", "#000000");

    setMetaByProperty("og:type", "website");
    setMetaByProperty("og:url", siteUrl);
    setMetaByProperty("og:title", ogTitle);
    setMetaByProperty("og:description", description);
    setMetaByProperty("og:image", ogImage);
    setMetaByProperty("og:image:width", "1200");
    setMetaByProperty("og:image:height", "630");
    setMetaByProperty("og:site_name", "UberGiftCard.us");
    setMetaByProperty("og:locale", "en_US");

    setMetaByName("twitter:card", "summary_large_image");
    setMetaByName("twitter:title", ogTitle);
    setMetaByName("twitter:description", description);
    setMetaByName("twitter:image", ogImage);

    setLink("canonical", siteUrl);
    setLink("icon", favicon);
    setLink("apple-touch-icon", favicon);
  }, []);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  const timeUnits = [
    { n: pad(days), label: "Days" },
    { n: pad(hours), label: "Hours" },
    { n: pad(minutes), label: "Mins" },
    { n: pad(seconds), label: "Secs" },
  ];

  return (
    <div
      data-safe-area-inset-root
      className="min-h-[100dvh] bg-[var(--paper)] text-[var(--ink)] overflow-x-clip"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      <header
        data-safe-area-sticky-top
        className="sticky top-[var(--safe-area-inset-top)] z-40 border-b border-[var(--line)] bg-white/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label="UberGiftCard.us home">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--ink)] text-white"><Gift size={21} /></span>
            <span className="min-w-0">
              <span className="block truncate text-lg font-black leading-none tracking-tight sm:text-xl">UberGiftCard<span className="text-[var(--green)]">.us</span></span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Rewards portal</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold md:flex" aria-label="Main navigation">
            <a className="hover:text-[var(--green-dark)]" href="#how">How It Works</a>
            <a className="hover:text-[var(--green-dark)]" href="#prizes">Prizes</a>
            <a className="hover:text-[var(--green-dark)]" href="#faq">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={AFFILIATE} target="_blank" rel="noopener" className="hidden rounded-full bg-[var(--green)] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[var(--green-dark)] sm:inline-flex">Claim Entry</a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-full border px-3 py-2 text-sm font-bold md:hidden" aria-expanded={menuOpen}>Menu</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-[var(--line)] px-4 py-3 md:hidden" aria-label="Mobile navigation">
            <div className="grid gap-1 text-sm font-bold">
              <a href="#how" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-[var(--mist)]">How It Works</a>
              <a href="#prizes" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-[var(--mist)]">Prizes</a>
              <a href="#faq" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-[var(--mist)]">FAQ</a>
              <a href={AFFILIATE} target="_blank" rel="noopener" className="mt-2 rounded-full bg-[var(--green)] px-4 py-3 text-center text-white">Claim Your Entry</a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero-grid relative overflow-x-clip border-b border-[var(--line)]">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:gap-14 lg:px-8 lg:pb-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-extrabold shadow-sm">
                <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--green)]" /> LIVE CONTEST • WEEKLY WINNERS
              </div>
              <h1 className="display-font mt-5 text-[clamp(3rem,11vw,5.8rem)]">
                Win an Uber<br />Gift Card <span className="text-[var(--green)]">worth up to $1,000</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Enter the promotional contest for a chance to win an <strong className="text-[var(--ink)]">Uber gift card</strong> you can use for rides and Uber Eats. Quick entry, no purchase necessary to enter.
              </p>

              <div className="mt-7 rounded-3xl border border-[var(--line)] bg-white p-4 soft-shadow sm:p-5">
                <label htmlFor="entry-email" className="mb-2 block text-sm font-extrabold">Start your free entry</label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input id="entry-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="w-full rounded-full border border-gray-300 bg-white py-3.5 pl-10 pr-4 text-sm outline-none focus:border-[var(--green)] focus:ring-2 focus:ring-[#06c16733]" />
                  </div>
                  <a href={AFFILIATE} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-black">Claim Your Entry <ArrowRight size={17} /></a>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">By entering you agree to Terms. No purchase necessary. Free to enter • Limited entries • 18+</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5"><ShieldCheck size={16} className="text-[var(--green)]" /> Secure Entry</span>
                <span className="inline-flex items-center gap-1.5"><BadgeCheck size={16} className="text-[var(--green)]" /> No Purchase Necessary</span>
                <span className="inline-flex items-center gap-1.5"><Trophy size={16} className="text-[var(--green)]" /> Winners Announced Weekly</span>
              </div>
            </div>

            <div className="relative">
              <div className="gift-sheen card-shadow relative overflow-hidden rounded-[2rem] p-5 text-white sm:p-6">
                <div className="flex items-start justify-between">
                  <div><p className="text-lg font-black tracking-[0.22em]">UBER</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white/60">Gift Card • Rides & Eats</p></div>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--green)] text-white"><Gift size={22} /></span>
                </div>
                <p className="display-font mt-10 text-[clamp(4rem,18vw,6.5rem)] sm:mt-14">$1,000</p>
                <div className="mt-7 flex items-end justify-between gap-3">
                  <div><p className="text-[10px] uppercase tracking-[0.2em] text-white/55">Grand prize value</p><p className="mt-1 font-bold">UBER GIFT CARD</p></div>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-black text-black">UP TO $1,000</span>
                </div>
                <div className="mt-5 flex gap-1.5" aria-hidden="true">{[0,1,2,3,4,5,6,7,8,9,10,11].map(i => <span key={i} className="h-1.5 flex-1 rounded-full bg-white/25" />)}</div>
              </div>

              <div className="mt-4 rounded-3xl bg-[var(--ink)] p-4 text-white soft-shadow sm:p-5">
                <div className="flex items-center justify-between gap-3"><p className="flex items-center gap-2 text-sm font-extrabold"><Clock3 size={17} className="text-[var(--green)]" /> Contest ends soon</p><span className="text-xs font-bold text-white/60">02 days left</span></div>
                <div className="mt-4 grid grid-cols-4 gap-2" aria-label={`Countdown: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds remaining`}>
                  {timeUnits.map(u => <div key={u.label} className="rounded-2xl bg-white/10 px-2 py-3 text-center"><p className="text-2xl font-black tabular-nums sm:text-3xl">{u.n}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/60">{u.label}</p></div>)}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--line)] bg-[var(--ink)] py-3 text-white">
            <div className="flex overflow-hidden whitespace-nowrap"><div className="marquee-track flex shrink-0 items-center gap-8 pr-8 text-xs font-extrabold uppercase tracking-[0.18em]">{Array.from({length: 2}).map((_, k) => <span key={k} className="flex gap-8"><span>Uber Gift Card</span><span className="text-[var(--green)]">✦</span><span>Uber Eats Gift Card</span><span className="text-[var(--green)]">✦</span><span>Gift Certificate for Uber</span><span className="text-[var(--green)]">✦</span><span>$1,000 Grand Prize</span><span className="text-[var(--green)]">✦</span></span>)}</div></div>
          </div>
        </section>

        {/* PRIZE TIERS */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow text-[var(--green-dark)]">Prize tiers</p><h2 className="display-font mt-2 text-4xl sm:text-5xl">Four ways to win</h2></div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">Every prize tier can support rides, food delivery, or a thoughtful gift. Values range from $100 to the $1,000 grand prize.</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {tiers.map(t => <article key={t.value} className={`rounded-3xl border p-5 sm:p-6 ${t.featured ? "border-black bg-[var(--ink)] text-white card-shadow" : "border-[var(--line)] bg-white soft-shadow"}`}><span className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-widest ${t.featured ? "bg-[var(--green)] text-white" : "bg-[var(--lime)] text-[var(--green-dark)]"}`}>{t.label}</span><p className="display-font mt-5 text-4xl sm:text-5xl">{t.value}</p><p className={`mt-2 text-sm ${t.featured ? "text-white/65" : "text-[var(--muted)]"}`}>{t.detail}</p></article>)}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="bg-[var(--mist)] py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="eyebrow text-[var(--green-dark)]">How it works</p>
            <h2 className="display-font mt-2 max-w-2xl text-4xl sm:text-5xl">Three steps. One easy entry.</h2>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {[
                { n: "01", title: "Enter Your Email", copy: "Add your email and choose Claim Your Entry. It takes less than a minute.", icon: Mail },
                { n: "02", title: "Complete Entry", copy: "Follow the entry prompts and confirm your details to complete your submission.", icon: BadgeCheck },
                { n: "03", title: "Win & Redeem", copy: "If selected, follow the winner instructions to redeem your Uber gift card.", icon: Trophy },
              ].map(s => <article key={s.n} className="rounded-3xl border border-[var(--line)] bg-white p-6 soft-shadow"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--ink)] text-white"><s.icon size={22} /></span><span className="text-3xl font-black text-gray-200">{s.n}</span></div><h3 className="mt-5 text-xl font-extrabold">{s.title}</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.copy}</p></article>)}
            </div>
            <a href={AFFILIATE} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--green)] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[var(--green-dark)]">Start Step 1 Now <ArrowRight size={17} /></a>
          </div>
        </section>

        {/* PRIZE GRID */}
        <section id="prizes" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="eyebrow text-[var(--green-dark)]">Gift card options</p>
          <h2 className="display-font mt-2 max-w-3xl text-4xl sm:text-5xl">Choose how you’d use it</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">From an uber card gift for daily rides to a gift certificate uber friends can use for dinner, each option is designed to be flexible. Prize values range from $25 to $1,000.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {prizes.map(p => <article key={p.title} className="flex flex-col rounded-3xl border border-[var(--line)] bg-white p-6 soft-shadow"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--lime)] text-[var(--green-dark)]"><p.icon size={23} /></span><p className="mt-4 text-[10px] font-black uppercase tracking-[0.16em] text-[var(--green-dark)]">{p.tag}</p><h3 className="mt-2 text-xl font-extrabold leading-tight">{p.title}</h3><p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{p.copy}</p><p className="mt-4 border-t border-[var(--line)] pt-4 text-sm font-extrabold">Values $25–$1,000</p><a href={AFFILIATE} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--green-dark)] hover:underline">Claim entry <ArrowRight size={15} /></a></article>)}
          </div>
        </section>

        {/* WHY */}
        <section id="why" className="bg-[var(--ink)] py-12 text-white sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
            <div><p className="eyebrow text-[var(--green)]">Why an Uber gift card</p><h2 className="display-font mt-2 text-4xl sm:text-5xl">One card.<br />Rides, food, and gifting.</h2><p className="mt-4 max-w-md leading-relaxed text-white/65">An uber gift certificate is useful because it fits real life: a ride when you need it, dinner when you don’t want to cook, or a gift that never feels generic.</p><a href={AFFILIATE} target="_blank" rel="noopener" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-black hover:bg-gray-100">Claim Your Entry <ArrowRight size={17} /></a></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { title: "Rides", copy: "Use it for daily commutes, airport trips, or a safe ride home.", icon: Car },
                { title: "Uber Eats", copy: "Order from local restaurants or get groceries delivered.", icon: UtensilsCrossed },
                { title: "No expiry worries", copy: "A practical prize that can be used when the moment fits.", icon: Clock3 },
                { title: "Shareable", copy: "Give it to someone who travels, studies, works late, or loves food.", icon: Users },
              ].map(b => <article key={b.title} className="rounded-3xl border border-white/15 bg-white/5 p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--green)] text-white"><b.icon size={20} /></span><h3 className="mt-4 text-lg font-extrabold">{b.title}</h3><p className="mt-1 text-sm leading-relaxed text-white/65">{b.copy}</p></article>)}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="text-center"><p className="eyebrow text-[var(--green-dark)]">Questions</p><h2 className="display-font mt-2 text-4xl sm:text-5xl">Good to know before you enter</h2></div>
          <div className="mt-9 space-y-3">
            {faqs.map((f, i) => { const open = openFaq === i; return <div key={f.q} className={`overflow-hidden rounded-2xl border ${open ? "border-black bg-white card-shadow" : "border-[var(--line)] bg-white"}`}><button onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-extrabold sm:px-6"><span className="min-w-0">{f.q}</span><ChevronDown size={20} className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} /></button>{open && <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--muted)] sm:px-6">{f.a}</p>}</div>; })}
          </div>
          <div className="mt-8 rounded-3xl bg-[var(--lime)] p-5 text-center sm:p-6">
            <p className="flex items-center justify-center gap-2 font-extrabold"><Lock size={17} /> Important disclosure</p>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">This is an independent promotional portal, not affiliated with or endorsed by Uber Technologies, Inc. No purchase necessary. Must be 18+ to enter. Void where prohibited.</p>
            <a href={AFFILIATE} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-extrabold text-white">Claim Your Entry <ArrowRight size={16} /></a>
          </div>
        </section>
      </main>

      <footer id="terms" className="border-t border-[var(--line)] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.3fr_.7fr] lg:px-8">
          <div><a href="#top" className="flex items-center gap-2 font-black text-lg"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--ink)] text-white"><Gift size={18} /></span>UberGiftCard<span className="text-[var(--green)]">.us</span></a><p className="mt-4 max-w-xl text-xs leading-relaxed text-[var(--muted)]">ubergiftcard.us is an online rewards portal that provides users with access to promotional contests and gift card sweepstakes. This is an independent promotional portal, not affiliated with or endorsed by Uber Technologies, Inc. Uber is a trademark of Uber Technologies, Inc.</p><p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">Sweepstakes: No purchase necessary to enter or win. Open to eligible entrants 18+. Void where prohibited. Odds depend on the number of eligible entries received. Prize availability and redemption are subject to the full terms shown during entry.</p></div>
          <div className="grid grid-cols-2 gap-6 text-sm"><div><p className="font-extrabold">Explore</p><div className="mt-3 grid gap-2 font-medium text-[var(--muted)]"><a href="#how" className="hover:text-black">How It Works</a><a href="#prizes" className="hover:text-black">Prizes</a><a href="#faq" className="hover:text-black">FAQ</a></div></div><div><p className="font-extrabold">Legal</p><div className="mt-3 grid gap-2 font-medium text-[var(--muted)]"><a href="#terms" className="hover:text-black">Terms</a><a href="#terms" className="hover:text-black">Privacy</a><a href="#terms" className="hover:text-black">Contact</a></div></div></div>
        </div>
        <div className="border-t border-[var(--line)]"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"><span>© {new Date().getFullYear()} ubergiftcard.us. All rights reserved.</span><span>Free to enter • Limited entries • 18+ • No purchase necessary</span></div></div>
      </footer>
    </div>
  );
}
