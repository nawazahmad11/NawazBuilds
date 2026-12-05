import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle, Zap, Smartphone, TrendingDown, Package, Star, ArrowRight,
  Rocket, Target, Shield, Play
} from "lucide-react";

import PortfolioSection from "@/components/PortfolioSection";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import BlogSection from "@/components/BlogSection";
import PricingSection from "@/components/PricingSection";
import { AnimatedCounter } from "@/components/Tools/AnimatedCounter";
import AuditSection from "@/components/AuditSection";
import ProcessSection from "@/components/ProcessSection";
import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

import FloatingIcon from "@/components/FloatingIcon";

import React, { useState, Suspense, lazy } from 'react';
const PortfolioModal = lazy(() => import('@/components/PortfolioModal'));


const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const Home = () => {
  const navigate = useNavigate();
  const handleCTA = () => navigate("/strategy-call");

  // 2. State to track which project is clicked for the modal
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const [playVideo, setPlayVideo] = useState(false);
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden pt-16 relative">
      {/* 1. Vignette Effect Overlay */}
      <div className="vignette-overlay" />


      


      {/* --- FLOATING ICONS LAYER --- */}
      {/* FIX: h-screen ko h-full kiya taake layout bounding box secure rahe aur extra padding collapse na ho */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden h-full">
        <FloatingIcon
          iconUrl="/nawaz-builds-icon-shopify.webp"
          altText="Shopify"
          positionClass="top-[10%] left-[4%] md:left-[8%] md:top-[15%]"
          delay="0s"
        />
        <FloatingIcon
          iconUrl="/nawaz-builds-icon-google.webp"
          altText="Google"
          positionClass="top-[15%] right-[4%] md:right-[8%] md:top-[22%]"
          delay="2.5s"
        />
        <FloatingIcon
          iconUrl="/nawaz-builds-icon-react.webp"
          altText="React"
          positionClass="bottom-[20%] left-[5%] md:bottom-[28%] md:left-[8%]"
          delay="1.2s"
        />
        <FloatingIcon
          iconUrl="/nawaz-builds-icon-meta.webp"
          altText="Meta"
          positionClass="bottom-[20%] right-[4%] md:bottom-[28%] md:right-[12%]"
          delay="3.8s"
        />
      </div>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-17 z-20">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full opacity-50 pointer-events-none" />
          <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
        </div>

        <div className="section-container relative z-10">
          

          <div className="mb-8 flex justify-center">
            <div className="relative mx-auto w-fit overflow-hidden rounded-full border border-white/10 bg-white/5 backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <a
                href="#services" // SEO fix: Crawlers ke liye anchor link add kiya
                className="hover:bg-white/10 bg-muted/30 group flex w-fit items-center gap-4 rounded-full p-1.5 pl-5 transition-all duration-300 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToServices();
                }}
                aria-label="Available for New Opportunities, scroll to services"
              >
                <span className="shimmer-text-effect text-sm font-semibold tracking-wide">
                  Available for New Opportunities
                </span>
                <span className="h-4 w-0.5 border-l border-white/20"></span>
                <div className="bg-background group-hover:bg-white/20 size-6 overflow-hidden rounded-full duration-500">
                  <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                    <span className="flex size-6">
                      <ArrowRight className="m-auto size-3 text-white" />
                    </span>
                    <span className="flex size-6">
                      <ArrowRight className="m-auto size-3 text-white" />
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>

          <h1 className="mx-auto mt-8 max-w-5xl text-balance text-5xl font-medium md:text-7xl lg:mt-10 xl:text-[6rem] tracking-tight leading-[1.1] text-white text-center">
            Shopify <span className="relative inline-block">
              <span className="relative bg-[length:200%_auto] bg-clip-text text-transparent font-bold italic"
                style={{
                  backgroundImage: "linear-gradient(135deg, #3b82f6 0%, #a855f7 25%, #ec4899 50%, #a855f7 75%, #3b82f6 100%)",
                  WebkitBackgroundClip: "text",
                  // animation: "aurora 2s linear infinite" // Animation ko filhal comment kar diya hai
                }}>
                Development
              </span>
            </span>
            <br />
            <span className="flex flex-wrap items-center justify-center gap-x-4">
              <span className="font-light text-white/90">&</span>
              <span className="relative inline-block">
                <span className="relative bg-[length:200%_auto] bg-clip-text text-transparent font-black"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #3b82f6 0%, #a855f7 25%, #ec4899 50%, #a855f7 75%, #3b82f6 100%)",
                    WebkitBackgroundClip: "text",
                    // animation: "aurora 6s linear infinite" // Animation ko filhal comment kar diya hai
                  }}>
                  Growth
                </span>
              </span>
              <span className="text-white font-medium">Partner</span>
            </span>
          </h1>


          <p className="text-center text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-8 mt-5 font-normal leading-relaxed">
            I design, build and grow Shopify stores that load fast and turn visitors into paying customers. Custom Liquid development, store audits, maintenance and migration, all done properly.
          </p>

          {/* --- Static Version (No Animations) --- */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              onClick={handleCTA}
              // 'animate-pulse-glow' aur 'hover:scale-105' hata diya hai
              className="gradient-cta px-8 py-4 rounded-lg text-lg flex items-center gap-2 shadow-xl shadow-primary/20"
              aria-label="Book Free Strategy Call"
            >
              <Target className="w-5 h-5" /> Book Free Strategy Call
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[16px] text-muted-foreground">
            <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-400" /> No obligation</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-400" /> Free consultation</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-400" /> Limited monthly slots</span>
          </div>

        </div>

      </section>

      <section className="py-12 z-20 relative">
        <div className="section-container">
          <div className="max-w-4xl mx-auto glass-card p-1.5 rounded-[2.5rem] shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] border border-white/10 bg-[#050505]/60 backdrop-blur-xl relative group overflow-hidden">

            <div className="absolute -inset-[1px] bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20 rounded-[2.6rem] blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

            <div
              className="relative aspect-video rounded-[2.2rem] overflow-hidden cursor-pointer bg-black/80"
              onClick={() => setPlayVideo(true)}
            >
              {!playVideo ? (
                <div className="relative w-full h-full group/play">
                  <img
                    src="/yt-poster.webp"
                    alt="Watch how a NawazBuilds Shopify store is built"
                    // --- CRITICAL LCP OPTIMIZATIONS ---
                    loading="eager"           // Is image ko wait mat karwao
                    fetchPriority="high"      // Browser ko batao ye priority image hai
                    decoding="async"          // Image decoding ko parallel chalao
                    // ---------------------------------
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/play:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover/play:bg-black/40 transition-colors">
                    <div className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center shadow-2xl transform transition-all group-hover/play:scale-110">
                      <Play size={40} className="text-white fill-white ml-1" />
                    </div>
                  </div>
                </div>
              ) : (
                <LiteYouTubeEmbed
                  id="3yt-kojnojk"
                  title="NawazBuilds - Watch How We Build"
                  noCookie={true}
                />
              )}
            </div>
          </div>
        </div>
      </section>


      {/* 4. Problem → Solution */}
      <section className="py-20 relative z-20">
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} custom={0}
              className="text-3xl sm:text-4xl font-bold mb-4 text-white">Why Most Shopify Stores
              <span className="text-destructive text-4xl sm:text-5xl mx-2 italic">Fail</span>
              <span className="text-white">?</span>
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            style={{ perspective: "1200px" }}
          >
            {[
              { icon: Zap, title: "Slow Themes", desc: "Heavy templates that tank your page speed and kill conversions." },
              { icon: Smartphone, title: "Poor Mobile UX", desc: "Clunky mobile experiences driving away most of your traffic." },
              { icon: TrendingDown, title: "Low Conversion Rate", desc: "Generic layouts with no conversion psychology built in." },
              { icon: Package, title: "App Overload", desc: "Too many apps slowing your store and conflicting with each other." },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                custom={i}
                whileHover={{ scale: 1.05, rotateX: 8, rotateY: -8, z: 50 }}
                className="glass-card p-8 text-center relative group transition-all duration-300 border border-white/5 hover:border-destructive/40 bg-white/[0.02]"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute -inset-1 bg-gradient-to-b from-destructive/20 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10" />
                <div className="w-14 h-14 rounded-lg bg-destructive/10 flex items-center justify-center mx-auto mb-6 shadow-lg border border-destructive/20" style={{ transform: "translateZ(30px)" }}>
                  <item.icon className="w-7 h-7 text-destructive group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-white group-hover:text-destructive/90 transition-colors" style={{ transform: "translateZ(40px)" }}>{item.title}</h3>
                <p className="text-m text-white/70 text-muted-foreground leading-relaxed" style={{ transform: "translateZ(20px)" }}>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <button
              onClick={scrollToServices}
              aria-label="Scroll to how we fix this"
              className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:gap-4 hover:text-primary/80 transition-all cursor-pointer bg-transparent border-none"
            >
              How NawazBuilds Fixes This <ArrowRight className="w-5 h-5" />
            </button>
            <p className="mt-5">
              <a href="/blog/why-shopify-stores-fail" className="text-sm text-white/50 hover:text-primary underline underline-offset-4 transition-colors">Read the full breakdown: why Shopify stores fail after launch</a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* 5. Services Section*/}
      <section id="services" className="py-5 z-20 relative">
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="text-center mb-10"
          >
            <motion.h2 variants={fadeInUp} custom={0} className="text-3xl sm:text-4xl font-bold mb-3 text-white tracking-tight">
              What I Build For You
            </motion.h2>
            <motion.p variants={fadeInUp} custom={1} className="text-primary font-bold text-sm uppercase tracking-[0.2em]">
              Delivered Within 15 Days
            </motion.p>
            <motion.p variants={fadeInUp} custom={2} className="text-white/60 max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed">
              Every build is custom work, not a theme swap. NawazBuilds covers Shopify store design and development, custom Liquid features, conversion audits, ongoing maintenance and platform migration, so your store keeps selling while it grows.
            </motion.p>
            <motion.p variants={fadeInUp} custom={3} className="text-white/40 max-w-2xl mx-auto mt-3 text-sm leading-relaxed">
              Most stores are ready within 15 days. A larger catalog or detailed custom requirements can take a little longer, and your exact timeline is confirmed in writing before the work starts.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              {
                label: "Custom Liquid Themes",
                desc: "Pure speed, no bulky apps.",
                link: "/services/custom-liquid-development"
              },
              {
                label: "CRO Optimization",
                desc: "Psychology-backed layouts.",
                link: "/blog/why-shopify-store-needs-cro-audit"
              },
              {
                label: "Mobile-First UX",
                desc: "Seamless on every device.",
                link: "/services/mobile-first-ux" // 📱 Live mapped route
              },
              {
                label: "Integration & App Sync",
                desc: "ERP, warehouse and tools connected.",
                link: "/services/app-api-sync" // 🔄 Live mapped route
              },
              {
                label: "Visual Storytelling",
                desc: "High-end product presentation.",
                link: "/services/visual-storytelling" // ✨ Live mapped route
              },
              {
                label: "Advanced Tracking",
                desc: "Meta Pixel & GA4 precision.",
                link: "/blog/shopify-plus-checkout-extensibility-tracking"
              },
              {
                label: "Checkout Flow",
                desc: "Zero-friction buying.",
                link: "/services/checkout-flow" // 🛍️ Live mapped route
              },
              {
                label: "Store Maintenance",
                desc: "Updates, checks, monthly care.",
                link: "/services/shopify-maintenance-services"
              },
              {
                label: "Store Audit",
                desc: "Find what is costing you sales.",
                link: "/services/shopify-store-audit"
              },
              {
                label: "Store Migration",
                desc: "Move platforms, keep your rankings.",
                link: "/services/shopify-migration-services"
              },
              {
                label: "Theme Customization",
                desc: "Your brand, not a template.",
                link: "/services/shopify-theme-customization-services"
              },
              {
                label: "Speed Optimization",
                desc: "Fast pages that keep rankings.",
                link: "/services/shopify-speed-optimization-services"
              },
              {
                label: "Store Management",
                desc: "Daily store work, handled.",
                link: "/services/shopify-store-management-services"
              },
              {
                label: "Shopify Consulting",
                desc: "Decisions before you spend.",
                link: "/services/shopify-consulting-services"
              },
              {
                label: "Shopify Development",
                desc: "New builds and custom features.",
                link: "/services/shopify-development-services"
              },
              {
                label: "Hire a Developer",
                desc: "Work directly with your developer.",
                link: "/services/hire-shopify-developer"
              },
              {
                label: "App Development",
                desc: "Private apps built for your store.",
                link: "/services/shopify-app-development-services"
              },
              {
                label: "Plus Development",
                desc: "Checkout, B2B and automation on Plus.",
                link: "/services/shopify-plus-development-services"
              },
              {
                label: "Dubai and UAE Stores",
                desc: "Specialist development, delivered remotely.",
                link: "/services/shopify-development-services-dubai"
              },
              {
                label: "Launch Blueprint",
                desc: "Your strategy for success.",
                link: "/strategy-call"
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                custom={i}
                whileHover={{ y: -3, scale: 1.02 }}
                className="group relative flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-primary/50 hover:bg-white/[0.05] transition-all duration-300 backdrop-blur-md overflow-hidden cursor-default"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />

                <div className="flex-shrink-0 z-10">
                  <div className="p-1.5 rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-300 shadow-sm shadow-primary/20">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex flex-col z-10 w-full">
                  <h3 className="text-[16px] font-semibold text-white group-hover:text-primary transition-colors duration-300">
                    {item.label}
                  </h3>
                  <p className="text-[15px] text-white/65 group-hover:text-white/80 transition-colors leading-tight">
                    {item.desc}
                  </p>

                  {/* 🔗 Dynamic Learn More Link injected cleanly here */}
                  {item.link && (
                    <a
                      href={item.link}
                      onClick={(e) => e.stopPropagation()} // Framer motion parent click stop trigger
                      className="text-[13px] text-primary hover:underline mt-1.5 inline-flex items-center gap-1 cursor-pointer transition-colors w-fit z-20"
                    >
                      Learn More <span className="transition-transform group-hover:translate-x-0.5 inline-block">→</span>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      

      {/* About Section*/}
      <div id="about-me" className="z-20 relative">
        <AboutSection />
      </div>

      {/* 7. Portfolio Section */}


      {/* 7. Portfolio Section */}
      <div className="z-20 relative">
        {/* 1. Humne onProjectSelect ka rasta pass kiya */}
        <PortfolioSection onProjectSelect={(id) => setActiveProjectId(id)} />
      </div>

      {/* 8. Lazy Loaded Portfolio Modal Activation */}
      <Suspense fallback={null}>
        {activeProjectId && (
          <PortfolioModal
            isOpen={!!activeProjectId}
            projectId={activeProjectId}
            onClose={() => setActiveProjectId(null)}
          />
        )}
      </Suspense>



      




      {/* 8. Social Proof & Testimonials */}
      <section className="py-12 relative overflow-hidden z-20">
        <div className="section-container relative z-10 text-white">

          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 border-y border-white/5 py-10 bg-white/[0.01] backdrop-blur-sm shadow-inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { value: 100, suffix: "+", label: "Stores Launched" },
              { value: 1, prefix: "$", suffix: "M+", label: "Client Revenue" },
              { value: 100, suffix: "k+", label: "Orders Processed" },
              { value: 15, suffix: "-Day", label: "Avg Delivery" },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} custom={i} className="text-center group cursor-default">
                <div className="text-4xl sm:text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(var(--primary),0.3)]">
                  {/* Yahan prefix (jaise $) agar ho toh wo dikhayein aur counter chalayein */}
                  {stat.prefix && <span>{stat.prefix}</span>}
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-medium text-white/60 uppercase tracking-[0.2em] group-hover:text-white/60 transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Trusted by Global Merchants
            </h2>
            <p className="text-white/60 max-w-[600px] mx-auto text-lg font-light">
              Real feedback from happy store owners who scaled their business with me.
            </p>
          </motion.div>
        </div>

        {/* MARQUEE TESTIMONIALS*/}
        <style>{`
          @keyframes marquee-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          @keyframes marquee-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
          .animate-left { animation: marquee-left 90s linear infinite; }
          .animate-right { animation: marquee-right 90s linear infinite; }
          .marquee-wrapper:hover .animate-left, .marquee-wrapper:hover .animate-right { animation-play-state: paused; }
        `}</style>

        <div className="marquee-wrapper flex flex-col gap-4 relative py-4">
          {(() => {
            const allReviews = [
              { name: "James Anderson", platform: "Upwork", logo: "/Nawaz-builds-icon-upwork.webp", text: "The custom Liquid sections they built for my product page helped improve our conversion rate. Remarkable work.", initial: "JA", color: "from-blue-500 to-cyan-600" },
              { name: "Sarah Jenkins", platform: "Fiverr", logo: "/Nawaz-builds-icon-Fiverr.webp", text: "Best Shopify developers I've ever hired. Mobile speed is insane. The store loads noticeably faster now.", initial: "SJ", color: "from-green-400 to-emerald-600" },
              { name: "Robert Wilson", platform: "LinkedIn", logo: "/Nawaz-builds-icon-Linkedin.webp", text: "Transformed our clunky 1.0 theme to a sleek 2.0 powerhouse. Seamless migration with zero data loss.", initial: "RW", color: "from-blue-600 to-blue-800" },
              { name: "Emily Thompson", platform: "Upwork", logo: "/Nawaz-builds-icon-upwork.webp", text: "Finally found experts who understand UX. Our average order value went up thanks to their strategic upsell integration.", initial: "ET", color: "from-purple-500 to-indigo-600" },
              { name: "Michael O'Neil", platform: "Fiverr", logo: "/Nawaz-builds-icon-Fiverr.webp", text: "Professional, communicative, and technically brilliant. They handled my complex API integrations perfectly.", initial: "MO", color: "from-red-500 to-rose-600" },
              { name: "David Beck", platform: "Upwork", logo: "/Nawaz-builds-icon-upwork.webp", text: "The SEO structure they implemented is gold. We are already ranking much better for our main keywords.", initial: "DB", color: "from-orange-500 to-yellow-600" },
              { name: "Jessica Miller", platform: "LinkedIn", logo: "/Nawaz-builds-icon-Linkedin.webp", text: "Cleanest code I've seen in a Shopify store. No more app-bloat, just pure performance.", initial: "JM", color: "from-pink-500 to-purple-600" },
              { name: "Chris Ward", platform: "Fiverr", logo: "/Nawaz-builds-icon-Fiverr.webp", text: "Helped my dropshipping store grow steadily. Their high-converting layout was the absolute game changer.", initial: "CW", color: "from-teal-500 to-green-600" },
              { name: "Linda Evans", platform: "Upwork", logo: "/Nawaz-builds-icon-upwork.webp", text: "Brilliant execution on the custom checkout styling. The branding is now consistent throughout.", initial: "LE", color: "from-blue-400 to-indigo-500" },
              { name: "Kevin Scott", platform: "LinkedIn", logo: "/Nawaz-builds-icon-Linkedin.webp", text: "If you want a Shopify store that actually makes money, hire this team. They know the psychology of selling.", initial: "KS", color: "from-slate-600 to-slate-800" },
              { name: "Alice Morgan", platform: "Upwork", logo: "/Nawaz-builds-icon-upwork.webp", text: "The cross-border setup for my brand was flawless. Multi-currency and multi-language working perfectly.", initial: "AM", color: "from-cyan-500 to-blue-600" },
              { name: "Thomas Wright", platform: "Fiverr", logo: "/Nawaz-builds-icon-Fiverr.webp", text: "Incredible attention to detail. The custom animations make the site feel like a high-end luxury brand.", initial: "TW", color: "from-amber-500 to-orange-700" },
              { name: "Sophia Grey", platform: "LinkedIn", logo: "/Nawaz-builds-icon-Linkedin.webp", text: "Fixed my tracking issues with GTM and Meta Pixel. Best analytics support.", initial: "SG", color: "from-violet-500 to-purple-700" },
              { name: "Daniel Reed", platform: "Upwork", logo: "/Nawaz-builds-icon-upwork.webp", text: "Our page speed improved a lot, and the bounce rate dropped noticeably.", initial: "DR", color: "from-emerald-500 to-teal-700" },
              { name: "Olivia Foster", platform: "Fiverr", logo: "/Nawaz-builds-icon-Fiverr.webp", text: "High-quality Shopify Plus development. They handled our large catalog migration with extreme care.", initial: "OF", color: "from-rose-400 to-pink-600" },
              { name: "Mark Stevens", platform: "Upwork", logo: "/Nawaz-builds-icon-upwork.webp", text: "Unmatched expertise in Liquid and Hydrogen. They built us a headless store that is lightning fast.", initial: "MS", color: "from-gray-700 to-black" },
              { name: "Emma Walsh", platform: "Fiverr", logo: "/Nawaz-builds-icon-Fiverr.webp", text: "The conversion rate optimization strategies they used helped lift our sales in the very first month.", initial: "EW", color: "from-yellow-500 to-orange-600" },
              { name: "John Higgins", platform: "LinkedIn", logo: "/Nawaz-builds-icon-Linkedin.webp", text: "Solid communication and top-tier technical skills. They are now our go-to Shopify agency.", initial: "JH", color: "from-blue-800 to-indigo-900" },
              { name: "Clara Bennett", platform: "Upwork", logo: "/Nawaz-builds-icon-upwork.webp", text: "They redesigned our landing pages and the bounce rate plummeted. Professionalism at its best.", initial: "CB", color: "from-teal-400 to-cyan-500" },
              { name: "Paul Richards", platform: "Fiverr", logo: "/Nawaz-builds-icon-Fiverr.webp", text: "The best investment for my e-commerce brand. Their theme customization is flawless and clean.", initial: "PR", color: "from-red-600 to-red-800" }
            ];

            const dataSet = [...allReviews, ...allReviews];
            const rows = [
              dataSet.slice(0, 13),
              dataSet.slice(13, 26),
              dataSet.slice(26, 39),
            ];

            return rows.map((rowData, rowIndex) => (
              <div key={rowIndex} className="marquee-container relative flex overflow-hidden py-1">
                <div className={`flex gap-4 whitespace-nowrap ${rowIndex === 1 ? 'animate-right' : 'animate-left'}`}>
                  {rowData.map((t, i) => (
                    <div
                      key={i}
                      className="w-[320px] shrink-0 p-5 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-primary/40 hover:bg-white/[0.05] transition-all duration-300 whitespace-normal shadow-md"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <img src={t.logo} alt={t.platform} loading="lazy" className="w-4 h-4 opacity-70" />
                          <span className="text-[9.5px] font-bold text-white/60 uppercase tracking-widest">{t.platform}</span>
                        </div>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className="w-2.5 h-2.5 fill-yellow-500 text-yellow-500" />
                          ))}
                        </div>
                      </div>

                      <p className="text-[12px] text-white/80 mb-4 italic leading-relaxed font-light">
                        "{t.text}"
                      </p>

                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-[10px] font-bold text-white shadow-lg border border-white/20`}>
                          {t.initial}
                        </div>
                        <div>
                          <div className="font-semibold text-xs text-white">{t.name}</div>
                          <div className="text-[9px] text-white/60 uppercase tracking-wider">Merchant</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ));
          })()}

          <div className="absolute inset-y-0 left-0 w-32 md:w-48 bg-gradient-to-r from-background via-background/80 to-transparent z-30 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 md:w-48 bg-gradient-to-l from-background via-background/80 to-transparent z-30 pointer-events-none" />
        </div>
      </section>

      {/* Agency vetting block */}
      <section className="py-24 z-20 relative overflow-hidden">
        <div className="section-container relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeInUp} custom={0} className="text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Five Questions to Ask <span className="text-gradient-gold">Any Shopify Agency</span>
            </motion.h2>
            <motion.p variants={fadeInUp} custom={1} className="text-[19px] text-white/60 max-w-[680px] mx-auto text-lg font-light">
              Before you pay anyone, including us, ask these five questions. A serious agency answers them straight. Here is what a straight answer sounds like, and ours.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-stretch">
            {[
              {
                q: "What conversion rate do your stores get?",
                straight: "It depends on the niche, the prices and where the traffic comes from. One number for every store is a guess dressed as a fact.",
                ours: "We measure your store's rate before our work and after it, in your own analytics. That comparison is the only honest one."
              },
              {
                q: "How much revenue have your client stores made?",
                straight: "Client revenue belongs to the clients. An agency that publishes it is either guessing or sharing numbers that are not theirs to share.",
                ours: "We do not publish client revenue. On a call we walk you through our case study stores and the exact work done on each, so you can judge the craft yourself."
              },
              {
                q: "What bounce rate do your builds get?",
                straight: "Bounce mostly follows the traffic source, not the build. What a builder controls is speed and clarity, and those can be shown.",
                ours: "Every build and rebuild is measured for speed before and after, and the scores are yours to check."
              },
              {
                q: "What average order value should I expect?",
                straight: "Order value comes from your products, your prices and your offers. No theme sets it, and no honest builder promises a figure.",
                ours: "Our design work supports it with clear product pages and a layout that makes bundles and offers easy to understand. The offers themselves stay your decision."
              },
              {
                q: "How do you reduce cart abandonment?",
                straight: "Most abandonment is price shock, late shipping costs and hesitation, not technology. Anyone promising to fix it with one app is selling the app.",
                ours: "We build a clean checkout flow, keep costs visible early, put trust signals where buyers hesitate, and set up your marketing pixels so the people who left can be reached again."
              },
              {
                q: "Why print these questions on our own page?",
                straight: "Because a buyer who asks hard questions is the buyer we want. Easy questions get easy answers, and easy answers are how stores get burned.",
                ours: "Ask us these five on your strategy call, word for word. Then ask every other agency the same list and compare the answers."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="glass-card p-8 border border-white/5 bg-white/[0.02] h-full flex flex-col"
              >
                <div className="flex items-start gap-3 mb-4">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <h3 className="text-base font-bold text-white leading-snug">{item.q}</h3>
                </div>
                <p className="text-sm text-white/60 font-light leading-relaxed mb-4">
                  <span className="text-white/85 font-medium">A straight answer: </span>{item.straight}
                </p>
                <p className="text-sm text-white/60 font-light leading-relaxed">
                  <span className="text-white/85 font-medium">Our answer: </span>{item.ours}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Pricing Section*/}
      <div className="z-20 relative">
        <PricingSection />
      </div>


      <div className="z-20 relative">
        <ProcessSection />
      </div>

      <div className="z-20 relative">
        <AuditSection />
      </div>

      {/* Blog*/}
      <div className="z-20 relative">
        <BlogSection />
      </div>


      {/* About is here*/}
      <div className="z-20 relative">
        <FAQSection />
      </div>

      {/* 10. Final CTA */}
      <section id="final-cta" className="py-24 relative radial-glow z-20">
        <div className="section-container relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} custom={0} className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white">
              Ready to Turn Your Shopify Store Into a{" "}
              <span className="text-gradient-gold">Revenue Machine?</span>
            </motion.h2>
            <motion.div variants={fadeInUp} custom={1}>
              <button
                onClick={handleCTA}
                className="gradient-cta px-10 py-5 rounded-xl text-lg animate-pulse-glow inline-flex items-center gap-2 hover:scale-105 transition-transform duration-300 shadow-2xl shadow-primary/20"
                aria-label="Get My Free Strategy Call"
              >
                <Rocket className="w-5 h-5" /> Get My Free Strategy Call
              </button>
            </motion.div>
            <motion.p variants={fadeInUp} custom={2} className="mt-6 text-muted-foreground text-sm flex items-center justify-center">
              <Shield className="w-4 h-4 mr-2 text-primary" />
              Limited onboarding capacity each month. Secure your spot now.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-xl border-t border-white/10 z-50 sm:hidden pb-safe">
        <button
          onClick={handleCTA}
          className="gradient-cta w-full py-3.5 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
          aria-label="Book Free Strategy Call (Mobile)"
        >
          <Target className="w-5 h-5" /> Book Free Strategy Call
        </button>
      </div>

      {/* KEYFRAMES & UTILITIES */}
      <style>{`
        .shimmer-text-effect {
          background: linear-gradient(90deg, #666 0%, #fff 50%, #666 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 3s linear infinite;
        }
        @keyframes shine {
          to { background-position: 200% center; }
        }
        @keyframes aurora {
          from { background-position: 0% 50%; }
          to { background-position: 200% 50%; }
        }
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom, 16px);
        }
      `}</style>
    </div>
  );
};

export default Home;