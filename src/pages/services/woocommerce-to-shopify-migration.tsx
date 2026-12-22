import React, { useState } from 'react';

export default function WooCommerceToShopifyMigration() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            q: "How much does a WooCommerce to Shopify migration cost?",
            a: "It depends on your catalog size, how many plugins your store runs, and how much WordPress content moves with it. You get an exact quote after a short audit of your current store, before you commit to anything. We never quote blind, because with WooCommerce the plugin pile is exactly where blind quotes go wrong."
        },
        {
            q: "How long does a WooCommerce to Shopify migration take?",
            a: "A small, clean store moves in weeks. A store with years of plugins, live subscriptions and a large blog takes longer, and busy stores often run both platforms in parallel for one to two months before the switch. Your timeline comes from the audit, in writing, not from a sales call."
        },
        {
            q: "Will my WordPress blog posts and pages move too?",
            a: "Yes. WordPress sites often carry years of blog posts and landing pages, and that content moves with the store, rebuilt inside Shopify's blog and page structure. Because WordPress and Shopify shape their URLs differently, every post and page is included in the redirect map, so the rankings your content earned do not get stranded on dead addresses."
        },
        {
            q: "What happens to my plugins?",
            a: "Each plugin gets a decision before the move, in writing. Some plugins have a direct Shopify app equivalent. Some are covered by features Shopify includes natively. A few need a small custom rebuild in Liquid. What matters is that no plugin's job is discovered missing after launch, which is why the mapping happens first."
        },
        {
            q: "What happens to my WooCommerce subscriptions?",
            a: "They do not transfer as live subscriptions, because the payment tokens behind them sit with your payment gateway, not inside WordPress. Subscriptions are recreated in a Shopify subscriptions app. Where your gateway supports moving payment details, they carry over. Where it does not, subscribers receive a simple resubscribe invite before the old store closes. This is settled openly in the audit, never discovered at launch."
        },
        {
            q: "Will my customers have to create new accounts?",
            a: "Customer records and order history migrate, but passwords cannot move between platforms. That is a security rule on every platform change. Your customers receive a simple account activation invite on the new store."
        },
        {
            q: "Will the new checkout confuse my regular customers?",
            a: "The checkout will look different once, because Shopify checkout is a single hosted flow rather than your customized WooCommerce pages. Regulars usually find it easier, not harder: it is the same checkout they already know from other Shopify stores, and accelerated options like Shop Pay make repeat buying faster. We rebuild the path from product page to payment deliberately, and test orders run end to end before launch, so the new flow feels easier, not just different."
        },
        {
            q: "Will the migration hurt our Google rankings?",
            a: "It can if it is done carelessly, because WordPress permalink shapes and Shopify URL shapes are different and every address changes. Our protection is a full redirect map built before launch, your content moved in full, and rankings watched in the weeks after. A small temporary dip while Google recrawls is possible on any platform change, and anyone who promises zero movement is selling comfort, not a plan."
        }
    ];

    const included = [
        "Products, variants, images and inventory data",
        "Customer accounts and order history, as far as the platforms allow",
        "WordPress blog posts, pages and policy content, moved in full",
        "A full redirect map covering product, post and page URLs, so every important old address lands on its new page",
        "Every plugin reviewed and mapped: replaced by a Shopify app, covered by a native Shopify feature, or rebuilt in Liquid",
        "Subscriptions reviewed and recreated in a Shopify subscriptions app, with the honest limits explained before the move",
        "Your design, rebuilt as a native Shopify theme rather than converted code",
        "Payment, tax, shipping and domain settings, configured and tested before launch"
    ];

    const steps = [
        { step: "1. Audit", work: "We review your catalog, your plugin pile, hosting setup, subscriptions, content, traffic and top pages", proof: "A written report and an exact quote" },
        { step: "2. Data map", work: "Every WooCommerce and WordPress field is matched to its Shopify home, including fields with no direct equal", proof: "The data map document, yours to keep" },
        { step: "3. Plugin map", work: "Each plugin gets a decision: app, native feature, Liquid rebuild, or drop", proof: "The plugin list with a decision beside every line" },
        { step: "4. Redirect map", work: "Every important product, post and page URL is paired with its new Shopify address", proof: "The redirect map file, checked before launch" },
        { step: "5. Build", work: "The new store is built on a development copy with your real products, content and data", proof: "A store you can click through and test like a customer" },
        { step: "6. Parallel run", work: "Busy stores keep trading on WooCommerce while the Shopify store is tested, including full checkout test orders", proof: "Test order results and a reconciliation schedule" },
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
                        WooCommerce to Shopify Specialists
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                        WooCommerce to <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">Shopify</span> Migration
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto mb-6">
                        A WooCommerce to Shopify migration moves your store off WordPress hosting, plugin updates and upkeep, onto Shopify, without losing your products, your customers, your content or your Google rankings. The data move is the easy part. The careful part is everything around it: the plugin pile, your subscriptions, and a blog that may have been publishing for years.
                    </p>
                    <p className="text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-10">
                        The price is quoted exactly after a short audit of your store, and what decides it is stated plainly: catalog size, how many plugins you run and how much content moves with the store. No blind quotes, and no plugin's job discovered missing after launch.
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
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What does a WooCommerce to Shopify migration include?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        This is the full scope of what moves and what gets rebuilt. It sits inside our general <a href="/services/shopify-migration-services" className="text-amber-500 hover:underline">Shopify migration services</a>, with the WordPress specific mapping that this platform change needs.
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

            {/* Plugin map */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What happens to your plugins?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        A WooCommerce store is a WordPress site plus a pile of plugins, and the pile is where migrations are won or lost. Every plugin gets one of three routes, decided with you before the move: a Shopify app, a feature Shopify already includes, or a small rebuild in Liquid. Some plugins get a fourth answer: drop it, because nobody uses what it does.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-zinc-800">
                        <table className="w-full text-sm text-left">
                            <thead>
                                <tr className="bg-zinc-900/80">
                                    <th className="px-4 py-3 font-semibold text-zinc-200">The job the plugin does</th>
                                    <th className="px-4 py-3 font-semibold text-zinc-200">What happens on Shopify</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Payments</td>
                                    <td className="px-4 py-3 text-zinc-400">Shopify Payments or an approved gateway, connected the standard way. Your old gateway plugin does not transfer, and no manual gateway integration exists on Shopify.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Subscriptions</td>
                                    <td className="px-4 py-3 text-zinc-400">Recreated in a Shopify subscriptions app. Live subscriptions need the payment token handling described in the table below, and it is agreed before the move.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">SEO settings</td>
                                    <td className="px-4 py-3 text-zinc-400">Your titles and descriptions move as data. Shopify covers the basics natively, so most stores do not need an SEO app at all.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Page builder layouts</td>
                                    <td className="px-4 py-3 text-zinc-400">They do not convert. The content moves and the pages are rebuilt inside the theme, which is why the new store stays fast and easy to update.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Forms</td>
                                    <td className="px-4 py-3 text-zinc-400">Rebuilt with Shopify forms or an app, with the same fields your team already reads.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Shipping rules</td>
                                    <td className="px-4 py-3 text-zinc-400">Mapped to Shopify shipping zones and rates, or to an app where your rules are genuinely complex.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Email marketing</td>
                                    <td className="px-4 py-3 text-zinc-400">Connected through the email platform's own Shopify app, with your lists and consent records handled by that platform.</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Product add ons and extra options</td>
                                    <td className="px-4 py-3 text-zinc-400">Rebuilt as line item properties in Liquid, or with an app where the logic runs deep. Custom work like this sits in our <a href="/services/custom-liquid-development" className="text-amber-500 hover:underline">Custom Liquid Development</a> practice.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* What does not move */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What will not migrate one to one?</h2>
                <p className="text-zinc-400 leading-relaxed mb-10">
                    WordPress lets you bolt on almost anything, and some of those bolt ons have no direct Shopify equal. These are the known gaps, named before the move, with what happens instead.
                </p>
                <div className="overflow-x-auto rounded-xl border border-zinc-800">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-zinc-900/80">
                                <th className="px-4 py-3 font-semibold text-zinc-200">WooCommerce or WordPress feature</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">What happens instead</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Customer passwords</td>
                                <td className="px-4 py-3 text-zinc-400">Records and order history move, passwords cannot, on any platform change. Customers receive an activation invite to set a new password.</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Active subscriptions and stored payment details</td>
                                <td className="px-4 py-3 text-zinc-400">Payment tokens live with your gateway, not in WordPress. Subscriptions are recreated in a subscriptions app. Where the gateway supports it, payment details carry over. Where it does not, subscribers get a resubscribe invite before the old store closes.</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Page builder designs</td>
                                <td className="px-4 py-3 text-zinc-400">Elementor, Divi and similar layouts do not convert into Shopify. The words, images and structure move, and the design is rebuilt inside the theme.</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Custom checkout fields and checkout plugins</td>
                                <td className="px-4 py-3 text-zinc-400">Shopify controls its checkout. Custom steps are rebuilt with checkout extensibility and Shopify Functions where your plan allows, or simplified by decision.</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Plugin based reviews</td>
                                <td className="px-4 py-3 text-zinc-400">Exported and imported into a Shopify reviews app, so your ratings move with the products they belong to.</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Complex coupon conditions</td>
                                <td className="px-4 py-3 text-zinc-400">Rebuilt as Shopify discounts or with an app where possible. Conditions with no Shopify equal are simplified by decision and listed in the plugin map.</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Your exact URL structure</td>
                                <td className="px-4 py-3 text-zinc-400">WordPress permalink shapes change on Shopify. Every important old URL gets a redirect to its new home, which is how your rankings are protected.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Content and checkout */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What happens to your blog, your pages and your regular customers?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>A WordPress site is usually two things at once: a store, and a content site that may have been publishing for years. That content moves too, rebuilt inside Shopify's blog structure, not abandoned. Shopify blogs are simpler than WordPress categories, so your categories become tags and the new structure is agreed with you in the data map.</p>
                        <p>WordPress URL patterns for posts, categories and pages rarely match Shopify's, so the redirect map for a WooCommerce migration covers content URLs as carefully as product URLs. A post that ranks is an asset, and it gets treated like one. Our step by step <a href="/blog/wordpress-to-shopify-migration" className="text-amber-500 hover:underline">WordPress to Shopify migration guide</a> walks through the whole sequence, so you can see exactly what your move involves before you commit to it.</p>
                        <p>The checkout deserves its own honesty. A WooCommerce checkout is yours to customize, which also makes it yours to break, and plugin updates break checkouts in the real world. Shopify checkout is one hosted flow, the same one your customers already know from other stores. Your regulars will notice the change once, and then most find repeat buying faster, especially with Shop Pay. We rebuild the buying path deliberately, using the same thinking behind our <a href="/services/checkout-flow" className="text-amber-500 hover:underline">Checkout Flow</a> work, and test orders run from cart to payment before anything launches.</p>
                    </div>
                </div>
            </section>

            {/* Real cost */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does staying on WooCommerce keep costing?</h2>
                <p className="text-zinc-400 leading-relaxed mb-10">
                    Most WooCommerce owners who move do it over upkeep, not features: the updates, the conflicts, the hosting that slows down exactly when traffic grows. These are typical market ranges, not quotes. Your exact migration figure comes from the audit, and your exact WooCommerce figure is in your own invoices and renewal emails.
                </p>
                <div className="overflow-x-auto rounded-xl border border-zinc-800 mb-10">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-zinc-900/80">
                                <th className="px-4 py-3 font-semibold text-zinc-200">Monthly cost item</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Staying on WooCommerce</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">On Shopify</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Hosting and server care</td>
                                <td className="px-4 py-3 text-zinc-400">Commonly $30 to $300 or more a month depending on traffic and how managed the host is, and it is still your problem when it slows down</td>
                                <td className="px-4 py-3 text-zinc-400">Included in the plan, $39 to $399 a month. Shopify Plus starts at $2,300 a month</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Security, updates and backups</td>
                                <td className="px-4 py-3 text-zinc-400">Your job, or a care plan you pay for. Theme and plugin updates land whenever they land, and sometimes break the store</td>
                                <td className="px-4 py-3 text-zinc-400">Handled by Shopify and included in the plan</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Plugin licences</td>
                                <td className="px-4 py-3 text-zinc-400">Premium plugins renew every year, commonly $50 to $300 each, and a typical store carries a stack of them</td>
                                <td className="px-4 py-3 text-zinc-400">Apps are monthly, commonly $5 to $100 each, and most stores need fewer of them because Shopify includes more natively</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Developer upkeep</td>
                                <td className="px-4 py-3 text-zinc-400">Per fix billing, or a retainer that commonly runs $500 to $2,000 or more a month in the market</td>
                                <td className="px-4 py-3 text-zinc-400">Changes are smaller and less frequent. Many owners cover them with a maintenance plan like ours from $89 a month</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4">For busy stores: the parallel run</h3>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>If your store takes steady daily orders, we run both platforms together for one to two months. WooCommerce keeps trading while the Shopify store is built, tested and filled with your real products and content.</p>
                    <p>During the overlap you pay for both platforms, and orders and stock are reconciled on a schedule agreed with you in writing. It costs more than a single switch, and for a store that cannot afford a bad launch weekend, it is the cheaper risk.</p>
                </div>
            </section>

            {/* Rankings */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Will a WooCommerce migration hurt your Google rankings?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>It can, and WordPress stores carry a specific risk: years of posts, category pages and product addresses that all change shape on Shopify. Rankings dip when URLs change without redirects, when content gets dropped in the move, or when the new store launches slower than the old one.</p>
                        <p>Our protection is boring and thorough. Every important old URL is mapped to its new home before launch. Content moves in full, not in summary. The new store is speed checked before the switch, the sitemap is submitted the day it goes live, and rankings and traffic are watched in the weeks after.</p>
                        <p>Even with all of that, a small temporary dip is possible while Google recrawls the new store. What we promise is that no page is lost by carelessness, and that you can check the redirect map yourself before launch. This care is deliberate: your migration is planned by a developer who also works in SEO every day.</p>
                    </div>
                </div>
            </section>

            {/* Ownership */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Who owns what after the move?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>You do. Your products, your customer data, your content and your domain are yours, and you get full admin access to the new store from day one. Nothing is held back and nothing is locked to us. Your old WordPress site stays yours too, for as long as you want to keep it.</p>
                    <p>If you ever leave Shopify, or leave us, we hand over a clean export of your store data and the checklist to move it. The data map, plugin map and redirect map from this project are yours to keep either way, because they describe your store, not ours.</p>
                    <p>After launch, many WooCommerce owners move onto <a href="/services/shopify-maintenance-services" className="text-amber-500 hover:underline">monthly maintenance</a> so the new store stays healthy, and the general route for other platforms sits on our <a href="/services/shopify-migration-services" className="text-amber-500 hover:underline">Shopify migration services</a> page. Coming from Magento instead? That route has its own page: <a href="/services/magento-to-shopify-migration" className="text-amber-500 hover:underline">Magento to Shopify migration</a>. All of it is your choice, never a condition of the move.</p>
                </div>
            </section>

                        {/* Sample redirect map */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does the redirect map look like?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-8">A sample from the map file you receive and can check before launch. Every important WooCommerce URL is paired with its new Shopify address, with the reason recorded, so nothing is redirected on a guess.</p>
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
                                <tr className="border-b border-zinc-900"><td className="px-4 py-3 text-zinc-400">/product/runner-pro/</td><td className="px-4 py-3 text-zinc-400">/products/runner-pro</td><td className="px-4 py-3 text-zinc-400">Product page, same product, new address</td></tr>
                                <tr className="border-b border-zinc-900"><td className="px-4 py-3 text-zinc-400">/product-category/mens-shoes/</td><td className="px-4 py-3 text-zinc-400">/collections/mens-shoes</td><td className="px-4 py-3 text-zinc-400">Category page, keeps its rankings and links</td></tr>
                                <tr className="border-b border-zinc-900"><td className="px-4 py-3 text-zinc-400">/how-to-choose-running-shoes/</td><td className="px-4 py-3 text-zinc-400">/blogs/news/how-to-choose-running-shoes</td><td className="px-4 py-3 text-zinc-400">Blog post, content moved in full</td></tr>
                                <tr className="border-b border-zinc-900"><td className="px-4 py-3 text-zinc-400">/my-account/</td><td className="px-4 py-3 text-zinc-400">/account/login</td><td className="px-4 py-3 text-zinc-400">Customer accounts, shoppers land where they expect</td></tr>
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
                    <h2 className="text-3xl font-bold mb-4">Move Off WordPress Upkeep Without Losing Sales</h2>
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
