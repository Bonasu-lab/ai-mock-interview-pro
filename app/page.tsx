'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

type User = { id:string, fullName:string, email:string, password:string }

export default function AuthPage(){
  const router = useRouter()
  const [mode, setMode] = useState<'signup' | 'login'>('signup')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agree, setAgree] = useState(false)
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{type:'success'|'error', text:string}|null>(null)

  const getUsers = (): User[] => {
    try{ return JSON.parse(localStorage.getItem('interview_users') || '[]') }catch{ return [] }
  }
  const saveUsers = (users: User[])=> localStorage.setItem('interview_users', JSON.stringify(users))

  const handleAuth = async (e:any)=>{
    e.preventDefault()
    setMsg(null)

    if(mode==='signup' &&!agree){
      setMsg({type:'error', text:'Please agree to Terms & Privacy Policy'})
      return
    }

    setLoading(true)
    await new Promise(r=>setTimeout(r, 900))

    try{
      if(mode==='signup'){
        if(!fullName.trim() ||!email.trim() ||!password.trim()){
          setMsg({type:'error', text:'All fields required'})
          setLoading(false); return
        }
        if(password.length < 4){
          setMsg({type:'error', text:'Password min 4 chars'})
          setLoading(false); return
        }
        const users = getUsers()
        if(users.find(u=> u.email.toLowerCase() === email.toLowerCase())){
          setMsg({type:'error', text:'Account already exists. Please login.'})
          setTimeout(()=> setMode('login'), 1200)
          setLoading(false); return
        }
        users.push({id:Date.now().toString(), fullName:fullName.trim(), email:email.toLowerCase().trim(), password})
        saveUsers(users)
        setMsg({type:'success', text:'✅ Account created successfully! Now login...'})
        setTimeout(()=>{setMode('login'); setMsg(null)}, 1500)

      } else {
        const users = getUsers()
        const user = users.find(u=> u.email.toLowerCase() === email.toLowerCase())
        if(!user){
          setMsg({type:'error', text:`❌ Account does not exist for ${email}`})
          setTimeout(()=>{
            setMode('signup')
            setMsg({type:'error', text:`⚠️ No account for ${email} - Create new account here`})
          }, 1500)
          setLoading(false); return
        }
        if(user.password!==password){
          setMsg({type:'error', text:'❌ Incorrect password'})
          setLoading(false); return
        }
        setMsg({type:'success', text:'✅ Login successful! Redirecting...'})
        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('isLoggedIn', 'true')
        setTimeout(()=> router.push('/dashboard'), 1500)
      }
    }catch{
      setMsg({type:'error', text:'Something went wrong'})
    }finally{
      if(mode==='signup') setLoading(false)
    }
  }

  return(
    <div className="min-h-screen bg-[#07060f] text-white flex flex-col lg:flex-row overflow-hidden">

      {/* LEFT SIDE - AI MOCK INTERVIEW - NEE SCREENSHOT LAGA */}
      <div className="lg:w-[52%] relative bg-[#0a0a1a] overflow-hidden flex flex-col justify-between p-6 lg:p-8 min-h-[360px] lg:min-h-screen">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_30%_20%,#8b5cf615,#0a0a1a)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}} />

        {/* TOP BADGE */}
        <div className="relative z-10 flex justify-between items-start">
          <div className="inline-flex items-center gap-2 bg-[#0f1a12] border border-[#22c55e]/30 px-3.5 py-1.5 rounded-full text-[11px] font-bold">
            <span className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></span>
            ChatGPT available 24/7
          </div>
          <div className="lg:hidden flex items-center gap-1 text-[#8b5cf6] font-bold text-[14px]">✨ ai-interview</div>
        </div>

        {/* CENTER ILLUSTRATION - ROBOT + HUMAN */}
        <div className="relative z-10 flex-1 flex items-center justify-center my-6">
          <div className="relative w-full max-w-[420px] aspect-[4/3]">
            {/* GLOW BACKGROUND */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-r from-[#8b5cf6]/20 to-[#3b82f6]/20 blur-[40px] rounded-full" />

            {/* CIRCUIT LINES - DECOR */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-4 left-4 w-12 h-12 border-l border-t border-[#8b5cf6]/40 rounded-tl-lg"></div>
              <div className="absolute bottom-4 right-4 w-12 h-12 border-r border-b border-[#8b5cf6]/40 rounded-br-lg"></div>
            </div>

            {/* ROBOT + HUMAN MOCK - USING EMOJI + GRADIENT CARDS */}
            <div className="relative grid grid-cols-2 gap-4 items-end">
              {/* ROBOT CARD */}
              <div className="relative">
                <div className="bg-gradient-to-b from-[#1a1840] to-[#12102a] border border-[#8b5cf6]/20 rounded-[20px] p-4 shadow-[0_20px_50px_#00000060]">
                  <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center text-3xl shadow-[0_0_30px_#8b5cf660] border-2 border-white/10">🤖</div>
                  <div className="mt-3 h-2 bg-white/[0.06] rounded-full"></div>
                  <div className="mt-2 h-2 bg-white/[0.04] rounded-full w-3/4"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#8b5cf6] rounded-full flex items-center justify-center text-[10px]">🎧</div>
                </div>
                {/* CHAT BUBBLES */}
                <div className="absolute -top-6 -right-8 bg-white text-black text-[10px] font-bold px-2.5 py-1.5 rounded-full rounded-bl-none shadow-lg">✓ ⭐</div>
                <div className="absolute top-8 -right-10 bg-[#8b5cf6] text-white text-[10px] font-bold px-2.5 py-1.5 rounded-full rounded-bl-none">══ ⭐</div>
              </div>

              {/* HUMAN CARD */}
              <div className="relative">
                <div className="bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-white/[0.08] rounded-[20px] p-4">
                  <div className="w-16 h-16 rounded-full mx-auto bg-gradient-to-br from-[#f59e0b] to-[#ec4899] flex items-center justify-center text-2xl">🧑‍💻</div>
                  <div className="mt-3 bg-[#0f0f0f] border border-white/[0.06] rounded-lg p-2">
                    <div className="h-1.5 bg-white/10 rounded-full mb-1.5 w-full"></div>
                    <div className="h-1.5 bg-white/10 rounded-full w-2/3"></div>
                  </div>
                  <div className="absolute -top-2 -left-2 bg-white text-black text-[10px] font-bold px-2.5 py-1.5 rounded-full rounded-br-none shadow-lg">✓ ⭐</div>
                </div>
                {/* LAPTOP */}
                <div className="mt-2 mx-auto w-[80%] h-3 bg-[#2a2a2a] border border-white/[0.1] rounded-t-lg"></div>
                <div className="mx-auto w-[90%] h-1 bg-[#3a3a3a] rounded-b-lg"></div>
              </div>
            </div>

            {/* FLOATING CHECKLIST ICON */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#1e1c2e]/80 backdrop-blur border border-white/[0.06] rounded-xl p-2 hidden lg:block">
              <div className="w-8 h-6 bg-[#8b5cf6]/20 rounded flex flex-col gap-1 p-1">
                <div className="flex gap-1"><div className="w-2 h-2 bg-[#22c55e] rounded-sm"></div><div className="flex-1 h-1 bg-white/20 rounded"></div></div>
                <div className="flex gap-1"><div className="w-2 h-2 bg-[#22c55e] rounded-sm"></div><div className="flex-1 h-1 bg-white/20 rounded"></div></div>
                <div className="flex gap-1"><div className="w-2 h-2 bg-[#22c55e] rounded-sm"></div><div className="flex-1 h-1 bg-white/20 rounded"></div></div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM TEXT */}
        <div className="relative z-10">
          <h1 className="text-[28px] lg:text-[36px] font-black leading-[1.1] tracking-tight">
            AI Mock Interview - ChatGPT<br/>Available 24/7 to Practice
          </h1>
          <div className="mt-4 h-0.5 w-full bg-gradient-to-r from-[#8b5cf6] via-[#8b5cf6]/20 to-transparent"></div>
        </div>
      </div>

      {/* RIGHT SIDE - CREATE ACCOUNT - NEE SCREENSHOT LAGA */}
      <div className="lg:w-[48%] bg-[#0c0b14] lg:bg-[#101019] flex items-center justify-center p-6 lg:p-10 relative">
        <div className="w-full max-w-[400px]">

          {/* TOP LOGO */}
          <div className="hidden lg:flex justify-end mb-6">
            <div className="flex items-center gap-2 text-[#8b5cf6] font-bold text-[18px]"><span className="text-[22px]">✨</span> ai-interview</div>
          </div>

          <div className="bg-[#12111a] lg:bg-[#16151f]/80 border border-white/[0.06] rounded-[20px] p-6 lg:p-7 shadow-[0_20px_60px_#00000040]">

            {/* TABS WITH PURPLE UNDERLINE */}
            <div className="flex gap-6 border-b border-white/[0.06] mb-6">
              <button
                onClick={()=>{setMode('signup'); setMsg(null)}}
                className={`pb-3 text-[15px] font-bold relative transition-all ${mode==='signup'? 'text-white' : 'text-white/40 hover:text-white/60'}`}
              >
                Sign Up
                {mode==='signup' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] shadow-[0_0_10px_#8b5cf6]"></div>}
              </button>
              <button
                onClick={()=>{setMode('login'); setMsg(null)}}
                className={`pb-3 text-[15px] font-bold relative transition-all ${mode==='login'? 'text-white' : 'text-white/40 hover:text-white/60'}`}
              >
                Login
                {mode==='login' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]"></div>}
              </button>
            </div>

            <h2 className="text-[24px] font-black">Create your account</h2>
            <p className="text-[13px] text-white/40 mt-1.5">Join now to practice interviews with AI anytime</p>

            {msg && (
              <div className={`mt-4 p-3 rounded-xl text-[12px] font-bold border ${msg.type==='success'? 'bg-[#22c55e]/10 border-[#22c55e]/20 text-[#22c55e]' : 'bg-[#ef4444]/10 border-[#ef4444]/20 text-[#ef4444]'}`}>
                {msg.text}
              </div>
            )}

            <form onSubmit={handleAuth} className="mt-6 space-y-4">
              {mode==='signup' && (
                <div>
                  <label className="text-[13px] font-medium text-white/70">Full Name</label>
                  <input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Enter your full name" className="mt-1.5 w-full bg-[#1e1c2e]/50 border border-white/[0.08] rounded-lg px-4 py-3 text-[13px] outline-none focus:border-[#8b5cf6]/40 placeholder:text-white/30"/>
                </div>
              )}

              <div>
                <label className="text-[13px] font-medium text-white/70">Email address</label>
                <div className="relative mt-1.5">
                  <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@example.com" className="w-full bg-[#1e1c2e]/50 border border-white/[0.08] rounded-lg px-4 pr-10 py-3 text-[13px] outline-none focus:border-[#8b5cf6]/40 placeholder:text-white/30"/>
                  <button type="button" onClick={()=>setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/50">👁️</button>
                </div>
              </div>

              <div>
                <label className="text-[13px] font-medium text-white/70">Password</label>
                <input value={password} onChange={e=>setPassword(e.target.value)} type={showPwd? 'text':'password'} placeholder={mode==='signup'? 'Create a password........' : 'Enter your password'} className="mt-1.5 w-full bg-[#1e1c2e]/30 border border-white/[0.08] rounded-lg px-4 py-3 text-[13px] outline-none focus:border-[#8b5cf6]/40 placeholder:text-white/30"/>
                {mode==='signup' && (
                  <div className="mt-2 flex gap-1.5">
                    <div className={`h-1 flex-1 rounded-full ${password.length>=4? 'bg-[#22c55e]' : 'bg-white/[0.08]'}`}></div>
                    <div className={`h-1 flex-1 rounded-full ${password.length>=6? 'bg-[#22c55e]' : 'bg-white/[0.08]'}`}></div>
                    <div className={`h-1 flex-1 rounded-full ${password.length>=8? 'bg-[#8b5cf6]' : 'bg-white/[0.08]'}`}></div>
                  </div>
                )}
              </div>

              {mode==='signup' && (
                <div className="flex items-start gap-2.5 pt-1">
                  <button type="button" onClick={()=>setAgree(!agree)} className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${agree? 'bg-[#8b5cf6] border-[#8b5cf6]' : 'border-white/20 bg-transparent'}`}>
                    {agree && <span className="text-[10px] text-white">✓</span>}
                  </button>
                  <div className="text-[11px] text-white/40 leading-tight">
                    I agree to the <span className="text-white/60">Terms of Service</span> and <span className="text-[#8b5cf6] hover:underline cursor-pointer">Privacy Policy</span>
                  </div>
                </div>
              )}

              <button disabled={loading} type="submit" className="w-full h-11 rounded-lg bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#5b5bd6] hover:to-[#7c3aed] text-white font-bold text-[14px] shadow-[0_0_20px_#6366f130] hover:shadow-[0_0_25px_#6366f140] transition-all disabled:opacity-50 mt-2">
                {loading? 'Processing...' : (mode==='signup'? 'Create Account' : 'Login →')}
              </button>

              {mode==='signup' && (
                <>
                  <div className="flex items-center gap-3 my-2">
                    <div className="flex-1 h-px bg-white/[0.06]"></div>
                    <span className="text-[11px] text-white/30">or continue with</span>
                    <div className="flex-1 h-px bg-white/[0.06]"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={()=>setMsg({type:'error', text:'Google login coming soon!'})} className="h-10 rounded-lg bg-[#1e1c2e]/50 border border-white/[0.08] flex items-center justify-center gap-2 text-[12px] font-medium hover:bg-white/[0.06] transition-colors">
                      <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[12px] font-black text-black">G</span> Continue with Google
                    </button>
                    <button type="button" onClick={()=>setMsg({type:'error', text:'GitHub login coming soon!'})} className="h-10 rounded-lg bg-[#1e1c2e]/50 border border-white/[0.08] flex items-center justify-center gap-2 text-[12px] font-medium hover:bg-white/[0.06] transition-colors">
                      <span className="text-[14px]">⬢</span> Continue with GitHub
                    </button>
                  </div>
                </>
              )}
            </form>

          </div>

          <div className="mt-6 text-center text-[12px] text-white/30">
            {mode==='signup'? 'Already have an account? ' : 'No account? '}
            <button onClick={()=>{setMode(mode==='signup'? 'login':'signup'); setMsg(null)}} className="text-[#8b5cf6] font-bold hover:underline">
              {mode==='signup'? 'Log in' : 'Sign Up'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}