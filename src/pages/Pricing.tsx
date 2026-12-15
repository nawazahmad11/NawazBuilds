import { Link } from "react-router-dom";
const Pricing = () => (
  <main className="min-h-screen bg-[#0a0f1e] text-white px-6 py-24">
    <div className="max-w-4xl mx-auto space-y-10">
      <h1 className="text-4xl md:text-5xl font-black">Shopify Pricing</h1>
      <p className="text-white/70 text-lg">Published pricing, no hidden quote process. Two plans cover most stores.</p>
      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 p-8 space-y-4">
          <h2 className="text-2xl font-bold">Full Store Design</h2>
          <p className="text-5xl font-black">$299</p>
          <p className="text-white/70">One time. A complete Shopify store design and build, with 30 days of support after launch.</p>
          <Link to="/strategy-call" className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3">Book a strategy call</Link>
        </div>
        <div className="rounded-2xl border border-white/10 p-8 space-y-4">
          <h2 className="text-2xl font-bold">Maintenance</h2>
          <p className="text-5xl font-black">$99<span className="text-lg text-white/60">/month</span></p>
          <p className="text-white/70">Monthly theme updates, backups, access checks and small fixes, so your store stays safe and current.</p>
          <Link to="/services/shopify-maintenance-services" className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3">See what is included</Link>
        </div>
      </section>
      <p className="text-white/60">Custom development, migration and audit work is quoted after a short review of your store. <Link to="/contact" className="text-[#f9a825]">Contact us</Link> with your store link and we will reply with exact next steps.</p>
    </div>
  </main>
);
export default Pricing;
