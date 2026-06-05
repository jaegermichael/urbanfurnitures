import React, { useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sofa,
  Sparkles,
  Table2,
  MessageCircle,
  X,
} from "lucide-react";
import heroImage from "../assets/urban-furniture-hero.png";
import reclinerImage from "../assets/recliner-set.png";
import accentChairImage from "../assets/accent-chair.png";
import diningSetImage from "../assets/dining-set.png";

const whatsapp =
  "https://wa.me/263780735115?text=Hi%20Urban%20Furniture%2C%20please%20send%20me%20your%20latest%20furniture%20catalogue.";

const navItems = [
  ["Collections", "#collections"],
  ["Products", "#products"],
  ["Finishes", "#finishes"],
  ["Arrivals", "#arrivals"],
  ["Showroom", "#showroom"],
  ["Contact", "#contact"],
];

const categories = [
  {
    name: "Living Room",
    note: "Sofas, recliners, accent chairs, TV stands, coffee tables.",
    icon: Sofa,
    imageTone: "from-[#ded2c8] to-[#f6efe8]",
  },
  {
    name: "Bedroom",
    note: "Beds, headboards, pedestals, drawers, dressing mirrors.",
    icon: BedDouble,
    imageTone: "from-[#dce3d6] to-[#f7f1e9]",
  },
  {
    name: "Dining",
    note: "Dining sets, sideboards, console tables, serving storage.",
    icon: Table2,
    imageTone: "from-[#eadcc7] to-[#f7efe2]",
  },
  {
    name: "Decor",
    note: "Lamps, mirrors, cushions, vases, art, finishing accents.",
    icon: Sparkles,
    imageTone: "from-[#e5dbe7] to-[#f8efe9]",
  },
];

const arrivals = [
  ["Grey recliner lounge set", "Deep seats, soft curves, family-room comfort."],
  ["Burgundy statement chair", "A bold accent piece for warm contemporary rooms."],
  ["Walnut coffee table", "Clean profile, rich wood tone, easy everyday styling."],
  ["Bedroom storage suite", "Coordinated pieces for a polished finished room."],
];

const products = [
  {
    name: "Grey Recliner Sofa Set",
    category: "Living Room",
    detail: "Soft padded seats with a premium lounge feel for family spaces.",
    finish: "Charcoal grey",
    image: reclinerImage,
    badge: "Best seller",
  },
  {
    name: "Burgundy Velvet Accent Chair",
    category: "Accent Seating",
    detail: "A rich colour statement for corners, bedrooms, and lounge setups.",
    finish: "Deep burgundy",
    image: accentChairImage,
    badge: "New arrival",
  },
  {
    name: "Walnut Coffee Table",
    category: "Tables",
    detail: "Warm wood tone with a clean modern profile for everyday styling.",
    finish: "Walnut wood",
    image: heroImage,
    badge: "Ask for price",
  },
  {
    name: "Bedroom Storage Suite",
    category: "Bedroom",
    detail: "Coordinated storage pieces for a polished and practical bedroom.",
    finish: "Warm neutral",
    image: heroImage,
    badge: "Available",
  },
  {
    name: "Dining Room Set",
    category: "Dining",
    detail: "Comfortable seating and table options for compact or family rooms.",
    finish: "Natural timber",
    image: diningSetImage,
    badge: "In store",
  },
  {
    name: "Decor Finishing Pack",
    category: "Decor",
    detail: "Mirrors, lamps, cushions, and vases to complete the room.",
    finish: "Mixed accents",
    image: accentChairImage,
    badge: "Curated",
  },
];

const finishes = [
  ["Charcoal Grey", "Soft neutral upholstery for calm modern lounges.", "#5f625f"],
  ["Burgundy Velvet", "A deeper accent tone for statement seating.", "#7f173f"],
  ["Walnut Wood", "Warm grain for tables, storage, and dining pieces.", "#8a5b32"],
  ["Warm Ivory", "Clean base tone for cushions, decor, and room styling.", "#efe6d8"],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-stone text-ink">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-stone/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <a href="#home" className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-ink text-sm font-black text-white">
              UF
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-lg font-black">
                Urban Furniture
              </span>
              <span className="block text-[0.68rem] font-black uppercase tracking-[0.18em] text-clay">
                Exclusive interiors
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-black text-ink/60 lg:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-ink">
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={whatsapp}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-burgundy px-4 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-ink"
            >
              <ShoppingBag size={18} />
              <span className="hidden sm:inline">Catalogue</span>
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-md border border-ink/10 bg-white/70 lg:hidden"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div
            id="mobile-menu"
            className="mx-auto grid max-w-7xl gap-2 px-5 pb-5 sm:px-8 lg:hidden"
          >
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-md bg-white/80 px-4 py-3 text-sm font-black text-ink shadow-sm"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <section id="home" className="relative min-h-screen overflow-hidden pt-20">
        <div className="absolute inset-0 top-20">
          <div className="hero-image-wrap relative h-full overflow-hidden">
            <img
              src={heroImage}
              alt="Urban Furniture modern living room showroom"
              className="hero-image absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/86 via-ink/46 to-ink/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
          </div>
        </div>

        <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-14 sm:px-8 lg:px-10">
          <div className="hero-copy max-w-2xl text-white">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#e8a66d]">
              Great range of exclusive furniture
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[0.94] sm:text-7xl lg:text-8xl">
              Best furniture at best price.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/76">
              Furnish your living room, bedroom, dining space, or office with
              curated pieces from Urban Furniture in Highlands, Harare.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsapp} className="btn-light">
                <Phone size={18} />
                WhatsApp catalogue
              </a>
              <a href="#products" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 text-sm font-black text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20">
                <Search size={18} />
                View products
              </a>
            </div>
          </div>

          <div className="hero-stats mt-auto grid gap-3 pb-4 sm:grid-cols-3 lg:max-w-3xl">
            <Stat value="08:00 - 17:00" label="Open daily" />
            <Stat value="Highlands" label="Harare showroom" />
            <Stat value="WhatsApp" label="Fast catalogue requests" />
          </div>
        </div>
      </section>

      <section id="collections" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Featured collections</p>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                Everything your room needs.
              </h2>
            </div>
            <a href={whatsapp} className="btn-secondary w-fit">
              Ask for catalogue <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {categories.map(({ name, note, icon: Icon, imageTone }) => (
              <article
                key={name}
                className="rounded-md border border-ink/10 bg-stone p-5 shadow-soft transition hover:-translate-y-1"
              >
                <div
                  className={`mb-6 grid aspect-[1.28] place-items-center rounded-md bg-gradient-to-br ${imageTone}`}
                >
                  <Icon size={58} strokeWidth={1.45} className="text-ink" />
                </div>
                <h3 className="text-2xl font-black">{name}</h3>
                <p className="mt-3 leading-7 text-ink/60">{note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 grid gap-6 lg:grid-cols-[0.72fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow">Product catalogue</p>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">
                Popular picks in store.
              </h2>
            </div>
            <p className="max-w-2xl leading-8 text-ink/65 lg:justify-self-end">
              Browse customer favourites, then message Urban Furniture to check
              availability, colours, current pricing, and matching pieces.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <article
                key={product.name}
                className="group overflow-hidden rounded-md border border-ink/10 bg-white shadow-soft transition hover:-translate-y-1"
              >
                <div className="relative h-52 overflow-hidden bg-ink">
                  <img
                    src={product.image}
                    alt={`${product.name} showroom inspiration`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    style={{
                      objectPosition: `${28 + (index % 3) * 22}% ${42 + (index % 2) * 18}%`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/58 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md bg-white/86 px-3 py-2 text-xs font-black uppercase tracking-[0.16em] text-burgundy backdrop-blur">
                    {product.category}
                  </span>
                  <span className="absolute bottom-4 right-4 rounded-md bg-ink/76 px-3 py-2 text-xs font-black uppercase tracking-[0.14em] text-white backdrop-blur">
                    {product.badge}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-black leading-tight">
                      {product.name}
                    </h3>
                    <span className="shrink-0 rounded-md bg-stone px-3 py-2 text-xs font-black text-walnut">
                      Ask price
                    </span>
                  </div>
                  <p className="mt-3 leading-7 text-ink/62">{product.detail}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                    <span className="text-sm font-black text-ink/60">
                      {product.finish}
                    </span>
                    <a
                      href={`https://wa.me/263780735115?text=${encodeURIComponent(
                        `Hi Urban Furniture, I want to enquire about the ${product.name}.`,
                      )}`}
                      className="inline-flex h-10 items-center justify-center rounded-md bg-ink px-4 text-sm font-black text-white transition hover:bg-burgundy"
                    >
                      Ask
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="finishes" className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:px-10">
          <div>
            <p className="eyebrow">Materials and finishes</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
              A warmer, more polished room starts with the finish.
            </h2>
            <p className="mt-5 leading-8 text-ink/65">
              Choose pieces by colour, texture, and material so the room feels
              coordinated from sofa to final accent.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {finishes.map(([name, description, color]) => (
              <article
                key={name}
                className="rounded-md border border-ink/10 bg-stone p-5 shadow-[0_16px_42px_rgba(23,20,18,0.06)]"
              >
                <span
                  className="mb-8 block h-20 rounded-md border border-ink/10"
                  style={{ backgroundColor: color }}
                />
                <h3 className="text-xl font-black">{name}</h3>
                <p className="mt-3 leading-7 text-ink/62">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="arrivals" className="bg-ink py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
          <div>
            <p className="eyebrow text-[#e8a66d]">Latest arrivals</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
              Fresh pieces for modern homes.
            </h2>
            <p className="mt-5 max-w-md leading-8 text-white/65">
              Choose one standout item or build a complete look. Urban
              Furniture can help you match colour, comfort, scale, and finish.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {arrivals.map(([name, note], index) => (
              <article
                key={name}
                className="rounded-md border border-white/10 bg-white/[0.06] p-5"
              >
                <span className="mb-8 grid h-11 w-11 place-items-center rounded-md bg-white text-sm font-black text-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-black">{name}</h3>
                <p className="mt-3 leading-7 text-white/60">{note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-3 lg:px-10">
          <Trust title="Curated catalogue" text="Ask for options that match your room size, colour, and budget." />
          <Trust title="Showroom support" text="Visit Highlands or enquire on WhatsApp before you come through." />
          <Trust title="Room-ready styling" text="Pair sofas, tables, lighting, cushions, and decor accents." />
        </div>
      </section>

      <section id="showroom" className="bg-stone py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-10">
          <div className="relative overflow-hidden rounded-md shadow-soft">
            <img
              src={heroImage}
              alt="Urban Furniture sofa, chair, tables, and decor display"
              className="h-[430px] w-full object-cover sm:h-[560px]"
            />
            <div className="absolute left-5 top-5 rounded-md bg-white/80 p-4 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-burgundy">
                Open now
              </p>
              <p className="mt-1 font-black text-ink">08:00 - 17:00</p>
            </div>
          </div>

          <div>
            <p className="eyebrow">Showroom details</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
              Visit Urban Furniture in Highlands.
            </h2>
            <div className="mt-8 grid gap-4">
              <Info icon={MapPin} label="Address">
                Number 7 Arcturus Road, Highlands, next to Highland Park, close
                to Enterprise Road.
              </Info>
              <Info icon={Phone} label="Phone">
                +263 78 073 5115
              </Info>
              <Info icon={Mail} label="Email">
                urbaninteriorsandfurniture@gmail.com
              </Info>
              <Info icon={Clock} label="Hours">
                08:00 - 17:00
              </Info>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 rounded-md bg-burgundy px-6 py-10 text-white shadow-soft sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-14">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-white/65">
                Ready to furnish?
              </p>
              <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                Message us for the latest catalogue.
              </h2>
            </div>
            <a href={whatsapp} className="btn-light">
              <ShoppingBag size={18} />
              Send WhatsApp
            </a>
          </div>
        </div>
      </section>

      <a
        href={whatsapp}
        className="whatsapp-float fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-[0_18px_38px_rgba(23,20,18,0.24)] transition hover:-translate-y-1 hover:bg-burgundy sm:bottom-7 sm:right-7"
        aria-label="Chat with Urban Furniture on WhatsApp"
      >
        <span className="absolute right-1 top-1 h-4 w-4 rounded-full border-2 border-white bg-[#25d366]" />
        <MessageCircle size={27} strokeWidth={2.4} />
      </a>
    </main>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-md border border-white/40 bg-white/80 p-4 shadow-soft backdrop-blur">
      <strong className="block text-xl text-ink">{value}</strong>
      <span className="mt-1 block text-sm font-bold text-ink/58">{label}</span>
    </div>
  );
}

function Info({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4 rounded-md border border-ink/10 bg-white/65 p-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-ink text-white">
        <Icon size={19} />
      </span>
      <span>
        <strong className="block text-xs font-black uppercase tracking-[0.16em] text-walnut">
          {label}
        </strong>
        <span className="mt-1 block leading-7 text-ink/65">{children}</span>
      </span>
    </div>
  );
}

function Trust({ title, text }) {
  return (
    <article className="rounded-md border border-ink/10 bg-stone p-5">
      <h3 className="text-lg font-black">{title}</h3>
      <p className="mt-2 leading-7 text-ink/62">{text}</p>
    </article>
  );
}

export default App;
