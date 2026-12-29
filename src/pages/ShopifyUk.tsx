import { Link } from "react-router-dom";

const faqs = [
  {
    "q": "Do you have an office in the UK?",
    "a": "No, and we do not claim one. NawazBuilds is a remote Shopify development studio. You get published pricing, a written scope and direct access to the developer building your store."
  },
  {
    "q": "How much does Shopify development cost for a UK store?",
    "a": "Starter Store is $279 one time, Growth Store is $479, custom development starts at $949 and maintenance starts at $89 per month. Packages are published in US dollars while your store sells in pounds."
  },
  {
    "q": "Can you set up UK VAT and courier shipping in Shopify?",
    "a": "Yes. We configure VAT settings and shipping zones and rates for the couriers you use. VAT registration and filing advice stays with your accountant."
  },
  {
    "q": "Can my store sell to the EU as well as the UK?",
    "a": "Yes. We set up markets, currency and shipping profiles for the countries you serve, with delivery and customs messaging your customers can understand before checkout."
  },
  {
    "q": "Can you redesign my store without stopping sales?",
    "a": "Yes. Work happens on a duplicate theme. Your live store keeps selling, and the new version is published only after you review and approve it."
  },
  {
    "q": "How long does a Shopify store build take?",
    "a": "Starter and Growth builds are delivered in 13 to 15 days after your content arrives. Custom timelines are written into the scope before you approve."
  },
  {
    "q": "Who owns the store and the code?",
    "a": "You do. Your store, domain, theme licence and apps stay in your name, and collaborator access is handed back when the project ends."
  }
];

const ShopifyUk = () => (
  <main className="min-h-screen bg-[#0a0f1e] text-white px-6 py-20">
    <div className="max-w-5xl mx-auto space-y-16">
      <section className="space-y-6">
        <p className="text-[#f9a825] font-bold tracking-widest uppercase text-sm">Shopify Development Agency for UK Brands</p>
        <h1 className="text-5xl md:text-6xl font-black leading-[1.05] tracking-tight">Shopify Development Services in the UK</h1>
        <img src="/shopify-uk.webp" alt="Shopify store dashboard with parcels and a United Kingdom map for UK brands" width={1200} height={675} className="w-full rounded-3xl border border-white/10 object-cover" />
        <p className="text-white/70 text-lg leading-relaxed">NawazBuilds designs, builds, migrates and maintains Shopify stores for brands selling in the United Kingdom, delivered remotely with published pricing. A Starter Store is $279 one time, a Growth Store is $479, and custom Shopify development starts at $949. Your store sells in pounds, and you work directly with the developer writing your code.</p>
        <p className="text-white/70 leading-relaxed">We are honest about the model: there is no UK office and no sales team. UK owners get a written scope, fixed price, duplicate theme build and direct developer access instead of agency layers.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/strategy-call" className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3">Book a strategy call</Link>
          <Link to="/pricing" className="inline-block rounded-full border border-white/30 font-bold px-6 py-3">See full pricing</Link>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-white/80">
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Starter Store $279</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Growth Store $479</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Custom from $949</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Maintenance from $89 per month</span>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Built for how UK shoppers buy</h2>
        <p className="text-white/70 leading-relaxed">UK shoppers expect the full price early: pounds, VAT handled the way you sell, delivery cost and delivery day before checkout. Selling beyond Great Britain adds more detail, from Northern Ireland to EU customers and customs messaging. We build those details into the store instead of leaving them as checkout surprises.</p>
        <ul className="space-y-3 text-white/70 leading-relaxed list-disc pl-6">
          <li>GBP pricing, UK address formats and postcode based shipping zones configured and tested</li>
          <li>VAT settings inside Shopify matched to how you sell, including VAT inclusive display, ready for your accountant to confirm</li>
          <li>Royal Mail, DPD, Evri or your courier rates, with next day and standard delivery promises kept honest</li>
          <li>Northern Ireland, Highlands and islands delivery rules separated where your courier charges differently</li>
          <li>EU and international markets setup where needed, with currency and shipping profiles kept clean</li>
          <li>Mobile first product pages, speed optimization inside the theme and app cleanup instead of app stacking</li>
        </ul>
      </section>

      <section className="space-y-6 rounded-3xl border border-[#f9a825]/30 bg-[#f9a825]/5 p-8">
        <h2 className="text-3xl font-black">From my desk: what UK stores usually get wrong</h2>
          <p className="text-white/70 leading-relaxed">In my experience, UK stores lose sales on trust details more than on design. Delivery is promised in one place and priced differently at checkout. Returns information is buried. A Highland postcode gets the same promise as London, then the courier bill arrives. None of that shows in a design mockup, and all of it shows in support emails.</p>
          <p className="text-white/70 leading-relaxed">So I check a UK build from the shopper side: a London order, a Highlands order, a Northern Ireland order, the returns page from a product page, and the full price before the payment step. When those paths are clean, the design finally gets a fair chance to sell.</p>
        <p className="text-white/60 text-sm">Nawaz Ahmad, founder and developer at NawazBuilds</p>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Shopify services owners ask us for</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 p-6 space-y-3"><h3 className="text-xl font-bold">Store design, redesign and theme customization</h3><p className="text-white/70 leading-relaxed">New Shopify web design, store redesign and theme customization built mobile first, with product pages and collection pages that answer buying questions early. See <Link to="/services/shopify-development-services" className="text-[#f9a825]">Shopify development services</Link>.</p></div>
          <div className="rounded-2xl border border-white/10 p-6 space-y-3"><h3 className="text-xl font-bold">Custom Liquid and app integration</h3><p className="text-white/70 leading-relaxed">Custom sections and features in code where the theme editor stops, plus app setup and cleanup so speed optimization is not undone by app bloat. See <Link to="/services/custom-liquid-development" className="text-[#f9a825]">custom Liquid development</Link>.</p></div>
          <div className="rounded-2xl border border-white/10 p-6 space-y-3"><h3 className="text-xl font-bold">Migration to Shopify</h3><p className="text-white/70 leading-relaxed">Magento, WooCommerce and other platform moves with products, customers, orders where allowed, and a redirect map planned before launch. See <Link to="/services/shopify-migration-services" className="text-[#f9a825]">Shopify migration services</Link>.</p></div>
          <div className="rounded-2xl border border-white/10 p-6 space-y-3"><h3 className="text-xl font-bold">Maintenance and store management</h3><p className="text-white/70 leading-relaxed">Ongoing changes, checks and small fixes after launch at a fixed monthly price. See <Link to="/services/shopify-maintenance-services" className="text-[#f9a825]">Shopify maintenance services</Link>.</p></div>
        </div>
        <p className="text-white/70 leading-relaxed">Search visibility is handled by our sister studio <a href="https://www.rankvelt.com/shopify-seo-services" className="text-[#f9a825]">RankVelt</a>, so development and Shopify SEO stay joined up.</p>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Published pricing, no quote call needed</h2>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm md:text-base">
            <thead><tr className="border-b border-white/10 bg-white/5"><th className="p-4 font-bold">Package</th><th className="p-4 font-bold">Price</th><th className="p-4 font-bold">Includes</th></tr></thead>
            <tbody className="text-white/70">
              <tr className="border-b border-white/10"><td className="p-4 font-bold text-white">Starter Store</td><td className="p-4">$279 one time</td><td className="p-4">Up to 20 products, 5 pages, 5 collections, 2 revision rounds, 13 to 15 days after content arrives</td></tr>
              <tr className="border-b border-white/10"><td className="p-4 font-bold text-white">Growth Store</td><td className="p-4">$479 one time</td><td className="p-4">Up to 50 products, 10 pages, 3 revision rounds</td></tr>
              <tr className="border-b border-white/10"><td className="p-4 font-bold text-white">Custom Development</td><td className="p-4">From $949</td><td className="p-4">Large catalogs, migrations, custom functionality and Shopify Plus work, scoped in writing first</td></tr>
              <tr><td className="p-4 font-bold text-white">Maintenance</td><td className="p-4">$89 or $179 per month</td><td className="p-4">Care covers 4 changes, Growth covers 10 changes</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-white/70 leading-relaxed">Extras are published too: added product $4, added page $39, extra revision round $25, app setup $25, rush delivery $79. Full limits are on the <Link to="/pricing" className="text-[#f9a825]">pricing page</Link>.</p>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Questions store owners ask</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="rounded-2xl border border-white/10 p-6">
              <summary className="cursor-pointer font-bold">{faq.q}</summary>
              <p className="mt-3 text-white/70 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#f9a825]/40 bg-[#f9a825]/10 p-8 space-y-4 text-center">
        <h2 className="text-3xl font-black">Planning a UK Shopify store?</h2>
        <p className="text-white/70 leading-relaxed max-w-2xl mx-auto">Bring your current store or your idea. You will leave with a clear scope, a fixed price and an honest answer on whether you need a rebuild, a fix or nothing yet.</p>
        <Link to="/strategy-call" className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3">Book a strategy call</Link>
      </section>
    </div>
  </main>
);

export default ShopifyUk;
