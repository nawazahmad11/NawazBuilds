import { useState } from "react";
import { HelpCircle, ChevronDown, Calculator, ArrowRight, PieChart, Info, TrendingUp, Target } from "lucide-react";
import toolData from "../../data/tool-content.json";

const BreakEvenRoasCalculator = () => {
  const [sellingPrice, setSellingPrice] = useState<number>(60);
  const [productCost, setProductCost] = useState<number>(22);
  const [shippingCost, setShippingCost] = useState<number>(6);
  const [otherCost, setOtherCost] = useState<number>(2);
  const [feesPct, setFeesPct] = useState<number>(3.2);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // --- CALCULATION LOGIC ---
  // Fees are a percentage of the selling price (card processing plus any
  // gateway fee), so they are taken out of the price first.
  const fees = sellingPrice > 0 ? (sellingPrice * feesPct) / 100 : 0;
  const variableCosts = productCost + shippingCost + otherCost + fees;
  const contribution = sellingPrice - variableCosts;
  const contributionPct = sellingPrice > 0 ? (contribution / sellingPrice) * 100 : 0;

  // Break-even ROAS: the revenue each ad dollar must return so that the
  // contribution exactly covers the ad spend. 1 / contribution ratio.
  const breakEvenRoas = contribution > 0 ? sellingPrice / contribution : 0;
  // Break-even CPA: the most you can pay to acquire one order.
  const breakEvenCpa = Math.max(contribution, 0);
  // Target ROAS for a chosen profit per order is left to the article text;
  // the headline numbers above are the ones ads managers set budgets by.

  const barWidth = Math.min(Math.max(contributionPct, 0), 100);

  const activeToolId = "break-even-roas-calculator";
  const content = (toolData as any)[activeToolId];

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#f9a825] outline-none transition-all placeholder:text-white/25";
  const labelCls = "text-white/60 text-[10px] font-bold uppercase ml-2 tracking-widest";

  return (
    <div className="w-full min-h-screen bg-black">
      <div className="w-full max-w-6xl mx-auto p-4 md:p-8 bg-[#0a0a0a] border border-white/5 rounded-[32px] shadow-2xl overflow-hidden">

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-3xl font-black text-white mb-4 tracking-tight uppercase">
            Break-Even <span className="text-[#f9a825]">ROAS</span> Calculator
          </h2>
          <p className="text-white/70 text-[10px] font-black uppercase tracking-[4px]">Know the Number Before You Spend</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* INPUT SECTION */}
          <div className="space-y-4 bg-white/[0.02] p-6 rounded-3xl border border-white/5">
            <h3 className="text-white font-black text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
              <Calculator size={14} className="text-[#f9a825]" /> Per Order Numbers
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className={labelCls}>Selling Price ($)</label>
                <input type="number" onChange={(e) => setSellingPrice(Number(e.target.value))} className={inputCls} placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <label className={labelCls}>Product Cost ($)</label>
                <input type="number" onChange={(e) => setProductCost(Number(e.target.value))} className={inputCls} placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <label className={labelCls}>Shipping Cost ($)</label>
                <input type="number" onChange={(e) => setShippingCost(Number(e.target.value))} className={inputCls} placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <label className={labelCls}>Other Costs ($)</label>
                <input type="number" onChange={(e) => setOtherCost(Number(e.target.value))} className={inputCls} placeholder="0.00" />
              </div>
            </div>
            <div className="space-y-2 pt-2">
              <label className={labelCls}>Payment Fees (% of price)</label>
              <input type="number" step="0.1" value={feesPct} onChange={(e) => setFeesPct(Number(e.target.value))} className={inputCls} placeholder="3.2" />
              <p className="text-white/40 text-[11px] leading-relaxed ml-2">Card processing plus any gateway fee, as one percentage. On Shopify Payments the US default is around 2.9% plus 30 cents per order; 3.2% is a safe single figure for most price points.</p>
            </div>
          </div>

          {/* RESULTS SECTION */}
          <div className="flex flex-col gap-6">
            <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[32px] flex flex-col justify-between h-full">
              <div>
                <p className="text-[#f9a825] text-[10px] font-black uppercase tracking-[3px] mb-8 flex items-center gap-2">
                  <PieChart size={14} /> Your Break-Even Point
                </p>

                <div className="text-center mb-10">
                  <p className="text-white/50 text-[10px] font-black uppercase tracking-widest mb-2">Break-Even ROAS</p>
                  <h5 className="text-6xl font-black text-white tracking-tighter">
                    {breakEvenRoas > 0 ? `${breakEvenRoas.toFixed(2)}x` : "0.00x"}
                  </h5>
                  <p className="text-white/40 text-xs mt-3 leading-relaxed max-w-xs mx-auto">Every ad dollar must return at least this much revenue, or the order loses money.</p>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase mb-3">
                    <span className="text-white/70 tracking-widest">Contribution Margin</span>
                    <span className="text-[#f9a825]">{contributionPct.toFixed(1)}%</span>
                  </div>
                  <div className="h-5 w-full bg-white/5 rounded-full overflow-hidden flex border border-white/5 p-0.5">
                    <div
                      style={{ width: `${barWidth}%` }}
                      className="h-full bg-[#f9a825] rounded-full transition-all duration-700 ease-out shadow-[0_0_20px_rgba(249,168,37,0.4)]"
                    ></div>
                  </div>
                  <p className="text-white/40 text-[11px] leading-relaxed mt-4">The share of each sale left after product, shipping, other costs and payment fees. Ads are paid out of this share.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-12">
                 <div className="bg-black/40 p-6 rounded-2xl border border-white/5 flex flex-col justify-center">
                    <p className="text-[9px] font-black text-[#f9a825] uppercase tracking-widest mb-1">Max Cost Per Order</p>
                    <h5 className="text-3xl font-black text-white tracking-tighter">${breakEvenCpa.toFixed(2)}</h5>
                 </div>
                 <div className="bg-black/40 p-6 rounded-2xl border border-white/5 flex flex-col justify-center">
                    <p className="text-[9px] font-black text-white/70 uppercase tracking-widest mb-1">Profit Before Ads</p>
                    <h5 className={`text-3xl font-black tracking-tighter ${contribution >= 0 ? 'text-white' : 'text-red-500'}`}>${contribution.toFixed(2)}</h5>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM QUICK STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-[24px] flex items-center gap-4 hover:bg-white/[0.04] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#f9a825]/10 flex items-center justify-center text-[#f9a825]"><Target size={20}/></div>
                <div>
                    <p className="text-[9px] font-black text-white/88 uppercase tracking-widest">How to use it</p>
                    <p className="text-sm font-bold text-white/60 leading-snug">Set your ad platform target ROAS above this number, never below it.</p>
                </div>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-[24px] flex items-center gap-4 hover:bg-white/[0.04] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60"><Info size={20}/></div>
                <div>
                    <p className="text-[9px] font-black text-white/80 uppercase tracking-widest">Payment Fees Counted</p>
                    <p className="text-xl font-black text-white/60 tracking-tighter">${fees.toFixed(2)}</p>
                </div>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-[24px] flex items-center gap-4 hover:bg-white/[0.04] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60"><TrendingUp size={20}/></div>
                <div>
                    <p className="text-[9px] font-black text-white/88 uppercase tracking-widest">Total Variable Costs</p>
                    <p className="text-xl font-black text-white/60 tracking-tighter">${variableCosts.toFixed(2)}</p>
                </div>
            </div>
        </div>
      </div>

      {/* DYNAMIC ARTICLE SECTION */}
      {content && (
        <div className="max-w-4xl mx-auto mt-24 px-6 pb-24">
          <div className="mb-16 border-l-4 border-[#f9a825] pl-8">
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6 leading-[0.9]">{content.title}</h2>
            <p className="text-white/60 text-lg md:text-xl font-medium leading-relaxed max-w-2xl">{content.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {content.features?.map((f: any, i: number) => (
              <div key={i} className="p-8 bg-[#0d0d0d] border border-white/5 rounded-[32px] hover:border-[#f9a825]/30 transition-all group">
                <h3 className="text-[#f9a825] font-black uppercase text-[10px] tracking-[3px] mb-4 flex items-center gap-2">
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" /> {f.title}
                </h3>
                <p className="text-white/65 text-sm leading-relaxed">{f.detail}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mb-16 rounded-2xl border border-white/5 bg-white/[0.02] p-6 space-y-3">
            <p className="text-white/70 text-sm leading-relaxed">How it works: break even ROAS is your selling price divided by the profit left on one order before ad spend, after product, shipping, other costs and payment fees. Ads must return at least that multiple to cover the order.</p>
            <p className="text-white/70 text-sm leading-relaxed">Limits: a per order view. It does not include returns, taxes, fixed overheads or repeat purchases unless you add them to other costs.</p>
            <p className="text-white/70 text-sm leading-relaxed">Privacy: this calculator runs in your browser. Nothing you type is sent or stored.</p>
            <p className="text-sm"><a href="/pricing" className="text-[#f9a825] hover:underline font-semibold">See published pricing, Starter Store $279 and Growth Store $479</a></p>
          </div>

          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-10">
              <HelpCircle className="text-[#f9a825]" size={32} />
              <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Frequently Asked Questions</h3>
            </div>
            <div className="space-y-4">
              {content.faqs?.map((faq: any, i: number) => (
                <div key={i} className={`group overflow-hidden bg-white/[0.02] border rounded-2xl transition-all duration-300 ${activeIndex === i ? "border-[#f9a825]/40 bg-white/[0.04]" : "border-white/5"}`}>
                  <button onClick={() => setActiveIndex(activeIndex === i ? null : i)} className="w-full p-6 flex items-center justify-between text-left outline-none">
                    <h4 className={`font-bold uppercase text-sm tracking-wide transition-colors ${activeIndex === i ? "text-[#f9a825]" : "text-white"}`}>Q: {faq.q}</h4>
                    <ChevronDown size={18} className={`text-[#f9a825] transition-transform duration-300 ${activeIndex === i ? "rotate-180" : "rotate-0"}`} />
                  </button>
                  <div className={`px-6 transition-all duration-300 ease-in-out overflow-hidden ${activeIndex === i ? "max-h-40 pb-6 opacity-100" : "max-h-0 opacity-0"}`}>
                    <p className="text-white/70 text-sm leading-relaxed border-l-2 border-[#f9a825]/20 pl-4">A: {faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BreakEvenRoasCalculator;
