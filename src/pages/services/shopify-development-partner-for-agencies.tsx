import React, { useState } from 'react';

export default function ShopifyDevelopmentPartnerForAgencies() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            q: "How does pricing work for partner builds?",
            a: "Every partner engagement is quoted per scope, in writing, before work starts. What decides the quote is stated plainly on this page: the type of work, whether designs are supplied, the custom functionality involved, the deadline, and how many review rounds are included. There are no hourly meters running and no surprise invoices. If the scope changes mid build, the change is quoted before it is built, not after."
        },
        {
            q: "Will you speak to our client directly?",
            a: "Only if you ask us to, and only in the way you ask. The default is simple: everything runs through you. Your client sees your brand, your emails and your project management. If a technical call with the client would genuinely help, you set it up, you lead it, and we support it as your development team."
        },
        {
            q: "Can the work be fully white label?",
            a: "Yes. Builds are delivered under your agency's brand: your name on the handover documents, your staging process, your client facing materials. Our name appears nowhere in anything your client sees, unless you choose to introduce us as your development partner."
        },
        {
            q: "How do we know you will not take our client?",
            a: "Because the rule is written down before the first project starts: your client relationship is yours, permanently. We do not contact your clients, we do not pitch them, and we do not accept direct work from them if they approach us. We would rather lose a project than lose a partner agency, because partner agencies are the business this page exists for."
        },
        {
            q: "What do you need from us to start?",
            a: "A brief we can build from: the goal of the build, the designs or the design direction, the deadline, and one contact person on your side who can answer questions. Store access is granted as a collaborator or through a development store, whichever your process uses. If the brief has gaps, we name them in the scope instead of guessing through them."
        },
        {
            q: "Can you take overflow work on a tight deadline?",
            a: "Sometimes, and we will tell you honestly which times those are. Overflow only works if we say no when we cannot staff a deadline properly. If we accept a date, the date holds. If we cannot, you hear it at the scope stage, while you still have time to place the work elsewhere."
        },
        {
            q: "Who owns the code and the store when the build is done?",
            a: "Your client does, through you. The store, the data, the theme code and any custom app code are handed over in full, documented, with nothing held back and nothing locked to us. If the partnership ever ends, everything already delivered stays delivered."
        },
        {
            q: "Do you support the store after handover?",
            a: "Yes, if you want it. Our published maintenance plan is $99 a month per store, and partner agencies either resell that care under their own brand or pass the arrangement to the client with our blessing. Bug fixes found shortly after launch are handled as part of the build, not billed as new work."
        },
        {
            q: "Do you offer white label Shopify development for agencies?",
            a: "Yes. White label Shopify development means we build under your brand, you keep the client relationship, and work is scoped in writing before it starts."
        },
        {
            q: "Can agencies hire white label Shopify developers per project?",
            a: "Yes. Agencies can bring us in per project or for steady overflow, with one contact person and clear delivery dates."
        }
    ];

    const included = [
        "White label store builds from your designs or from an agreed design direction, delivered under your brand",
        "Overflow theme development: new sections, features and fixes on client stores you already manage",
        "Custom Liquid development for the features a theme cannot do on its own, as covered on our Custom Liquid Development page",
        "Custom app and integration work, from private apps to API connections between the store and your client's other systems",
        "Store migrations delivered under your brand, so your agency can sell the move without staffing it",
        "Speed and technical fixes on client stores, measured before and after so you can show your client the change",
        "Quality checks on desktop and mobile before anything reaches your client for review",
        "Documentation and a full handover pack for every build, written so your team can maintain what we built"
    ];

    const steps = [
        { step: "1. Scope", work: "We review the brief, the designs and the deadline together, and name every gap in the brief before quoting", proof: "A written scope and an exact per project quote" },
        { step: "2. Rules in writing", work: "Brand, contact, ownership and communication rules are agreed and signed before any building starts", proof: "The partner agreement, one short document" },
        { step: "3. Build", work: "The work is built on a development store or a theme copy, never live on your client's store", proof: "A staging link you can open and check at any time" },
        { step: "4. Review rounds", work: "You review the staging build and send one consolidated round of changes at a time", proof: "A change log showing what was asked and what was done" },
        { step: "5. Client approval", work: "Your client sees only the version you approve, presented by you, under your brand", proof: "The approval version, frozen and recorded" },
        { step: "6. Launch support", work: "We stand by during go live on your schedule and handle the technical checks", proof: "A launch checklist, completed line by line" },
        { step: "7. Handover", work: "Code, settings, documentation and access are handed over in full", proof: "The handover pack and asset list" },
        { step: "8. Aftercare", work: "Post launch fixes are handled as part of the build, and ongoing care is available if you want it", proof: "A monthly report for every store on a maintenance plan" }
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
                            Partner Slots Open
                        </span>
                    </div>
                </div>
            </div>

            {/* Hero */}
            <section className="relative overflow-hidden pt-16 pb-16 max-w-7xl mx-auto px-6">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="relative text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/80 text-xs text-amber-500 font-medium tracking-wide uppercase mb-6 shadow-sm">
                        Development Partner for Agencies
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                        Shopify <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">Development Partner</span> for Agencies
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto mb-6">
                        We build Shopify stores, features and apps for agencies and specialists who sell the work but do not staff Shopify development in house. White label builds, overflow development and custom app work, delivered under your brand, on your timeline, with your client relationship protected in writing.
                    </p>
                    <p className="text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-10">
                        Every engagement is quoted per scope before work starts. What decides the quote is stated plainly below, along with the rules that keep your clients yours. No hourly meters, and no surprises priced in later.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="/strategy-call" className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 text-center">
                            Discuss a Partner Build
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
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What does a development partner actually do for your agency?</h2>
                    <p className="text-zinc-400 leading-relaxed mb-10">
                        The short version: the Shopify work your clients ask for, built by us, presented by you. The feature level work sits inside our <a href="/services/custom-liquid-development" className="text-amber-500 hover:underline">Custom Liquid Development</a> service, and the app and integration work inside our <a href="/services/app-api-sync" className="text-amber-500 hover:underline">App and API Sync</a> service. This page is about how that work runs when another agency's name is on it.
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
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">How does a partner build run, step by step?</h2>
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

            {/* Your client stays your client */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Your client stays your client</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>This is the section most partner pages skip, and it is the only section that really matters. An agency that hands its clients to a development partner is handing over its whole business. These rules are agreed in writing before the first project, not promised in a call.</p>
                        <p><span className="text-zinc-200 font-medium">Your brand on everything.</span> Handover documents, staging presentations and client facing materials carry your agency's name. Our name appears nowhere in anything your client sees, unless you choose to introduce us.</p>
                        <p><span className="text-zinc-200 font-medium">No direct contact, unless you ask.</span> All communication runs through you by default. If a technical call with the client would help, you set it up and lead it. We never email, message or call your client on our own initiative.</p>
                        <p><span className="text-zinc-200 font-medium">No poaching, ever.</span> We do not pitch your clients, we do not accept direct work from them if they find us, and we do not use a partner build in our own portfolio without your written permission. If one of your clients approaches us directly, you hear about it from us first.</p>
                        <p><span className="text-zinc-200 font-medium">Confidential by default.</span> Your pricing to your client is your business. Your margins, your client list and your strategy never leave the engagement, and nothing about a partner build is published by us anywhere.</p>
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What does a partner build cost?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>Partner work is quoted per scope, because your brief sets the work. A theme build from finished designs is a different job from a custom app, and pricing them the same would be dishonest in both directions. Every quote is exact, written, and given before work starts.</p>
                    <p>What decides the quote: the type of work (store build, feature work, custom app or migration), whether designs are supplied or a design direction has to be developed with you, the custom functionality involved, the deadline, and how many review rounds are included. Change any of those and the quote changes, openly, before the change is built.</p>
                    <p>For reference, our own direct prices are printed on this site: a full store design package for a small store is $299, and ongoing maintenance is $99 a month per store. Partner quotes sit on the same honest basis, scaled to the scope you bring. What you charge your client on top is entirely your business, and we never ask.</p>
                </div>
            </section>

            {/* Timelines, risks and reporting */}
            <section className="py-16 bg-zinc-950 border-y border-zinc-900">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Honest timelines, honest risks</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed mb-14">
                        <p>A build is only as fast as its brief is clear. Finished designs and a settled scope move quickly. Designs that change mid build move the date, and we say so the day the change lands, not at the deadline.</p>
                        <p>The risks we name at scope stage, before you quote your client: app limits that need a workaround, checkout rules that restrict a requested feature, and deadlines we cannot staff properly. If we cannot do a piece of work well, you hear that before you have sold it, while you can still place it elsewhere or rescope it with your client.</p>
                        <p>One limit we will not soften: we do not promise your client sales, rankings or revenue. We promise a store that is built correctly, tested, and handed over with proof. What the store earns depends on the products, the prices and the traffic, and any partner who tells you otherwise is making your agency carry their promise.</p>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Reporting you can forward as your own</h2>
                    <div className="space-y-5 text-zinc-400 leading-relaxed">
                        <p>During a build you get a short progress note on an agreed rhythm: what is done, what is next, and anything that needs a decision from you. The staging link stays live throughout, so you are never reporting on work you have not seen.</p>
                        <p>At handover you receive the full pack: what was built, where every setting lives, and how to change the things your team will change most. For stores on a <a href="/services/shopify-maintenance-services" className="text-amber-500 hover:underline">maintenance plan</a>, the monthly report lists the work done and the store's own numbers, written in plain language your client can read, under your brand.</p>
                    </div>
                </div>
            </section>

            {/* Ownership */}
            <section className="py-16 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Who owns what in a partner build?</h2>
                <div className="space-y-5 text-zinc-400 leading-relaxed">
                    <p>Your client owns the store, the data, the content and the domain, with full admin access from day one. Your agency owns the client relationship, permanently. We own nothing we build for you, and we keep nothing hostage: code, settings and documentation are handed over in full at the end of every project.</p>
                    <p>If the partnership ever ends, everything already delivered stays delivered, and we will hand your team a clean summary of any store we have touched, so nothing about your clients' builds lives only in our heads.</p>
                </div>
            </section>
            {/* Related services */}
            <section className="py-12 max-w-3xl mx-auto px-6 border-t border-zinc-900">
                <h2 className="text-2xl font-bold mb-4">Related Shopify services</h2>
                <ul className="space-y-2 text-zinc-400">
                    <li><a className="text-amber-500 hover:text-amber-400" href="/services/hire-shopify-developer">Hire dedicated Shopify developers</a></li>
                    <li><a className="text-amber-500 hover:text-amber-400" href="/services/shopify-development-services">Shopify development services</a></li>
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
                    <h2 className="text-3xl font-bold mb-4">Take On the Client. We Will Build It.</h2>
                    <p className="text-zinc-400 text-sm mb-8">
                        Book a strategy call with a real brief, or even a rough one, and get a written scope, the partner rules and an exact quote before you commit to anything.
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
