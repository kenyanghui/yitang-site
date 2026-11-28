import { Link } from 'react-router-dom'
import { Y_MODEL, DUAL_TRIANGLE, FLYWHEEL } from '../data/yitang'

const who = [
  { k: '中小企业老板', d: '人手有限、预算有限，需要的是能直接上手的做法，而不是概念。' },
  { k: '创业者', d: '正在找 AI 时代的生意切口，想把新工具变成自己的产品或服务。' },
  { k: '业务负责人', d: '带着团队落地 AI，需要一套能向上下解释清楚的判断框架。' },
]

const principles = [
  { k: '只讲做法，不讲概念', d: '每一期都从一个真实场景出发，3 小时当场做出来，不演示幻灯片里的 AI。' },
  { k: '先画框架，再碰工具', d: '工具会过时，框架不会。先让老板有自己的判断标准，再选工具就不会被销售牵着走。' },
  { k: '小班共创', d: '一期 15 人，每个人带着自己的场景来，别人的问题往往就是你的答案。' },
]

const team = [
  { k: '主理人 · 杨辉', d: '企业 AI 落地教练，一堂双三角方法论践行者，20 年上百家企业咨询与培训经历。' },
  { k: 'FDE 教练团', d: '一群在真实业务线做过 AI 工程的工程师，负责把方法论落到每个人的具体场景里。' },
]

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <p className="text-[13px] font-semibold text-indigo-600 mb-3">关于工作坊</p>
      <h1 className="text-3xl font-bold tracking-tight text-[#1d1d1f] mb-6">让中小企业老板，用自己的双手把 AI 变成生产力</h1>
      <p className="text-[#6e6e73] leading-relaxed mb-4">
        AI FDE 工作坊是一个面向中小企业创业者与老板的 AI 落地工作坊，以一堂双三角方法论为课程主线。我们不卖课、不卖工具、不替你做——我们教你一套判断框架，
        让你在 3 小时里亲手把 AI 接进自己的业务，带走一件当场做出来的东西。
      </p>
      <p className="text-[#6e6e73] leading-relaxed mb-8">
        从 2026 年秋季的第一场开始，数十位老板、创业者在这里画出了自己的第一张双三角画布。
        工作坊由杨辉老师独立开办，现阶段不是一堂官方合作的工作坊——方法论是公开的，课是我们自己备的；一群相信「工具会过时、框架不会」的人，把它攒成了一套做法。
      </p>

      <h2 className="text-[15px] font-bold text-[#1d1d1f] mb-4">工作坊为谁而做</h2>
      <div className="grid sm:grid-cols-3 gap-3 mb-10">
        {who.map((w) => (
          <div key={w.k} className="rounded-2xl bg-indigo-500/10 p-5">
            <div className="text-[14px] font-medium text-[#1d1d1f] mb-1.5">{w.k}</div>
            <div className="text-[13px] text-[#6e6e73] leading-relaxed">{w.d}</div>
          </div>
        ))}
      </div>

      <h2 className="text-[15px] font-bold text-[#1d1d1f] mb-4">我们坚持的三件事</h2>
      <div className="space-y-3 mb-10">
        {principles.map((p, i) => (
          <div key={p.k} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/[.04]">
            <div className="text-[14px] font-medium text-[#1d1d1f] mb-1.5">
              <span className="text-indigo-600 font-bold mr-2">0{i + 1}</span>{p.k}
            </div>
            <div className="text-[13px] text-[#6e6e73] leading-relaxed">{p.d}</div>
          </div>
        ))}
      </div>

      <h2 className="text-[15px] font-bold text-[#1d1d1f] mb-4">方法论：Y 模型、双三角与飞轮</h2>
      <p className="text-[#6e6e73] leading-relaxed mb-4">
        一堂方法论有三层：Y 模型管方向不偏——目标明确 → 模型稳定 → 复盘迭代，口头禅是「理与物两分，涤心而抱一，循道以践行」。
        双三角管能力不偏，飞轮管节奏。先立 Y，再画三角，三者叠起来才叫「科学做系统」。
      </p>
      <div className="rounded-3xl bg-indigo-500/10 p-6 mb-5">
        <div className="flex flex-wrap gap-2 mb-3">
          {Y_MODEL.stages.map((st, i) => (
            <span key={st.k} className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[13px] text-[#1d1d1f]">
              <span className="font-bold text-indigo-600 mr-1.5">0{i + 1}</span>{st.k}
            </span>
          ))}
        </div>
        {Y_MODEL.stages.map((st) => (
          <p key={st.k} className="text-[13px] leading-relaxed mb-1.5">
            <span className="font-medium text-indigo-600 mr-1.5">{st.k}</span>
            <span className="text-[#6e6e73]">{st.d}</span>
          </p>
        ))}
        <p className="text-[13px] text-[#6e6e73] leading-relaxed mt-3">
          落到 AI FDE 场景：目标明确对应「把一句模糊的提效诉求改写成可验收的场景」，模型稳定对应「固定输入、提示词与流程、输出模板、兜底路径」，复盘迭代对应「每周一个假设、一次复盘、一版模型」。
        </p>
      </div>
      <p className="text-[#6e6e73] leading-relaxed mb-5">
        老板学 AI 最大的坑，是把 AI 当成一个单点工具去「学」。一堂双三角方法论把问题分开看：
        人这一侧有三要素，AI 那一侧也有三要素，结果不好往往不是谁的问题，而是某一角不够强。
        对着六个角逐项看，才知道该补哪里。
      </p>
      <div className="rounded-3xl bg-indigo-500/10 p-6 mb-4">
        <div className="grid sm:grid-cols-2 gap-6">
          {[DUAL_TRIANGLE.human, DUAL_TRIANGLE.ai].map((side) => (
            <div key={side.label}>
              <div className="text-[13px] font-semibold text-[#1d1d1f] mb-3">{side.label}</div>
              <ul className="space-y-2">
                {side.items.map((it) => (
                  <li key={it.k} className="text-[13px] leading-relaxed">
                    <span className="font-medium text-indigo-600 mr-1.5">{it.k}</span>
                    <span className="text-[#6e6e73]">{it.d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-3xl bg-sky-500/10 p-6 mb-10">
        <div className="text-[13px] font-semibold text-[#1d1d1f] mb-3">AI 生产力飞轮</div>
        <div className="flex flex-wrap gap-2">
          {FLYWHEEL.stages.map((s) => (
            <span key={s.k} className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] ${s.active ? 'bg-sky-500 text-white' : 'bg-white text-[#6e6e73]'}`}>{s.k}</span>
          ))}
        </div>
        <p className="text-[13px] text-[#6e6e73] leading-relaxed mt-3">
          我们的工作坊是「启动」阶段的主战场：先跑通一次，后面的加速、复利、迁移才有得谈。
        </p>
      </div>

      <h2 className="text-[15px] font-bold text-[#1d1d1f] mb-4">谁在做这件事</h2>
      <div className="space-y-3 mb-10">
        {team.map((t) => (
          <div key={t.k} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/[.04]">
            <div className="text-[14px] font-medium text-[#1d1d1f] mb-1.5">{t.k}</div>
            <div className="text-[13px] text-[#6e6e73] leading-relaxed">{t.d}</div>
          </div>
        ))}
      </div>

      <h2 className="text-[15px] font-bold text-[#1d1d1f] mb-4">怎么参与</h2>
      <p className="text-[#6e6e73] leading-relaxed mb-3">
        下一期工作坊：<span className="text-[#1d1d1f] font-medium">11 月 29 日（周日）14:00–17:00 · 广州市越秀区培正路 5 号 107 · 费用 199 元 · 限 15 人</span>。
        带着一个你正在头疼的真实场景来，带着一件当场做出来的东西走。
      </p>
      <p className="text-[#6e6e73] leading-relaxed mb-8">
        想先看看课堂是什么样子，<a href="/workshop/first/" className="text-[#0071e3]">共创</a>里有第一期的全部课件、讲师资控手册和学员反馈，全部公开。
      </p>

      <div className="border-t border-black/[.06] pt-6 text-[13px] text-[#86868b] leading-relaxed">
        AI FDE 工作坊由杨辉老师开办、广州心光信息咨询有限公司提供培训服务支持。课程以一堂双三角方法论为主线，现阶段不是一堂官方合作的工作坊；课程内容由我们自主设计并持续迭代。
      </div>

      <Link to="/" className="inline-block mt-8 text-[#0071e3]">← 返回首页</Link>
    </div>
  )
}
