'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function DashboardPage(){
  const router = useRouter()
  const [totalInterviews, setTotalInterviews] = useState(0)
  const [recentInterviews, setRecentInterviews] = useState<any[]>([])
  const [userName, setUserName] = useState('Candidate')
  const [streak, setStreak] = useState(7)

  useEffect(()=>{
    setUserName(localStorage.getItem('userName')||'Candidate')
    setTotalInterviews(parseInt(localStorage.getItem('totalInterviews')||'0'))
    try{ setRecentInterviews(JSON.parse(localStorage.getItem('recentInterviews')||'[]')) }catch{}
  },[])

  return(
    <div className="min-h-screen bg-[#05040a] text-white relative overflow-hidden selection:bg-[#8b5cf6]/30">
      {/* Unique Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_90%_60%_at_50%_0%,#000_60%,transparent_100%)]" />
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#8b5cf6]/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-[#06b6d4]/15 blur-[130px] rounded-full animate-pulse" />
        <div className="absolute top-[30%] right-[20%] w-[400px] h-[400px] bg-[#ec4899]/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative max-w-[1400px] mx-auto p-6 md:p-8">
        {/* UNIQUE Top Bar - Glass + Floating */}
        <div className="flex justify-between items-center bg-[#0a0a12]/60 backdrop-blur-2xl border border-white/[0.06] rounded-full px-5 py-3 shadow-[0_10px_40px_#00000066]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] via-[#ec4899] to-[#06b6d4] flex items-center justify-center font-black text-[12px] shadow-[0_0_20px_#8b5cf644]">AI</div>
            <div>
              <div className="font-black text-[13px] tracking-tight flex items-center gap-2">
                AI MOCK INTERVIEW PRO
                <span className="bg-[#22c55e]/15 border border-[#22c55e]/20 text-[#22c55e] text-[8px] px-2 py-0.5 rounded-full">PRO</span>
              </div>
              <div className="text-[10px] text-white/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse"></span>
                Welcome, {userName} • Level 2 • {streak} day streak
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden lg:flex bg-white/[0.04] border border-white/[0.06] px-3 py-1.5 rounded-full text-[10px] text-white/50 gap-2">
              <span>💻 30 Roles</span><span className="text-white/20">•</span><span>🎙️ Voice</span><span className="text-white/20">•</span><span>👁️ Eye Track</span>
            </div>
            <button onClick={()=>{ localStorage.clear(); router.push('/') }} className="bg-white text-black px-4 py-2 rounded-full text-[11px] font-black hover:shadow-[0_0_20px_#ffffff33] transition">Logout</button>
          </div>
        </div>

        {/* UNIQUE HERO - Diagonal Split + Floating Stats */}
        <div className="mt-8 grid grid-cols-12 gap-6">
          {/* Main Hero - Unique Asymmetric */}
          <div className="col-span-12 lg:col-span-8 relative group">
            <div className="relative bg-gradient-to-br from-[#0e0d14]/90 via-[#12111a]/90 to-[#0e0d14]/90 backdrop-blur-2xl border border-white/[0.08] rounded-[36px] p-8 md:p-10 overflow-hidden
              group-hover:border-[#8b5cf6]/20 group-hover:shadow-[0_30px_80px_#00000066,0_0_0_1px_#8b5cf610_inset] transition-all duration-700">

              {/* Unique Gradient Border Top */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#06b6d4] opacity-60 group-hover:opacity-100 transition-opacity" />

              {/* Floating Orbs */}
              <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-gradient-to-br from-[#8b5cf6]/20 to-transparent blur-[50px] rounded-full pointer-events-none group-hover:from-[#8b5cf6]/30 transition-all duration-700" />
              <div className="absolute -bottom-20 -left-20 w-[250px] h-[250px] bg-gradient-to-br from-[#06b6d4]/10 to-transparent blur-[40px] rounded-full pointer-events-none" />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="inline-flex bg-gradient-to-r from-[#8b5cf6]/15 to-[#ec4899]/15 border border-[#8b5cf6]/20 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest text-[#a78bfa] items-center gap-2">
                    <span className="w-2 h-2 bg-[#a78bfa] rounded-full animate-pulse"></span>
                    LEVEL 2 • {streak} DAY STREAK • PREMIUM UNLOCKED
                  </div>
                  <div className="hidden md:flex w-10 h-10 bg-white/[0.04] border border-white/[0.06] rounded-full items-center justify-center text-sm">🚀</div>
                </div>

                <h1 className="text-[40px] md:text-[54px] font-black mt-6 leading-[0.85] tracking-[-0.04em]">
                  Crack your<br/>
                  <span className="bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#06b6d4] bg-clip-text text-transparent">dream job</span>
                  <span className="text-white"> in</span><br/>
                  <span className="text-[32px] md:text-[38px] text-white/60 font-black">PRACTICE MOCK INTERVIEW WITH AI</span>
                </h1>

                <p className="text-white/40 text-[13px] mt-4 max-w-md leading-relaxed">
                  30 expert roles • Voice AI • Live code editor • Auto eye tracking 
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button onClick={()=>router.push('/interview')} className="group/btn relative bg-white text-black px-8 py-4 rounded-full font-black text-sm overflow-hidden hover:shadow-[0_0_30px_#ffffff33] hover:scale-[1.02] transition-all">
                    <span className="relative flex items-center gap-2">
                      <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-[12px] group-hover/btn:rotate-45 transition-transform">→</span>
                      Start Interview
                    </span>
                  </button>
                  <div className="flex items-center gap-3 bg-[#0a0a12] border border-white/[0.08] px-5 py-3.5 rounded-full">
                    <div className="flex -space-x-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] border-2 border-[#0a0a12] flex items-center justify-center text-[10px]">💻</div>
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#06b6d4] to-[#10b981] border-2 border-[#0a0a12] flex items-center justify-center text-[10px]">📊</div>
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#ef4444] border-2 border-[#0a0a12] flex items-center justify-center text-[10px]">⚙️</div>
                    </div>
                    <span className="text-[11px] text-white/60">30 roles live • 12k+ users</span>
                  </div>
                </div>

                {/* Unique Stats - Floating Cards */}
                <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 hover:bg-white/[0.06] hover:border-[#8b5cf6]/20 transition-all group/stat">
                    <div className="text-[22px] font-black group-hover/stat:text-[#8b5cf6] transition-colors">{totalInterviews}</div>
                    <div className="text-[10px] tracking-widest font-bold text-white/30 mt-1 flex items-center gap-1">INTERVIEWS <span className="text-[#22c55e]">↗ 12%</span></div>
                    <div className="mt-2 h-1 bg-white/[0.06] rounded-full overflow-hidden"><div className="h-full w-[70%] bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-full"></div></div>
                  </div>
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 hover:bg-white/[0.06] hover:border-[#10b981]/20 transition-all group/stat">
                    <div className="text-[22px] font-black text-[#22c55e]">{recentInterviews.length>0?'78%':'0%'}</div>
                    <div className="text-[10px] tracking-widest font-bold text-white/30 mt-1">AVG SCORE</div>
                    <div className="mt-2 h-1 bg-white/[0.06] rounded-full overflow-hidden"><div className="h-full w-[78%] bg-[#22c55e] rounded-full"></div></div>
                  </div>
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 hover:bg-white/[0.06] hover:border-[#ec4899]/20 transition-all group/stat">
                    <div className="text-[22px] font-black text-[#ec4899] flex items-center gap-1">{streak} <span className="text-[14px]">🔥</span></div>
                    <div className="text-[10px] tracking-widest font-bold text-white/30 mt-1">STREAK</div>
                    <div className="mt-2 h-1 bg-white/[0.06] rounded-full overflow-hidden"><div className="h-full w-[90%] bg-gradient-to-r from-[#ec4899] to-[#f59e0b] rounded-full"></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Unique Stack */}
          <div className="col-span-12 lg:col-span-4 space-y-5">
            {/* Quick Start - Unique */}
            <div className="relative bg-[#0e0d14]/80 backdrop-blur-xl border border-white/[0.06] rounded-[28px] p-6 overflow-hidden group hover:border-white/[0.12] hover:shadow-[0_20px_50px_#00000044] transition-all duration-500">
              <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-gradient-to-br from-[#8b5cf6]/10 to-transparent blur-[20px] rounded-full pointer-events-none group-hover:from-[#8b5cf6]/20 transition-all" />
              <div className="flex justify-between items-center">
                <div className="text-[11px] tracking-widest font-black text-white/30">QUICK START</div>
                <span className="text-[10px] bg-[#8b5cf6]/15 text-[#a78bfa] px-2 py-1 rounded-full">3 POPULAR</span>
              </div>
              <div className="mt-5 space-y-3">
                <button onClick={()=>router.push('/interview')} className="w-full group/btn relative bg-gradient-to-r from-white to-[#f5f5ff] text-black py-3.5 rounded-full font-bold text-xs flex items-center justify-between px-5 hover:shadow-[0_0_20px_#ffffff22] hover:scale-[1.01] transition-all">
                  <span className="flex items-center gap-2"><span>💻</span> Software Engineer</span><span className="bg-black text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] group-hover/btn:rotate-45 transition-transform">→</span>
                </button>
                <button onClick={()=>router.push('/interview')} className="w-full bg-white/[0.04] border border-white/[0.08] py-3 rounded-full font-bold text-xs flex items-center justify-center gap-2 hover:bg-white/[0.08] hover:border-[#ec4899]/20 hover:text-[#ec4899] transition-all">🎨 Frontend Developer</button>
                <button onClick={()=>router.push('/interview')} className="w-full bg-white/[0.04] border border-white/[0.08] py-3 rounded-full font-bold text-xs flex items-center justify-center gap-2 hover:bg-white/[0.08] hover:border-[#f59e0b]/20 hover:text-[#f59e0b] transition-all">📊 Data Scientist</button>
              </div>
              <button onClick={()=>router.push('/interview')} className="w-full mt-4 text-[11px] text-white/30 hover:text-white/70 flex items-center justify-center gap-1 transition-colors">View all 30 roles <span>→</span></button>
            </div>

            {/* Features - Unique Grid */}
            <div className="bg-gradient-to-br from-[#0e0d14]/90 to-[#12111a]/90 border border-white/[0.06] rounded-[28px] p-6 relative overflow-hidden">
              <div className="text-[11px] tracking-widest font-black text-white/30 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse"></span>SYSTEM STATUS</div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="bg-white/[0.03] border border-white/[0.05] rounded-2xl p-3 hover:bg-[#8b5cf6]/10 hover:border-[#8b5cf6]/20 transition-all group">
                  <div className="text-[16px] group-hover:scale-110 transition-transform">👁️</div><div className="text-[10px] font-bold mt-1 text-white/60">Eye Tracking</div><div className="text-[9px] text-[#22c55e] font-bold mt-1 flex items-center gap-1"><span className="w-1 h-1 bg-[#22c55e] rounded-full"></span> ACTIVE</div>
                </div>
                <div className="bg-white/[0.03] border border-white/[0.05] rounded-2xl p-3 hover:bg-[#06b6d4]/10 hover:border-[#06b6d4]/20 transition-all group">
                  <div className="text-[16px] group-hover:scale-110 transition-transform">🎙️</div><div className="text-[10px] font-bold mt-1 text-white/60">Voice AI</div><div className="text-[9px] text-[#22c55e] font-bold mt-1 flex items-center gap-1"><span className="w-1 h-1 bg-[#22c55e] rounded-full"></span> ACTIVE</div>
                </div>
                <div className="bg-white/[0.03] border border-white/[0.05] rounded-2xl p-3 hover:bg-[#f59e0b]/10 hover:border-[#f59e0b]/20 transition-all group">
                  <div className="text-[16px] group-hover:scale-110 transition-transform">🤖</div><div className="text-[10px] font-bold mt-1 text-white/60">Gemini Score</div><div className="text-[9px] text-[#22c55e] font-bold mt-1 flex items-center gap-1"><span className="w-1 h-1 bg-[#22c55e] rounded-full"></span> ACTIVE</div>
                </div>
                <div className="bg-white/[0.03] border border-white/[0.05] rounded-2xl p-3 hover:bg-[#ec4899]/10 hover:border-[#ec4899]/20 transition-all group">
                  <div className="text-[16px] group-hover:scale-110 transition-transform">💡</div><div className="text-[10px] font-bold mt-1 text-white/60">Explain</div><div className="text-[9px] text-[#22c55e] font-bold mt-1 flex items-center gap-1"><span className="w-1 h-1 bg-[#22c55e] rounded-full"></span> ACTIVE</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom - Unique Bento */}
        <div className="mt-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-7 bg-[#0e0d14]/60 backdrop-blur-xl border border-white/[0.06] rounded-[28px] p-6 hover:border-white/[0.1] transition-all">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-[13px] flex items-center gap-2"><span className="w-6 h-6 bg-white/[0.06] rounded-full flex items-center justify-center text-[12px]">🕒</span> Recent Interviews</h3>
              <span className="text-[10px] bg-white/[0.06] border border-white/[0.06] px-3 py-1 rounded-full text-white/40">{recentInterviews.length} total • Last 7 days</span>
            </div>
            {recentInterviews.length===0? (
              <div className="mt-6 border border-dashed border-white/[0.08] rounded-[24px] p-10 text-center bg-white/[0.02] hover:bg-white/[0.04] transition-all group">
                <div className="w-12 h-12 bg-white/[0.04] rounded-2xl flex items-center justify-center mx-auto text-xl group-hover:scale-110 transition-transform">📝</div>
                <div className="text-[13px] font-bold text-white/30 mt-3">No interviews yet</div>
                <div className="text-[11px] text-white/20 mt-1">Your interview history will appear here</div>
                <button onClick={()=>router.push('/interview')} className="mt-5 bg-white text-black px-6 py-2.5 rounded-full text-[11px] font-black hover:shadow-[0_0_20px_#ffffff22] transition">Start First Interview →</button>
              </div>
            ) : recentInterviews.map((it:any,i:number)=>(
              <div key={i} className="mt-3 flex justify-between items-center bg-white/[0.03] border border-white/[0.04] rounded-2xl p-4 hover:bg-white/[0.06] hover:border-white/[0.08] transition-all group">
                <div className="flex items-center gap-3"><span className="w-8 h-8 bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] rounded-xl flex items-center justify-center text-[12px]">{it.icon||'💻'}</span><div><div className="text-[13px] font-bold">{it.role}</div><div className="text-[10px] text-white/30">{it.time||'Just now'}</div></div></div>
                <span className="bg-[#22c55e]/15 border border-[#22c55e]/20 text-[#22c55e] px-3 py-1 rounded-full text-[11px] font-black group-hover:bg-[#22c55e]/20 transition-colors">{it.score}%</span>
              </div>
            ))}
          </div>

          <div className="col-span-12 lg:col-span-5 relative bg-gradient-to-br from-[#8b5cf6]/15 via-[#0e0d14] to-[#06b6d4]/10 border border-[#8b5cf6]/20 rounded-[28px] p-7 overflow-hidden group hover:border-[#8b5cf6]/30 hover:shadow-[0_20px_60px_#8b5cf620] transition-all duration-500">
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-gradient-to-br from-[#8b5cf6]/20 to-transparent blur-[40px] rounded-full pointer-events-none group-hover:from-[#8b5cf6]/30 transition-all" />
            <div className="relative">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] rounded-xl flex items-center justify-center">🚀</div>
                <div className="text-[11px] font-black tracking-widest text-[#a78bfa]">30 ROLES UNLOCKED</div>
              </div>
              <h3 className="font-black text-[20px] mt-4 leading-tight">Ready to explore<br/><span className="text-white/50">all 30 roles?</span></h3>
              <p className="text-[12px] text-white/30 mt-2 leading-relaxed"></p>

              <div className="mt-5 grid grid-cols-4 gap-2">
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-2 text-center hover:bg-[#8b5cf6]/10 transition-colors"><div className="text-[14px]">💻</div><div className="text-[8px] text-white/30 mt-1">SWE</div></div>
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-2 text-center hover:bg-[#ec4899]/10 transition-colors"><div className="text-[14px]">🎨</div><div className="text-[8px] text-white/30 mt-1">FE</div></div>
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-2 text-center hover:bg-[#f59e0b]/10 transition-colors"><div className="text-[14px]">⚙️</div><div className="text-[8px] text-white/30 mt-1">BE</div></div>
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-2 text-center hover:bg-[#10b981]/10 transition-colors"><div className="text-[14px]">📊</div><div className="text-[8px] text-white/30 mt-1">DS</div></div>
              </div>

              <button onClick={()=>router.push('/interview')} className="w-full mt-6 bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] py-3.5 rounded-full font-black text-xs shadow-[0_0_30px_#8b5cf633] hover:shadow-[0_0_40px_#8b5cf655] hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                Explore All 30 Roles <span className="bg-white text-black w-5 h-5 rounded-full flex items-center justify-center text-[10px]">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}