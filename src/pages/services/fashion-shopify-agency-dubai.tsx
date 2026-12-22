import React, { useState } from 'react';

export default function FashionShopifyAgencyDubai() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            q: "Do you have an office in Dubai?",
            a: "No, and we will not pretend otherwise. NawazBuilds serves Dubai fashion brands fully remotely from Lahore, one hour behind Dubai, with video calls, written scopes and review on a duplicate store before anything is published."
        },
        {
            q: "Can you build size guides and fit filters?",
            a: "Yes. Size guides can vary by product type, and filters by size, colour, fabric and occasion are built from structured product data your team can maintain."
        },
        {
            q: "Can you prepare the store for collection drops?",
            a: "Yes. Drop templates, scheduled publishing, early access setup and pre launch inventory and checkout checks are planned so launch day is publishing, not debugging."
        },
        {
            q: "Can you migrate our fashion store to Shopify?",
            a: "Yes. We migrate from Magento, WooCommerce, WordPress and other platforms with products, variants, customers and redirects planned before the move."
        },
        {
            q: "How is pricing set?",
            a: "Every project is scoped in writing with an exact price before work starts. Published pricing includes Starter Store at $279 one time, Growth Store at $479 and maintenance from $89 per month, with custom work quoted from the scope."
        },
        {
            q: "What happens after launch?",
            a: "You get a walkthrough of what was built. After that, most stores move to monthly maintenance or store management for updates, checks, product uploads and campaign changes."
        }
    ];

    const includes = [
        "Size guides tied to each product type, not one generic chart for everything",
        "Fit, fabric and occasion filters built from structured product data",
        "Collection drop and lookbook templates your team can publish without a developer",
        "Exchange and returns information placed where size doubt appears",
        "Variant pages for colour and size that keep stock and pricing accurate",
        "Dirham pricing, UAE payment gateways and Emirates shipping zones configured",
        "Fast mobile collection pages for traffic arriving from social video",
        "Migration to Shopify with products, customers and redirects planned first"
    ];

    return (
        <div className="min-h-screen bg-[#0b0b0c] text-white font-sans selection:bg-amber-500 selection:text-black relative z-10">
            <div className="w-full pt-[80px] md:pt-[90px] block relative z-20">
                <div className="max-w-7xl mx-auto px-6 py-5 border-b border-zinc-900/60 flex justify-between items-center bg-[#0b0b0c]">
                    <a href="/" className="flex items-center gap-2.5 group text-zinc-400 hover:text-white transition-colors duration-200">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span className="text-xs font-semibold tracking-widest uppercase">Back to Home</span>
                    </a>
                    <div className="flex items-center gap-2 bg-zinc-900/80 border border-zinc-800/80 px-3 py-1.5 rounded-full shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                        <span className="text-[11px] text-zinc-400 font-medium tracking-wider uppercase">Remote Projects Open</span>
                    </div>
                </div>
            </div>

            <section className="relative overflow-hidden pt-16 pb-16 max-w-7xl mx-auto px-6">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="relative text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/80 text-xs text-amber-500 font-medium tracking-wide uppercase mb-6 shadow-sm">
                        Shopify for Dubai Fashion Brands
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                        Fashion <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">Shopify Agency</span> in Dubai
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto mb-6">
                        Fashion stores win or lose on fit confidence. Size, fabric, drape, model measurements, delivery timing and exchange terms decide whether a Dubai customer buys now or screenshots your product and buys elsewhere. We build Shopify stores for fashion brands around those decisions, in dirhams, ready for collection drops.
                    </p>
                    <p className="text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-10">
                        NawazBuilds is a Shopify specialist studio serving Dubai and UAE brands fully remotely. We do not claim a Dubai office. Lahore is one hour behind Dubai, calls fit your working day, and every build is scoped in writing and reviewed on a duplicate store before it goes live.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="/strategy-call" className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 text-center">Book a Strategy Call</a>
                        <a href="#includes" className="w-full sm:w-auto px-8 py-4 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white font-medium rounded-xl border border-zinc-800 transition-all duration-200 text-center">See What Is Included</a>
                    </div>
                </div>
            </section>

            <section id="includes" className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What does this fashion Shopify agency in Dubai service cover?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">The full Shopify scope, shaped around how your customers actually buy. Concretely, it looks like this.</p>
                    <ul className="space-y-4">
                        {includes.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-zinc-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500 mt-1 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does a Dubai fashion store need that a general theme misses?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>General themes show a dress like a phone case. Fashion needs model height and size worn, fabric composition and care, fit notes per cut, and size availability that updates honestly. When those details are buried or missing, customers order two sizes, return one, or do not order at all.</p>
                    <p>We structure templates around fit confidence. Size guides open beside the size picker, filters work by size, colour, fabric and occasion, and collection pages load fast with the products your campaign is actually pushing. Your team edits structured data once, and every product page stays consistent through a drop.</p>
                </div>
            </section>

            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">How are drops, exchanges and UAE delivery handled?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>Collection launches need preparation, not panic. Scheduled publishing, password or early access pages where they fit, and inventory checks before a drop are part of the build. Exchange policy and process are surfaced on product and cart pages in plain language, because clear terms reduce support messages and abandoned carts.</p>
                    <p>UAE setup is configured properly from the start. Dirham pricing, gateways available to your trade licence, shipping zones for the Emirates and the Gulf, and tax settings that match your registration. After launch, maintenance keeps updates, checks and small changes handled on a schedule.</p>
                    </div>
                </div>
            </section>

            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What are the honest limits?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>We build and look after Shopify stores. We do not run your ads, shoot your lookbooks, manage your influencers, or attend meetings in Dubai in person. Creative production stays with your team or your partners, and your store will be ready to publish what they produce.</p>
                    <p>If you need a team physically present in Dubai, a local agency is the right call and we will say so on the first call. If you need a specialist who understands fashion product pages and answers directly, that is this page.</p>
                </div>
            </section>
            {/* Proof and pricing */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What proof and pricing can you check first?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>Recent fashion retail work includes <a href="/case-studies/kith-store" className="text-amber-500 hover:underline">Kith Store</a> and <a href="/case-studies/District99" className="text-amber-500 hover:underline">District99</a>, plus a <a href="/case-studies/clothing-store" className="text-amber-500 hover:underline">clothing store</a> build, where collections, size variants and mobile buying carry the sale.</p>
                        <p>Pricing is published, not quoted in the dark. Starter Store is $279, about AED 1,025, for up to 20 products and 5 pages. Growth Store is $479, about AED 1,760, for up to 50 products and 10 pages. Maintenance starts at $89 per month with up to 4 small changes, and there is no long term contract. Full limits are on the <a href="/pricing" className="text-amber-500 hover:underline">pricing page</a>.</p>
                        <p>We are a studio based in Lahore serving Dubai and UAE clients fully remotely, one hour behind Dubai, so calls and replies fit your working day. No Dubai office is claimed, and no local client list is invented. Judge the finished stores above and the written scope you receive before paying anything.</p>
                    </div>
                </div>
            </section>



            <section className="py-12 max-w-3xl mx-auto px-6 border-t border-zinc-900">
                <h2 className="text-2xl font-bold mb-4">Related Shopify services</h2>
                <ul className="space-y-2 text-zinc-400">
                    <li><a className="text-amber-500 hover:text-amber-400" href="/services/shopify-development-services-dubai">Shopify development services in Dubai</a></li>
                    <li><a className="text-amber-500 hover:text-amber-400" href="/services/beauty-shopify-agency-dubai">Beauty Shopify agency in Dubai</a></li>
                    <li><a className="text-amber-500 hover:text-amber-400" href="/services/fashion-shopify-agency-uae">Fashion Shopify agency in the UAE</a></li>
                    <li><a className="text-amber-500 hover:text-amber-400" href="/services/shopify-store-management-services">Shopify store management services</a></li>
                </ul>
            </section>

            <section className="py-20 max-w-3xl mx-auto px-6 border-t border-zinc-900">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-3">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div key={index} className="bg-[#121214]/60 rounded-xl border border-zinc-800/60 overflow-hidden">
                                <button onClick={() => setOpenIndex(isOpen ? null : index)} className="w-full flex items-center justify-between p-5 text-left text-zinc-200 hover:text-white transition-colors duration-200 group focus:outline-none">
                                    <span className="text-[15px] font-semibold tracking-tight pr-4 group-hover:text-amber-500 transition-colors">{faq.q}</span>
                                    <span className={`flex-shrink-0 text-zinc-500 transition-transform duration-300 ${isOpen ? "rotate-180 text-amber-500" : ""}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </span>
                                </button>
                                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-[300px] border-t border-zinc-900/50" : "max-h-0"}`}>
                                    <p className="p-5 text-zinc-400 text-[14px] leading-relaxed bg-[#0c0c0e]/40">{faq.a}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            <section className="py-16 bg-[#121214] border-t border-zinc-900 text-center relative overflow-hidden">
                <div className="max-w-2xl mx-auto px-6 relative">
                    <h2 className="text-3xl font-bold mb-4">Talk to a Shopify Developer About Your Store</h2>
                    <p className="text-zinc-400 text-sm mb-8">Book a strategy call and describe your store and where it sells. We will tell you plainly what it takes to build or improve it, and what it costs, before you commit to anything.</p>
                    <a href="/strategy-call" className="inline-flex items-center gap-3 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl shadow-lg transform hover:-translate-y-0.5 transition-all">
                        <span>Book Your Strategy Call</span>
                    </a>
                </div>
            </section>

            <footer className="py-8 bg-zinc-950 text-center border-t border-zinc-900 text-xs text-zinc-500">
                © {new Date().getFullYear()} Nawaz Builds. Design Engineering. All rights reserved.
            </footer>
        </div>
    );
}
