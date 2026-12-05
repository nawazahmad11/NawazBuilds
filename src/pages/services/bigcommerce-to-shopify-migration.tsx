import React, { useState } from 'react';

export default function BigCommerceToShopifyMigration() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            q: "How much does a BigCommerce to Shopify migration cost?",
            a: "It depends on your catalog size, how complex your product options and modifiers are, and whether you use customer groups or carry store credit balances. You get an exact quote after a short audit of your current store, before you commit to anything. We never quote blind, because with BigCommerce the options and the groups are exactly where blind quotes go wrong."
        },
        {
            q: "How long does a BigCommerce to Shopify migration take?",
            a: "A small, clean catalog moves in weeks. A store with large option sets, group pricing and years of content takes longer, and busy stores often run both platforms in parallel for one to two months before the switch. Your timeline comes from the audit, in writing, not from a sales call."
        },
        {
            q: "What happens to our store credit?",
            a: "Store credit balances do not move as balances, and this is the step rushed migrations get wrong. Before launch, we total every outstanding balance with you and recreate the same value as Shopify gift cards or discount codes, customer by customer, so nobody loses money they were owed. The list is agreed in writing before the old store closes."
        },
        {
            q: "What happens to our product options and modifiers?",
            a: "Options with choices, like size and colour, become Shopify options and variants. Modifiers that collect information, like text fields and file uploads, become line item properties or metafields. Products with very large option combinations may need restructuring to fit Shopify's variant structure, and the audit lists every affected product before you commit to anything."
        },
        {
            q: "What happens to our customer groups?",
            a: "BigCommerce customer groups have no one to one equal on standard Shopify plans. They are rebuilt with customer tags and discounts, or with Shopify Plus B2B catalogs where your store is eligible, so each group still gets its own prices and terms. Your group list is reviewed with you in the audit, group by group."
        },
        {
            q: "Will my customers have to create new accounts?",
            a: "Customer records and order history migrate, but passwords cannot move between platforms. That is a security rule on every platform change. Your customers receive a simple account activation invite on the new store."
        },
        {
            q: "I am not a developer. Is this going to be over my head?",
            a: "No. BigCommerce owners are usually store owners, not developers, and this process is built for that. Every step produces a plain document you can read: the audit, the data map, the feature map, the launch checklist. Decisions are explained in shop terms, not code terms, and nothing moves until you have approved the map it moves by."
        },
        {
            q: "Will the migration hurt our Google rankings?",
            a: "It can if it is done carelessly, because BigCommerce and Shopify shape URLs differently and every address changes. Our protection is a full redirect map built before launch, your content moved in full, and rankings watched in the weeks after. A small temporary dip while Google recrawls is possible on any platform change, and anyone who promises zero movement is selling comfort, not a plan."
        }
    ];

    const included = [
        "Products, variants, images and inventory data",
        "Product options and modifiers, mapped to Shopify variants, line item properties and metafields",
        "Customer accounts and order history, as far as the platforms allow",
        "Customer groups, reviewed and rebuilt with tags, discounts or Shopify Plus B2B catalogs",
        "Store credit balances, totalled with you and recreated as Shopify gift cards or discount codes",
        "Pages, blog posts and policy content, moved in full",
        "A full redirect map, so every important BigCommerce URL lands on its new Shopify page",
        "Payment, tax, shipping and domain settings, configured and tested before launch"
    ];

    const steps = [
        { step: "1. Audit", work: "We review your catalog, option sets, customer groups, store credit balances, traffic and top pages", proof: "A written report and an exact quote" },
        { step: "2. Data map", work: "Every BigCommerce field is matched to its Shopify home, with options and modifiers mapped first", proof: "The data map document, yours to keep" },
        { step: "3. Feature map", work: "Customer groups, product rules and store credit each get a written decision", proof: "The feature list with a decision beside every line" },
        { step: "4. Redirect map", work: "Every important old URL is paired with its new Shopify address", proof: "The redirect map file, checked before launch" },
        { step: "5. Build", work: "The new store is built on a development copy with your real products and data", proof: "A store you can click through and test like a customer" },
        { step: "6. Parallel run", work: "Busy stores trade on BigCommerce while the Shopify store is tested and filled", proof: "Test order results and a reconciliation schedule" },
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
                        BigCommerce to Shopify Specialists
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                        BigCommerce to <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">Shopify</span> Migration
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto mb-6">
                        A BigCommerce to Shopify migration moves your store to the larger theme and app ecosystem, without losing your products, your customers or your Google rankings. You do not need to be a developer to follow this process: every step produces a plain document you can read, check and approve before anything moves.
                    </p>
                    <p className="text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-10">
                        Two warnings before anything else, because rushed migrations get both wrong: store credit balances do not move as balances, and products with very large option and modifier combinations may need restructuring to fit Shopify variants. Both are settled in the audit, in writing, before you commit. The price is quoted exactly after that audit, and what decides it is plain: catalog size, option complexity and customer groups.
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
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What does a BigCommerce to Shopify migration include?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        This is the full scope of what moves and what gets rebuilt. It sits inside our general <a href="/services/shopify-migration-services" className="text-amber-500 hover:underline">Shopify migration services</a>, with the BigCommerce specific mapping that this platform change needs.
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
                        BigCommerce builds a lot into the platform itself, and Shopify splits the same jobs differently: some native, some in the theme, some in apps. First, how your product options map across. Then, the features that have no one to one equal, named before the move, with what happens instead.
                    </p>
                    <h3 className="text-2xl font-bold tracking-tight mb-4">How your options and modifiers map</h3>
                    <div className="overflow-x-auto rounded-xl border border-zinc-800 mb-10">
                        <table className="w-full text-sm text-left">
                            <thead>
                                <tr className="bg-zinc-900/80">
                                    <th className="px-4 py-3 font-semibold text-zinc-200">BigCommerce concept</th>
                                    <th className="px-4 py-3 font-semibold text-zinc-200">Its Shopify home</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Options with choices, like size and colour</td>
                                    <td className="px-4 py-3 text-zinc-400">Shopify options and variants, one variant per combination, with its own price and stock where you had them</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Modifiers that collect information, like text fields and file uploads</td>
                                    <td className="px-4 py-3 text-zinc-400">Line item properties on the product page, or an app where the logic runs deep</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Option based price changes</td>
                                    <td className="px-4 py-3 text-zinc-400">Variant prices where the change belongs to a variant, or an app for rules that span many products</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Swatch and pick list displays</td>
                                    <td className="px-4 py-3 text-zinc-400">Rebuilt in the theme, so choosing a colour or size looks and behaves the way your customers already know</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Very large option combinations</td>
                                    <td className="px-4 py-3 text-zinc-400">Some products carry more combinations than Shopify's variant structure holds. Those are restructured, often by splitting a modifier out of the variant list, and every affected product is listed in the audit before you decide</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight mb-4">What has no one to one equal</h3>
                    <div className="overflow-x-auto rounded-xl border border-zinc-800">
                        <table className="w-full text-sm text-left">
                            <thead>
                                <tr className="bg-zinc-900/80">
                                    <th className="px-4 py-3 font-semibold text-zinc-200">BigCommerce feature</th>
                                    <th className="px-4 py-3 font-semibold text-zinc-200">What happens instead</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Store credit</td>
                                    <td className="px-4 py-3 text-zinc-400">Balances do not transfer as balances. Every outstanding balance is totalled with you and recreated as a Shopify gift card or discount code of the same value, customer by customer, before the old store closes</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Customer groups</td>
                                    <td className="px-4 py-3 text-zinc-400">Rebuilt with customer tags and discounts on standard plans, or with Shopify Plus B2B catalogs where your store is eligible. Each group still sees its own prices</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Product rules</td>
                                    <td className="px-4 py-3 text-zinc-400">Rules that show, hide or reprice options are rebuilt case by case. Rules with no Shopify equal are simplified by decision, and every one is listed in the feature map</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Gift certificates</td>
                                    <td className="px-4 py-3 text-zinc-400">Outstanding certificates are recreated as Shopify gift cards at the same values, from a list agreed with you before launch</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Customer passwords</td>
                                    <td className="px-4 py-3 text-zinc-400">Records and order history move, passwords cannot, on any platform change. Customers receive an activation invite to set a new password</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Checkout customizations</td>
                                    <td className="px-4 py-3 text-zinc-400">Shopify controls its checkout. Custom steps are rebuilt with checkout extensibility and Shopify Functions where your plan allows, or simplified by decision</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Blog comments</td>
                                    <td className="px-4 py-3 text-zinc-400">Your posts move in full. Comment history does not carry the same way, so comments restart fresh or move into a comments app</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Real cost */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does the move change about your monthly costs?</h2>
                <p className="text-zinc-400 leading-relaxed mb-10">
                    Honestly, the plan itself is rarely the reason to move: both platforms are hosted and their standard plans sit in the same broad band. What changes is where the rest of the money goes. These are typical market ranges, not quotes. Your exact migration figure comes from the audit.
                </p>
                <div className="overflow-x-auto rounded-xl border border-zinc-800 mb-10">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-zinc-900/80">
                                <th className="px-4 py-3 font-semibold text-zinc-200">Monthly cost item</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Staying on BigCommerce</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">On Shopify</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Platform plan</td>
                                <td className="px-4 py-3 text-zinc-400">A hosted plan in the same broad band, commonly $39 to $399 a month on the standard tiers</td>
                                <td className="px-4 py-3 text-zinc-400">The same band, $39 to $399 a month, hosting included. Shopify Plus starts at $2,300 a month</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Features and apps</td>
                                <td className="px-4 py-3 text-zinc-400">More is built into the platform natively, which is part of why your store works the way it does</td>
                                <td className="px-4 py-3 text-zinc-400">Some of those built ins become apps, commonly $5 to $100 each a month. The audit lists the ones you would actually need, so the app bill is known before you move</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Payment gateways</td>
                                <td className="px-4 py-3 text-zinc-400">You can usually keep your existing gateway on standard arrangements</td>
                                <td className="px-4 py-3 text-zinc-400">Shopify Payments is the clean route. A third party gateway on a standard plan carries an extra Shopify transaction fee, and the maths for your store is part of the audit</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Theme and developer work</td>
                                <td className="px-4 py-3 text-zinc-400">A smaller theme and developer ecosystem, and rigid themes are a common reason owners start looking at Shopify</td>
                                <td className="px-4 py-3 text-zinc-400">A larger theme and app ecosystem, and changes are smaller. Many owners cover upkeep with a maintenance plan like ours at $99 a month</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4">For busy stores: the parallel run</h3>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>If your store takes steady daily orders, we run both platforms together for one to two months. BigCommerce keeps trading while the Shopify store is built, tested and filled with your real data.</p>
                    <p>During the overlap you pay for both platforms, and orders and stock are reconciled on a schedule agreed with you in writing. It costs more than a single switch, and for a store that cannot afford a bad launch weekend, it is the cheaper risk.</p>
                </div>
            </section>

            {/* Rankings */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Will a BigCommerce migration hurt your Google rankings?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>It can, and BigCommerce stores carry a specific risk: product and category addresses that change shape on Shopify, plus years of blog content behind them. Rankings dip when URLs change without redirects, when content gets dropped in the move, or when the new store launches slower than the old one.</p>
                        <p>Our protection is boring and thorough. Every important old URL is mapped to its new home before launch. Content moves in full, not in summary. The new store is speed checked before the switch, the sitemap is submitted the day it goes live, and rankings and traffic are watched in the weeks after.</p>
                        <p>Even with all of that, a small temporary dip is possible while Google recrawls the new store. What we promise is that no page is lost by carelessness, and that you can check the redirect map yourself before launch. For the full step by step view, read our <a href="/blog/bigcommerce-to-shopify-migration" className="text-amber-500 hover:underline">BigCommerce to Shopify migration guide</a>. This care is deliberate: your migration is planned by a developer who also works in SEO every day.</p>
                    </div>
                </div>
            </section>

            {/* Ownership */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Who owns what after the move?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>You do. Your products, your customer data, your content and your domain are yours, and you get full admin access to the new store from day one. Nothing is held back and nothing is locked to us.</p>
                    <p>If you ever leave Shopify, or leave us, we hand over a clean export of your store data and the checklist to move it. The data map, feature map and redirect map from this project are yours to keep either way, because they describe your store, not ours.</p>
                    <p>After launch, many BigCommerce owners move onto <a href="/services/shopify-maintenance-services" className="text-amber-500 hover:underline">monthly maintenance</a> so the new store stays healthy, and the general route for other platforms sits on our <a href="/services/shopify-migration-services" className="text-amber-500 hover:underline">Shopify migration services</a> page. Both are your choice, never a condition of the move. If you are not sure the move is worth it yet, start with a <a href="/services/shopify-store-audit" className="text-amber-500 hover:underline">Shopify Store Audit</a> of your current store and decide from evidence.</p>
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
                    <h2 className="text-3xl font-bold mb-4">Move to Shopify Without the Surprises</h2>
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
