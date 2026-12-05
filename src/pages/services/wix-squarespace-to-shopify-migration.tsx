import React, { useState } from 'react';

export default function WixSquarespaceToShopifyMigration() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            q: "How much does a Wix or Squarespace to Shopify migration cost?",
            a: "It depends on your product count, how much of your site is content rather than store, and which builder features, like bookings or member areas, need replacing. You get an exact quote after a short audit of your current site, before you commit to anything. We never quote blind, because with builder sites the hidden work is in the pages and features, not the products."
        },
        {
            q: "How long does the move take?",
            a: "A small store and site can move in weeks. Bigger content sites take longer, because every page is rebuilt by hand inside the new theme rather than copied. Your timeline comes from the audit, in writing, and your old site stays live and keeps selling until the switch."
        },
        {
            q: "Will my site look the same on Shopify?",
            a: "The look and feel carries over closely: your colours, your imagery, your arrangement, rebuilt as a proper Shopify theme. The exact drag and drop layout does not transfer as a file, because Shopify themes are built differently. Most owners take the chance to tidy the design at the same time, and the rebuilt pages are designed for selling first."
        },
        {
            q: "What happens to our bookings and member areas?",
            a: "Booking setups do not move. Future appointments are either run down before the switch or recreated inside a Shopify booking app, and we plan the timing with you so no client is double booked or locked out. Member areas do not transfer either: members rejoin on the new store, and member only content is rebuilt. Passwords never move on any platform change."
        },
        {
            q: "I only sell a few items. Do I even need Shopify?",
            a: "Maybe not yet, and we will say so. If your site is mainly a portfolio or a showcase with a handful of products on the side, your builder may still be the right tool. The move earns its cost when selling becomes the main job: more products, real inventory and shipping rules, discounts, and the first app your builder cannot give you. If that is not you yet, the audit will tell you honestly and cost you nothing but the call."
        },
        {
            q: "What happens to my domain and email?",
            a: "Your domain stays yours. It is either connected to Shopify or transferred, whichever suits you, and your email arrangements are checked before the switch so nothing breaks on launch day. You keep full control of the domain account at all times."
        },
        {
            q: "Will the move hurt our Google rankings?",
            a: "It can if it is done carelessly, because builder URL shapes and Shopify URL shapes are different and your addresses change. Builder sites usually carry fewer ranking pages than older stores, so the risk is smaller, but it is real for any blog or page that earns traffic. Our protection is a redirect map for every important old address, your content moved in full, and rankings watched in the weeks after. A small temporary dip while Google recrawls is possible, and anyone who promises zero movement is selling comfort, not a plan."
        }
    ];

    const included = [
        "Products, variants, images and inventory, moved by export and import",
        "Customer accounts and order history, as far as your builder allows them to be exported",
        "Pages and blog posts, rebuilt inside Shopify's page and blog structure",
        "Your design, rebuilt as a Shopify theme in the same spirit, not copied code",
        "Booking, scheduling and member features, replaced by Shopify apps or dropped by your decision",
        "A redirect map for your old addresses, as far as your builder's URL shapes allow",
        "Your domain, connected or transferred, with your email checked before the switch",
        "Payment, tax and shipping settings, configured and tested before launch"
    ];

    const steps = [
        { step: "1. Audit", work: "We review what your site is really for: showcase, selling, bookings, or a mix, plus products, content and traffic", proof: "A written report and an exact quote" },
        { step: "2. Export map", work: "We list what exports cleanly from your builder and what has to be rebuilt by hand", proof: "The export list, agreed with you before work starts" },
        { step: "3. Design rebuild", work: "Your look is rebuilt as a Shopify theme on a development copy", proof: "Pages you can click through and approve before launch" },
        { step: "4. Feature map", work: "Bookings, member areas and forms each get a decision: app, rebuild, or drop", proof: "The feature list with a decision beside every line" },
        { step: "5. Redirect map", work: "Every important old address is paired with its new Shopify home where the shapes allow", proof: "The redirect map file, checked before launch" },
        { step: "6. Build", work: "The store is filled with your real products and content, and settings are configured", proof: "A store ready for test orders, which we run with you" },
        { step: "7. Launch", work: "The switch happens once, in your quietest window, with your old site live until that moment", proof: "A launch checklist, completed line by line" },
        { step: "8. Watch period", work: "Traffic, errors and key pages are monitored in the weeks after", proof: "Short reports you can check against your own analytics" }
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
                        Wix and Squarespace to Shopify Specialists
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                        Wix and Squarespace to <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">Shopify</span> Migration
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto mb-6">
                        A Wix or Squarespace to Shopify migration turns a website that also sells into a store that sells first, without losing your products, your customers or the look your visitors know. The builders are design tools first and shops second. When selling becomes the main job, the store needs inventory depth, a real checkout and an app ecosystem the builders were never made to give it.
                    </p>
                    <p className="text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-10">
                        The price is quoted exactly after a short audit, and what decides it is stated plainly: product count, how much of the site is content, and which builder features need replacing. And an honest note early: a small hobby store selling a handful of items may not need to move at all, and we will say so.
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
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What does a Wix or Squarespace to Shopify migration include?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        This is the full scope of what moves and what gets rebuilt. It sits inside our general <a href="/services/shopify-migration-services" className="text-amber-500 hover:underline">Shopify migration services</a>, with the builder specific handling that this platform change needs.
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

            {/* Should you move */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Should you move at all?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>Start here, because the honest answer is sometimes no. Wix and Squarespace are the right tools while your site is a showcase: a portfolio, a story, a reputation, with a few products sold on the side. If that is still your site, stay, and spend your money on the work itself.</p>
                    <p>The balance tips when selling becomes the main job. You feel it as a pile of small workarounds: inventory handled by hand, shipping rules that almost fit, a discount the builder cannot express, and the one feature your customers keep asking for that would need an app your platform does not have. That pile, not any single feature, is the signal.</p>
                    <p>A small hobby store selling a handful of items may not need to move at all, and a serious audit says so when it is true. Move when the workarounds cost you more time every month than the move would, and when the checkout your customers deserve is a real store checkout. Our <a href="/blog/squarespace-wix-to-shopify-migration" className="text-amber-500 hover:underline">Squarespace and Wix switching guide</a> walks through the same judgement in full, so you can make it before you ever talk to us.</p>
                </div>
            </section>

            {/* Process */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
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
                </div>
            </section>

            {/* What does not move */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What will not migrate one to one?</h2>
                <p className="text-zinc-400 leading-relaxed mb-10">
                    Builders keep some things locked inside their own systems, and pretending otherwise is how moves go wrong. These are the known gaps, named before the move, with what happens instead.
                </p>
                <div className="overflow-x-auto rounded-xl border border-zinc-800">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-zinc-900/80">
                                <th className="px-4 py-3 font-semibold text-zinc-200">Builder feature</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">What happens instead</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Your exact design and layout</td>
                                <td className="px-4 py-3 text-zinc-400">Rebuilt as a Shopify theme in the same spirit, with your colours, imagery and arrangement. Drag and drop layouts do not transfer as files</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Bookings and appointment history</td>
                                <td className="px-4 py-3 text-zinc-400">Future bookings are run down or recreated in a Shopify booking app before the switch, on a timing agreed with you. Past appointment records stay in your builder account, so export anything you need first</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Member areas and member logins</td>
                                <td className="px-4 py-3 text-zinc-400">Members rejoin on the new store and member only content is rebuilt. Passwords never transfer, on any platform change</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Blog comments</td>
                                <td className="px-4 py-3 text-zinc-400">Your posts move in full. Comment history does not carry the same way, so comments restart fresh or move into a comments app</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Forms and their stored submissions</td>
                                <td className="px-4 py-3 text-zinc-400">Forms are rebuilt on Shopify. Past submissions stay in your builder account, so export the ones your business needs before the switch</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Gift cards sold on your builder</td>
                                <td className="px-4 py-3 text-zinc-400">Outstanding balances are totalled with you and recreated as Shopify gift cards of the same value, so no customer loses money they were owed</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Your exact URL structure</td>
                                <td className="px-4 py-3 text-zinc-400">Builder URL shapes change on Shopify. Every important old address gets a redirect to its new home where the shapes allow, which is how your rankings are protected</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Real cost */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does the move change about your monthly costs?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        Shopify costs more per month than a builder plan, and this page will not pretend otherwise. What the difference buys is a store built for selling. These are typical market ranges, not quotes. Your exact migration figure comes from the audit.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-zinc-800 mb-10">
                        <table className="w-full text-sm text-left">
                            <thead>
                                <tr className="bg-zinc-900/80">
                                    <th className="px-4 py-3 font-semibold text-zinc-200">Monthly cost item</th>
                                    <th className="px-4 py-3 font-semibold text-zinc-200">Staying on Wix or Squarespace</th>
                                    <th className="px-4 py-3 font-semibold text-zinc-200">On Shopify</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Platform plan</td>
                                    <td className="px-4 py-3 text-zinc-400">A commerce tier commonly runs $15 to $50 or more a month</td>
                                    <td className="px-4 py-3 text-zinc-400">$39 to $399 a month, hosting included. Shopify Plus starts at $2,300 a month</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Selling features</td>
                                    <td className="px-4 py-3 text-zinc-400">Advanced store features sit on higher tiers, or do not exist, so workarounds fill the gaps</td>
                                    <td className="px-4 py-3 text-zinc-400">The store basics are included, and the app store covers the rest, commonly $5 to $100 per app a month</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Your time</td>
                                    <td className="px-4 py-3 text-zinc-400">Manual workarounds for inventory, shipping and orders grow with every order you take</td>
                                    <td className="px-4 py-3 text-zinc-400">The store handles the routine, and ongoing upkeep can sit on a maintenance plan like ours at $99 a month</td>
                                </tr>
                                <tr className="border-t border-zinc-800">
                                    <td className="px-4 py-3 font-medium text-zinc-200">Design changes</td>
                                    <td className="px-4 py-3 text-zinc-400">Drag and drop freedom, until the store outgrows what the template allows</td>
                                    <td className="px-4 py-3 text-zinc-400">Theme based design, with custom Liquid work quoted as small projects when you need something the theme cannot do</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight mb-4">No parallel run for most builder moves</h3>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>High revenue stores on complex platforms sometimes run both platforms together for one to two months. Most builder moves do not need that, and paying for it would waste your money. Your old site simply stays live and keeps selling until launch day.</p>
                        <p>Orders placed in the final window are reconciled as part of the launch checklist, and the switch happens once, in your quietest trading window, after test orders pass on the new store.</p>
                    </div>
                </div>
            </section>

            {/* Rankings */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Will moving from a builder hurt your Google rankings?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>It can, though the risk is usually smaller than on older platforms: builder sites tend to carry fewer ranking pages. The risk concentrates wherever a blog post or page has earned real traffic, because builder URL shapes and Shopify URL shapes are different and those addresses change.</p>
                    <p>Our protection is boring and thorough. Every important old address is mapped to its new home before launch, as far as the builder's URL shapes allow. Content moves in full, not in summary. The new store is speed checked before the switch, the sitemap is submitted the day it goes live, and rankings and traffic are watched in the weeks after.</p>
                    <p>Even with all of that, a small temporary dip is possible while Google recrawls the new store. What we promise is that no page is lost by carelessness, and that you can check the redirect map yourself before launch. This care is deliberate: your migration is planned by a developer who also works in SEO every day.</p>
                </div>
            </section>

            {/* Ownership */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Who owns what after the move?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>You do. Your products, your customer data, your content and your domain are yours, and you get full admin access to the new store from day one. Nothing is held back and nothing is locked to us. Leaving a builder can feel like leaving your own site behind, so this matters: the design is rebuilt for you, in a theme you own, on a store you control.</p>
                        <p>If you ever leave Shopify, or leave us, we hand over a clean export of your store data and the checklist to move it. The export map, feature map and redirect map from this project are yours to keep either way, because they describe your store, not ours.</p>
                        <p>After launch, many owners move onto <a href="/services/shopify-maintenance-services" className="text-amber-500 hover:underline">monthly maintenance</a> so the new store stays healthy, and the general route for other platforms sits on our <a href="/services/shopify-migration-services" className="text-amber-500 hover:underline">Shopify migration services</a> page. Both are your choice, never a condition of the move.</p>
                    </div>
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
                    <h2 className="text-3xl font-bold mb-4">Turn Your Showcase Into a Real Store</h2>
                    <p className="text-zinc-400 text-sm mb-8">
                        Book a strategy call with your current site details and get an exact quote and a realistic timeline, before you commit to anything.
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
