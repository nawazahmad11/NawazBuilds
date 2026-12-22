import { useState } from "react";
import { AlertTriangle, ArrowRight, CheckCircle, Info, ShieldCheck } from "lucide-react";

// Theme update risk checker. Client side only, nothing is sent anywhere.
// Scoring is a simple checklist model, explained on the page. It is a
// planning aid, not a guarantee about any specific store.

type Answer = "yes" | "no";

const QUESTIONS: { id: string; label: string; points: number; reason: string }[] = [
  { id: "customCode", label: "Has custom code been edited directly in the theme files?", points: 3, reason: "Custom code edits are overwritten by a theme update unless they are moved across by hand" },
  { id: "manyApps", label: "Do you run many apps that add code to the theme?", points: 2, reason: "Apps that inject theme code can break or double up after an update" },
  { id: "checkout", label: "Do you have checkout customizations?", points: 2, reason: "Checkout changes need testing after any theme or platform change" },
  { id: "noBackup", label: "Is there no duplicate or backup copy of the current theme?", points: 3, reason: "Without a backup copy there is no quick way back if the update breaks something" },
  { id: "oldTheme", label: "Is the theme more than a year behind the latest version?", points: 2, reason: "A long gap means many changes land at once, so more can break" },
  { id: "customSections", label: "Do you rely on custom sections built for your store?", points: 2, reason: "Custom sections may not exist in the new theme version and need rebuilding" },
];

const ThemeUpdateRiskChecker = () => {
  const [answers, setAnswers] = useState<Record<string, Answer>>({
    customCode: "yes",
    manyApps: "yes",
    checkout: "no",
    noBackup: "yes",
    oldTheme: "no",
    customSections: "yes",
  });

  const score = QUESTIONS.reduce((sum, q) => sum + (answers[q.id] === "yes" ? q.points : 0), 0);
  const maxScore = QUESTIONS.reduce((sum, q) => sum + q.points, 0);
  const level = score <= 3 ? "Low" : score <= 8 ? "Medium" : "High";
  const levelColor = level === "Low" ? "text-emerald-400" : level === "Medium" ? "text-[#f9a825]" : "text-red-400";
  const activeReasons = QUESTIONS.filter((q) => answers[q.id] === "yes");

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#f9a825] outline-none transition-all";

  return (
    <div className="w-full min-h-screen bg-black">
      <div className="w-full max-w-6xl mx-auto p-4 md:p-8 bg-[#0a0a0a] border border-white/5 rounded-[32px] shadow-2xl overflow-hidden">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-white mb-4 tracking-tight uppercase">
            Theme Update <span className="text-[#f9a825]">Risk Checker</span>
          </h2>
          <p className="text-white/70 text-[10px] font-black uppercase tracking-[4px]">Before You Press Update</p>
          <p className="text-white/50 text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
            Sample answers are filled in so you can see a result. Change them to match your store. This tool runs in your browser only, nothing you type is sent or stored.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="space-y-4 bg-white/[0.02] p-6 rounded-3xl border border-white/5">
            <h3 className="text-white font-black text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#f9a825]" /> Six Quick Questions
            </h3>
            {QUESTIONS.map((q) => (
              <div key={q.id} className="space-y-2">
                <label className="text-white/70 text-sm leading-relaxed block ml-2">{q.label}</label>
                <select
                  value={answers[q.id]}
                  onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value as Answer })}
                  className={inputCls}
                >
                  <option value="yes" className="bg-[#0a0a0a]">Yes</option>
                  <option value="no" className="bg-[#0a0a0a]">No</option>
                </select>
              </div>
            ))}
          </div>

          <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[32px]">
            <p className="text-[#f9a825] text-[10px] font-black uppercase tracking-[3px] mb-6">Your Risk Level</p>
            <p className={`text-5xl font-black tracking-tighter ${levelColor}`}>{level}</p>
            <p className="text-white/60 text-sm mt-2">Score {score} of {maxScore} from your answers</p>
            {activeReasons.length > 0 ? (
              <ul className="space-y-3 mt-8">
                {activeReasons.map((q) => (
                  <li key={q.id} className="flex items-start gap-3 text-sm text-white/70">
                    <AlertTriangle size={16} className="text-[#f9a825] mt-0.5 flex-shrink-0" />
                    <span>{q.reason}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="flex items-start gap-3 text-sm text-white/70 mt-8">
                <CheckCircle size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>No risk flags from your answers. Still update on a duplicate theme first and test before publishing.</span>
              </p>
            )}
            <div className="mt-10 border-t border-white/5 pt-6">
              <h3 className="text-white font-black text-xs uppercase tracking-widest mb-4">Safe Update Steps</h3>
              <ol className="space-y-2 text-sm text-white/70 list-decimal list-inside leading-relaxed">
                <li>Duplicate the live theme and keep it as your backup</li>
                <li>Apply the update to the duplicate, never straight to live</li>
                <li>Move custom code and sections across by hand</li>
                <li>Test homepage, a collection, a product and checkout on mobile</li>
                <li>Publish in a quiet hour and keep the old theme as fallback</li>
              </ol>
            </div>
            <a href="/services/shopify-maintenance-services" className="inline-flex items-center gap-2 mt-10 px-6 py-3 bg-[#f9a825] text-black font-bold rounded-xl">
              Maintenance From $89 Per Month <ArrowRight size={14} />
            </a>
          </div>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-[24px] flex items-start gap-4">
          <Info size={20} className="text-[#f9a825] flex-shrink-0 mt-0.5" />
          <p className="text-white/60 text-sm leading-relaxed">
            How the score works: each yes adds points, custom code and no backup weigh most because they cause the hardest breaks. Low is 0 to 3, Medium is 4 to 8, High is 9 or more. This is a planning aid based on your answers, not a guarantee. If you would rather not carry the risk, theme updates are prepared on a duplicate and checked before publishing inside our maintenance plans, Care at $89 per month and Growth at $179 per month.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThemeUpdateRiskChecker;
