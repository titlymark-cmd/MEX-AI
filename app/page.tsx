"use client";

import { useState } from "react";
import { ArrowUpRight, AudioLines, Bot, Check, ChevronDown, Command, Globe2, History, Layers3, Plus, Search, ShieldCheck, Sparkles, SquarePen, Workflow } from "lucide-react";

const suggestions = [
  { icon: Search, title: "Research a topic", detail: "Find reliable sources and prepare a clear brief" },
  { icon: SquarePen, title: "Write something", detail: "Draft, edit and polish documents or emails" },
  { icon: Globe2, title: "Work on the web", detail: "Navigate websites and complete multi-step tasks" }
];

export default function Home() {
  const [task, setTask] = useState("");
  const [mode, setMode] = useState("Auto");
  const [notice, setNotice] = useState("MEX is ready for your instructions");

  function submitTask() {
    if (!task.trim()) return;
    setNotice("Task workspace coming online. AI execution will be enabled after secure provider setup.");
  }

  return (
    <main className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[248px] border-r border-white/[.07] bg-[#0b0f0c] p-5 lg:flex lg:flex-col">
        <div className="mb-10 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#b6f36a] text-[#11170d]"><Bot size={23}/></div>
          <div><div className="font-display text-xl font-bold tracking-wide">MEX</div><div className="text-[10px] uppercase tracking-[.22em] text-[#7d897e]">Autonomous agent</div></div>
        </div>
        <button className="mb-7 flex items-center justify-center gap-2 rounded-xl bg-[#b6f36a] px-4 py-3 text-sm font-bold text-[#10160c]"><Plus size={17}/> New task</button>
        <div className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[.2em] text-[#68736b]">Workspace</div>
        <nav className="space-y-1 text-sm text-[#aab3ab]">
          <a className="flex items-center gap-3 rounded-lg bg-white/[.07] px-3 py-3 text-white"><Command size={16}/> Overview</a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-white/[.04]"><Layers3 size={16}/> My tasks</a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-white/[.04]"><History size={16}/> Activity</a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-white/[.04]"><Workflow size={16}/> Integrations</a>
        </nav>
        <div className="mt-auto rounded-xl border border-white/[.07] bg-white/[.025] p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold"><ShieldCheck size={15} className="text-[#b6f36a]"/> You stay in control</div>
          <p className="text-xs leading-5 text-[#849087]">MEX will ask before sending, publishing or submitting work.</p>
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-white/[.07] pt-4">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-[#28352a] text-sm font-bold text-[#c6f58b]">M</div>
          <div><div className="text-sm font-medium">My workspace</div><div className="text-xs text-[#778278]">Personal account</div></div>
          <ChevronDown size={15} className="ml-auto text-[#778278]"/>
        </div>
      </aside>

      <section className="min-h-screen lg:ml-[248px]">
        <header className="flex h-[72px] items-center justify-between border-b border-white/[.07] px-5 sm:px-9">
          <div className="text-sm text-[#879188]">Workspace <span className="px-2 text-[#465047]">/</span><span className="text-white">Overview</span></div>
          <div className="flex items-center gap-3"><span className="hidden rounded-full border border-[#b6f36a]/20 bg-[#b6f36a]/[.07] px-3 py-1.5 text-[11px] text-[#c6f58b] sm:inline-flex">● System standing by</span><button aria-label="Help" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-sm text-[#a5afa6]">?</button></div>
        </header>

        <div className="mx-auto max-w-[1050px] px-5 py-14 sm:px-9 sm:py-20">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.22em] text-[#b6f36a]"><Sparkles size={14}/> Your work, in motion</div>
          <h1 className="font-display max-w-2xl text-4xl font-semibold leading-[1.12] tracking-[-.04em] sm:text-6xl">What should we <span className="text-[#b6f36a]">get done?</span></h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-[#929d94] sm:text-base">Give MEX a goal. It will plan the work, use the right tools and keep you in control at every important step.</p>

          <div className="panel mt-10 overflow-hidden rounded-2xl">
            <textarea value={task} onChange={(e) => setTask(e.target.value)} placeholder="Tell MEX what you need done..." className="min-h-[150px] w-full resize-y bg-transparent p-5 text-base text-white outline-none placeholder:text-[#68736b] sm:p-6"/>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[.07] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2"><button onClick={() => setMode(mode === "Auto" ? "OpenAI" : mode === "OpenAI" ? "Claude" : "Auto")} className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#aab4aa]"><Sparkles size={14}/>{mode}<ChevronDown size={13}/></button><span className="hidden text-xs text-[#647066] sm:inline">Model selection</span></div>
              <button onClick={submitTask} disabled={!task.trim()} className="flex items-center gap-2 rounded-lg bg-[#b6f36a] px-4 py-2.5 text-xs font-bold text-[#10160c] disabled:cursor-not-allowed disabled:opacity-40">Start task <ArrowUpRight size={15}/></button>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#69756b]">{notice}</p>

          <div className="mt-14 flex items-center justify-between"><h2 className="font-display text-lg font-semibold">Start with a direction</h2><span className="text-xs text-[#68736b]">Suggested tasks</span></div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {suggestions.map(({icon: Icon, title, detail}) => <button key={title} onClick={() => setTask(title + ": ")} className="panel rounded-xl p-4 text-left transition hover:border-[#b6f36a]/30 hover:bg-[#b6f36a]/[.035]"><div className="mb-5 grid h-9 w-9 place-items-center rounded-lg bg-[#b6f36a]/10 text-[#b6f36a]"><Icon size={18}/></div><div className="text-sm font-semibold">{title}</div><div className="mt-1 text-xs leading-5 text-[#849087]">{detail}</div></button>)}
          </div>

          <div className="mt-12 rounded-xl border border-dashed border-white/[.12] p-5 sm:flex sm:items-center sm:justify-between">
            <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[.05] text-[#b6f36a]"><AudioLines size={19}/></div><div><div className="text-sm font-medium">Connect MEX to your tools</div><div className="mt-1 text-xs text-[#849087]">Google Workspace, Microsoft 365 and browser automation are on the roadmap.</div></div></div>
            <span className="mt-4 inline-block text-[10px] uppercase tracking-[.16em] text-[#849087] sm:mt-0">Coming next</span>
          </div>
          <footer className="mt-16 border-t border-white/[.07] pt-5 text-xs text-[#58645a]">MEX · Built to move work forward, with you in control.</footer>
        </div>
      </section>
    </main>
  );
}