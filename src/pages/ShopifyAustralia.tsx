import { Link } from "react-router-dom";

const faqs = [
  {
    q: "Do you have an office in Australia?",
    a: "No, and we do not claim one. NawazBuilds is a remote Shopify development studio serving Australian brands online. You get published pricing, a written scope before work starts, and direct access to the developer building your store. Calls are booked at a time that works across our time zones, and progress updates are shared in writing so nothing depends on catching someone at a desk.",
  },
  {
    q: "How much does Shopify development cost for an Australian store?",
    a: "Starter Store is $279 one time for up to 20 products, 5 pages and 5 collections, with 2 revision rounds. Growth Store is $479 one time for up to 50 products and 10 pages, with 3 revision rounds. Custom development starts at $949 for larger catalogs, migrations and custom functionality. Maintenance starts at $89 per month. Our packages are published in US dollars, while your store itself is set up to sell in Australian dollars. Anything outside a package is priced in writing before it is built.",
  },
  {
    q: "How long does a store build take?",
    a: "Starter and Growth store builds are delivered in 13 to 15 days after your content arrives. Custom projects get their timeline in the written scope, based on catalog size and the features involved, before you approve anything.",
  },
  {
    q: "Can you set up GST and Australian shipping in Shopify?",
    a: "Yes. We configure your store currency in AUD, GST inclusive price display where that is how you sell, tax settings inside Shopify, and shipping zones and rates for the carriers you use, such as Australia Post or your courier of choice. Whether you must register for GST and how you report it stays with your accountant or tax agent. We set up the store side correctly and flag anything that needs a professional decision from your side.",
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
    text: "We look at your current store or your plan for a new one, what you sell, where in Australia you ship, and what is actually blocking sales. If a cheaper fix solves the problem, we say so on the call.",
  },
  {
    title: "Written scope and fixed price",
    text: "You receive exactly what will be built, what it costs and how long it takes, in writing, before any work starts. If the scope grows later, the addition is priced and approved by you first. No open ended hourly billing.",
  },
  {
    title: "Build on a duplicate theme",
    text: "Design and development happen on a copy of your theme, so your live store keeps selling. Product pages, collections, cart and checkout flow are built for how Australian shoppers actually buy: AUD prices with GST handled the way your business sells, clear delivery costs and honest delivery times for metro and regional addresses.",
  },
  {
    title: "Australian setup and testing",
    text: "AUD pricing, GST settings, shipping zones, payment methods and email notifications are configured and tested with real test orders, including metro and regional postcodes, before anything goes live.",
  },
  {
    title: "Launch, walkthrough and support",
    text: "After your approval the new theme is published in a planned step. You get a walkthrough of what changed and how to run it, defects in the delivered work are fixed as part of the project, and ongoing changes can move into a maintenance plan.",
  },
];

const ShopifyAustralia = () => (
  <main className="min-h-screen bg-[#081426] text-white px-6 py-20">
    <div className="max-w-5xl mx-auto space-y-14">
      <section className="space-y-7 text-center rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] px-6 py-14 md:px-14">
        <p className="inline-block rounded-full border border-[#f9a825]/40 bg-[#f9a825]/10 px-4 py-2 text-[#f9a825] font-bold tracking-widest uppercase text-xs">
          Shopify Development Agency for Australian Brands
        </p>
        <h1 className="text-5xl md:text-6xl font-black leading-[1.05] tracking-tight max-w-3xl mx-auto">
          Shopify Development Services in Australia
        </h1>
        <img
          src="/shopify-australia.webp"
          alt="Shopify store dashboard with parcels and an Australia map for Australian brands"
          width={1200}
          height={675}
          className="w-full rounded-3xl border border-white/10 object-cover"
        />
        <p className="text-white/75 text-lg leading-relaxed max-w-3xl mx-auto">
          NawazBuilds designs, builds, migrates and maintains Shopify stores for
          brands selling in Australia, delivered remotely with published pricing.
          A complete Starter Store is $279 one time, a Growth Store is $479, and
          custom development starts at $949. Your store sells in Australian
          dollars, and you work directly with the developer writing your code,
          with the scope and price agreed in writing before work begins.
        </p>
        <p className="text-white/70 leading-relaxed max-w-3xl mx-auto">
          We are honest about the model: there is no Australian office and no
          sales team. What Australian store owners get instead is agency level
          process without agency layers, pricing published on this page instead
          of a quote call, and a store set up properly for Australian shoppers
          from day one.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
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
        <div className="grid sm:grid-cols-3 gap-4 pt-2 text-left">
          <div className="rounded-2xl bg-black/25 border border-white/10 p-5"><p className="font-black text-[#f9a825]">AUD ready</p><p className="text-white/70 text-sm mt-1">Store sells in Australian dollars, GST display set up your way.</p></div>
          <div className="rounded-2xl bg-black/25 border border-white/10 p-5"><p className="font-black text-[#f9a825]">Metro to regional</p><p className="text-white/70 text-sm mt-1">Postcode shipping zones and honest delivery messaging.</p></div>
          <div className="rounded-2xl bg-black/25 border border-white/10 p-5"><p className="font-black text-[#f9a825]">Published pricing</p><p className="text-white/70 text-sm mt-1">Starter $279, Growth $479, Custom from $949.</p></div>
        </div>
      </section>

      <section className="space-y-6 border-l-2 border-[#f9a825]/50 pl-6">
        <h2 className="text-3xl font-black">Built for how Australian shoppers buy</h2>
        <p className="text-white/70 leading-relaxed">
          A store selling across Australia has setup details a generic theme
          install misses. Delivery to Sydney or Melbourne is a different promise
          from delivery to a regional town or a remote postcode. Prices are
          expected in AUD, with GST handled the way your business actually
          sells. Shoppers want the delivery cost and timeframe before checkout,
          not as a surprise inside it. We build those details into the store
          instead of leaving them to chance, because surprise shipping costs and
          vague delivery times are where Australian carts get abandoned.
        </p>
        <ul className="space-y-3 text-white/70 leading-relaxed list-disc pl-6">
          <li>AUD store pricing, Australian address formats and postcode based shipping zones configured and tested</li>
          <li>GST settings inside Shopify matched to how you sell, including GST inclusive price display, ready for your accountant to confirm</li>
          <li>Shipping rates for Australia Post or the courier you use, with delivery messaging that sets honest expectations for metro, regional and remote addresses</li>
          <li>Click and Collect setup where you offer local pickup, with pickup details shown before checkout</li>
          <li>Product pages that answer sizing, shipping and returns questions where the shopper is deciding</li>
          <li>Mobile first layouts and speed work inside the theme, so pages stay fast without stacking apps on top of each other</li>
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">What we build for Australian Shopify brands</h2>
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
        <h2 className="text-3xl font-black">Published pricing</h2>
        <p className="text-white/70 leading-relaxed">
          The same prices apply to every Australian client, published in US
          dollars, while your store itself sells in AUD. No quote call is needed
          to learn what a store costs.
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
            <h3 className="text-xl font-bold">Saha Garden, service brand</h3>
            <p className="text-white/70 leading-relaxed">
              The old website worked like a gallery. Beautiful work was on show,
              but there was no clear way to request a quote or make contact, and
              large images made pages slow. We rebuilt it as a business tool,
              with clear service details, a direct contact path and a brand
              story visitors can trust.
            </p>
            <Link to="/case-studies/Saha" className="text-[#f9a825] font-bold">
              Read the Saha Garden case study
            </Link>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 space-y-3">
            <h3 className="text-xl font-bold">Lumina Gems, luxury jewelry</h3>
            <p className="text-white/70 leading-relaxed">
              High value products were sitting in a store that did not feel
              premium, so shoppers hesitated before spending. We rebuilt the
              experience around trust: a clean luxury design, readable product
              pages and clear brand story from the first screen.
            </p>
            <Link to="/case-studies/jewelry-store" className="text-[#f9a825] font-bold">
              Read the Lumina Gems case study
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
        <h2 className="text-3xl font-black">From my desk: what Australian stores usually get wrong</h2>
        <p className="text-white/70 leading-relaxed">In my experience, Australian stores get hurt by delivery promises written for Sydney and Melbourne while customers order from regional towns and remote postcodes. Add GST display that does not match how the business sells, and checkout becomes the place trust goes to die. The design can be beautiful and still lose the sale at the shipping step.</p>
        <p className="text-white/70 leading-relaxed">So I test an Australian build with metro and regional postcodes, Click and Collect where it is offered, and the product page on a phone. Theme customization, custom Liquid features and speed optimization matter, but only after shipping, tax and returns tell the truth.</p>
        <p className="text-white/60 text-sm">Nawaz Ahmad, founder and developer at NawazBuilds</p>
        <h3 className="text-2xl font-bold">More questions Australian owners ask</h3>
        <p className="text-white/70 leading-relaxed"><strong className="text-white">Should I hire a Shopify developer or use a theme only?</strong> Start with a theme if it fits. Hire a developer when theme customization, app integration, migration or speed problems start costing sales.</p>
        <p className="text-white/70 leading-relaxed"><strong className="text-white">Can you fix a slow Shopify store without a rebuild?</strong> Often yes. We check theme code, app bloat, image weight and scripts first, then recommend a fix, a redesign or a rebuild based on what we find.</p>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Questions Australian store owners ask</h2>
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
        <h2 className="text-3xl font-black">Planning an Australian Shopify store?</h2>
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

export default ShopifyAustralia;
