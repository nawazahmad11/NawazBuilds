import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

const PricingSection = () => {
  
  // Redirection function with Package Tracking
  const handleCTA = (packageName: string) => {
    const encodedPackage = encodeURIComponent(packageName);
   
    window.location.href = `/strategy-call?package=${encodedPackage}`;
  };

  return (
    <section id="pricing" className="py-24 z-20 relative overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
            Ready to Scale Your <span className="text-gradient-gold">Business?</span>
          </h2>
          <p className="text-[19px] text-white/60 max-w-[600px] mx-auto text-lg font-light">
            Transparent pricing with no hidden developer fees.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto items-stretch">
          
          {/* 1. MAINTENANCE */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="glass-card p-8 flex flex-col border border-white/5 shadow-lg h-full transition-transform duration-300 hover:border-white/20 bg-white/[0.02]"
          >
            <div className="h-32 mb-6">
              <h3 className="text-lg font-bold text-white/70">Maintenance Care</h3>
              <div className="text-4xl font-black text-white mt-2">$89<span className="text-lg text-white/60">/month</span></div>
              <p className="text-[12px] text-white/55 mt-1 italic uppercase tracking-wider">Monthly care, cancel any month</p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {["Up to 4 small changes every month", "Theme and app update checks", "Backup and security checks", "Checkout testing", "Monthly health report"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-white/70 font-light">
                  <CheckCircle className="w-4 h-4 text-green-500/80 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => handleCTA("Maintenance Care ($89/month)")}
              className="w-full py-3 rounded-lg text-sm font-semibold bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:text-white transition-colors duration-300"
            >
              Get Started
            </button>
          </motion.div>

          {/* 2. STANDARD (BEST SELLER) */}
          <motion.div 
            whileHover={{ y: -12 }}
            className="glass-card p-8 flex flex-col border-2 border-primary/40 shadow-2xl shadow-primary/10 relative bg-white/[0.04] md:scale-105 z-30 h-full transition-all duration-300 hover:border-primary/60"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-black px-4 py-1 rounded-full uppercase z-40 whitespace-nowrap shadow-md animate-pulse">
              Best Seller
            </div>
            <div className="h-32 mb-6">
              <h3 className="text-xl font-bold text-primary">Starter Store</h3>
              <div className="text-5xl font-black text-white mt-2 drop-shadow-sm">$279</div>
              <p className="text-[12px] text-primary/70 mt-2 font-medium italic">One time. Premium theme licence not included</p>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {["Up to 20 products set up", "Up to 5 pages and 5 collections", "High converting UI and UX design", "2 revision rounds included", "13 to 15 days delivery", "Mobile first optimization", "30 days support after launch"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-white/90">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className={item.includes("13 to 15 days") ? "font-bold text-primary" : ""}>{item}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => handleCTA("Starter Store ($279)")}
              className="gradient-cta w-full py-4 rounded-xl text-sm font-black text-black uppercase tracking-widest hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
            >
              Claim This Offer
            </button>
          </motion.div>

          {/* 3. ENTERPRISE */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="glass-card p-8 flex flex-col border border-white/5 shadow-lg h-full transition-transform duration-300 hover:border-white/20 bg-white/[0.02]"
          >
            <div className="h-32 mb-6">
              <h3 className="text-lg font-bold text-white/70">Growth Store</h3>
              <div className="text-4xl font-black text-white mt-2 italic tracking-tighter">$479</div>
              <p className="text-[12px] text-white/55 mt-1 italic uppercase tracking-wider">One time, for growing stores</p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {["Up to 50 products set up", "Up to 10 pages and 10 collections", "Premium theme set up, licence in your name", "Up to 5 apps set up", "Product page conversion sections", "3 revision rounds included", "30 days support after launch"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-white/70 font-light">
                  <CheckCircle className="w-4 h-4 text-green-500/80 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => handleCTA("Growth Store ($479)")}
              className="w-full py-3 rounded-lg text-sm font-semibold bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:text-white transition-colors duration-300"
            >
              Get Started
            </button>
          </motion.div>

        </div>

        {/* What the $279 Starter Store includes, and what it does not */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-7xl mx-auto mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-3 tracking-tight">
            What the $279 Starter Store includes, and what it does not
          </h3>
          <p className="text-white/60 text-center max-w-[640px] mx-auto mb-10 font-light">
            No surprises after you pay. This is the exact scope of the design package, and the short list of costs that stay yours on any Shopify build.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <div className="glass-card p-8 border border-white/5 bg-white/[0.02] h-full">
              <h4 className="text-lg font-bold text-white mb-6">Included in the $279</h4>
              <ul className="space-y-3">
                {["Up to 20 products uploaded and set up", "Up to 5 pages and 5 collections", "Free theme designed around your brand", "Up to 3 free apps set up", "Payment, shipping and basic tax settings connected", "2 revision rounds included", "Delivery in 13 to 15 days after your content arrives", "30 days of support after launch"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/80 font-light">
                    <CheckCircle className="w-4 h-4 text-green-500/80 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-8 border border-white/5 bg-white/[0.02] h-full">
              <h4 className="text-lg font-bold text-white mb-6">Not included</h4>
              <ul className="space-y-3">
                {["Premium theme licence, paid by you directly to the theme maker", "Your Shopify plan subscription", "Paid app subscriptions you choose to run", "Product photos, descriptions and logo, you provide these", "Copywriting, photography and logo design", "Custom app development and headless builds, quoted under Custom Development from $949", "Ongoing maintenance after the 30 days support, covered by Maintenance Care at $89 per month if you want it"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/60 font-light">
                    <XCircle className="w-4 h-4 text-white/40 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;