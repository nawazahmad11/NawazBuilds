import { Link } from "react-router-dom";
const ShopifyAustralia = () => (
  <main className="min-h-screen bg-[#0a0f1e] text-white px-6 py-24">
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-4xl md:text-5xl font-black">Shopify Development Services in Australia</h1>
      <p className="text-white/70 text-lg">Nawaz Builds designs, builds, migrates and maintains Shopify stores for Australian Shopify brands, delivered remotely with published pricing.</p>
      <p className="text-white/70">Full store design is $299 one time and maintenance is $99 per month. We handle AUD friendly pricing, Australia Post shipping setup, and stores built for Australian shoppers. Custom Liquid development, theme customization, migration and speed optimization are quoted after a short review of your store.</p>
      <p className="text-white/70">SEO is handled by our sister studio <a href="https://www.rankvelt.com/shopify-seo-services" className="text-[#f9a825]">RankVelt</a>, so design, development and search stay joined up.</p>
      <Link to="/strategy-call" className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3">Book a strategy call</Link>
    </div>
  </main>
);
export default ShopifyAustralia;
