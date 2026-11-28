import { Link } from 'react-router-dom'
import { Y_MODEL, DUAL_TRIANGLE, FLYWHEEL, FUNNEL, AGENDA, FAQ, ROADMAP } from '../data/yitang'

const audience = [
  { k: '想把 AI 变成生产力的人', d: '个人效能党：让 AI 真正替你干活，而不是聊着玩。' },
  { k: '想把 AI 变成生意的人', d: '创业者与自由职业者：用双三角找到自己的 AI 生意切口。' },
]

export default function Home() {
  return (
    <div className="bg-white text-[#1d1d1f]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50 via-white to-white" />
        <div className="relative max-w-6xl mx-auto px-4 pt-28 pb-20 text-center">
          <div className="inline-flex items-center gap-2 text-[13px] font-medium text-indigo-600 bg-indigo-500/10 rounded-full px-4 py-1.5 mb-6">
            AI FDE 工作坊 · 3 小时 · 广州
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
            把 AI 变成生产力，
            <br />
            先画出你的<span className="bg-gradient-to-r from-indigo-500 to-sky-500 bg-clip-text text-transparent">双三角</span>
          </h1>
          <p className="text-[17px] md:text-lg text-[#6e6e73] max-w-2xl mx-auto mb-6 leading-relaxed">
            3 小时工作坊：以双三角方法论为主线，当场画出双三角画布，跑通你的最小 FDE。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-2 text-[14px] text-[#6e6e73] mb-10">
            <span>11 月 29 日（周日）14:00–17:00</span>
            <span className="hidden sm:inline text-black/20">|</span>
            <span>广州市越秀区培正路 5 号 107</span>
            <span className="hidden sm:inline text-black/20">|</span>
            <span>199 元 · 限 15 人</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/fde/" className="inline-flex items-center rounded-full bg-indigo-600 text-white text-[15px] font-medium px-7 py-3 hover:bg-indigo-500 transition-colors">
              报名工作坊
            </a>
            <a href="#dual" className="inline-flex items-center rounded-full border border-black/10 text-[#1d1d1f] text-[15px] font-medium px-7 py-3 hover:bg-black/[.03] transition-colors">
              了解方法论
            </a>
          </div>
        </div>
      </section>

      <section className="relative py-14 bg-[#f5f5f7]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded-3xl bg-white shadow-sm ring-1 ring-indigo-500/15 overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500" />
            <div className="p-8 md:p-12">
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-indigo-600 bg-indigo-500/10 rounded-full px-4 py-1.5 mb-5">
                第一期 · 2026.11.29 周日开课 · 完整材料已开放
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1d1d1f] mb-4">
                双三角工作坊 · 内容工厂 · 搭建公众号自动化流水线
              </h2>
              <p className="text-[17px] text-[#6e6e73] max-w-3xl leading-relaxed mb-10">
                ima 知识库 + WorkBuddy 工作流 + 公众号自动流水线，3 小时材料全开放，照着做完就是你的。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                <div className="rounded-2xl bg-indigo-500/10 p-6">
                  <div className="text-3xl font-bold text-indigo-600 mb-2">3 节课</div>
                  <div className="text-[13px] text-[#6e6e73] leading-relaxed">存 · 50′ / 流 · 55′ / 进化 · 40′<br />双三角四步：选场景 → 定要素 → 联经验 → 做出来</div>
                </div>
                <div className="rounded-2xl bg-sky-500/10 p-6">
                  <div className="text-3xl font-bold text-sky-600 mb-2">11 张打印材料</div>
                  <div className="text-[13px] text-[#6e6e73] leading-relaxed">学习地图 · 任务卡 · 自检表 · 30 天进化计划 · 复盘卡</div>
                </div>
                <div className="rounded-2xl bg-indigo-500/10 p-6">
                  <div className="text-3xl font-bold text-indigo-600 mb-2">3 件交付物</div>
                  <div className="text-[13px] text-[#6e6e73] leading-relaxed">你的 AI 知识库 · 一条自动化工作流 · 30 天进化计划</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a href="/workshop/first/" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 text-white text-[15px] font-medium px-7 py-3 hover:bg-indigo-500 transition-colors">
                  开始自学 →
                </a>
                <a href="/workshop/first/handouts/07-课前准备清单.html" className="inline-flex items-center rounded-full border border-black/10 text-[#1d1d1f] text-[15px] font-medium px-7 py-3 hover:bg-black/[.03] transition-colors">
                  先看课前准备
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-[13px] font-medium text-sky-600 bg-sky-500/10 rounded-full px-4 py-1.5 mb-5">未来排期与展望</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1d1d1f] mb-3">{ROADMAP.title}</h2>
            <p className="text-[#6e6e73] max-w-3xl mx-auto leading-relaxed">{ROADMAP.tagline}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROADMAP.modules.map((m, mi) => {
              const liveN = m.lects.filter((l) => l.live).length
              return (
                <div key={m.no} className="rounded-3xl bg-[#f5f5f7] p-6 flex flex-col">
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-[12px] font-semibold tracking-widest text-indigo-600">{m.no}</span>
                    <span className="text-[12px] text-[#6e6e73]">{liveN} / {m.lects.length} 讲已上线</span>
                  </div>
                  <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-2">{m.k}</h3>
                  <p className="text-[13px] text-[#6e6e73] leading-relaxed mb-4">{m.sub}</p>
                  <ul className="space-y-2 mb-4 flex-1">
                    {m.lects.map((l) => (
                      <li key={l.no} className="flex items-start gap-2 text-[14px]">
                        <span className={`mt-[7px] w-2 h-2 rounded-full shrink-0 ${l.live ? 'bg-indigo-600' : 'bg-[#d2d2d7]'}`} />
                        <span className={`font-mono text-[12px] text-[#6e6e73] mt-[2px] shrink-0 ${mi === 0 && l.no === '1.1' ? 'text-indigo-600 font-bold' : ''}`}>{l.no}</span>
                        <span className={`leading-snug ${l.live ? 'text-[#1d1d1f]' : 'text-[#86868b]'}`}>{l.t}</span>
                        {mi === 0 && l.no === '1.1' && <span className="text-[11px] font-medium text-indigo-600 bg-indigo-500/10 rounded-full px-2 py-[1px] shrink-0">本期</span>}
                        {l.nw && <span className="text-[11px] font-medium text-sky-600 bg-sky-500/10 rounded-full px-2 py-[1px] shrink-0">{l.nw}</span>}
                      </li>
                    ))}
                  </ul>
                  {m.fine && <p className="text-[11px] text-[#86868b] leading-relaxed border-t border-[#e5e5ea] pt-3">{m.fine}</p>}
                </div>
              )
            })}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-white ring-1 ring-indigo-500/15 px-6 py-5">
            <p className="text-[14px] text-[#6e6e73]">{ROADMAP.note}</p>
            <div className="flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6e6e73]"><i className="w-2 h-2 rounded-full bg-indigo-600 inline-block" />已上线</span>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6e6e73]"><i className="w-2 h-2 rounded-full bg-[#d2d2d7] inline-block" />筹备中</span>
            </div>
          </div>
        </div>
      </section>

      <section id="ymodel" className="py-20 bg-[#f5f5f7] scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-3">{Y_MODEL.title}</h2>
          <p className="text-center text-[#6e6e73] mb-4 max-w-2xl mx-auto">{Y_MODEL.tagline}</p>
          <p className="text-center text-[15px] text-indigo-600 font-medium mb-12">{Y_MODEL.motto}</p>

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 mb-10 items-center">
            <div className="hidden lg:flex justify-center">
              <svg viewBox="0 0 120 200" className="w-[180px] h-[300px]" aria-hidden="true">
                <path d="M20 20 L60 110 L60 185" fill="none" stroke="#4f46e5" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M100 20 L60 110" fill="none" stroke="#0ea5e9" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="20" cy="20" r="9" fill="#0ea5e9" />
                <circle cx="100" cy="20" r="9" fill="#4f46e5" />
                <circle cx="60" cy="110" r="10" fill="#1d1d1f" />
                <path d="M60 185 L52 172 L68 172 Z" fill="#4f46e5" />
                <text x="20" y="8" textAnchor="middle" fontSize="10" fill="#6e6e73">理</text>
                <text x="100" y="8" textAnchor="middle" fontSize="10" fill="#6e6e73">物</text>
                <text x="80" y="114" fontSize="10" fill="#6e6e73">抱一</text>
                <text x="76" y="192" fontSize="10" fill="#6e6e73">践行</text>
              </svg>
            </div>
            <div className="space-y-4">
              {Y_MODEL.stages.map((st, i) => (
                <div key={st.k} className="rounded-3xl bg-white shadow-sm ring-1 ring-black/[.04] p-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-[13px] font-bold text-indigo-600">0{i + 1}</span>
                    <span className="text-[17px] font-semibold text-[#1d1d1f]">{st.k}</span>
                    <span className="text-[12px] text-sky-600 font-medium">{st.y}</span>
                  </div>
                  <p className="text-[14px] text-[#1d1d1f] leading-relaxed mb-2">{st.d}</p>
                  <p className="text-[13px] text-[#6e6e73] leading-relaxed">
                    <span className="font-semibold text-[#1d1d1f]">落到 FDE 场景：</span>{st.fde}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-indigo-500/10 p-8 mb-6">
            <div className="text-[13px] font-semibold text-indigo-600 mb-4">{Y_MODEL.science.label}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Y_MODEL.science.items.map((it) => (
                <div key={it.k} className="rounded-2xl bg-white p-5">
                  <div className="text-[14px] font-semibold text-[#1d1d1f] mb-1">{it.k}</div>
                  <div className="text-[13px] text-[#6e6e73] leading-relaxed">{it.d}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white shadow-sm ring-1 ring-black/[.04] p-8">
            <div className="text-[15px] font-semibold text-[#1d1d1f] mb-4 text-center">{Y_MODEL.combo.title}</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Y_MODEL.combo.rows.map((r) => (
                <div key={r.k} className={`rounded-2xl p-5 ${r.side === 'y' ? 'bg-indigo-500/10' : r.side === 'dt' ? 'bg-sky-500/10' : 'bg-[#f5f5f7]'}`}>
                  <div className="text-[13px] font-semibold text-[#1d1d1f] mb-1.5">{r.k}</div>
                  <div className="text-[13px] text-[#6e6e73] leading-relaxed">{r.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="dual" className="py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-3">{DUAL_TRIANGLE.title}</h2>
          <p className="text-center text-[#6e6e73] mb-12 max-w-2xl mx-auto">{DUAL_TRIANGLE.tagline}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="rounded-3xl bg-indigo-500/10 p-8">
              <div className="text-[13px] font-semibold text-indigo-600 mb-5">{DUAL_TRIANGLE.human.label}</div>
              <div className="space-y-4">
                {DUAL_TRIANGLE.human.items.map((it) => (
                  <div key={it.k} className="rounded-2xl bg-white p-5 shadow-sm">
                    <div className="font-semibold mb-1">{it.k}</div>
                    <div className="text-[13px] text-[#6e6e73] leading-relaxed">{it.d}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-sky-500/10 p-8">
              <div className="text-[13px] font-semibold text-sky-600 mb-5">{DUAL_TRIANGLE.ai.label}</div>
              <div className="space-y-4">
                {DUAL_TRIANGLE.ai.items.map((it) => (
                  <div key={it.k} className="rounded-2xl bg-white p-5 shadow-sm">
                    <div className="font-semibold mb-1">{it.k}</div>
                    <div className="text-[13px] text-[#6e6e73] leading-relaxed">{it.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-[#f5f5f7] p-8 mb-8 text-center">
            <p className="text-lg font-medium mb-6">{DUAL_TRIANGLE.tagline}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DUAL_TRIANGLE.usages.map((u) => (
                <div key={u.k} className="rounded-2xl bg-white p-5 text-left">
                  <div className="font-semibold text-indigo-600 mb-1">{u.k}</div>
                  <div className="text-[13px] text-[#6e6e73] leading-relaxed">{u.d}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-center text-[15px] text-[#6e6e73] max-w-xl mx-auto">{DUAL_TRIANGLE.mindset}</p>
        </div>
      </section>

      <section id="flywheel" className="py-20 bg-[#f5f5f7] scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-3">{FLYWHEEL.title}</h2>
          <p className="text-center text-[#6e6e73] mb-12">{FLYWHEEL.tagline}</p>
          <div className="relative">
            <div className="hidden md:block absolute top-6 left-[12%] right-[12%] h-1 bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-500 rounded-full" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {FLYWHEEL.stages.map((s, i) => (
                <div key={s.k} className={`relative rounded-3xl p-6 text-center ${s.active ? 'bg-white shadow-lg ring-2 ring-indigo-500' : 'bg-white/70'}`}>
                  <div className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mb-4 ${s.active ? 'bg-indigo-600' : 'bg-[#c7c7cc]'}`}>
                    {i + 1}
                  </div>
                  <div className="font-semibold mb-2">{s.k}</div>
                  <div className="text-[13px] text-[#6e6e73] leading-relaxed">{s.d}</div>
                  {s.active && <div className="mt-3 inline-block text-[12px] font-medium text-indigo-600 bg-indigo-500/10 rounded-full px-3 py-1">本工作坊 = 启动期主战场</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="funnel" className="py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-3">{FUNNEL.title}</h2>
          <p className="text-center text-[#6e6e73] mb-12">{FUNNEL.tagline}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FUNNEL.lines.map((l) => (
              <a
                key={l.k}
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={`group rounded-3xl ${l.tile} p-8 hover:shadow-lg transition-shadow`}
              >
                <div className={`text-xl font-bold ${l.num} mb-3`}>{l.k}</div>
                <p className="text-[14px] text-[#3a3a3c] leading-relaxed mb-6">{l.d}</p>
                <span className="text-[14px] font-medium text-[#1d1d1f] group-hover:text-indigo-600 transition-colors">了解 →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="agenda" className="py-20 bg-[#f5f5f7] scroll-mt-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-3">{AGENDA.title}</h2>
          <p className="text-center text-[#6e6e73] mb-12">{AGENDA.tagline}</p>
          <div className="space-y-4">
            {AGENDA.items.map((a) => (
              <div key={a.k} className="flex gap-5 rounded-2xl bg-white p-6 shadow-sm">
                <div className="shrink-0 w-24">
                  <div className="text-[15px] font-bold text-indigo-600">{a.time}</div>
                  <div className="text-[12px] text-[#86868b] mt-1">{a.dur}</div>
                </div>
                <div className="border-l border-black/[.08] pl-5">
                  <div className="font-semibold mb-1">{a.k}</div>
                  <div className="text-[13px] text-[#6e6e73] leading-relaxed">{a.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 scroll-mt-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">适合谁来 · 常见问题</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {audience.map((a) => (
              <div key={a.k} className="rounded-2xl bg-indigo-500/10 p-6">
                <div className="font-semibold text-indigo-600 mb-2">{a.k}</div>
                <div className="text-[13px] text-[#3a3a3c] leading-relaxed">{a.d}</div>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-2xl bg-[#f5f5f7] p-5 group">
                <summary className="font-medium cursor-pointer list-none flex justify-between items-center">
                  {f.q}
                  <span className="text-[#86868b] group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                </summary>
                <p className="text-[14px] text-[#6e6e73] leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">第一期 · 11 月 29 日开课</h2>
          <div className="text-[17px] text-[#3a3a3c] leading-relaxed mb-2">
            <p>11 月 29 日（周日）14:00–17:00</p>
            <p>广州市越秀区培正路 5 号 107</p>
          </div>
          <p className="text-[15px] text-[#6e6e73] mb-2">费用 199 元 · 限 15 人</p>
          <p className="text-[13px] text-[#86868b] mb-10">面向想把 AI 变成生产力 / 生意的人 · 先修要求：无</p>
          <a href="/fde/" className="inline-flex items-center rounded-full bg-indigo-600 text-white text-[15px] font-medium px-8 py-3.5 hover:bg-indigo-500 transition-colors">
            报名工作坊
          </a>
        </div>
      </section>
    </div>
  )
}
