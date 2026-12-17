import { useState, useEffect } from "react";

import {
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Clock,
  DollarSign,
  Star,
  Menu,
  X,
  ChevronRight,
  Paintbrush,
  Wrench,
  Package,
  Hammer,
  Bath,
  UtensilsCrossed,
  Refrigerator,
  Home,
  ChevronDown,
  Snowflake,
  DoorOpen,
  ShieldCheck,
  Handshake,
  Calculator,
} from "lucide-react";

const services = [
  {
    icon: Paintbrush,
    title: "Painting",
    description:
      "Interior and exterior painting with premium materials. Clean lines, full prep, and a flawless finish every time.",
    features: ["Interior & Exterior", "Trim & Ceilings", "Color Consultation"],
  },
  {
    icon: Wrench,
    title: "Drywall",
    description:
      "Expert drywall installation and repair. Holes, cracks, water damage — we restore surfaces to like-new condition.",
    features: ["Hole & Crack Repair", "New Installation", "Texture Matching"],
  },
  {
    icon: Package,
    title: "Furniture Assembly",
    description:
      "Fast, accurate assembly of all major brands. IKEA, Wayfair, Amazon — we handle the instructions so you don't have to.",
    features: ["All Major Brands", "Same-Day Available", "Clean Setup"],
  },
  {
    icon: Hammer,
    title: "General Installation",
    description:
      "Fixtures, shelving, curtain rods, TV mounts, and more. If it needs to be installed securely, we get it done right.",
    features: ["TV & Wall Mounts", "Shelving & Storage", "Fixtures & Hardware"],
  },
  {
    icon: Bath,
    title: "Bathroom",
    description:
      "Updates and repairs that keep your bathroom working well and looking fresh.",
    features: [
      "Vanity Replacement",
      "Faucet Installation",
      "Accessory Replacement",
      "Toilet Repair & Replacement",
    ],
  },
  {
    icon: UtensilsCrossed,
    title: "Kitchen",
    description:
      "Fix the leaks and upgrades that make your kitchen harder to use.",
    features: ["Kitchen Faucet Installation", "Kitchen Drain Repair"],
  },
  {
    icon: Refrigerator,
    title: "Appliances",
    description:
      "Safe, correct installation of your new household appliances.",
    features: [
      "Fridge Installation",
      "Stove Installation",
      "Microwave Installation",
      "Washer Installation",
      "Dryer Installation",
    ],
  },
  {
    icon: Home,
    title: "Roofing",
    description:
      "Protect your home from the top down with repairs and routine upkeep.",
    features: ["Roof Leak Repair", "Shingle Replacement", "Gutter Cleaning"],
  },
    {
    icon: DoorOpen,
    title: "Doors & Windows",
    description:
      "Installation, repair, and sealing for doors and windows.",
    features: [
      "Door Installation",
      "Door Repair & Adjustment",
      "Lock Replacement & Rekeying",
      "Window Installation",
      "Window Repair",
      "Sliding Track Repair",
      "Weatherstripping & Sealing",
      "Screen Repair & Replacement",
    ],
  },
];


const pillars = [
  {
    icon: DollarSign,
    label: "Affordable Pricing",
    desc: "Fair, transparent rates with no hidden fees. You always know exactly what you're paying before work begins.",
  },
  {
    icon: Star,
    label: "Professional & Reliable",
    desc: "Committed to high standards on every job — no matter the size. Your home is treated with full respect.",
  },
  {
    icon: Clock,
    label: "On Time, Every Time",
    desc: "We respect your schedule. Punctual arrivals and efficient work so your day stays on track.",
  },
  {
    icon: CheckCircle,
    label: "Customer Satisfaction",
    desc: "We don't consider a job done until you're completely happy. Your satisfaction is our standard.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "Hyde Park, OH",
    rating: 5,
    text: "Hamdan did an amazing job painting our living room. Clean work, showed up right on time, and the price was very fair. Highly recommend!",
  },
  {
    name: "James R.",
    location: "Kenwood, OH",
    rating: 5,
    text: "Had drywall damage from a leak. Hamdan fixed it perfectly — you cannot even tell there was a hole. Professional all the way through.",
  },
  {
    name: "Lisa T.",
    location: "Blue Ash, OH",
    rating: 5,
    text: "Assembled all our new bedroom furniture in under 2 hours. Efficient, careful, and very friendly. Will definitely call again.",
  },
];

const steps = [
  {
    number: "01",
    title: "Contact Us",
    desc: "Call or email for a free estimate. We'll discuss your project and schedule a visit at your convenience.",
  },
  {
    number: "02",
    title: "Get a Quote",
    desc: "We assess the job and provide a clear, upfront quote with no surprises — just honest pricing.",
  },
  {
    number: "03",
    title: "We Get It Done",
    desc: "Our team arrives on time, works efficiently, and cleans up after. You enjoy the finished result.",
  },
];

const navItems = [
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why Us" },
  { id: "process", label: "How It Works" },
  { id: "contact", label: "Contact" },
];

type Service = (typeof services)[number];

function ServiceCard({ service }: { service: Service }) {
  // Phone: only icon + name show; tap opens the description and sub-services.
  // Desktop/tablet: description always shows; hover shows the sub-services, click pins them.
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  const Icon = service.icon;

  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onClick={() => setPinned(!pinned)}
      className={`bg-card rounded-xl p-5 sm:p-7 border cursor-pointer transition-all duration-200 ${
        open
          ? "border-accent/40 shadow-lg"
          : "border-border hover:shadow-lg"
      }`}
    >
      {/* Header: icon + name (+ chevron on phones) */}
      <div
        className="flex items-center gap-4 sm:block"
        role="button"
        aria-expanded={open}
      >
        <div className="w-12 h-12 shrink-0 rounded-xl bg-accent/10 flex items-center justify-center sm:mb-5">
          <Icon size={22} className="text-accent" />
        </div>
        <h3
          className="flex-1 text-base font-extrabold text-foreground sm:mb-2"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          {service.title}
        </h3>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className={`sm:hidden shrink-0 text-primary transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Description: hidden on phones until opened */}
      <p
        className={`text-muted-foreground text-sm leading-relaxed ${
          open ? "mt-4" : "hidden"
        } sm:block sm:mt-0 sm:mb-5`}
      >
        {service.description}
      </p>

      {/* "View services" toggle: tablet/desktop only */}
      <button
        type="button"
        aria-expanded={open}
        className="hidden sm:flex w-full items-center justify-between text-xs font-bold text-primary hover:text-primary/75 transition-colors"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        {open ? "Hide services" : "View services"}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Sub-services */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="overflow-hidden flex flex-col gap-2">
          {service.features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 text-xs text-muted-foreground"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ---- Winter offer popup: edit the text here ----
const winterOffer = {
  badge: "Winter Offer",
  title: "Gutter Cleaning Special",
  text: "Keep ice and snow from damaging your gutters and roof. Book your gutter cleaning this winter and ask about our seasonal offer.",
  note: "Free estimates · Cincinnati, OH & surrounding areas",
};

function WinterOfferPopup() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"offer" | "form" | "sent">("offer");
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // Show the popup once per visit, shortly after the page loads
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("winterOfferSeen") === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 10000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem("winterOfferSeen", "1");
    } catch {}
  };

  // The "Winter Offer" button in the header reopens the popup
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-winter-offer", show);
    return () => window.removeEventListener("open-winter-offer", show);
  }, []);

  // Close with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Sends the customer's details to you by email (through Formspree)
  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const response = await fetch("https://formspree.io/f/xkjwkeln", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "Winter Offer Claimed - Gutter Cleaning",
          name: form.name,
          phone: form.phone,
          email: form.email,
          service: "Winter Offer - Gutter Cleaning",
          message:
            "This customer claimed the Winter Offer for gutter cleaning from the website popup.",
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.errors?.[0]?.message || "Failed to send");
      }
      setView("sent");
      setForm({ name: "", phone: "", email: "" });
    } catch (err) {
      console.error("Winter offer error:", err);
      setError(
        "We couldn't send your request. Please call us at 617-368-0505."
      );
    } finally {
      setSending(false);
    }
  };

  if (!open) return null;

  const inputClass =
    "w-full bg-input-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary/40 transition-colors";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="winter-offer-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[92vh] overflow-y-auto bg-background rounded-2xl shadow-2xl"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
        >
          <X size={18} />
        </button>

        <div className="bg-primary text-primary-foreground px-8 pt-10 pb-8 text-center rounded-t-2xl">
          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
            <Snowflake size={28} className="text-accent" />
          </div>
          <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">
            {winterOffer.badge}
          </span>
          <h2
            id="winter-offer-title"
            className="text-3xl font-extrabold mt-2 leading-tight"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            {winterOffer.title}
          </h2>
        </div>

        <div className="px-8 py-7">
          {view === "offer" && (
            <div className="text-center">
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {winterOffer.text}
              </p>
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setView("form")}
                  className="bg-accent text-accent-foreground font-bold py-3.5 rounded-lg hover:bg-accent/90 transition-colors text-sm"
                  style={{ fontFamily: "Manrope, sans-serif" }}
                >
                  Claim This Offer
                </button>
                <a
                  href="tel:6173680505"
                  className="border-2 border-primary text-primary font-bold py-3.5 rounded-lg hover:bg-primary/5 transition-colors text-sm flex items-center justify-center gap-2"
                  style={{ fontFamily: "Manrope, sans-serif" }}
                >
                  <Phone size={15} /> Call Us
                </a>
              </div>
              <p className="text-muted-foreground text-xs mt-5">
                {winterOffer.note}
              </p>
            </div>
          )}

          {view === "form" && (
            <form onSubmit={handleClaim} className="flex flex-col gap-3">
              <p className="text-muted-foreground text-sm text-center leading-relaxed mb-1">
                Enter your details and we'll contact you to book your gutter
                cleaning.
              </p>
              <input
                type="text"
                required
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
              <input
                type="tel"
                required
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
              />
              <input
                type="email"
                required
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />

              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="bg-accent text-accent-foreground font-bold py-3.5 rounded-lg hover:bg-accent/90 transition-colors text-sm mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                {sending ? "Sending..." : "Send My Request"}
              </button>
              <button
                type="button"
                onClick={() => setView("offer")}
                className="text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                Back
              </button>
            </form>
          )}

          {view === "sent" && (
            <div className="flex flex-col items-center text-center gap-4 py-2">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                <CheckCircle size={30} className="text-accent" />
              </div>
              <h3
                className="text-xl font-extrabold text-foreground"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                Offer Claimed!
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Thanks! We received your request and will contact you shortly
                to schedule your gutter cleaning.
              </p>
              <button
                type="button"
                onClick={close}
                className="text-sm font-bold text-primary hover:underline"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSending(true);
    setError("");

    try {
      const response = await fetch(
        "https://formspree.io/f/xkjwkeln",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            phone: form.phone,
            email: form.email,
            service: form.service,
            message: form.message,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.errors?.[0]?.message ||
            data?.error ||
            "Failed to send message"
        );
      }

      setSubmitted(true);

      setForm({
        name: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (err) {
      console.error("Contact form error:", err);

      setError(
        "We couldn't send your request. Please call us at 617-368-0505."
      );
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-5 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
          <CheckCircle size={32} className="text-accent" />
        </div>

        <h3
          className="text-2xl font-extrabold text-foreground"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Message Sent!
        </h3>

        <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
          Thanks for reaching out. We'll get back to you within 24 hours with
          your free estimate.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-bold text-primary hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full bg-input-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary/40 transition-colors";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
            Full Name
          </label>

          <input
            type="text"
            required
            placeholder="John Smith"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
            Phone
          </label>

          <input
            type="tel"
            placeholder="(513) 000-0000"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
          Email
        </label>

        <input
          type="email"
          required
          placeholder="you@email.com"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
          Service Needed
        </label>

        <select
          value={form.service}
          onChange={(e) =>
            setForm({ ...form, service: e.target.value })
          }
          className={inputClass}
        >
          <option value="">Select a service...</option>
          <option>Painting</option>
          <option>Drywall Repair / Installation</option>
          <option>Furniture Assembly</option>
          <option>General Installation</option>
          <option>Bathroom Services</option>
          <option>Doors & Windows Services</option>
          <option>Kitchen Services</option>
          <option>Appliance Installation</option>
          <option>Roofing Services</option>
          <option>Multiple Services</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
          Project Details
        </label>

        <textarea
          required
          rows={4}
          placeholder="Describe your project — what needs to be done, approximate size, any special requirements..."
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
          className={`${inputClass} resize-none`}
        />
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={sending}
        className="bg-primary text-primary-foreground font-bold py-4 rounded-lg hover:bg-primary/90 active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        {sending ? "Sending..." : "Send Request"}
        {!sending && <ChevronRight size={16} />}
      </button>
    </form>
  );
}


export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "DM Sans, sans-serif" }}
    >
      <WinterOfferPopup />

      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">

    <button
      onClick={() => scrollTo("hero")}
      className="flex items-center shrink-0"
      aria-label="Hamdan's Home Maintenance"
    >
      <img
        src="/logo.png"
        alt="Hamdan's Home Maintenance LLC"
        className="h-16 sm:h-[68px] w-auto object-contain"
      />
    </button>

    <nav className="hidden md:flex items-center gap-7">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollTo(item.id)}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          {item.label}
        </button>
      ))}
    </nav>

    <div className="flex items-center gap-3 sm:gap-4">
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("open-winter-offer"))}
        aria-label="Winter Offer: Gutter Cleaning"
        className="flex items-center gap-1.5 bg-accent/10 text-accent hover:bg-accent/20 font-bold text-xs px-3 py-2 rounded-full transition-colors"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        <Snowflake size={15} />
        <span className="hidden sm:inline">Winter Offer</span>
      </button>

      <a
        href="tel:6173680505"
        className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/75 transition-colors"
      >
        <Phone size={14} />
        Call Us
      </a>

      <button
        onClick={() => scrollTo("contact")}
        className="hidden md:block bg-accent text-accent-foreground text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-accent/90 transition-colors"
      >
        Free Estimate
      </button>

      <button
        className="md:hidden text-foreground"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </div>

  </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border px-6 py-5 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left text-sm text-muted-foreground hover:text-foreground py-1"
              >
                {item.label}
              </button>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-border">
              <a
                href="tel:6173680505"
                className="flex items-center gap-2 text-sm font-bold text-primary"
              >
                <Phone size={14} /> Call NOW
              </a>
              <button
                onClick={() => scrollTo("contact")}
                className="bg-accent text-accent-foreground text-sm font-bold px-5 py-2.5 rounded-lg w-full"
              >
                Free Estimate
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="hero"
        className="relative overflow-hidden pt-20 min-h-screen flex items-center bg-primary"
      >
        {/* Photo (right side) */}
        <div className="absolute inset-y-0 right-0 hidden md:block md:w-[60%]">
          <img
            src="/images/hero-hamdan.webp"
            alt="Hamdan, owner of Hamdan's Home Maintenance, standing in front of a home"
            className="w-full h-full object-cover object-top"
          />
          {/* Navy fade from the left */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, transparent) 30%, transparent 75%)",
            }}
          />
        </div>

        {/* Copy */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 py-16 md:py-24">
          <div className="max-w-xl lg:max-w-2xl">
            <h1
              className="text-[clamp(2.6rem,5.6vw,4.4rem)] font-extrabold text-white leading-[1.05]"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              Reliable Home Repairs.
              <br />
              <span className="text-accent">Professional Results.</span>
            </h1>
            <svg
              viewBox="0 0 400 20"
              className="w-72 sm:w-96 h-5 mt-3 mb-6 text-accent"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 16 C100 2, 300 2, 398 14"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>

            <p className="text-white/90 text-base md:text-lg leading-relaxed mb-9 max-w-lg">
              From painting and drywall repairs to doors, windows,
              installations, and general home maintenance — we help keep your
              home looking its best.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-10">
              <div className="flex items-center gap-3">
                <ShieldCheck size={36} className="text-accent shrink-0" strokeWidth={1.6} />
                <span className="text-white text-sm leading-tight">
                  Licensed &amp;
                  <br />
                  Insured
                </span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-accent/60" />
              <div className="flex items-center gap-3">
                <Handshake size={36} className="text-accent shrink-0" strokeWidth={1.6} />
                <span className="text-white text-sm leading-tight">
                  Free
                  <br />
                  Estimates
                </span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-accent/60" />
              <div className="flex items-center gap-3">
                <Home size={36} className="text-accent shrink-0" strokeWidth={1.6} />
                <span className="text-white text-sm leading-tight">
                  Serving
                  <br />
                  Cincinnati &amp; Dayton, OH
                </span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollTo("contact")}
                className="bg-accent text-accent-foreground font-bold px-8 py-4 rounded-xl hover:brightness-95 transition-all flex items-center gap-2.5 text-base"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                <Calculator size={20} /> Get a Free Estimate <ChevronRight size={18} />
              </button>
              <a
                href="tel:6173680505"
                className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-all flex items-center gap-2.5 text-base"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                <Phone size={18} /> Call Now
              </a>
            </div>

            {/* Mobile photo */}
            <div className="md:hidden mt-10 -mx-6 sm:-mx-8 relative">
              <img
                src="/images/hero-hamdan.webp"
                alt="Hamdan, owner of Hamdan's Home Maintenance, standing in front of a home"
                className="w-full h-[420px] object-cover object-top"
              />
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-secondary/60">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">
              What We Do
            </span>
            <h2
              className="text-4xl font-extrabold text-primary mt-2"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              Our Services
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg text-sm leading-relaxed">
              From a single repair to a full room refresh — we handle it all
              with care and precision.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-start">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us" className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">
              Our Promise
            </span>
            <h2
              className="text-4xl font-extrabold mt-2"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              Why Homeowners Choose Us
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <h3
                    className="text-base font-extrabold"
                    style={{ fontFamily: "Manrope, sans-serif" }}
                  >
                    {p.label}
                  </h3>
                  <p className="text-primary-foreground/65 text-sm leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="process" className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">
              Simple Process
            </span>
            <h2
              className="text-4xl font-extrabold text-primary mt-2"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              How It Works
            </h2>
            <p className="text-muted-foreground mt-3 text-sm max-w-md leading-relaxed">
              Getting your home fixed up is easier than you think. Three steps
              is all it takes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <div key={step.number} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[55%] right-[-10%] h-px bg-border" />
                )}
                <p
                  className="text-6xl font-extrabold text-muted/70 mb-5 leading-none"
                  style={{ fontFamily: "Manrope, sans-serif" }}
                >
                  {step.number}
                </p>
                <h3
                  className="text-lg font-extrabold text-foreground mb-2"
                  style={{ fontFamily: "Manrope, sans-serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-secondary/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">
              Happy Clients
            </span>
            <h2
              className="text-4xl font-extrabold text-primary mt-2"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              What People Are Saying
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-card rounded-xl p-7 border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex gap-0.5 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-7">
                  "{t.text}"
                </p>
                <div>
                  <p
                    className="font-bold text-sm"
                    style={{ fontFamily: "Manrope, sans-serif" }}
                  >
                    {t.name}
                  </p>
                  <p className="text-muted-foreground text-xs flex items-center gap-1 mt-1">
                    <MapPin size={10} /> {t.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 bg-accent">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="text-3xl font-extrabold text-white leading-snug"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              Ready to get started?
            </h2>
            <p className="text-white/75 mt-2 text-sm">
              Call us or send a message — estimates are always free.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="tel:6173680505"
              className="bg-white text-accent font-bold px-7 py-4 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-2 text-sm"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              <Phone size={17} /> Call Us
            </a>
            <button
              onClick={() => scrollTo("contact")}
              className="border-2 border-white text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition-colors text-sm"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              Send a Message
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1fr_1.2fr] gap-16">
          <div>
            <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">
              Get in Touch
            </span>
            <h2
              className="text-4xl font-extrabold text-primary mt-2 mb-5"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              Request a Free Estimate
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-10 max-w-sm">
              Tell us about your project and we'll get back to you within 24
              hours with a clear, no-obligation quote.
            </p>
            <div className="flex flex-col gap-5">
              <a href="tel:6173680505" className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors shrink-0">
                  <Phone size={17} className="text-accent" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Phone
                  </p>
                  <p className="text-sm font-bold text-foreground mt-0.5">
                    Call Us
                  </p>
                </div>
              </a>
              <a
                href="mailto:hamdanshomemaintenance@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors shrink-0">
                  <Mail size={17} className="text-accent" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Email
                  </p>
                  <p className="text-sm font-bold text-foreground mt-0.5 break-all">
                    hamdanshomemaintenance@gmail.com
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin size={17} className="text-accent" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Service Area
                  </p>
                  <p className="text-sm font-bold text-foreground mt-0.5">
                    The Greater Cincinnati & Dayton Areas
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-primary-foreground py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <p
              className="font-extrabold text-sm tracking-tight"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              HAMDANS  HOME  MAINTENANCE  LLC
            </p>
            <p className="text-primary-foreground/50 text-xs mt-1">
              The Greater Cincinnati & Dayton Areas · Licensed & Insured
            </p>
          </div>
          <div className="flex gap-6 text-sm text-primary-foreground/60">
            <a
              href="tel:6173680505"
              className="hover:text-primary-foreground transition-colors"
            >
              Call Us
            </a>
            <a
              href="mailto:hamdanshomemaintenance@gmail.com"
              className="hover:text-primary-foreground transition-colors"
            >
              Email Us
            </a>
          </div>
          <p className="text-primary-foreground/35 text-xs">
            © 2026 Hamdans Home Maintenance LLC
          </p>
        </div>
      </footer>
    </div>
  );
}
