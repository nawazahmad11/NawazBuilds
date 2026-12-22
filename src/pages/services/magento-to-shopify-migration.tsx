import React, { useState } from 'react';

export default function MagentoToShopifyMigration() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            q: "How much does a Magento to Shopify migration cost?",
            a: "It depends on your catalog size, how many custom modules your Magento store runs, and whether you use B2B features. You get an exact quote after a short audit of your current store, before you commit to anything. We never quote blind, because with Magento the custom work is exactly where blind quotes go wrong."
        },
        {
            q: "How long does a Magento to Shopify migration take?",
            a: "A small, clean catalog moves in weeks. A store with years of custom modules, B2B pricing and several store views takes longer, and busy stores often run both platforms in parallel for one to two months before the switch. Your timeline comes from the audit, in writing, not from a sales call."
        },
        {
            q: "We run Magento Open Source. Is the move different from Adobe Commerce?",
            a: "The data side is the same: products, customers, orders and content export from both. The difference is what sits around the data. Adobe Commerce stores more often carry the B2B module, company accounts and shared catalogs, and those need the mapping described on this page. Open Source stores more often carry community extensions, which get the same keep, replace or drop decision, one by one."
        },
        {
            q: "What happens to our B2B quotes, company accounts and net terms?",
            a: "They do not move one to one, and we will show you the gap before you decide anything. Shopify Plus covers a large part of it with companies, catalogs and payment terms. On standard Shopify plans, the same jobs are rebuilt with apps or a simpler manual process. If your B2B setup cannot be matched honestly, we will tell you before the move, not after."
        },
        {
            q: "Can our customer group and tier pricing move?",
            a: "The pricing logic does not transfer as settings. It is rebuilt as Shopify catalogs and discounts on Plus, or with apps on standard plans, so each customer group still sees its own prices. Your price lists themselves move as data and are checked group by group after the rebuild."
        },
        {
            q: "We have several Magento store views. What happens to them?",
            a: "It depends on what the store views do. Views that differ by language or country usually become one Shopify store with Markets. Views that are truly separate stores, with different catalogs or branding, usually become separate Shopify stores. The audit maps each view to its route before anything is quoted."
        },
        {
            q: "Will my customers have to create new accounts?",
            a: "Customer records and order history migrate, but passwords cannot move between platforms. That is a security rule on every platform change. Your customers receive a simple account activation invite on the new store."
        },
        {
            q: "Will the migration hurt our Google rankings?",
            a: "It can if it is done carelessly, because Magento and Shopify shape URLs differently and every address changes. Our protection is a full redirect map built before launch, your content moved in full, and rankings watched in the weeks after. A small temporary dip while Google recrawls is possible on any platform change, and anyone who promises zero movement is selling comfort, not a plan."
        }
    ];

    const included = [
        "Products, variants, images and your Magento attribute data, mapped to Shopify metafields where Shopify has no matching field",
        "Customer accounts, customer groups and order history, as far as the platforms allow",
        "Pages, blog posts and policy content, moved in full",
        "A full redirect map, so every important Magento URL lands on its new Shopify page",
        "Your design, rebuilt as a native Shopify theme rather than converted code",
        "Every Magento extension reviewed and mapped: replaced by a Shopify app, rebuilt in Liquid, or dropped by your decision",
        "B2B pricing and terms rebuilt on Plus features or apps, agreed with you in writing first",
        "Payment, tax, shipping and domain settings, configured and tested before launch"
    ];

    const steps = [
        { step: "1. Audit", work: "We review your catalog, extensions, B2B setup, store views, traffic and top pages", proof: "A written report and an exact quote" },
        { step: "2. Data map", work: "Every Magento field is matched to its Shopify home, including attributes with no direct equal", proof: "The data map document, yours to keep" },
        { step: "3. Extension map", work: "Each extension gets a decision: app, Liquid rebuild, or drop", proof: "The extension list with a decision beside every line" },
        { step: "4. Redirect map", work: "Every important old URL is paired with its new Shopify address", proof: "The redirect map file, checked before launch" },
        { step: "5. Build", work: "The new store is built on a development copy with your real products and data", proof: "A store you can click through and test like a customer" },
        { step: "6. Parallel run", work: "Busy stores trade on Magento while the Shopify store is tested and filled", proof: "Test order results and a reconciliation schedule" },
        { step: "7. Launch", work: "The switch happens once, in your quietest trading window, after test orders pass", proof: "A launch checklist, completed line by line" },
        { step: "8. Watch period", work: "Traffic, errors, rankings and key pages are monitored in the weeks after", proof: "Short reports you can check against your own analytics" }
    ];

    return (
        <div className="min-h-screen bg-[#0b0b0c] text-white font-sans selection:bg-amber-500 selection:text-black relative z-10">

            {/* Navigation header area */}
            <div className="w-full pt-[80px] md:pt-[90px] block relative z-20">
                <div className="max-w-7xl mx-auto px-6 py-5 border-b border-zinc-900/60 flex justify-between items-center bg-[#0b0b0c]">
                    <a
                        href="/"
                        className="flex items-center gap-2.5 group text-zinc-400 hover:text-white transition-colors duration-200"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span className="text-xs font-semibold tracking-widest uppercase">
                            Back to Home
                        </span>
                    </a>

                    <div className="flex items-center gap-2 bg-zinc-900/80 border border-zinc-800/80 px-3 py-1.5 rounded-full shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                        <span className="text-[11px] text-zinc-400 font-medium tracking-wider uppercase">
                            Migration Projects Open
                        </span>
                    </div>
                </div>
            </div>

            {/* Hero */}
            <section className="relative overflow-hidden pt-16 pb-16 max-w-7xl mx-auto px-6">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="relative text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/80 text-xs text-amber-500 font-medium tracking-wide uppercase mb-6 shadow-sm">
                        Magento to Shopify Specialists
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                        Magento to <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">Shopify</span> Migration
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto mb-6">
                        A Magento to Shopify migration moves your store off Magento hosting, patching and extension upkeep, onto Shopify, without losing your products, your customers or your Google rankings. The move is planned field by field before anything transfers, because Magento stores carry years of custom data that a simple export leaves behind.
                    </p>
                    <p className="text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-10">
                        The price is quoted exactly after a short audit of your store, and what decides it is stated plainly below: catalog size, custom modules and B2B features. No blind quotes, and no surprises priced in later.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="/strategy-call" className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 text-center">
                            Plan Your Migration
                        </a>
                        <a href="#included" className="w-full sm:w-auto px-8 py-4 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white font-medium rounded-xl border border-zinc-800 transition-all duration-200 text-center">
                            See What Is Included
                        </a>
                    </div>
                </div>
            </section>

            {/* What is included */}
            <section id="included" className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What does a Magento to Shopify migration include?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        This is the full scope of what moves and what gets rebuilt. It sits inside our general <a href="/services/shopify-migration-services" className="text-amber-500 hover:underline">Shopify migration services</a>, with the Magento specific mapping that this platform change needs.
                    </p>
                    <ul className="space-y-4">
                        {included.map((item, i) => (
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

            {/* Process */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">How does the move work, step by step?</h2>
                <p className="text-zinc-400 leading-relaxed mb-10">
                    Eight steps, in order, and each one leaves you something you can check. If a step produces nothing you can look at, it did not happen.
                </p>
                <div className="overflow-x-auto rounded-xl border border-zinc-800">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-zinc-900/80">
                                <th className="px-4 py-3 font-semibold text-zinc-200">Step</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">What happens</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">What you can check</th>
                            </tr>
                        </thead>
                        <tbody>
                            {steps.map((row, i) => (
                                <tr key={i} className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">{row.step}</td>
                                    <td className="px-4 py-3 text-zinc-400">{row.work}</td>
                                    <td className="px-4 py-3 text-zinc-400">{row.proof}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* What does not move */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What will not migrate one to one?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        Magento lets you customize almost anything, and that freedom is exactly what does not transfer as settings. These are the known gaps, named before the move, with what happens instead.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-zinc-800">
                        <table className="w-full text-sm text-left">
                            <thead>
                                <tr className="bg-zinc-900/80">
                                    <th className="px-4 py-3 font-semibold text-zinc-200">Magento feature</th>
                                    <th className="px-4 py-3 font-semibold text-zinc-200">What happens instead</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">B2B quotes, company accounts and net terms</td>
                                    <td className="px-4 py-3 text-zinc-400">Rebuilt with Shopify Plus companies, catalogs and payment terms where your plan allows, or with apps on standard plans. The gap is shown to you in the audit, before you decide.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Customer group and tier pricing</td>
                                    <td className="px-4 py-3 text-zinc-400">Rebuilt as Shopify catalogs and discounts, or with an app. Your price lists move as data and are checked group by group.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Custom modules</td>
                                    <td className="px-4 py-3 text-zinc-400">Each module is reviewed: replaced by a Shopify app, rebuilt in Liquid or with a private app, or dropped by your decision because nobody uses it.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Layered navigation and custom attribute filters</td>
                                    <td className="px-4 py-3 text-zinc-400">Rebuilt with Shopify search and discovery filters and metafields. The filter logic is matched as closely as Shopify allows, and differences are listed in the data map.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Customer passwords</td>
                                    <td className="px-4 py-3 text-zinc-400">Records and order history move, passwords cannot, on any platform change. Customers receive an activation invite to set a new password.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Checkout customizations</td>
                                    <td className="px-4 py-3 text-zinc-400">Shopify controls its checkout. Custom steps are rebuilt with checkout extensibility and Shopify Functions where your plan allows, or simplified by decision.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Blog comments and forum data</td>
                                    <td className="px-4 py-3 text-zinc-400">Your posts move in full. Comment history does not carry the same way, so comments restart fresh or move into a comments app.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Real cost */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does staying on Magento keep costing?</h2>
                <p className="text-zinc-400 leading-relaxed mb-10">
                    Most Magento owners who move do it over running costs, not features. These are typical market ranges, not quotes. Your exact migration figure comes from the audit, and your exact Magento figure is in your own invoices.
                </p>
                <div className="overflow-x-auto rounded-xl border border-zinc-800 mb-10">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-zinc-900/80">
                                <th className="px-4 py-3 font-semibold text-zinc-200">Monthly cost item</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Staying on Magento</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">On Shopify</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Hosting and server care</td>
                                <td className="px-4 py-3 text-zinc-400">Commonly $50 to $500 or more a month depending on traffic, plus the time to manage the server</td>
                                <td className="px-4 py-3 text-zinc-400">Included in the plan, $39 to $399 a month. Shopify Plus starts at $2,300 a month</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Security patches and version upgrades</td>
                                <td className="px-4 py-3 text-zinc-400">Your responsibility, usually paid inside a developer retainer, and upgrades can break extensions</td>
                                <td className="px-4 py-3 text-zinc-400">Handled by Shopify and included in the plan</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Developer maintenance</td>
                                <td className="px-4 py-3 text-zinc-400">A small store retainer commonly runs $500 to $2,000 or more a month in the market</td>
                                <td className="px-4 py-3 text-zinc-400">Changes are smaller and less frequent. Many owners cover them with a maintenance plan like ours from $89 a month</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Extensions and apps</td>
                                <td className="px-4 py-3 text-zinc-400">Extensions often carry yearly licences plus paid install and update time</td>
                                <td className="px-4 py-3 text-zinc-400">Apps are monthly, commonly $5 to $100 each, and install in minutes</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4">For busy stores: the parallel run</h3>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>If your Magento store takes steady daily orders, we run both platforms together for one to two months. Magento keeps trading while the Shopify store is built, tested and filled with your real data.</p>
                    <p>During the overlap you pay for both platforms, and orders and stock are reconciled on a schedule agreed with you in writing. It costs more than a single switch, and for a store that cannot afford a bad launch weekend, it is the cheaper risk.</p>
                </div>
            </section>

            {/* Rankings */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Will a Magento migration hurt your Google rankings?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>It can, and Magento stores carry a specific risk: years of category paths, filtered URLs and blog addresses that all change shape on Shopify. Rankings dip when URLs change without redirects, when content is dropped in the move, or when the new store launches slower than the old one.</p>
                        <p>Our protection is boring and thorough. Every important old URL is mapped to its new home before launch. Content moves in full, not in summary. The new store is speed checked before the switch, the sitemap is submitted the day it goes live, and rankings and traffic are watched in the weeks after.</p>
                        <p>Even with all of that, a small temporary dip is possible while Google recrawls the new store. What we promise is that no page is lost by carelessness, and that you can check the redirect map yourself before launch. This care is deliberate: your migration is planned by a developer who also works in SEO every day.</p>
                    </div>
                </div>
            </section>

            {/* Ownership */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Who owns what after the move?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>You do. Your products, your customer data, your content and your domain are yours, and you get full admin access to the new store from day one. Nothing is held back and nothing is locked to us.</p>
                    <p>If you ever leave Shopify, or leave us, we hand over a clean export of your store data and the checklist to move it. The data map and redirect map from this project are yours to keep either way, because they describe your store, not ours.</p>
                    <p>After launch, many Magento owners move onto <a href="/services/shopify-maintenance-services" className="text-amber-500 hover:underline">monthly maintenance</a> so the new store stays healthy, and the general route for other platforms sits on our <a href="/services/shopify-migration-services" className="text-amber-500 hover:underline">Shopify migration services</a> page. Both are your choice, never a condition of the move.</p>
                </div>
            </section>

                        {/* Sample redirect map */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does the redirect map look like?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-8">A sample from the map file you receive and can check before launch. Every important Magento URL is paired with its new Shopify address, with the reason recorded, so nothing is redirected on a guess.</p>
                    <div className="overflow-x-auto rounded-2xl border border-zinc-900">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-zinc-900 text-zinc-300">
                                    <th className="px-4 py-3">Old URL</th>
                                    <th className="px-4 py-3">New Shopify URL</th>
                                    <th className="px-4 py-3">Why</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-zinc-900"><td className="px-4 py-3 text-zinc-400">/mens-shoes.html</td><td className="px-4 py-3 text-zinc-400">/collections/mens-shoes</td><td className="px-4 py-3 text-zinc-400">Category page, keeps its rankings and links</td></tr>
                                <tr className="border-b border-zinc-900"><td className="px-4 py-3 text-zinc-400">/mens-shoes/runner-pro.html</td><td className="px-4 py-3 text-zinc-400">/products/runner-pro</td><td className="px-4 py-3 text-zinc-400">Product page, same product, new address</td></tr>
                                <tr className="border-b border-zinc-900"><td className="px-4 py-3 text-zinc-400">/blog/how-to-choose-running-shoes</td><td className="px-4 py-3 text-zinc-400">/blogs/news/how-to-choose-running-shoes</td><td className="px-4 py-3 text-zinc-400">Blog post, content moved in full</td></tr>
                                <tr className="border-b border-zinc-900"><td className="px-4 py-3 text-zinc-400">/customer/account/login</td><td className="px-4 py-3 text-zinc-400">/account/login</td><td className="px-4 py-3 text-zinc-400">Customer accounts, shoppers land where they expect</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-zinc-400 leading-relaxed mt-6">Your full map covers every product, collection, page and post that earns traffic or links, checked before launch and watched in Search Console after. Migration is quoted under Custom Development from $949 after a short audit, with the exact price in writing before work starts. See the <a href="/pricing" className="text-amber-500 hover:underline">pricing page</a> for all packages.</p>
                </div>
            </section>

{/* FAQ */}
            <section className="py-20 max-w-3xl mx-auto px-6 border-t border-zinc-900">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">Frequently Asked Questions</h2>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div key={index} className="bg-[#121214]/60 rounded-xl border border-zinc-800/60 overflow-hidden">
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full flex items-center justify-between p-5 text-left text-zinc-200 hover:text-white transition-colors duration-200 group focus:outline-none"
                                >
                                    <span className="text-[15px] font-semibold tracking-tight pr-4 group-hover:text-amber-500 transition-colors">
                                        {faq.q}
                                    </span>
                                    <span className={`flex-shrink-0 text-zinc-500 transition-transform duration-300 ${isOpen ? "rotate-180 text-amber-500" : ""}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </span>
                                </button>
                                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-[300px] border-t border-zinc-900/50" : "max-h-0"}`}>
                                    <p className="p-5 text-zinc-400 text-[14px] leading-relaxed bg-[#0c0c0e]/40">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-[#121214] border-t border-zinc-900 text-center relative overflow-hidden">
                <div className="max-w-2xl mx-auto px-6 relative">
                    <h2 className="text-3xl font-bold mb-4">Move Off Magento Without Losing Sales</h2>
                    <p className="text-zinc-400 text-sm mb-8">
                        Book a strategy call with your current store details and get an exact quote and a realistic timeline, before you commit to anything.
                    </p>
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
