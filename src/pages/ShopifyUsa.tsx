import { Link } from "react-router-dom";

const faqs = [
  {
    q: "Do you have an office in the USA?",
    a: "No, and we do not claim one. NawazBuilds is a remote Shopify development studio serving US brands online. You get published USD pricing, a written scope before work starts, and direct access to the developer building your store instead of an account manager passing messages along.",
  },
  {
    q: "How much does Shopify development cost for a US store?",
    a: "Starter Store is $279 one time for up to 20 products, 5 pages and 5 collections, with 2 revision rounds. Growth Store is $479 one time for up to 50 products and 10 pages, with 3 revision rounds. Custom development starts at $949 for larger catalogs, migrations and custom functionality. Maintenance starts at $89 per month. Anything outside a package is priced in writing before it is built.",
  },
  {
    q: "How long does a store build take?",
    a: "Starter and Growth store builds are delivered in 13 to 15 days after your content arrives. Custom projects get their timeline in the written scope, based on catalog size and the features involved, before you approve anything.",
  },
  {
    q: "Can you set up US shipping and sales tax settings?",
    a: "Yes. We configure shipping zones for the states you sell to, rate rules for the carriers and services you use, and the tax settings inside Shopify so checkout calculates the way your business needs. Tax registration and filing advice stays with your accountant. We set up the store side correctly and flag anything that needs a professional decision from your side.",
  },
  {
    q: "Can my store keep selling while you work on it?",
    a: "Yes. Work happens on a duplicate of your live theme. Your customers keep shopping on the current store, and the new version is published only after you review and approve it.",
  },
  {
    q: "Do you migrate stores to Shopify from Magento or WooCommerce?",
    a: "Yes. Migration covers products, collections, customers and orders where the platform allows, plus a redirect map so your existing Google rankings land on the right new pages instead of 404 errors. The redirect map is planned before the move, not patched after it.",
  },
  {
    q: "What does maintenance cover after launch?",
    a: "Maintenance Care is $89 per month for 4 changes, with a reply within 1 business day and work done in 2 to 3 days. Maintenance Growth is $179 per month for 10 changes, with same day replies and work done in 1 to 2 days. Urgent cover is for a store that is down, a broken checkout or failing payments.",
  },
  {
    q: "Who owns the store and the code?",
    a: "You do. Your store, domain, theme licence and apps stay in your name, and collaborator access is handed back when the project ends. Nothing is held back to keep you as a client.",
  },
];

const process = [
  {
    title: "Strategy call and store review",
    text: "We look at your current store or your plan for a new one, what you sell, where you ship in the US, and what is actually blocking sales. If a cheaper fix solves the problem, we say so on the call.",
  },
  {
    title: "Written scope and fixed price",
    text: "You receive exactly what will be built, what it costs and how long it takes, in writing, before any work starts. If the scope grows later, the addition is priced and approved by you first. No open ended hourly billing.",
  },
  {
    title: "Build on a duplicate theme",
    text: "Design and development happen on a copy of your theme, so your live store keeps selling. Product pages, collections, cart and checkout flow are built for how American shoppers actually buy: clear shipping costs, honest delivery times and no surprises at checkout.",
  },
  {
    title: "US setup and testing",
    text: "Shipping zones, tax settings, payment methods and email notifications are configured and tested with real test orders, including addresses in different states, before anything goes live.",
  },
  {
    title: "Launch, walkthrough and support",
    text: "After your approval the new theme is published in a planned step. You get a walkthrough of what changed and how to run it, defects in the delivered work are fixed as part of the project, and ongoing changes can move into a maintenance plan.",
  },
];

const ShopifyUsa = () => (
  <main className="min-h-screen bg-[#0a0f1e] text-white px-6 py-20">
    <div className="max-w-6xl mx-auto space-y-20">
      <section className="space-y-6">
        <p className="text-[#f9a825] font-bold tracking-widest uppercase text-sm">
          Shopify Development Agency for US Brands
        </p>
        <h1 className="text-5xl md:text-6xl font-black leading-[1.05] tracking-tight">
          Shopify Development Services in the USA
        </h1>
        <img
          src="/shopify-usa.webp"
          alt="Shopify store dashboard with parcels and a United States map for USA brands"
          width={1200}
          height={675}
          className="w-full rounded-3xl border border-white/10 object-cover"
        />
        <p className="text-white/70 text-lg leading-relaxed">
          NawazBuilds designs, builds, migrates and maintains Shopify stores for
          brands selling in the United States, delivered remotely with published
          USD pricing. A complete Starter Store is $279 one time, a Growth Store
          is $479, and custom development starts at $949. You work directly with
          the developer writing your code, with the scope and price agreed in
          writing before work begins.
        </p>
        <p className="text-white/70 leading-relaxed">
          We are honest about the model: there is no US office and no sales team.
          What US store owners get instead is agency level process without agency
          layers, pricing published on this page instead of a quote call, and a
          store set up properly for American shoppers from day one.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/strategy-call"
            className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3"
          >
            Book a strategy call
          </Link>
          <Link
            to="/pricing"
            className="inline-block rounded-full border border-white/30 font-bold px-6 py-3"
          >
            See full pricing
          </Link>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-white/80">
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Fixed price in writing</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">13 to 15 day Starter and Growth builds</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Direct developer access</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">No US office claim</span>
        </div>
      </section>
      <aside className="rounded-3xl border border-[#f9a825]/30 bg-gradient-to-br from-[#f9a825]/15 to-white/5 p-8 grid md:grid-cols-3 gap-6 text-center">
        <div><p className="text-3xl font-black text-[#f9a825]">$279</p><p className="text-white/70 mt-1">Starter Store, one time</p></div>
        <div><p className="text-3xl font-black text-[#f9a825]">$479</p><p className="text-white/70 mt-1">Growth Store, one time</p></div>
        <div><p className="text-3xl font-black text-[#f9a825]">From $949</p><p className="text-white/70 mt-1">Custom development</p></div>
      </aside>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Built for how US shoppers buy</h2>
        <p className="text-white/70 leading-relaxed">
          A store selling across the United States has setup details a generic
          theme install misses. Shipping expectations differ between the East
          Coast and Hawaii. Sales tax settings depend on where you have nexus.
          Shoppers compare your delivery promise against marketplaces that show
          exact dates. We build those details into the store instead of leaving
          them as checkout surprises, because surprise shipping costs and vague
          delivery times are where US carts get abandoned.
        </p>
        <ul className="space-y-3 text-white/70 leading-relaxed list-disc pl-6">
          <li>USD pricing, US address formats and state by state shipping zones configured and tested</li>
          <li>Sales tax settings inside Shopify matched to the states where you collect, ready for your accountant to confirm</li>
          <li>Shipping rates and delivery messaging that set honest expectations before checkout, not after it</li>
          <li>Product pages that answer size, shipping and returns questions where the shopper is deciding</li>
          <li>Mobile first layouts, because most US store traffic arrives on a phone</li>
          <li>Speed work inside the theme, so pages stay fast without stacking apps on top of each other</li>
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">What we build for US Shopify brands</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 p-6 space-y-3">
            <h3 className="text-xl font-bold">New store builds and redesigns</h3>
            <p className="text-white/70 leading-relaxed">
              Complete store design and build, or a redesign of a store that has
              outgrown its first theme. See our{" "}
              <Link to="/services/shopify-development-services" className="text-[#f9a825]">
                Shopify development services
              </Link>{" "}
              for the full scope.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 space-y-3">
            <h3 className="text-xl font-bold">Custom Liquid development</h3>
            <p className="text-white/70 leading-relaxed">
              Sections and features your theme cannot do in the editor, built in
              code instead of another monthly app subscription. Details on{" "}
              <Link to="/services/custom-liquid-development" className="text-[#f9a825]">
                custom Liquid development
              </Link>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 space-y-3">
            <h3 className="text-xl font-bold">Migration to Shopify</h3>
            <p className="text-white/70 leading-relaxed">
              Moves from Magento, WooCommerce and other platforms with products,
              customers and a redirect map that protects your Google rankings.
              Start with{" "}
              <Link to="/services/shopify-migration-services" className="text-[#f9a825]">
                Shopify migration services
              </Link>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 space-y-3">
            <h3 className="text-xl font-bold">Maintenance and ongoing changes</h3>
            <p className="text-white/70 leading-relaxed">
              A developer who already knows your store, handling changes every
              month at a fixed price. Plans are on the{" "}
              <Link to="/services/shopify-maintenance-services" className="text-[#f9a825]">
                Shopify maintenance services
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
        <p className="text-white/70 leading-relaxed">
          Search visibility is handled by our sister studio{" "}
          <a href="https://www.rankvelt.com/shopify-seo-services" className="text-[#f9a825]">
            RankVelt
          </a>
          , so the store we build and the SEO that fills it stay joined up instead
          of being two separate vendors blaming each other.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Published USD pricing</h2>
        <p className="text-white/70 leading-relaxed">
          The same prices apply to every US client. No quote call is needed to
          learn what a store costs.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm md:text-base">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="p-4 font-bold">Package</th>
                <th className="p-4 font-bold">Price</th>
                <th className="p-4 font-bold">Includes</th>
              </tr>
            </thead>
            <tbody className="text-white/70">
              <tr className="border-b border-white/10">
                <td className="p-4 font-bold text-white">Starter Store</td>
                <td className="p-4">$279 one time</td>
                <td className="p-4">Up to 20 products, 5 pages, 5 collections, 2 revision rounds, delivered in 13 to 15 days after content arrives</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="p-4 font-bold text-white">Growth Store</td>
                <td className="p-4">$479 one time</td>
                <td className="p-4">Up to 50 products, 10 pages, 3 revision rounds, delivered in 13 to 15 days after content arrives</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="p-4 font-bold text-white">Custom Development</td>
                <td className="p-4">From $949</td>
                <td className="p-4">Large catalogs, migrations, custom functionality and Shopify Plus work, scoped and priced in writing first</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="p-4 font-bold text-white">Maintenance Care</td>
                <td className="p-4">$89 per month</td>
                <td className="p-4">4 changes per month, reply within 1 business day, work done in 2 to 3 days</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Maintenance Growth</td>
                <td className="p-4">$179 per month</td>
                <td className="p-4">10 changes per month, same day reply, work done in 1 to 2 days</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-white/70 leading-relaxed">
          Extras are priced up front too: an added product is $4, an added page is
          $39, an extra revision round is $25, app setup is $25 and rush delivery
          is $79. Full limits are on the{" "}
          <Link to="/pricing" className="text-[#f9a825]">
            pricing page
          </Link>
          .
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">How a project runs</h2>
        <ol className="space-y-6">
          {process.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f9a825] font-black text-black">
                {index + 1}
              </span>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-white/70 leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Recent client work</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 p-6 space-y-3">
            <h3 className="text-xl font-bold">District 99, streetwear</h3>
            <p className="text-white/70 leading-relaxed">
              Social traffic was arriving but not buying. The store was slow,
              messy on mobile and hard to trust. We rebuilt it with a clean
              premium design, optimized images, a clear add to cart path and a
              mobile experience built first instead of last.
            </p>
            <Link to="/case-studies/District99" className="text-[#f9a825] font-bold">
              Read the District 99 case study
            </Link>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 space-y-3">
            <h3 className="text-xl font-bold">Kith Editorial, footwear and lifestyle</h3>
            <p className="text-white/70 leading-relaxed">
              Content and shopping felt disconnected, so readers rarely became
              buyers. We merged stories and shop into one flow with shop the look
              product access and a slide out cart, so interest turns into a
              purchase without extra steps.
            </p>
            <Link to="/case-studies/kith-store" className="text-[#f9a825] font-bold">
              Read the Kith Editorial case study
            </Link>
          </div>
        </div>
        <p className="text-white/70 leading-relaxed">
          More projects are on the{" "}
          <Link to="/case-studies" className="text-[#f9a825]">
            case studies page
          </Link>
          . Store links are not shared publicly, which is the same privacy your
          store would get.
        </p>
      </section>

      <section className="space-y-6 rounded-3xl border border-[#f9a825]/30 bg-[#f9a825]/5 p-8">
        <h2 className="text-3xl font-black">From my desk: what US stores usually get wrong</h2>
        <p className="text-white/70 leading-relaxed">In my experience, US stores rarely fail because the homepage is ugly. They leak money in the setup underneath: one shipping promise for the whole country, sales tax settings nobody tested, and product pages that hide delivery cost until checkout. American shoppers compare you with marketplaces that show the full price and delivery date immediately, so every surprise feels like a reason to leave.</p>
        <p className="text-white/70 leading-relaxed">That is why I test a US build with orders to different states, a free shipping threshold from both sides, and the cart on a phone before launch. Theme customization, custom Liquid features and speed optimization only earn their keep when checkout tells the truth. Boring checks, done early, are what protect the design work.</p>
        <p className="text-white/60 text-sm">Nawaz Ahmad, founder and developer at NawazBuilds</p>
        <h3 className="text-2xl font-bold">More questions US owners ask</h3>
        <p className="text-white/70 leading-relaxed"><strong className="text-white">Should I hire a Shopify developer or use a theme only?</strong> Start with a theme if it fits your products and checkout needs. Hire a developer when theme customization, app integration, migration or speed problems start costing sales.</p>
        <p className="text-white/70 leading-relaxed"><strong className="text-white">Can you fix a slow Shopify store without a rebuild?</strong> Often yes. We check theme code, app bloat, image weight and scripts first, then recommend a fix, a redesign or a rebuild based on what we find.</p>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Questions US store owners ask</h2>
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
        <h2 className="text-3xl font-black">Planning a US Shopify store?</h2>
        <p className="text-white/70 leading-relaxed max-w-2xl mx-auto">
          Book a strategy call and bring your current store or your idea. You will
          leave with a clear scope, a fixed price and an honest answer on whether
          you need a rebuild, a fix or nothing yet.
        </p>
        <Link
          to="/strategy-call"
          className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3"
        >
          Book a strategy call
        </Link>
      </section>
    </div>
  </main>
);

export default ShopifyUsa;
