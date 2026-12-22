import { Link } from "react-router-dom";
import { CheckCircle, XCircle } from "lucide-react";

const storePlans = [
  {
    name: "Starter Store",
    price: "$279",
    note: "One time. For a new or small store that needs a clean, complete build.",
    cta: "Start with Starter",
    pkg: "Starter Store ($279)",
    features: [
      "Up to 20 products uploaded and set up",
      "Up to 5 pages: Home, Collection, Product, About, Contact",
      "Up to 5 collections",
      "Free theme, designed around your brand",
      "Up to 3 free apps set up",
      "Payment, shipping zones and basic tax settings connected",
      "Mobile first build, tested on real phones",
      "2 revision rounds included",
      "Delivery in 13 to 15 days after your content arrives",
      "30 days of support after launch",
    ],
  },
  {
    name: "Growth Store",
    price: "$479",
    note: "One time. For a growing store that needs more pages, more products and stronger product pages.",
    cta: "Start with Growth",
    pkg: "Growth Store ($479)",
    features: [
      "Up to 50 products uploaded and set up",
      "Up to 10 pages",
      "Up to 10 collections",
      "Premium theme set up, licence bought by you in your name",
      "Up to 5 apps set up",
      "Product page conversion sections",
      "Basic speed optimization",
      "3 revision rounds included",
      "Delivery in 13 to 15 days after your content arrives",
      "30 days of support after launch",
    ],
  },
  {
    name: "Custom Development",
    price: "From $949",
    note: "For large catalogs, migrations and custom functionality. Exact price after a short review.",
    cta: "Book a discovery call",
    pkg: "Custom Development (from $949)",
    features: [
      "Large product catalogs",
      "Migration from WooCommerce, Magento or BigCommerce",
      "Custom Liquid sections and functionality",
      "Custom app and API work, scoped before we start",
      "Written scope and price before any work begins",
    ],
  },
];

const carePlans = [
  {
    name: "Maintenance Care",
    price: "$89",
    note: "Per month. Up to 4 small changes each month, theme and app update checks, backup and security checks, checkout testing and a monthly report. We reply within 1 business day, and small changes are done in 2 to 3 business days.",
    cta: "Start Maintenance Care",
    pkg: "Maintenance Care ($89/month)",
  },
  {
    name: "Maintenance Growth",
    price: "$179",
    note: "Per month. Up to 10 changes each month, priority support, product page tweaks, monthly report and a monthly call. We reply the same business day, and changes are done in 1 to 2 business days.",
    cta: "Start Maintenance Growth",
    pkg: "Maintenance Growth ($179/month)",
  },
];

const extras: [string, string][] = [
  ["Extra product upload and setup", "$4 per product"],
  ["Extra page", "$39 per page"],
  ["Extra revision round", "$25"],
  ["Extra app setup", "$25 per app"],
  ["Rush delivery", "$79"],
];

const included = [
  "Store design and build within the limits of your plan",
  "Product, collection and page setup within the plan limits",
  "Payment gateway, shipping zones and basic tax settings connected",
  "Domain connection",
  "Mobile first build, tested on real phones",
  "30 days of support after launch on store plans",
];

const notIncluded = [
  "Premium theme licence, paid by you directly to the theme maker, in your name",
  "Your Shopify plan subscription",
  "Paid app subscriptions you choose to run",
  "Product photos, descriptions and logo, you provide these and we build around them",
  "Copywriting, photography and logo design",
  "Custom app development and headless builds, these sit in Custom Development",
  "Ads and SEO retainers",
  "Ongoing maintenance after the 30 days support, covered by a care plan if you want it",
];

const Pricing = () => (
  <main className="min-h-screen bg-[#0a0f1e] text-white px-6 py-24">
    <div className="max-w-6xl mx-auto space-y-16">
      <header className="space-y-4 text-center">
        <h1 className="text-4xl md:text-5xl font-black">Shopify Pricing</h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Published pricing with clear limits. You know exactly what is included, what is not, and what extra work costs before you pay anything.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-6 items-stretch">
        {storePlans.map((plan) => (
          <div key={plan.name} className="rounded-2xl border border-white/10 p-8 space-y-5 flex flex-col">
            <h2 className="text-2xl font-bold">{plan.name}</h2>
            <p className="text-5xl font-black">{plan.price}</p>
            <p className="text-white/70">{plan.note}</p>
            <ul className="space-y-3 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-white/80">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link to={`/strategy-call?package=${encodeURIComponent(plan.pkg)}`} className="inline-block text-center rounded-full bg-[#f9a825] text-black font-bold px-6 py-3">
              {plan.cta}
            </Link>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center">Monthly care plans</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {carePlans.map((plan) => (
            <div key={plan.name} className="rounded-2xl border border-white/10 p-8 space-y-4">
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className="text-5xl font-black">{plan.price}<span className="text-lg text-white/60">/month</span></p>
              <p className="text-white/70">{plan.note}</p>
              <p className="text-white/60 text-sm">No long term contract. Cancel any month. Unused changes do not roll over, and new features are quoted separately before we build them.</p>
              <Link to={`/strategy-call?package=${encodeURIComponent(plan.pkg)}`} className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3">
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="text-center text-white/60">
          Full detail is on the <Link to="/services/shopify-maintenance-services" className="text-[#f9a825]">Shopify maintenance services</Link> page.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-2xl border border-white/10 p-8">
          <h2 className="text-2xl font-bold mb-6">Included in every store plan</h2>
          <ul className="space-y-3">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                <CheckCircle className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 p-8">
          <h2 className="text-2xl font-bold mb-6">Not included</h2>
          <ul className="space-y-3">
            {notIncluded.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                <XCircle className="w-4 h-4 mt-0.5 text-white/40 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center">Extra work, priced up front</h2>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left">
            <tbody>
              {extras.map(([item, price]) => (
                <tr key={item} className="border-b border-white/10 last:border-0">
                  <td className="px-6 py-4 text-white/80">{item}</td>
                  <td className="px-6 py-4 font-bold text-right">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-white/60 text-center max-w-2xl mx-auto">
          Payment is 50 percent to start and 50 percent before launch. Your store, domain, theme licence and apps stay in your name, and access is handed back to you when the work is done.
        </p>
      </section>

      <section className="space-y-4 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center">Common pricing questions</h2>
        <div className="space-y-4 text-white/70">
          <p><strong className="text-white">What if I have more than 20 products?</strong> Extra products are $4 each on Starter, or choose Growth which covers up to 50. Large catalogs are quoted under Custom Development.</p>
          <p><strong className="text-white">Who buys the premium theme?</strong> You do, directly from the theme maker, in your name. That way the licence is yours forever and never tied to us.</p>
          <p><strong className="text-white">What do you need from me to start?</strong> Your product photos, descriptions, prices and logo. The delivery clock starts when your content arrives.</p>
          <p><strong className="text-white">Can I cancel maintenance?</strong> Yes, any month. There is no long term contract on care plans.</p>
          <p><strong className="text-white">What counts as a small change?</strong> A banner, text, image, price, collection or product update. A new page, a new section or new functionality is not a small change and is quoted separately before we build it.</p>
          <p><strong className="text-white">What counts as urgent?</strong> Your store is down, checkout is not working, or payments are failing. Urgent issues get priority the same business day on Maintenance Growth, and first in line the next business day on Maintenance Care.</p>
          <p><strong className="text-white">How fast do you reply?</strong> Within 1 business day on Maintenance Care, and the same business day on Maintenance Growth.</p>
        </div>
      </section>

      <p className="text-white/60 text-center">
        Not sure which plan fits? <Link to="/contact" className="text-[#f9a825]">Contact us</Link> with your store link and we will reply with exact next steps.
      </p>
    </div>
  </main>
);

export default Pricing;
