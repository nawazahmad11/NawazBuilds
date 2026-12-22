import { useState } from "react";
import { ArrowRight, Calculator, Info, ShieldCheck } from "lucide-react";

// Migration cost estimator. Client side only, nothing is sent anywhere.
// Estimate logic is anchored to published NawazBuilds prices:
// Starter Store $279 (up to 20 products, 5 pages, 5 collections)
// Growth Store $479 (up to 50 products, 10 pages, 10 collections)
// Custom Development from $949 (large catalogs, migrations, custom work)
// A true platform migration with data, redirects and custom features is
// custom work. A small clean store that fits the package limits can be
// rebuilt inside a package price instead.

const MigrationCostEstimator = () => {
  const [platform, setPlatform] = useState<string>("woocommerce");
  const [products, setProducts] = useState<number>(35);
  const [pages, setPages] = useState<number>(8);
  const [customFeatures, setCustomFeatures] = useState<string>("no");
  const [b2b, setB2b] = useState<string>("no");
  const [blogPosts, setBlogPosts] = useState<string>("yes");

  const fitsStarter = products <= 20 && pages <= 5 && customFeatures === "no" && b2b === "no";
  const fitsGrowth = products <= 50 && pages <= 10 && customFeatures === "no" && b2b === "no";

  let estimate = "";
  let route = "";
  let reasons: string[] = [];

  if (fitsStarter) {
    estimate = "$279";
    route = "Starter Store package";
    reasons = [
      "Your catalog fits the Starter limits of 20 products and 5 pages",
      "No custom features or B2B rules to rebuild",
      "A clean rebuild inside the package is usually cheaper than a full data migration at this size",
    ];
  } else if (fitsGrowth) {
    estimate = "$479";
    route = "Growth Store package";
    reasons = [
      "Your catalog fits the Growth limits of 50 products and 10 pages",
      "No custom features or B2B rules to rebuild",
      "A clean rebuild inside the package is usually cheaper than a full data migration at this size",
    ];
  } else {
    let low = 949;
    let high = 1400;
    if (products > 50) { low += 200; high += 600; }
    if (products > 200) { low += 300; high += 900; }
    if (pages > 10) { low += 100; high += 300; }
    if (customFeatures === "yes") { low += 250; high += 800; }
    if (b2b === "yes") { low += 300; high += 900; }
    if (platform === "magento") { low += 150; high += 500; }
    estimate = `$${low.toLocaleString()} to $${high.toLocaleString()}`;
    route = "Custom Development, from $949";
    reasons = [];
    if (products > 50) reasons.push("Catalog is larger than the Growth package limit of 50 products");
    if (pages > 10) reasons.push("Page count is above the Growth package limit of 10 pages");
    if (customFeatures === "yes") reasons.push("Custom features have to be rebuilt and tested on Shopify");
    if (b2b === "yes") reasons.push("B2B pricing, company accounts or terms need careful rebuilding");
    if (platform === "magento") reasons.push("Magento stores usually carry custom modules and URL patterns that need mapping");
    if (reasons.length === 0) reasons.push("Your store sits outside the fixed package limits");
  }

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#f9a825] outline-none transition-all";
  const labelCls = "text-white/60 text-[10px] font-bold uppercase ml-2 tracking-widest";

  return (
    <div className="w-full min-h-screen bg-black">
      <div className="w-full max-w-6xl mx-auto p-4 md:p-8 bg-[#0a0a0a] border border-white/5 rounded-[32px] shadow-2xl overflow-hidden">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-white mb-4 tracking-tight uppercase">
            Migration Cost <span className="text-[#f9a825]">Estimator</span>
          </h2>
          <p className="text-white/70 text-[10px] font-black uppercase tracking-[4px]">WooCommerce, Magento or Other to Shopify</p>
          <p className="text-white/50 text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
            Sample numbers are filled in so you can see how it works. Change them to match your store. This tool runs in your browser only, nothing you type is sent or stored.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="space-y-4 bg-white/[0.02] p-6 rounded-3xl border border-white/5">
            <h3 className="text-white font-black text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
              <Calculator size={14} className="text-[#f9a825]" /> Your Current Store
            </h3>
            <div className="space-y-2">
              <label className={labelCls}>Current Platform</label>
              <select value={platform} onChange={(e) => setPlatform(e.target.value)} className={inputCls}>
                <option value="woocommerce" className="bg-[#0a0a0a]">WooCommerce</option>
                <option value="magento" className="bg-[#0a0a0a]">Magento</option>
                <option value="other" className="bg-[#0a0a0a]">Other platform</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className={labelCls}>Products</label>
                <input type="number" min="0" value={products} onChange={(e) => setProducts(Number(e.target.value))} className={inputCls} />
              </div>
              <div className="space-y-2">
                <label className={labelCls}>Pages</label>
                <input type="number" min="0" value={pages} onChange={(e) => setPages(Number(e.target.value))} className={inputCls} />
              </div>
              <div className="space-y-2">
                <label className={labelCls}>Custom Features to Rebuild?</label>
                <select value={customFeatures} onChange={(e) => setCustomFeatures(e.target.value)} className={inputCls}>
                  <option value="no" className="bg-[#0a0a0a]">No</option>
                  <option value="yes" className="bg-[#0a0a0a]">Yes</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className={labelCls}>B2B or Wholesale Pricing?</label>
                <select value={b2b} onChange={(e) => setB2b(e.target.value)} className={inputCls}>
                  <option value="no" className="bg-[#0a0a0a]">No</option>
                  <option value="yes" className="bg-[#0a0a0a]">Yes</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className={labelCls}>Blog Posts or Content Pages to Move?</label>
              <select value={blogPosts} onChange={(e) => setBlogPosts(e.target.value)} className={inputCls}>
                <option value="yes" className="bg-[#0a0a0a]">Yes</option>
                <option value="no" className="bg-[#0a0a0a]">No</option>
              </select>
              <p className="text-white/40 text-[11px] leading-relaxed ml-2">Content moves inside the redirect map either way. Ranking pages are treated as assets, not leftovers.</p>
            </div>
          </div>

          <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[32px]">
            <p className="text-[#f9a825] text-[10px] font-black uppercase tracking-[3px] mb-6">Your Estimate</p>
            <p className="text-4xl md:text-5xl font-black text-white tracking-tighter">{estimate}</p>
            <p className="text-white/60 text-sm mt-2">{route}</p>
            <ul className="space-y-3 mt-8">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3 text-sm text-white/70">
                  <ShieldCheck size={16} className="text-[#f9a825] mt-0.5 flex-shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
              <li className="flex items-start gap-3 text-sm text-white/70">
                <ShieldCheck size={16} className="text-[#f9a825] mt-0.5 flex-shrink-0" />
                <span>A full redirect map is included in every migration, so your old URLs land on the right new pages and rankings are protected.</span>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 mt-10">
              <a href="/pricing" className="px-6 py-3 bg-[#f9a825] text-black font-bold rounded-xl text-center">See Published Pricing</a>
              <a href={platform === "magento" ? "/services/magento-to-shopify-migration" : "/services/woocommerce-to-shopify-migration"} className="px-6 py-3 bg-white/5 text-white font-semibold rounded-xl border border-white/10 text-center inline-flex items-center justify-center gap-2">
                Migration Process <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-[24px] flex items-start gap-4">
          <Info size={20} className="text-[#f9a825] flex-shrink-0 mt-0.5" />
          <p className="text-white/60 text-sm leading-relaxed">
            This is an estimate, not a quote. It is anchored to our published prices: Starter Store $279, Growth Store $479 and Custom Development from $949. Your exact price comes after a short audit of your current store, in writing, before any work starts. Theme licence, Shopify plan and paid apps stay yours and are not included.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MigrationCostEstimator;
