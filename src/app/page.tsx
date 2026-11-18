"use client";

import { useEffect, useState } from "react";
import { Figtree, Rammetto_One } from "next/font/google";
import { Clock, MapPin, MessageCircle, Minus, Navigation, Phone, Plus, ShoppingBag, Star, X } from "lucide-react";

const body = Figtree({ subsets: ["latin"], weight: ["400", "600", "800"], display: "swap" });
const display = Rammetto_One({ subsets: ["latin"], weight: "400", display: "swap" });
const disp = display.className;

/* ============ BUSINESS INFO (confirm with the owner) ============ */
const WA_NUMBER = "923068655058";
const TEL = "+923068655058";
const PHONE_DISPLAY = "0306 8655058";
const HOURS = "Daily, 4 PM – 4 AM";
const ADDRESS = "Old Gas Pipeline Rd, near Bagh-e-Hussain Chowk, opposite Hamida Sharif Clinic, Samejabad, Multan";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Burgizza burgers and Pizza's Old Gas Pipeline Rd Samejabad Multan");

/* ============ MENU (replace with the owner's real menu, photos and prices) ============ */
type Cat = "pizza" | "burger" | "deal" | "drink";
type Item = { id: string; cat: Cat; name: string; desc: string; price: number; image?: string; includes?: string[] };

const MENU: Item[] = [
  { id: "p1", cat: "pizza", name: "Double Layer Extreme Pizza", desc: "Two layers of cheese, pepperoni and smoky chicken.", price: 1190, image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=80" },
  { id: "p2", cat: "pizza", name: "Special Crown Crust Pizza", desc: "Chicken, kebab bites, peppers and olives on a stuffed crown crust.", price: 1450, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80" },
  { id: "p3", cat: "pizza", name: "Special Crown Crust Pizza", desc: "Chicken, kebab bites, peppers and olives on a stuffed crown crust.", price: 1450, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: "b1", cat: "burger", name: "Spicy Zinger Burger", desc: "Crispy zinger fillet, lettuce, pickles and chilli sauce.", price: 290, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80" },
  { id: "b4", cat: "burger", name: "Spicy Zinger Burger", desc: "Crispy zinger fillet, lettuce, pickles and chilli sauce.", price: 290, image: "https://images.unsplash.com/photo-1767065703549-000399981385?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: "b14", cat: "burger", name: "Spicy Zinger Burger", desc: "Crispy zinger fillet, lettuce, pickles and chilli sauce.", price: 290, image: "https://images.unsplash.com/photo-1549611016-3a70d82b5040?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: "d1", cat: "deal", name: "Family Feast", desc: "One bundle for the whole table.", price: 2000, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80", includes: ["1 large pizza", "2 zinger burgers", "Loaded fries", "4 drinks"] },
  /* drinks: placeholder prices, replace with the real ones */
  { id: "k1", cat: "drink", name: "Pepsi", desc: "345 ml", price: 100 },
  { id: "k2", cat: "drink", name: "7UP", desc: "345 ml", price: 100 },
  { id: "k3", cat: "drink", name: "Mineral water", desc: "500 ml", price: 80 },
  { id: "k4", cat: "drink", name: "Pepsi 1.5 L", desc: "Sharing size", price: 260 },
  { id: "k5", cat: "drink", name: "Mint margarita", desc: "Fresh, made to order", price: 250 },
];

const REVIEWS = [
  { author: "Iqra Rehman", badge: "Local Guide", text: "The best pizza I’ve ever tried in Multan" },
  { author: "talha afzal", badge: "Local Guide", text: "Everything is delicious. Must try double layer extreme pizza if you love soft and creamy pizza. Highly recommended" },
  { author: "Hassaan Safdar", badge: "Dine-in", text: "Excellent taste and reasonable price." },
  { author: "MR Trend", badge: "Local Guide", text: "Everythings amazing like Zinger burger, fries, loaded and pizza fries, also pizza..." },
  { author: "Asif Jut", badge: "Delivery", text: "Taste is so good over All delivered on time best taste" },
  { author: "Hamee Leo", badge: "Delivery", text: "I really like it because it's taste is very delicious" },
];
const SENDER_COLORS = ["#1C1917", "#ff5900", "#0F766E", "#B45309"];

const rs = (n: number) => `Rs. ${n.toLocaleString("en-US")}`;
const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const wrap = "mx-auto w-full max-w-[1120px] px-4 sm:px-6";
const ringL = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5900]";
const ringD = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC72C]";
const STORE_KEY = "burgizza-order-v2";

/* ============ HELPERS ============ */
function useOpenNow() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const check = () => {
      const h = parseInt(
        new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Karachi", hour: "numeric", hourCycle: "h23" }).format(new Date()),
        10
      );
      setOpen(h >= 16 || h < 4);
    };
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);
  return open;
}

/* Small add / quantity control, used in the drinks list and the order drawer */
function Stepper({ qty, onAdd, onDec }: { qty: number; onAdd: () => void; onDec: () => void }) {
  if (qty === 0) {
    return (
      <button type="button" onClick={onAdd} className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#ff5900] px-4 py-1.5 text-sm font-bold text-[#ff5900] transition hover:bg-[#ff5900] hover:text-white active:scale-95 ${ringL}`}>
        <Plus size={15} aria-hidden="true" /> Add
      </button>
    );
  }
  return (
    <div className="inline-flex items-center gap-1">
      <button type="button" aria-label="Remove one" onClick={onDec} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-[#ff5900]/30 text-[#ff5900] hover:border-[#ff5900] ${ringL}`}>
        <Minus size={15} />
      </button>
      <span className="w-7 text-center font-extrabold" aria-live="polite">{qty}</span>
      <button type="button" aria-label="Add one" onClick={onAdd} className={`grid h-9 w-9 place-items-center rounded-full bg-[#ff5900] text-white hover:bg-[#ba4202] ${ringL}`}>
        <Plus size={15} />
      </button>
    </div>
  );
}

/* Full-width add control under each food photo: big thumb target on phones */
function AddBar({ qty, onAdd, onDec }: { qty: number; onAdd: () => void; onDec: () => void }) {
  if (qty === 0) {
    return (
      <button type="button" onClick={onAdd} className={`flex w-full items-center justify-center gap-2 rounded-full bg-[#ff5900] py-3 text-sm font-bold text-white transition hover:bg-[#ba4202] active:scale-[0.98] ${ringL}`}>
        <Plus size={16} aria-hidden="true" /> Add to order
      </button>
    );
  }
  return (
    <div className="flex items-center justify-between rounded-full bg-[#ff5900]/10 p-1">
      <button type="button" aria-label="Remove one" onClick={onDec} className={`grid h-10 w-10 place-items-center rounded-full bg-white text-[#ff5900] ${ringL}`}>
        <Minus size={16} />
      </button>
      <span className="text-lg font-extrabold" aria-live="polite">{qty}</span>
      <button type="button" aria-label="Add one" onClick={onAdd} className={`grid h-10 w-10 place-items-center rounded-full bg-[#ff5900] text-white ${ringL}`}>
        <Plus size={16} />
      </button>
    </div>
  );
}

function Tile({ item, qty, onAdd, onDec }: { item: Item; qty: number; onAdd: () => void; onDec: () => void }) {
  return (
    <li className="flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#ff5900]/10">
        <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover" />
        <span
          className="absolute bottom-3 right-0 bg-[#FFC72C] py-1 pl-5 pr-3 text-sm font-extrabold text-[#1C1917]"
          style={{ clipPath: "polygon(14% 0, 100% 0, 100% 100%, 14% 100%, 0 50%)" }}
        >
          {rs(item.price)}
        </span>
      </div>
      <h3 className={`${disp} mt-3 text-[15px] leading-snug`}>{item.name}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-5 text-[#1C1917]/70">{item.desc}</p>
      <div className="mt-3"><AddBar qty={qty} onAdd={onAdd} onDec={onDec} /></div>
    </li>
  );
}

function Heading({ children, note }: { children: string; note?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h2 className={`${disp} text-3xl leading-none sm:text-4xl`}>{children}</h2>
      {note && <p className="text-sm text-[#1C1917]/70">{note}</p>}
    </div>
  );
}

/* ============ PAGE ============ */
export default function Home() {
  const open = useOpenNow();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [drawer, setDrawer] = useState(false);
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState("deals");

  /* keep the order if the person reloads or comes back later */
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (s) {
        const clean: Record<string, number> = {};
        for (const it of MENU) {
          const q = Number(s.cart?.[it.id]);
          if (Number.isInteger(q) && q > 0) clean[it.id] = q;
        }
        setCart(clean);
        setName(typeof s.name === "string" ? s.name : "");
        setAddress(typeof s.address === "string" ? s.address : "");
        if (s.mode === "pickup") setMode("pickup");
      }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ cart, name, address, mode }));
    } catch {}
  }, [ready, cart, name, address, mode]);

  /* highlight the menu tab for the section on screen */
  useEffect(() => {
    const els = ["deals", "pizzas", "burgers", "drinks"].map((i) => document.getElementById(i)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const dec = (id: string) =>
    setCart((c) => {
      const next = { ...c };
      if ((next[id] ?? 0) <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });

  const lines = MENU.filter((i) => cart[i.id]);
  const count = lines.reduce((s, i) => s + cart[i.id], 0);
  const total = lines.reduce((s, i) => s + cart[i.id] * i.price, 0);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer]);
  useEffect(() => {
    if (count === 0) setDrawer(false);
  }, [count]);

  const message = [
    "Hi Burgizza, I'd like to order:",
    ...lines.map((i) => `${cart[i.id]}x ${i.name} - ${rs(i.price * cart[i.id])}`),
    `Items total: ${rs(total)}`,
    `Type: ${mode === "delivery" ? "Delivery" : "Pickup"}`,
    name.trim() ? `Name: ${name.trim()}` : "",
    mode === "delivery" && address.trim() ? `Address: ${address.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const onSend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (mode === "delivery" && !address.trim()) {
      e.preventDefault();
      setError("Add your delivery address to send the order.");
      return;
    }
    setError("");
  };

  const pizzas = MENU.filter((i) => i.cat === "pizza");
  const burgers = MENU.filter((i) => i.cat === "burger");
  const deals = MENU.filter((i) => i.cat === "deal");
  const drinks = MENU.filter((i) => i.cat === "drink");
  const hero = MENU[0];

  return (
    <div className={`${body.className} min-h-screen overflow-x-hidden bg-[#FBFAF6] pb-24 text-[#1C1917] selection:bg-[#FFC72C] md:pb-0`}>
      <style>{`
        html{scroll-behavior:smooth}
        @keyframes plate{from{transform:rotate(-40deg) scale(.88);opacity:0}}
        .plate{animation:plate .9s cubic-bezier(.2,.8,.2,1)}
        @keyframes sheet{from{transform:translateY(24px);opacity:0}}
        .sheet{animation:sheet .28s ease-out}
        .hide-scroll{scrollbar-width:none}.hide-scroll::-webkit-scrollbar{display:none}
        @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.plate,.sheet{animation:none}}
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-[#ff5900] text-white">
        <div className={`${wrap} flex h-16 items-center justify-between gap-3`}>
          <a href="#top" className={`flex items-center gap-2.5 ${ringD}`} aria-label="Burgizza home">
            <img src="/bur.jpeg" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-2 ring-[#FFC72C]" />
            {/* <span className={`${disp} text-lg`}>Burgizza</span> */}
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-white/80 md:flex" aria-label="Main">
            {[["#pizzas", "Pizzas"], ["#burgers", "Burgers"], ["#drinks", "Drinks"], ["#visit", "Visit"]].map(([h, l]) => (
              <a key={h} href={h} className={`hover:text-[#FFC72C] ${ringD}`}>{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={`tel:${TEL}`} aria-label="Call Burgizza" className={`grid h-10 w-10 place-items-center rounded-full border border-white/30 hover:border-white ${ringD}`}>
              <Phone size={17} />
            </a>
            <button
              type="button"
              onClick={() => (count > 0 ? setDrawer(true) : document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" }))}
              className={`inline-flex items-center gap-2 rounded-full bg-[#FFC72C] px-5 py-2.5 text-sm font-extrabold text-[#1C1917] hover:bg-[#ffd55c] ${ringD}`}
            >
              <ShoppingBag size={16} aria-hidden="true" />
              {count > 0 ? `Your order (${count})` : "Order now"}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO: a late-night poster */}
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#ff5900] text-white">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-white opacity-[0.07]">
            <defs>
              <pattern id="kashi" width="64" height="64" patternUnits="userSpaceOnUse">
                <path d="M32 4 L60 32 L32 60 L4 32 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="32" cy="32" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M32 14v6M32 44v6M14 32h6M44 32h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#kashi)" />
          </svg>
          <span
            aria-hidden="true"
            className={`${disp} pointer-events-none absolute -bottom-[0.18em] right-[-0.04em] -z-10 select-none text-[clamp(8rem,30vw,21rem)] leading-none text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.2)]`}
          >
            4AM
          </span>

          <div className={`${wrap} grid items-center gap-12 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20`}>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold">
                <span className={`h-2.5 w-2.5 rounded-full ${open === null ? "bg-white/50" : open ? "bg-[#2BD4C4]" : "bg-[#FF6B5C]"}`} />
                {open === null ? HOURS : open ? "Open now, until 4 AM" : "Closed now, opens 4 PM"}
              </p>
              <h1 id="hero-title" className={`${disp} mt-5 max-w-[14ch] text-[clamp(2.4rem,7vw,4.75rem)] leading-[1.02]`}>
                Raat ko bhook lagi? Hum jaag rahe hain.
              </h1>
              <p className="mt-6 max-w-[44ch] text-lg leading-7 text-white/85">
                Burgers, loaded pizzas and family deals till 4 AM in Samejabad, Multan. Add your food, send it on WhatsApp, we confirm.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#deals" className={`inline-flex items-center justify-center rounded-full bg-[#FFC72C] px-8 py-4 text-base font-extrabold text-[#1C1917] transition hover:bg-[#ffd55c] active:scale-[0.97] ${ringD}`}>
                  Start your order
                </a>
                <a href={`tel:${TEL}`} className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 text-base font-bold transition hover:border-white ${ringD}`}>
                  <Phone size={18} aria-hidden="true" /> {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <figure className="relative mx-auto w-[min(78vw,25rem)]">
              <div className="plate aspect-square overflow-hidden rounded-full border-[6px] border-[#FFC72C] bg-[#1C1917]">
                <img src={hero.image} alt={hero.name} className="h-full w-full object-cover" fetchPriority="high" />
              </div>
              <div className={`${disp} absolute -left-3 bottom-6 grid h-24 w-24 -rotate-[8deg] place-items-center rounded-full bg-[#1C1917] text-center text-[13px] leading-tight sm:-left-8 sm:h-28 sm:w-28`}>
                {rs(hero.price)}
              </div>
              <figcaption className="mt-4 text-center text-sm font-semibold text-white/85">{hero.name}</figcaption>
            </figure>
          </div>
        </section>

        <div id="menu">
          {/* CATEGORY TABS */}
          <nav aria-label="Menu categories" className="sticky top-16 z-30 border-b border-[#ff5900]/15 bg-[#FBFAF6]/95 backdrop-blur">
            <ul className={`${wrap} hide-scroll flex gap-2 overflow-x-auto py-3`}>
              {[["deals", "Deals"], ["pizzas", "Pizzas"], ["burgers", "Burgers"], ["drinks", "Drinks"]].map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className={`block whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold transition ${active === id ? "bg-[#ff5900] text-white" : "text-[#ff5900] hover:bg-[#ff5900]/10"} ${ringL}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* TONIGHT'S DEAL */}
          <section id="deals" className="scroll-mt-32 bg-[#FFC72C] py-12">
            <div className={wrap}>
              {deals.map((it) => (
                <article key={it.id} className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
                  <img src={it.image} alt={it.name} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
                  <div>
                    <p className="text-sm font-bold">Tonight&rsquo;s sharing deal</p>
                    <h2 className={`${disp} mt-1 text-4xl leading-none sm:text-5xl`}>{it.name}</h2>
                    <p className="mt-4 text-lg font-semibold leading-7">{it.includes?.join("  +  ")}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <span className={`${disp} text-3xl`}>{rs(it.price)}</span>
                      <div className="w-full max-w-[16rem] flex-1">
                        <AddBar qty={cart[it.id] ?? 0} onAdd={() => add(it.id)} onDec={() => dec(it.id)} />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PIZZAS */}
          <section id="pizzas" className="scroll-mt-32 py-14">
            <div className={wrap}>
              <Heading note="Stuffed crusts, double cheese, baked to order.">Pizzas</Heading>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-3 lg:gap-x-8">
                {pizzas.map((it) => <Tile key={it.id} item={it} qty={cart[it.id] ?? 0} onAdd={() => add(it.id)} onDec={() => dec(it.id)} />)}
              </ul>
            </div>
          </section>

          {/* BURGERS */}
          <section id="burgers" className="scroll-mt-32 pb-14">
            <div className={wrap}>
              <Heading note="Crispy zingers, stacked and served hot.">Burgers</Heading>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-3 lg:gap-x-8">
                {burgers.map((it) => <Tile key={it.id} item={it} qty={cart[it.id] ?? 0} onAdd={() => add(it.id)} onDec={() => dec(it.id)} />)}
              </ul>
            </div>
          </section>

          {/* DRINKS */}
          <section id="drinks" className="scroll-mt-32 pb-16">
            <div className={wrap}>
              <Heading note="Add a cold one to any order.">Drinks</Heading>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {drinks.map((d) => (
                  <li key={d.id} className="flex items-center justify-between gap-4 border-b border-[#ff5900]/15 py-3.5">
                    <div className="min-w-0">
                      <p className="font-bold">{d.name}</p>
                      <p className="text-sm text-[#1C1917]/70">{d.desc} · {rs(d.price)}</p>
                    </div>
                    <Stepper qty={cart[d.id] ?? 0} onAdd={() => add(d.id)} onDec={() => dec(d.id)} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* REVIEWS: styled like the WhatsApp chat people will order in */}
        <section id="reviews" className="bg-[#1C1917] py-16 text-white">
          <div className={wrap}>
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className={`${disp} text-3xl leading-none sm:text-4xl`}>What Multan says</h2>
              <p className="text-sm text-white/70">Google reviews, shown as written.</p>
            </div>
            <div className="columns-1 gap-4 md:columns-2">
              {REVIEWS.map((r, i) => (
                <figure key={r.author} className="mb-3 max-w-[34rem] break-inside-avoid rounded-2xl rounded-tl-sm bg-[#FBFAF6] px-4 py-3 text-[#1C1917]">
                  <figcaption className="text-xs font-extrabold" style={{ color: SENDER_COLORS[i % SENDER_COLORS.length] }}>
                    {r.author} <span className="font-semibold text-[#1C1917]/60">· {r.badge}</span>
                  </figcaption>
                  <blockquote className="mt-1 leading-6">{r.text}</blockquote>
                </figure>
              ))}
            </div>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:text-[#FFC72C] ${ringD}`}>
              <Star size={15} className="text-[#FFC72C]" fill="currentColor" aria-hidden="true" /> Read all reviews on Google Maps
            </a>
          </div>
        </section>

        {/* VISIT */}
        <section id="visit" className="scroll-mt-20 py-16">
          <div className={`${wrap} grid gap-10 md:grid-cols-[1.2fr_1fr]`}>
            <div>
              <h2 className={`${disp} text-3xl leading-tight sm:text-4xl`}>Find us in Samejabad</h2>
              <p className="mt-4 flex max-w-[40ch] gap-2 text-lg leading-7">
                <MapPin className="mt-1 shrink-0 text-[#1C1917]" size={20} aria-hidden="true" /> {ADDRESS}
              </p>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className={`mt-6 inline-flex items-center gap-2 rounded-full bg-[#ff5900] px-7 py-3.5 font-bold text-white hover:bg-[#ba4202] ${ringL}`}>
                <Navigation size={17} aria-hidden="true" /> Get directions
              </a>
            </div>
            <div className="space-y-6">
              <div>
                <p className="flex items-center gap-2 font-bold"><Clock size={18} className="text-[#1C1917]" aria-hidden="true" /> Hours</p>
                <p className="mt-1 text-[#1C1917]/80">{HOURS}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-bold"><Phone size={18} className="text-[#1C1917]" aria-hidden="true" /> Call or message</p>
                <a href={`tel:${TEL}`} className={`mt-1 block text-[#1C1917]/80 hover:underline ${ringL}`}>{PHONE_DISPLAY}</a>
                <a href={waLink("Hi Burgizza, I have a question.")} className={`mt-2 inline-flex items-center gap-2 font-bold text-[#0F766E] hover:underline ${ringL}`}>
                  <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#ff5900] text-white">
        <div className={`${wrap} flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/70 sm:flex-row`}>
          <span>© 2026 Burgizza, Samejabad, Multan</span>
          <span>{HOURS}</span>
        </div>
      </footer>

      {/* MOBILE STICKY BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ff5900]/15 bg-[#FBFAF6]/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        {count > 0 ? (
          <button type="button" onClick={() => setDrawer(true)} className={`flex w-full items-center justify-between rounded-full bg-[#ff5900] px-6 py-3.5 text-sm font-extrabold text-white ${ringL}`}>
            <span className="flex items-center gap-2"><ShoppingBag size={18} aria-hidden="true" /> View your order ({count})</span>
            <span className="text-[#FFC72C]">{rs(total)}</span>
          </button>
        ) : (
          <div className="flex gap-2">
            <a href="#deals" className={`flex flex-1 items-center justify-center rounded-full bg-[#ff5900] py-3.5 text-sm font-extrabold text-white ${ringL}`}>Start your order</a>
            <a href={`tel:${TEL}`} className={`flex items-center justify-center gap-2 rounded-full border-2 border-[#ff5900] px-5 py-3.5 text-sm font-bold text-[#ff5900] ${ringL}`}>
              <Phone size={17} aria-hidden="true" /> Call
            </a>
          </div>
        )}
      </div>

      {/* ORDER DRAWER */}
      {drawer && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your order">
          <button type="button" aria-label="Close order" onClick={() => setDrawer(false)} className="absolute inset-0 bg-[#1C1917]/70" />
          <div className="sheet absolute bottom-0 right-0 flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-[#FBFAF6] sm:top-0 sm:max-h-none sm:max-w-md sm:rounded-none sm:rounded-l-2xl">
            <div className="flex items-center justify-between border-b border-[#ff5900]/15 p-5">
              <h2 className={`${disp} text-xl`}>Your order</h2>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setCart({})} className={`text-sm text-[#1C1917]/70 underline-offset-2 hover:text-[#1C1917] hover:underline ${ringL}`}>Clear order</button>
                <button type="button" aria-label="Close" onClick={() => setDrawer(false)} className={`grid h-10 w-10 place-items-center rounded-full border-2 border-[#ff5900]/30 ${ringL}`}>
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              <ul className="space-y-4">
                {lines.map((it) => (
                  <li key={it.id} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-bold">{it.name}</p>
                      <p className="text-sm text-[#1C1917]/70">{rs(it.price * cart[it.id])}</p>
                    </div>
                    <Stepper qty={cart[it.id]} onAdd={() => add(it.id)} onDec={() => dec(it.id)} />
                  </li>
                ))}
              </ul>

              {/* DRINKS: one tap to add; change quantities in the list above */}
              <section aria-label="Add drinks" className="border-t border-[#ff5900]/15 pt-5">
                <h3 className="mb-3 text-sm font-extrabold">Add a drink</h3>
                <ul className="flex flex-wrap gap-2">
                  {drinks.map((d) => (
                    <li key={d.id}>
                      <button
                        type="button"
                        onClick={() => add(d.id)}
                        aria-label={`Add ${d.name}, ${rs(d.price)}${cart[d.id] ? `, ${cart[d.id]} in order` : ""}`}
                        className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-2 text-sm transition active:scale-95 ${cart[d.id] ? "border-[#ff5900] bg-[#ff5900]/10" : "border-[#ff5900]/25 hover:border-[#ff5900]"} ${ringL}`}
                      >
                        <span className="font-bold">{d.name}</span>
                        <span className="text-[#1C1917]/70">{rs(d.price)}</span>
                        {cart[d.id] ? <span className="font-extrabold">×{cart[d.id]}</span> : <Plus size={14} aria-hidden="true" />}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="grid grid-cols-2 gap-1 rounded-full border-2 border-[#ff5900]/20 p-1">
                {(["delivery", "pickup"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => { setMode(m); setError(""); }}
                    aria-pressed={mode === m}
                    className={`rounded-full py-2.5 text-sm font-bold capitalize transition ${mode === m ? "bg-[#ff5900] text-white" : "text-[#ff5900]"} ${ringL}`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" autoComplete="name" className="w-full rounded-lg border-2 border-[#ff5900]/20 bg-white px-4 py-3 text-base outline-none placeholder:text-[#1C1917]/50 focus:border-[#ff5900]" />
                {mode === "delivery" && (
                  <textarea
                    value={address}
                    onChange={(e) => { setAddress(e.target.value); setError(""); }}
                    placeholder="Delivery address"
                    rows={2}
                    autoComplete="street-address"
                    className="w-full resize-none rounded-lg border-2 border-[#ff5900]/20 bg-white px-4 py-3 text-base outline-none placeholder:text-[#1C1917]/50 focus:border-[#ff5900]"
                  />
                )}
                {error && <p className="text-sm font-semibold text-[#C42E21]" role="alert">{error}</p>}
              </div>
            </div>

            <div className="border-t border-[#ff5900]/15 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="mb-1 flex items-center justify-between text-lg font-extrabold">
                <span>Items total</span>
                <span>{rs(total)}</span>
              </div>
              <p className="mb-4 text-xs text-[#1C1917]/60">Delivery fee, if any, is confirmed with you on WhatsApp.</p>
              <a
                href={waLink(message)}
                target="_blank"
                rel="noreferrer"
                onClick={onSend}
                className={`flex w-full items-center justify-center gap-2 rounded-full bg-[#128C4A] py-4 text-base font-extrabold text-white transition hover:bg-[#0f7a40] active:scale-[0.98] ${ringL}`}
              >
                <MessageCircle size={20} aria-hidden="true" /> Send order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}