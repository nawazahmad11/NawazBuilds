import React, { useState } from 'react';

export default function ShopifyMaintenanceServices() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            q: "How much do Shopify maintenance services cost?",
            a: "Maintenance Care is $89 per month for up to 4 small changes, theme and app update checks, backup and security checks, checkout testing and a monthly report. Maintenance Growth is $179 per month for up to 10 changes, priority support, product page tweaks, a monthly report and a monthly call. There is no long term contract, and you can cancel any month."
        },
        {
            q: "How fast do you reply, and how long does a change take?",
            a: "On Maintenance Care at $89 per month we reply within 1 business day and small changes are done in 2 to 3 business days. On Maintenance Growth at $179 per month we reply the same business day and changes are done in 1 to 2 business days."
        },
        {
            q: "What counts as urgent?",
            a: "Urgent means your store is down, checkout is not working, or payments are failing. Urgent issues get priority the same business day on Maintenance Growth, and first in line the next business day on Maintenance Care. Design tweaks and new ideas are normal changes, not urgent."
        },
        {
            q: "What counts as a small change?",
            a: "A banner, text, image, price, collection or product update counts as a small change. A new page, a new section or new functionality is not a small change. We quote that separately before building it, so there are no surprise bills."
        },
        {
            q: "Can I cancel maintenance?",
            a: "Yes, any month. There is no long term contract on either care plan. Unused changes do not roll over to the next month."
        },
        {
            q: "Can I maintain my Shopify store myself?",
            a: "Yes, if you have the time and some technical confidence. Many owners do the basics and come to us when updates start breaking things. If you would rather spend that time on products and marketing, maintenance is the part worth handing over."
        },
        {
            q: "What if I only need a one time fix?",
            a: "Then you do not need a monthly service. Start with a Shopify Store Audit, get the full list of problems, and decide from there. Some owners fix the list once and join maintenance later."
        },
        {
            q: "Do you maintain stores you did not build?",
            a: "Yes. Every store we take on starts with a health check, so we understand its theme and apps before the monthly cycle begins. If the store has serious problems, we will tell you honestly before taking your money."
        },
        {
            q: "Will maintenance make my store faster?",
            a: "Maintenance includes a monthly speed watch and fixes for the usual causes, such as heavy apps and unoptimized images. A deep speed rebuild is development work, not maintenance. If your store needs that, we will show you the numbers and quote it separately."
        },
        {
            q: "How do we start?",
            a: "Book a strategy call and show us your store. We run the first health check, share what we find, and only then talk about a monthly plan. If your store is already healthy, we will say so."
        },
        {
            q: "What do Shopify maintenance packages include?",
            a: "Shopify maintenance packages cover updates, bug fixes, small theme changes and checks, scoped clearly so you know what is included each month."
        },
        {
            q: "What are Shopify support and maintenance services?",
            a: "Shopify support and maintenance services keep your store updated, fix issues as they appear, and handle small improvements without hiring in house."
        }
    ];

    const included = [
        "Theme updates, applied to a copy of your theme first and checked before they go live",
        "App updates and a review of apps you no longer use",
        "Backup checks, so a working restore point exists before any change",
        "Security checks on staff accounts, permissions and connected apps",
        "Checkout testing with real test orders, so the payment flow keeps working",
        "Broken link, error page and missing image checks across the store",
        "Speed watch on your key pages, with a flag when a page starts slowing down",
        "Small fixes and content changes, such as banners, text, images and collection updates",
        "A monthly health report in plain language, covering what was done and what needs attention"
    ];

    const monthlyChecks = [
        "Hero image and largest contentful paint check on your homepage and top product pages, because a slow hero is the most common silent speed problem",
        "Speed scores recorded for your homepage, a collection page and a product page, compared against last month",
        "Unused app review: every installed app checked for whether it still earns its place and its script load",
        "Script and analytics check: tracking tags and pixels firing once, in the right places, with no dead tags left behind",
        "Theme update check, prepared on a copy of your theme and reviewed before anything is published",
        "Checkout test order from cart to payment confirmation",
        "Broken link, error page and missing image sweep across the store"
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
                            Maintenance Plans Open
                        </span>
                    </div>
                </div>
            </div>

            {/* Hero */}
            <section className="relative overflow-hidden pt-16 pb-16 max-w-7xl mx-auto px-6">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="relative text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/80 text-xs text-amber-500 font-medium tracking-wide uppercase mb-6 shadow-sm">
                        Ongoing Store Care and Support
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                        Shopify <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">Maintenance</span> Services
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto mb-6">
                        Your store needs regular care after launch, not only when something breaks. Our Shopify maintenance services cover updates, backups, security checks, small fixes and a monthly health report, so your store stays fast, safe and open for business.
                    </p>
                    <p className="text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-10">
                        You work directly with the developer. There is no ticket queue and no account manager in between. You report a problem, we look at it, and you hear back from the person who will actually fix it.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="/strategy-call?package=Maintenance" className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 text-center">
                            Start With a Health Check
                        </a>
                        <a href="#included" className="w-full sm:w-auto px-8 py-4 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white font-medium rounded-xl border border-zinc-800 transition-all duration-200 text-center">
                            See What Is Included
                        </a>
                    </div>
                    <img src="/shopify-maintenance.webp" alt="Laptop showing a store health dashboard beside a maintenance checklist notebook" width={1200} height={675} className="w-full rounded-2xl border border-zinc-800 mt-12" loading="eager" />
                </div>
            </section>

            {/* Cost, answer first */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">How much does Shopify maintenance cost?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed mb-10">
                    <p>Our Shopify maintenance cost is simple. Maintenance Care is $89 per month and Maintenance Growth is $179 per month. Both plans include update checks, backup and security checks, checkout testing and a monthly health report. There is no long term contract on either plan, and you can cancel any month.</p>
                    <p>If you are comparing a Shopify maintenance service, compare what is actually included each month, not only the monthly price. The table below shows the real difference between our two plans. Our guide on <a href="/blog/what-is-included-in-shopify-maintenance-plan" className="text-amber-500 hover:underline">what is included in a Shopify maintenance plan</a> explains each item in detail.</p>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-zinc-800">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="bg-zinc-900/80 text-white">
                                <th className="px-5 py-4 font-semibold">Plan detail</th>
                                <th className="px-5 py-4 font-semibold">Maintenance Care, $89 per month</th>
                                <th className="px-5 py-4 font-semibold">Maintenance Growth, $179 per month</th>
                            </tr>
                        </thead>
                        <tbody className="text-zinc-300">
                            <tr className="border-t border-zinc-800"><td className="px-5 py-4">Small changes included</td><td className="px-5 py-4">Up to 4 per month</td><td className="px-5 py-4">Up to 10 per month</td></tr>
                            <tr className="border-t border-zinc-800"><td className="px-5 py-4">Reply time</td><td className="px-5 py-4">Within 1 business day</td><td className="px-5 py-4">Same business day</td></tr>
                            <tr className="border-t border-zinc-800"><td className="px-5 py-4">Small change turnaround</td><td className="px-5 py-4">2 to 3 business days</td><td className="px-5 py-4">1 to 2 business days</td></tr>
                            <tr className="border-t border-zinc-800"><td className="px-5 py-4">Urgent issues</td><td className="px-5 py-4">First in line the next business day</td><td className="px-5 py-4">Priority the same business day</td></tr>
                            <tr className="border-t border-zinc-800"><td className="px-5 py-4">Monthly report</td><td className="px-5 py-4">Included</td><td className="px-5 py-4">Included, with a monthly call</td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-zinc-500 leading-relaxed mt-6">Urgent means your store is down, checkout is not working, or payments are failing. New pages, new sections and new functionality are development work and are quoted separately before we build them, so there are no surprise bills. Full limits are on the <a href="/pricing" className="text-amber-500 hover:underline">pricing page</a>.</p>
            </section>

            {/* What is included */}
            <section id="included" className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What do Shopify maintenance services include?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        Maintenance covers the small recurring work that keeps a store healthy. Each item below is checked or done on a regular cycle, not only when you ask.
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

            {/* Why maintenance */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Why does a Shopify store need ongoing maintenance?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>Most store problems build up quietly. An app updates itself and starts slowing your product pages. A theme change breaks a button on mobile only. Nobody notices until sales dip.</p>
                    <p>Regular checks catch these problems while they are still small. A store that gets monthly care also stays ready for change. New features, seasonal campaigns and platform updates land on a clean base instead of a pile of old patches.</p>
                    <p>Shopify itself keeps changing too. Checkout extensibility replaced the old checkout system, and tracking setups had to be rebuilt with web pixels and customer events. Stores under active care made that shift on time. Stores nobody touched found out late.</p>
                </div>
            </section>

            {/* From my desk */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">From my desk</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>I am Nawaz Ahmad, and I look after maintenance myself. The pattern I see most often is not a store that suddenly breaks. It is a store that slowly collects small problems. An app nobody uses anymore still loads on every page. A banner from a finished sale is still live. A product page works on desktop and quietly fails on mobile.</p>
                    <p>None of those problems looks urgent on its own. Together they cost sales, and the owner usually finds them last. That is why our monthly check follows the same order every time, and why the report lists what we found even in a quiet month. You should never have to wonder whether anyone actually looked.</p>
                    <p>If your store only needs one fix, I will tell you that honestly and point you to a one time audit instead. Maintenance only makes sense when the store is live, selling, and worth keeping healthy every month.</p>
                </div>
            </section>

            {/* What is not included */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What is not included in maintenance?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>Honesty saves us both time, so here is the boundary. Maintenance keeps your existing store healthy. It does not build new things.</p>
                        <p>New features, custom sections and integrations are development work, quoted as their own small projects. You can see examples on our <a href="/services/custom-liquid-development" className="text-amber-500 hover:underline">Custom Liquid Development</a> page. A full redesign is also a separate project, and our guide on <a href="/blog/shopify-redesign-signs-2026" className="text-amber-500 hover:underline">the signs your store needs a redesign</a> helps you judge whether you need one.</p>
                        <p>Nothing outside maintenance is ever charged as a surprise. If a fix grows into a project, you hear about it first, with the reason and the cost, before any work starts.</p>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">How does the maintenance process work?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>It starts with a health check of your store. We review your theme, apps, speed and checkout, and we fix anything urgent before the monthly cycle begins. Stores we did not build always start here, so we know what we are taking care of.</p>
                    <p>After that, the cycle is simple. Updates are prepared on a theme copy, checked on desktop and mobile, and only then published. Test orders run through checkout every month.</p>
                    <p>You get one report each month. It lists what was done, what was found, and what we recommend next. No technical jargon and no padded lists of meaningless tasks.</p>
                </div>
            </section>

            {/* The monthly check, in detail */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does the monthly check actually cover?</h2>
                <p className="text-zinc-400 leading-relaxed mb-10">
                    Maintenance is only worth paying for if you can see the work. This is the exact checklist that runs on your store every month, in this order.
                </p>
                <ul className="space-y-4 mb-12">
                    {monthlyChecks.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-300">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500 mt-1 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
                <h3 className="text-2xl font-bold tracking-tight mb-4">What is in the monthly report?</h3>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>Every item above lands in a short report you can check yourself. It lists the work done that month, your speed scores before and after any fix, and your store's own numbers, orders, revenue and best sellers, exported cleanly so you can compare month to month.</p>
                    <p>It also lists what we found and fixed, and a short watch list for next month: the things that are not problems yet and would become problems if nobody looked. If a check finds nothing wrong, the report says that too. A quiet month is a result, not a missing report.</p>
                </div>
            </section>

            {/* If it breaks + who it is for */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What happens if my store breaks?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed mb-14">
                        <p>You message us directly and describe what you see. Problems that stop people from buying, such as a broken checkout or a store that will not load, go to the front of the line. Smaller issues join the regular fix list.</p>
                        <p>Because we maintain your store every month, we already know its theme, its apps and its history. That knowledge is what makes emergency fixes fast. A developer seeing your store for the first time has to learn all of that before touching anything.</p>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Who is this service for?</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>This service suits stores that are already selling and cannot afford downtime or slow decay. It also suits founders who are not technical and do not want to think about updates, backups and app conflicts.</p>
                        <p>It is not a fit if your store is still being built. In that case, finish the build first. It is also not a fit if you only need one problem fixed once. For that, start with a <a href="/services/shopify-store-audit" className="text-amber-500 hover:underline">Shopify Store Audit</a> and a one time cleanup instead.</p>
                    </div>
                </div>
            </section>

            {/* Proof */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Stores we have built and rebuilt</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>Maintenance advice means more when it comes from people who build stores. Our recent work includes a <a href="/case-studies/jewelry-store" className="text-amber-500 hover:underline">jewelry store</a>, a <a href="/case-studies/clothing-store" className="text-amber-500 hover:underline">clothing store</a> and fashion retail builds such as <a href="/case-studies/kith-store" className="text-amber-500 hover:underline">Kith Store</a> and <a href="/case-studies/District99" className="text-amber-500 hover:underline">District99</a>.</p>
                    <p>The pattern we see again and again is simple. Stores rarely fail in one big moment. They slow down, collect small errors and lose sales one quiet week at a time. Monthly care is how you stop that slide.</p>
                </div>
            </section>
            {/* Sample monthly report */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does the monthly report actually look like?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-8">This is a sample report, with example entries, so you can see the format before you join. Your report carries your store, your checks and your changes, in plain language.</p>
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 md:p-8 space-y-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-800 pb-4">
                            <p className="font-bold text-white">Monthly Store Health Report</p>
                            <p className="text-sm text-zinc-500">Sample, example entries only</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-zinc-200 mb-3">Checks completed this month</h3>
                            <ul className="space-y-2 text-sm text-zinc-400">
                                <li>Theme update checked on a duplicate theme, published after review</li>
                                <li>App updates reviewed, one unused app flagged for removal</li>
                                <li>Backup restore point confirmed before changes</li>
                                <li>Checkout test order completed from cart to payment confirmation</li>
                                <li>Broken links, error pages and missing images swept, none left open</li>
                                <li>Speed scores recorded for homepage, a collection page and a product page, compared with last month</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold text-zinc-200 mb-3">Changes made for you</h3>
                            <ul className="space-y-2 text-sm text-zinc-400">
                                <li>Example: homepage banner updated for the new collection</li>
                                <li>Example: product page text and price updated on request</li>
                                <li>Changes used this month shown against your plan limit, 4 on Care and 10 on Growth</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold text-zinc-200 mb-3">Watch list for next month</h3>
                            <ul className="space-y-2 text-sm text-zinc-400">
                                <li>Example: one app adding script weight, removal recommended</li>
                                <li>Example: hero image heavier than it should be, compression planned</li>
                                <li>If a check finds nothing wrong, the report says that too. A quiet month is a result, not a missing report</li>
                            </ul>
                        </div>
                    </div>
                    <p className="text-zinc-400 leading-relaxed mt-6">Maintenance Care is $89 per month and Maintenance Growth is $179 per month, both with this report every month and no long term contract. Full limits are on the <a href="/pricing" className="text-amber-500 hover:underline">pricing page</a>.</p>
                </div>
            </section>

            {/* Sample app audit and customization register */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What do the app audit and customization register look like?</h2>
                <p className="text-zinc-400 leading-relaxed mb-8">These are samples, with example entries only. Your app audit lists your apps, and your register records every change made to your store, so nothing is changed without a record you can check.</p>
                <h3 className="text-2xl font-bold tracking-tight mb-4">Sample app audit</h3>
                <div className="overflow-x-auto rounded-xl border border-zinc-800 mb-10">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-zinc-900/80">
                                <th className="px-4 py-3 font-semibold text-zinc-200">App</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Job</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Verdict</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Reason</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Example: reviews app</td>
                                <td className="px-4 py-3 text-zinc-400">Collects and shows product reviews</td>
                                <td className="px-4 py-3 text-zinc-400">Keep</td>
                                <td className="px-4 py-3 text-zinc-400">Reviews are showing on product pages and shoppers use them</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Example: popup app</td>
                                <td className="px-4 py-3 text-zinc-400">Email signup popup</td>
                                <td className="px-4 py-3 text-zinc-400">Remove</td>
                                <td className="px-4 py-3 text-zinc-400">Popup is switched off but its script still loads on every page</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Example: currency app</td>
                                <td className="px-4 py-3 text-zinc-400">Shows prices in local currency</td>
                                <td className="px-4 py-3 text-zinc-400">Replace</td>
                                <td className="px-4 py-3 text-zinc-400">Shopify Markets can do this job natively, with one less script</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Example: shipping app</td>
                                <td className="px-4 py-3 text-zinc-400">Calculates delivery rates</td>
                                <td className="px-4 py-3 text-zinc-400">Keep</td>
                                <td className="px-4 py-3 text-zinc-400">Rates match your zones and checkout testing passes</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4">Sample customization register</h3>
                <div className="overflow-x-auto rounded-xl border border-zinc-800">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-zinc-900/80">
                                <th className="px-4 py-3 font-semibold text-zinc-200">Date</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Change</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Where</th>
                                <th className="px-4 py-3 font-semibold text-zinc-200">Tested</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Example date</td>
                                <td className="px-4 py-3 text-zinc-400">Homepage banner updated for the new collection</td>
                                <td className="px-4 py-3 text-zinc-400">Homepage hero section</td>
                                <td className="px-4 py-3 text-zinc-400">Desktop and mobile checked</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Example date</td>
                                <td className="px-4 py-3 text-zinc-400">Unused popup app removed and leftover script cleaned</td>
                                <td className="px-4 py-3 text-zinc-400">Theme code and app list</td>
                                <td className="px-4 py-3 text-zinc-400">Product page and cart checked</td>
                            </tr>
                            <tr className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-medium text-zinc-200">Example date</td>
                                <td className="px-4 py-3 text-zinc-400">Theme update applied on a duplicate theme, then published</td>
                                <td className="px-4 py-3 text-zinc-400">Live theme</td>
                                <td className="px-4 py-3 text-zinc-400">Checkout test order completed</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-zinc-400 leading-relaxed mt-6">Both records come with Maintenance Care at $89 per month and Maintenance Growth at $179 per month, alongside the monthly report above. Full limits are on the <a href="/pricing" className="text-amber-500 hover:underline">pricing page</a>.</p>
            </section>

            {/* Related services */}
            <section className="py-12 max-w-3xl mx-auto px-6 border-t border-zinc-900">
                <h2 className="text-2xl font-bold mb-4">Related Shopify services</h2>
                <ul className="space-y-2 text-zinc-400">
                    <li><a className="text-amber-500 hover:text-amber-400" href="/services/shopify-store-audit">Shopify store audit</a></li>
                    <li><a className="text-amber-500 hover:text-amber-400" href="/services/hire-shopify-developer">Hire a Shopify developer</a></li>
                </ul>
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
                    <h2 className="text-3xl font-bold mb-4">Keep Your Store Healthy Every Month</h2>
                    <p className="text-zinc-400 text-sm mb-8">
                        Book a strategy call and show us your store. We run the first health check, share what we find, and only then talk about a monthly plan.
                    </p>
                    <a href="/strategy-call?package=Maintenance" className="inline-flex items-center gap-3 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl shadow-lg transform hover:-translate-y-0.5 transition-all">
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
