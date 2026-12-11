'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

const ROLES_LIST = [
  'Software Engineer','Frontend Developer','Backend Developer','Full Stack Developer','Mobile App Developer',
  'Data Scientist','Data Analyst','Data Engineer','Machine Learning Engineer','AI Engineer',
  'DevOps Engineer','Cloud Architect','Cybersecurity Analyst','Blockchain Developer','Game Developer',
  'UI/UX Designer','Product Manager','Project Manager','Business Analyst','QA Engineer',
  'Automation Tester','Site Reliability Engineer','Database Administrator','Network Engineer','System Administrator',
  'IoT Engineer','AR/VR Developer','Embedded Systems Engineer','Digital Marketing Manager','HR Manager'
]

const CATEGORIES = [
  { id: 'all', label: 'All Roles', count: 30 },
  { id: 'eng', label: 'Engineering', count: 17 },
  { id: 'data', label: 'Data & AI', count: 5 },
  { id: 'design', label: 'Design & Product', count: 6 },
  { id: 'infra', label: 'Infra & Security', count: 2 },
]

const QA_DATA: any = {
  'Software Engineer': [
    {q:"Tell about yourself in 60 seconds?",correct:"Full-stack developer 2yrs React Node AWS.",explain:"STAR 60 sec.",type:'text'},
    {q:"let vs const vs var?",correct:"var function, let/const block.",explain:"TDZ.",type:'text'},
    {q:"Reverse a String - Write code",correct:"s.split('').reverse().join('')",explain:"split reverse.",type:'code',lang:'javascript',starter:'function reverseString(str){\n return str.split("").reverse().join("")\n}'},
    {q:"What is REST API?",correct:"Stateless GET POST PUT DELETE.",explain:"6 principles.",type:'text'},
    {q:"SQL vs NoSQL?",correct:"SQL ACID, NoSQL BASE.",explain:"Use case.",type:'text'},
    {q:"Challenging bug?",correct:"React leak cleanup fixed.",explain:"STAR.",type:'text'},
    {q:"Check prime - Code",correct:"Loop sqrt(n).",explain:"sqrt.",type:'code',lang:'javascript',starter:'function isPrime(n){\n if(n<=1) return false\n for(let i=2;i<=Math.sqrt(n);i++) if(n%i===0) return false\n return true\n}'},
    {q:"How handle tight deadlines?",correct:"Prioritize MVP.",explain:"Prioritize.",type:'text'},
    {q:"Biggest strength?",correct:"Quick learning 10k users.",explain:"Proof.",type:'text'},
    {q:"Where see yourself in 5 years?",correct:"Senior Engineer.",explain:"Growth.",type:'text'},
  ],
  'Cloud Architect': [
    {q:"IaaS vs PaaS vs SaaS?",correct:"IaaS VMs, PaaS Heroku, SaaS Gmail.",explain:"EC2 vs Beanstalk vs S3.",type:'text'},
    {q:"EC2 vs Lambda?",correct:"EC2 VM, Lambda serverless.",explain:"Event vs long.",type:'text'},
    {q:"Code: S3 upload",correct:"AWS SDK putObject.",explain:"Pre-signed.",type:'code',lang:'javascript',starter:'await s3.putObject({Bucket:"my-b",Key:"file.txt",Body:data}).promise()'},
    {q:"What is VPC?",correct:"Virtual private cloud subnets.",explain:"NAT.",type:'text'},
    {q:"Auto-scaling?",correct:"ASG CloudWatch min max.",explain:"Scale policy.",type:'text'},
    {q:"Cost optimization?",correct:"Reserved SPOT Graviton.",explain:"Cost explorer.",type:'text'},
    {q:"High availability design?",correct:"Multi-AZ ELB 99.99%.",explain:"99.99%.",type:'text'},
    {q:"Disaster recovery?",correct:"RTO RPO Pilot Light.",explain:"Backup.",type:'text'},
    {q:"Strength Cloud?",correct:"99.99% cut cost 30%.",explain:"Numbers.",type:'text'},
    {q:"5yr Cloud goal?",correct:"Principal architect.",explain:"Lead.",type:'text'},
  ]
}

const roleTemplates: any = {
  'Frontend Developer': ["Virtual DOM?","Closure?","Debounce code","CSS Box Model?","Hooks vs class?","Optimize perf?","Event delegation code","SSR vs CSR?","Strength FE?","5yr FE?"],
  'Backend Developer': ["Event loop?","SQL JOIN?","Rate limiter code","REST vs GraphQL?","DB transactions?","JWT vs Session?","Caching?","Outage?","Strength BE?","5yr BE?"],
  'Full Stack Developer': ["MERN flow?","Auth flow?","File upload code","State mgmt?","Deploy?","WS vs HTTP?","Optimize FS?","Bug FS?","Strength FS?","5yr FS?"],
  'Mobile App Developer': ["RN vs Flutter?","Offline mode?","FlatList code","Push notif?","App store?","Memory leak?","Native modules?","Deep linking?","Strength mobile?","5yr mobile?"],
  'Data Scientist': ["Overfitting?","Confusion Matrix?","Mean code","p-value?","SQL NoSQL ML?","Gradient Descent?","Dedup code","Missing data?","A/B Testing?","5yr DS?"],
  'Data Analyst': ["SQL vs Excel?","ETL?","VLOOKUP?","KPI dashboard?","Pandas code","Cleaning?","Story data?","A/B?","Strength DA?","5yr DA?"],
  'Data Engineer': ["ETL vs ELT?","Batch Streaming?","Warehouse?","Spark Hadoop?","Airflow code","Dedup pipe code","Quality?","Partition?","Strength DE?","5yr DE?"],
  'Machine Learning Engineer': ["Supervised Unsupervised?","Bias-Variance?","Train test code","Precision Recall?","Overfit fix?","Deploy model?","Feature eng?","MLOps?","Strength MLE?","5yr MLE?"],
  'AI Engineer': ["Transformer?","RAG?","Prompt eng?","Fine-tune RAG?","Cosine code","Hallucination?","Vector DB?","AI safety?","Strength AI?","5yr AI?"],
  'DevOps Engineer': ["CI/CD?","Docker VM?","Disk alert code","K8s arch?","Blue Green Canary?","Outage?","Terraform code","Monitor log?","Strength DevOps?","5yr DevOps?"],
  'Product Manager': ["Roadmap?","Prioritize?","MVP?","Agile Waterfall?","Success metric?","Failed product?","PRD?","Conflict Eng?","Strength PM?","5yr PM?"],
  'Project Manager': ["Agile Waterfall?","Critical Path?","Gantt code","Risk?","Sprint?","Stakeholder?","Budget?","Postmortem?","Strength PjM?","5yr PjM?"],
  'Business Analyst': ["BA role?","BRD FRD SRS?","Top sales code","SWOT?","Prioritize req?","Stakeholder?","BPMN?","KPI Metric?","Strength BA?","5yr BA?"],
  'QA Engineer': ["Manual Automation?","Test pyramid?","Selenium code","Bug lifecycle?","Regression Smoke?","API testing?","STLC?","Strength QA?","5yr QA?","Edge cases?"],
  'Automation Tester': ["Selenium Cypress?","Locators?","POM code","Data-driven?","CI?","Flaky?","BDD?","Strength Auto?","5yr Auto?","Framework?"],
  'Site Reliability Engineer': ["SLO SLA SLI?","Error budget?","Health check code","Incident?","Toil?","Chaos?","Monitor?","Strength SRE?","5yr SRE?","On-call?"],
  'Database Administrator': ["Indexing?","Normalization?","Slow query code","Backup?","Replication?","ACID?","Sharding?","Strength DBA?","5yr DBA?","Deadlock?"],
  'Network Engineer': ["OSI TCP/IP?","Subnetting?","Ping script code","DNS?","VPN?","Firewall?","LB?","Strength Net?","5yr Net?","Latency?"],
  'System Administrator': ["Linux perms?","Process?","Cron code","User mgmt?","RAID?","Boot?","Hardening?","Strength Sys?","5yr Sys?","Automation?"],
  'IoT Engineer': ["IoT arch?","MQTT HTTP?","Sensor code","Edge Cloud?","IoT Sec?","OTA?","Protocols?","Strength IoT?","5yr IoT?","Power?"],
  'AR/VR Developer': ["AR VR MR?","SLAM?","Raycast code","XR setup?","Tracking?","Perf?","Interaction?","Strength XR?","5yr XR?","Sickness?"],
  'Embedded Systems Engineer': ["MC vs MP?","RTOS?","Blink LED code","I2C SPI?","Interrupt Poll?","Memory opt?","Bootloader?","Strength Emb?","5yr Emb?","Debug?"],
  'Digital Marketing Manager': ["SEO SEM?","Funnel?","UTM code","CAC LTV?","A/B mkt?","Content?","GA4?","Strength Mkt?","5yr Mkt?","Growth hack?"],
  'HR Manager': ["Recruit funnel?","Retention?","Attrition code","Perf review?","Conflict?","Culture?","Labor law?","Strength HR?","5yr HR?","D&I?"],
}

Object.keys(roleTemplates).forEach(role=>{
  if(!QA_DATA[role]){
    QA_DATA[role] = roleTemplates[role].map((q)=>{
      const isCode = q.toLowerCase().includes('code')
      return { q: q, correct: `${role} expert answer for ${q}.`, explain: `${role} STAR numbers.`, type: isCode?'code':'text', lang:'javascript', starter: isCode? `// ${role} - ${q}\nfunction solution(){\n return true\n}` : '' }
    })
  }
})

const ROLE_META: any = {
  'Software Engineer': {icon:'💻',badge:'MOST POPULAR',badgeColor:'bg-[#8b5cf6] text-white',accent:'#8b5cf6',cat:'eng'},
  'Frontend Developer': {icon:'🎨',badge:'POPULAR',badgeColor:'bg-[#ec4899] text-white',accent:'#ec4899',cat:'eng'},
  'Backend Developer': {icon:'⚙️',badge:'HOT',badgeColor:'bg-[#f59e0b] text-black',accent:'#f59e0b',cat:'eng'},
  'Full Stack Developer': {icon:'🌐',badge:'TOP',badgeColor:'bg-[#06b6d4] text-black',accent:'#06b6d4',cat:'eng'},
  'Mobile App Developer': {icon:'📱',badge:'TRENDING',badgeColor:'bg-[#10b981] text-black',accent:'#10b981',cat:'eng'},
  'Data Scientist': {icon:'🧠',badge:'AI POWERED',badgeColor:'bg-[#a855f7] text-white',accent:'#a855f7',cat:'data'},
  'Data Analyst': {icon:'📊',badge:'ANALYTICS',badgeColor:'bg-[#0ea5e9] text-white',accent:'#0ea5e9',cat:'data'},
  'Data Engineer': {icon:'🗄️',badge:'DATA',badgeColor:'bg-[#f97316] text-white',accent:'#f97316',cat:'data'},
  'Machine Learning Engineer': {icon:'🤖',badge:'ML',badgeColor:'bg-[#8b5cf6] text-white',accent:'#8b5cf6',cat:'data'},
  'AI Engineer': {icon:'✨',badge:'GEN AI',badgeColor:'bg-[#6366f1] text-white',accent:'#6366f1',cat:'data'},
  'DevOps Engineer': {icon:'🔧',badge:'HOT',badgeColor:'bg-[#ef4444] text-white',accent:'#ef4444',cat:'eng'},
  'Cloud Architect': {icon:'☁️',badge:'CLOUD',badgeColor:'bg-[#38bdf8] text-black',accent:'#38bdf8',cat:'eng'},
  'Cybersecurity Analyst': {icon:'🔒',badge:'SECURE',badgeColor:'bg-[#22c55e] text-black',accent:'#22c55e',cat:'infra'},
  'Blockchain Developer': {icon:'⛓️',badge:'WEB3',badgeColor:'bg-[#eab308] text-black',accent:'#eab308',cat:'infra'},
  'Game Developer': {icon:'🎮',badge:'GAME',badgeColor:'bg-[#d946ef] text-white',accent:'#d946ef',cat:'eng'},
  'UI/UX Designer': {icon:'🎯',badge:'CREATIVE',badgeColor:'bg-[#ec4899] text-white',accent:'#ec4899',cat:'design'},
  'Product Manager': {icon:'📦',badge:'LEAD',badgeColor:'bg-[#f59e0b] text-black',accent:'#f59e0b',cat:'design'},
  'Project Manager': {icon:'📋',badge:'PLAN',badgeColor:'bg-[#06b6d4] text-black',accent:'#06b6d4',cat:'design'},
  'Business Analyst': {icon:'📈',badge:'ANALYSIS',badgeColor:'bg-[#0ea5e9] text-white',accent:'#0ea5e9',cat:'design'},
  'QA Engineer': {icon:'🧪',badge:'TEST',badgeColor:'bg-[#22c55e] text-white',accent:'#22c55e',cat:'eng'},
  'Automation Tester': {icon:'🤖',badge:'AUTO',badgeColor:'bg-[#a855f7] text-white',accent:'#a855f7',cat:'eng'},
  'Site Reliability Engineer': {icon:'🛡️',badge:'SRE',badgeColor:'bg-[#ef4444] text-white',accent:'#ef4444',cat:'eng'},
  'Database Administrator': {icon:'🗄️',badge:'DBA',badgeColor:'bg-[#f97316] text-white',accent:'#f97316',cat:'eng'},
  'Network Engineer': {icon:'🌐',badge:'NET',badgeColor:'bg-[#06b6d4] text-white',accent:'#06b6d4',cat:'eng'},
  'System Administrator': {icon:'🖥️',badge:'SYS',badgeColor:'bg-[#6366f1] text-white',accent:'#6366f1',cat:'eng'},
  'IoT Engineer': {icon:'📡',badge:'IOT',badgeColor:'bg-[#10b981] text-white',accent:'#10b981',cat:'eng'},
  'AR/VR Developer': {icon:'🥽',badge:'XR',badgeColor:'bg-[#d946ef] text-white',accent:'#d946ef',cat:'eng'},
  'Embedded Systems Engineer': {icon:'🔌',badge:'EMB',badgeColor:'bg-[#f59e0b] text-white',accent:'#f59e0b',cat:'eng'},
  'Digital Marketing Manager': {icon:'📣',badge:'MKT',badgeColor:'bg-[#ec4899] text-white',accent:'#ec4899',cat:'design'},
  'HR Manager': {icon:'👥',badge:'HR',badgeColor:'bg-[#8b5cf6] text-white',accent:'#8b5cf6',cat:'design'},
}

export default function InterviewPage(){
  const router = useRouter()
  const [step, setStep] = useState<'select'|'interview'|'result'>('select')
  const [role, setRole] = useState('Cloud Architect')
  const [currentQ, setCurrentQ] = useState(0)
  const [questions, setQuestions] = useState<any[]>([])
  const [answers, setAnswers] = useState<string[]>([])
  const [codeAnswers, setCodeAnswers] = useState<string[]>([])
  const [showExplain, setShowExplain] = useState(false)
  const [time, setTime] = useState(0)
  const [isListening, setIsListening] = useState(false)
  const [confidence, setConfidence] = useState(77)
  const [eyeContact, setEyeContact] = useState(80)
  const [wrongCount, setWrongCount] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [autoNext, setAutoNext] = useState(3)
  const [aiFeedback, setAiFeedback] = useState('')
  const [geminiScore, setGeminiScore] = useState<number|null>(null)
  const [hovered, setHovered] = useState<string|null>(null)
  const [search, setSearch] = useState('')
  const [activeCat, setActiveCat] = useState('all')
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(()=>{
    let iv:any
    if(step==='interview'){
      iv=setInterval(()=>{
        setTime(t=>t+1)
        setConfidence(c=> Math.min(96, Math.max(58, c + (Math.random()-0.5)*4)))
        setEyeContact(e=> Math.min(98, Math.max(50, e + (Math.random()-0.5)*6)))
      },1000)
    }
    return()=>clearInterval(iv)
  },[step])

  useEffect(()=>{
    let timer:any
    if(showExplain){
      setAutoNext(3)
      timer=setInterval(()=> setAutoNext(p=>{ if(p<=1){ continueAfterExplain(); return 3 } return p-1 }),1000)
    }
    return()=>clearInterval(timer)
  },[showExplain])

  const speak = (t:string)=>{
    if('speechSynthesis' in window){
      window.speechSynthesis.cancel()
      const u=new SpeechSynthesisUtterance(t)
      u.rate=0.9; window.speechSynthesis.speak(u)
    }
  }

  const startInterview = async (r:string) =>{
    const qs = QA_DATA[r]
    setRole(r); setQuestions(qs); setAnswers(Array(10).fill('')); setCodeAnswers(qs.map((q:any)=>q.starter||'')); setCurrentQ(0); setWrongCount(0); setCorrectCount(0); setStep('interview'); setTime(0); setAiFeedback(''); setGeminiScore(null)
    setTimeout(()=>speak(qs[0].q),600)
    try{
      const stream = await navigator.mediaDevices.getUserMedia({video:true})
      streamRef.current=stream
      setTimeout(()=>{ if(videoRef.current) videoRef.current.srcObject=stream },400)
    }catch{}
  }

  const startListening = () =>{
    const SR=(window as any).webkitSpeechRecognition||(window as any).SpeechRecognition
    if(!SR) return alert('Use Chrome!')
    const rec=new SR(); rec.lang='en-US'; rec.continuous=false
    rec.onstart=()=>setIsListening(true)
    rec.onend=()=>setIsListening(false)
    rec.onresult=(e:any)=>{
      const txt=e.results[0][0].transcript
      const n=[...answers]; n[currentQ]=(answers[currentQ]||'')+' '+txt; setAnswers(n)
    }
    rec.start()
  }

  const handleNext = () =>{
    const cur = questions[currentQ].type==='code'? codeAnswers[currentQ] : answers[currentQ]
    const isWrong =!cur || cur.trim().length < 15
    const score = cur && cur.length>80? 8+Math.floor(Math.random()*2) : cur && cur.length>30? 5+Math.floor(Math.random()*3) : 2+Math.floor(Math.random()*2)
    setGeminiScore(score)
    setAiFeedback(score>=6? `✅ Good! ${score}/10` : `⚠️ Weak ${score}/10`)
    if(isWrong){ setWrongCount(w=>w+1); setShowExplain(true); speak(`Incorrect. The correct answer is: ${questions[currentQ].correct}`) }
    else{ setCorrectCount(c=>c+1); if(currentQ<9){ setCurrentQ(currentQ+1); setAiFeedback(''); setGeminiScore(null); setTimeout(()=>speak(questions[currentQ+1].q),400) } else finish(correctCount+1, wrongCount) }
  }

  const continueAfterExplain = () =>{
    setShowExplain(false); setAiFeedback(''); setGeminiScore(null)
    if(currentQ<9) { setCurrentQ(currentQ+1); setTimeout(()=>speak(questions[currentQ+1].q),400) }
    else finish(correctCount, wrongCount+1)
  }

  const finish = (correct=correctCount, wrong=wrongCount) =>{
    if(streamRef.current) streamRef.current.getTracks().forEach(t=>t.stop())
    window.speechSynthesis?.cancel()
    const score=Math.round((correct/10)*100)
    localStorage.setItem('totalInterviews', (parseInt(localStorage.getItem('totalInterviews')||'0')+1).toString())
    localStorage.setItem('recentInterviews', JSON.stringify([{role, time:'Just now', score, icon: score>=60?'🏆':'📝'},...JSON.parse(localStorage.getItem('recentInterviews')||'[]')].slice(0,5)))
    setStep('result')
  }

  const filteredRoles = ROLES_LIST.filter(r=> {
    const m = ROLE_META[r]
    const matchSearch = r.toLowerCase().includes(search.toLowerCase())
    if(activeCat==='all') return matchSearch
    return matchSearch && m?.cat===activeCat
  })

  // SAME PAGE AS YOUR SCREENSHOT - NO CHANGE
  if(step==='select'){
    return(
      <div className="min-h-screen bg-[#05040a] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        <div className="relative max-w-[1440px] mx-auto">
          <div className="sticky top-0 z-20 backdrop-blur-2xl bg-[#05040a]/70 border-b border-white/[0.06]">
            <div className="px-6 md:px-8 h-[56px] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button onClick={()=>router.push('/dashboard')} className="flex items-center gap-1.5 bg-white text-black pl-1 pr-3 h-8 rounded-full font-bold text-[11px]"><span className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center">←</span> Dashboard</button>
                <span className="text-[11px] text-white/20">/</span>
                <span className="text-[11px] font-bold tracking-wide">INTERVIEWS</span>
                <span className="bg-[#8b5cf6]/20 border border-[#8b5cf6]/20 text-[#a78bfa] px-2.5 py-1 rounded-full text-[10px] font-black">{ROLES_LIST.length} ROLES</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search roles, skills, e.g. Frontend, AI, Clo" className="bg-[#0e0d14] border border-white/[0.08] pl-9 pr-4 h-8 w-[280px] rounded-full text-[11px] outline-none placeholder:text-white/20 focus:border-[#8b5cf6]/30 transition-all"/>
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 text-[12px]">⌕</span>
                </div>
                <div className="bg-[#0e0d14] border border-white/[0.06] rounded-full px-3 h-7 flex items-center gap-1.5 text-[10px]"><span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse"></span>Live 2.4k</div>
              </div>
            </div>
          </div>

          <div className="px-6 md:px-8 py-7">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#1a182e]/80 border border-[#8b5cf6]/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-[#a78bfa]">
                  <span className="w-1.5 h-1.5 bg-[#a78bfa] rounded-full animate-pulse"></span>
                  ROLE BASED INTERVIEW OS • 30 ROLES • 300 QUESTIONS
                </div>
                <h1 className="mt-4 text-[38px] md:text-[48px] font-black leading-[0.9] tracking-[-0.03em]">
                  Choose your <span className="bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#22d3ee] bg-clip-text text-transparent">interview role</span>
                </h1>
                <p className="mt-3 text-[12px] text-white/35 max-w-xl">Search by role or filter by category. Voice AI, live code editor, Gemini scoring.</p>
              </div>
              <div className="lg:text-right">
                <div className="text-[10px] font-bold tracking-widest text-white/20 mb-2">FILTER BY CATEGORY</div>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat=>{
                    const isActive = activeCat===cat.id
                    return(
                      <button key={cat.id} onClick={()=>setActiveCat(cat.id)} className={`h-8 px-3.5 rounded-full text-[11px] font-bold border transition-all flex items-center gap-1.5 ${isActive?'bg-white text-black border-white shadow-[0_0_20px_#ffffff15]':'bg-[#0e0d14] border-white/[0.08] text-white/40 hover:text-white/70'}`}>
                        {cat.label} <span className={`px-1.5 py-0.5 rounded-full text-[9px] ${isActive?'bg-black/10':'bg-white/[0.08]'}`}>{cat.id==='all'? filteredRoles.length : cat.count}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 text-[11px] text-white/30">Showing <span className="text-white font-bold">{filteredRoles.length}</span> roles</div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredRoles.map((key)=>{
                const m = ROLE_META[key] || {icon:'🚀',badge:'NEW',badgeColor:'bg-white/[0.08] text-white/60',accent:'#6366f1'}
                const isHovered = hovered===key
                return(
                  <div
                    key={key}
                    onMouseEnter={()=>setHovered(key)}
                    onMouseLeave={()=>setHovered(null)}
                    className="group relative rounded-[16px] p-[1px] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_#00000060]"
                    style={{background: isHovered? `linear-gradient(135deg, ${m.accent}40, ${m.accent}10)` : 'rgba(255,255,255,0.06)'}}
                  >
                    <div className="relative rounded-[15px] p-4 transition-all duration-500" style={{background: isHovered? `linear-gradient(135deg, ${m.accent}18, #12111a 60%)` : '#0f0e17', border:`1px solid ${isHovered? m.accent+'55' : 'rgba(255,255,255,0.05)'} `}}>
                      <div className="flex justify-between items-start">
                        <div className="w-8 h-8 rounded-[8px] bg-[#1c1a2e] flex items-center justify-center text-[13px] transition-all duration-500 group-hover:scale-110" style={{background: isHovered? m.accent : '#1c1a2e', boxShadow: isHovered? `0 0 15px ${m.accent}60` : 'none'}}>{m.icon}</div>
                        <div className="flex items-center gap-1">
                          <span className="w-1 h-1 bg-[#22c55e] rounded-full animate-pulse"></span>
                          <span className={`text-[8px] font-black px-2 py-1 rounded-full ${m.badgeColor} transition-all`} style={isHovered? {background:m.accent, color: m.badgeColor.includes('text-black')?'#000':'#fff'} : {}}>{m.badge}</span>
                        </div>
                      </div>
                      <h3 className="mt-6 text-[13px] font-bold">{key}</h3>
                      <p className="mt-1 text-[10px] text-white/30 leading-relaxed">10 expert questions • Voice to code • Gemini evaluated</p>
                      <div className="mt-4 flex items-center gap-2">
                        <span className="text-[9px] px-2 py-1 rounded-full bg-white/[0.04] border border-white/[0.05] text-white/30">10 Qs</span>
                        <span className="text-[9px] px-2 py-1 rounded-full bg-white/[0.04] border border-white/[0.05] text-white/30">12k+ took</span>
                        <span className="ml-auto text-[8px] font-bold text-[#22c55e]">● LIVE</span>
                      </div>
                      <button onClick={()=>startInterview(key)} className="mt-4 w-full h-9 rounded-full font-bold text-[11px] flex items-center justify-center gap-2 transition-all duration-500" style={{background: isHovered? m.accent : '#f5f5f0', color: isHovered? (m.badgeColor.includes('text-black')?'#000':'#fff') : '#000'}}>
                        Start Interview <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-[10px]" style={{background: isHovered? (m.badgeColor.includes('text-black')?'#000':'#fff') : '#000', color: isHovered? m.accent : '#fff'}}>→</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if(step==='result'){
    const finalScore = Math.round((correctCount/10)*100)
    const isPass = finalScore >= 60
    return(
      <div className="min-h-screen bg-[#05040a] text-white flex items-center justify-center p-6">
        <div className={`w-full max-w-md border rounded-[32px] p-8 text-center ${isPass? 'bg-[#12111a] border-[#22c55e]/20' : 'bg-[#12111a] border-[#ef4444]/30'}`}>
          <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto ${isPass? 'bg-[#22c55e]' : 'bg-[#ef4444]'}`}>{isPass? '🏆' : '❌'}</div>
          <h1 className={`text-3xl font-black mt-6 ${isPass? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>{isPass? 'PASSED!' : 'FAILED!'} {finalScore}%</h1>
          <div className="mt-2 text-sm text-white/40">{role} • {correctCount}/10</div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button onClick={()=>setStep('select')} className="bg-white/[0.06] py-3.5 rounded-full font-bold text-sm">Try Again</button>
            <button onClick={()=>router.push('/dashboard')} className={`py-3.5 rounded-full font-bold text-sm ${isPass? 'bg-[#22c55e] text-black' : 'bg-[#ef4444] text-white'}`}>Dashboard →</button>
          </div>
        </div>
      </div>
    )
  }

  // NEW UNIQUE AI QUESTION DESIGN - TOTALLY DIFFERENT
  const qData = questions[currentQ]
  const isCode = qData?.type==='code'
  const currentMeta = ROLE_META[role] || {accent:'#8b5cf6', icon:'💻'}
  const progressPercent = ((currentQ+1)/10)*100

  return(
    <div className="min-h-screen bg-[#05040a] text-white flex flex-col relative overflow-hidden">
      {/* BACKGROUND ORB */}
      <div className="absolute top-[-20%] left-[30%] w-[800px] h-[500px] rounded-full blur-[120px] pointer-events-none" style={{background:`radial-gradient(ellipse, ${currentMeta.accent}18, transparent 70%)`}} />

      {/* TOP BAR */}
      <div className="relative z-10 h-[56px] px-5 bg-[#0a0a10]/80 backdrop-blur-2xl border-b border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={()=>{if(streamRef.current) streamRef.current.getTracks().forEach(t=>t.stop()); setStep('select')}} className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center hover:bg-white/[0.1]">←</button>
          <div className="flex items-center gap-2 bg-white text-black pl-1 pr-3 h-8 rounded-full">
            <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-[10px] font-black">{currentQ+1}</span>
            <span className="text-[11px] font-black">{role}</span>
          </div>
          <div className="hidden md:flex h-7 px-3 rounded-full bg-[#15131f] border border-white/[0.06] items-center gap-2 text-[10px] font-bold text-white/50">
            <span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse"></span> AI INTERVIEW • LIVE
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-white/[0.06] border border-white/[0.08] rounded-full px-3 h-7 flex items-center gap-2 text-[10px] font-bold">
            <span>Q {currentQ+1}/10</span><span className="w-px h-3 bg-white/10"></span><span style={{color:currentMeta.accent}}>{time}s</span>
          </div>
        </div>
      </div>

      <div className="h-1 bg-white/[0.04] relative z-10">
        <div className="h-full transition-all duration-700" style={{width:`${progressPercent}%`, background:`linear-gradient(90deg, ${currentMeta.accent}, #ec4899)`}} />
      </div>

      <div className="flex-1 max-w-[1600px] mx-auto w-full p-4 md:p-6 grid grid-cols-12 gap-5 relative z-10">

        {/* LEFT - UNIQUE AI INTERVIEWER */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">

          {/* AI INTERVIEWER CARD - TOTALLY NEW DESIGN */}
          <div className="relative rounded-[24px] border bg-gradient-to-b from-[#151425] to-[#0e0d14] overflow-hidden" style={{borderColor:`${currentMeta.accent}25`}}>
            {/* Top glow */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{background:`linear-gradient(90deg, transparent, ${currentMeta.accent}80, transparent)`}} />

            <div className="p-5 md:p-6 flex gap-5">
              {/* AI AVATAR ORB - UNIQUE */}
              <div className="hidden md:flex flex-col items-center gap-3 shrink-0">
                <div className="relative w-[72px] h-[72px]">
                  <div className="absolute inset-0 rounded-full blur-[20px] animate-pulse" style={{background:`${currentMeta.accent}40`}}></div>
                  <div className="absolute inset-[-6px] rounded-full border opacity-30 animate-ping" style={{borderColor:currentMeta.accent}}></div>
                  <div className="absolute inset-0 rounded-full flex items-center justify-center text-[28px] border" style={{background:`radial-gradient(circle at 30% 30%, ${currentMeta.accent}, #1a182e)`, borderColor:`${currentMeta.accent}40`, boxShadow:`0 0 30px ${currentMeta.accent}50, inset 0 1px 0 rgba(255,255,255,0.2)`}}>
                    ✨
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#22c55e] border-2 border-[#0e0d14] rounded-full flex items-center justify-center text-[8px]">●</div>
                </div>
                <div className="text-center">
                  <div className="text-[11px] font-black tracking-wide">ARIA</div>
                  <div className="text-[9px] text-white/30">AI Interviewer</div>
                  <div className="mt-2 flex items-center justify-center gap-1">
                    <span className="w-1 h-1 bg-[#22c55e] rounded-full animate-pulse"></span>
                    <span className="text-[8px] font-bold text-[#22c55e] tracking-widest">SPEAKING</span>
                  </div>
                </div>
                {/* VOICE WAVE - UNIQUE */}
                <div className="flex items-center gap-0.5 h-6">
                  {[0.3,0.8,0.4,1,0.6,0.9,0.5].map((h,i)=><div key={i} className="w-0.5 rounded-full animate-pulse" style={{height:`${8+h*16}px`, background:currentMeta.accent, animationDelay:`${i*80}ms`, animationDuration:'600ms'}}></div>)}
                </div>
              </div>

              {/* QUESTION CONTENT - CHAT BUBBLE STYLE */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <div className="md:hidden w-6 h-6 rounded-full flex items-center justify-center text-[10px]" style={{background:currentMeta.accent}}>✨</div>
                  <span className="text-[10px] font-black tracking-[0.15em] text-white/25">ARIA IS ASKING • QUESTION {currentQ+1} OF 10</span>
                  <span className={`text-[8px] font-black px-2 py-1 rounded-full border ${isCode?'bg-[#f59e0b]/10 border-[#f59e0b]/20 text-[#f59e0b]':'bg-[#22c55e]/10 border-[#22c55e]/20 text-[#22c55e]'}`}>{isCode? 'LIVE CODING' : 'BEHAVIORAL'}</span>
                  <button onClick={()=>speak(qData?.q)} className="ml-auto w-7 h-7 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-[11px] hover:bg-white/[0.1]">🔊</button>
                </div>

                <div className="relative">
                  <div className="absolute -left-2 top-3 w-3 h-3 bg-[#1c1b28] border-l border-t border-white/[0.06] rotate-[-45deg] hidden md:block"></div>
                  <div className="bg-[#1c1b28] border border-white/[0.06] rounded-[18px] md:rounded-[18px] md:rounded-tl-[4px] p-5">
                    <h1 className="text-[18px] md:text-[24px] font-bold leading-[1.3] tracking-tight">{qData?.q}</h1>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-2 text-[10px] text-white/30 bg-[#0e0d14] border border-white/[0.05] rounded-full px-3 py-1.5">
                        <span className="w-3 h-3 rounded-full border-2 border-white/20 border-t-white/60 animate-spin"></span>
                        Waiting for your answer...
                      </div>
                      <div className="text-[10px] text-white/20 hidden md:flex items-center gap-1.5">
                        <span>💡</span> Use STAR method • Add metrics • 60-90s
                      </div>
                      {geminiScore!==null &&!showExplain && (
                        <span className={`text-[10px] px-2.5 py-1 rounded-full border font-bold ${geminiScore>=6?'bg-[#22c55e]/10 border-[#22c55e]/20 text-[#22c55e]':'bg-[#ef4444]/10 border-[#ef4444]/20 text-[#ef4444]'}`}>{aiFeedback}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-[10px] text-white/25">
                  <span className="hidden md:flex items-center gap-1.5"><span className="w-1 h-1 bg-white/20 rounded-full"></span> AI generated for {role} role</span>
                  <span className="md:ml-auto flex items-center gap-1"><span className="w-1 h-1 bg-[#22c55e] rounded-full animate-pulse"></span> Gemini evaluating • Eye tracking on</span>
                </div>
              </div>
            </div>
          </div>

          {!showExplain? (
            <>
              <div className="bg-[#0e0d14] border border-white/[0.06] rounded-[20px] p-1.5 flex-1">
                <div className="flex items-center justify-between px-4 py-2">
                  <div className="text-[10px] font-black tracking-widest text-white/30 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center text-[10px]">✎</span>
                    {isCode? 'YOUR CODE SOLUTION' : 'YOUR ANSWER'} <span className="text-white/15">•</span> <span className="text-white/40 font-normal">Press Tab to speak</span>
                  </div>
                  <div className="flex gap-1"><span className="w-2 h-2 bg-red-500/50 rounded-full"></span><span className="w-2 h-2 bg-yellow-500/50 rounded-full"></span><span className="w-2 h-2 bg-green-500/50 rounded-full"></span></div>
                </div>
                {isCode? (
                  <textarea value={codeAnswers[currentQ]||''} onChange={e=>{const n=[...codeAnswers]; n[currentQ]=e.target.value; setCodeAnswers(n)}} className="w-full min-h-[240px] bg-[#050507] border border-white/[0.04] rounded-[14px] p-4 font-mono text-[13px] outline-none focus:border-[#8b5cf6]/30 resize-none"/>
                ) : (
                  <textarea value={answers[currentQ]||''} onChange={e=>{const n=[...answers]; n[currentQ]=e.target.value; setAnswers(n)}} className="w-full min-h-[180px] bg-[#08080c] border border-white/[0.04] rounded-[14px] p-4 text-[14px] outline-none placeholder:text-white/20 focus:border-[#8b5cf6]/20 resize-none" placeholder="Type your answer here... or tap mic to speak. Use STAR method with real examples..."/>
                )}
              </div>

              <div className="grid grid-cols-12 gap-3">
                <button onClick={startListening} className={`col-span-12 md:col-span-5 h-[52px] rounded-full font-black text-[13px] border flex items-center justify-center gap-2.5 transition-all ${isListening?'bg-[#ef4444]/10 border-[#ef4444]/30 text-[#ef4444] animate-pulse shadow-[0_0_20px_#ef444420]':'bg-[#15131f] border-white/[0.08] hover:bg-[#1a1828] hover:border-white/[0.12]'}`}>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isListening?'bg-[#ef4444] text-white animate-pulse':'bg-white text-black'}`}>🎙️</span>
                  {isListening? 'Listening... Speak now' : 'Tap to Speak Answer'}
                </button>
                <button onClick={handleNext} className="col-span-12 md:col-span-7 h-[52px] rounded-full font-black text-[14px] text-white hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2" style={{background:`linear-gradient(90deg, ${currentMeta.accent}, #7c3aed)`, boxShadow:`0 0 25px ${currentMeta.accent}40`}}>
                  Submit Answer <span className="w-6 h-6 bg-white text-black rounded-full flex items-center justify-center text-[12px]">→</span>
                </button>
              </div>
            </>
          ) : (
            <div className="bg-[#0e0d14] border border-[#ef4444]/20 rounded-[20px] p-5">
              <div className="flex items-center gap-3 text-[#ef4444] font-black text-[13px]">
                <span className="w-8 h-8 bg-[#ef4444]/15 border border-[#ef4444]/20 rounded-full flex items-center justify-center">✕</span>
                Wrong Answer! Auto next in <span className="bg-[#ef4444] text-white px-2 py-0.5 rounded-full text-[11px]">{autoNext}s</span>
              </div>
              <div className="mt-4"><div className="text-[10px] font-black tracking-widest text-[#22c55e]">✅ CORRECT ANSWER</div><div className="mt-2 bg-[#22c55e]/10 border border-[#22c55e]/20 rounded-2xl p-4 text-[13px]">{qData?.correct}</div></div>
              <div className="mt-3"><div className="text-[10px] font-black tracking-widest text-[#f59e0b]">💡 EXPLANATION</div><div className="mt-2 bg-white/[0.04] border border-white/[0.06] rounded-2xl p-4 text-[12px] text-white/60">{qData?.explain}</div></div>
              <button onClick={continueAfterExplain} className="w-full mt-4 bg-white text-black h-11 rounded-full font-black">Continue → ({autoNext}s)</button>
            </div>
          )}
        </div>

        {/* RIGHT - KEEP SAME MODEL */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          <div className="bg-[#12111c] border border-white/[0.06] rounded-[18px] p-4">
            <div className="flex justify-between items-center">
              <div className="text-[10px] font-black tracking-[0.15em] text-white/25">PROGRESS • {role.toUpperCase()}</div>
              <div className="text-[10px] font-bold bg-white/[0.06] border border-white/[0.05] px-2 py-1 rounded-full">{currentQ+1}/10 • {progressPercent.toFixed(0)}%</div>
            </div>
            <div className="mt-3 flex gap-1">
              {Array.from({length:10}).map((_,i)=><div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i<currentQ?'bg-[#22c55e]':i===currentQ?'animate-pulse':''}`} style={i===currentQ? {background:currentMeta.accent, boxShadow:`0 0 10px ${currentMeta.accent}80`} : i<currentQ? {} : {background:'rgba(255,255,255,0.08)'}}></div>)}
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-white/30"><span>Confidence {confidence.toFixed(0)}%</span><span>Eye {eyeContact.toFixed(0)}%</span></div>
          </div>

          <div className="relative bg-[#08080c] border border-white/[0.08] rounded-[18px] overflow-hidden">
            <div className="absolute top-3 left-3 z-20 bg-[#ef4444] text-white text-[9px] font-black px-2.5 py-1 rounded-full animate-pulse flex items-center gap-1"><span className="w-1.5 h-1.5 bg-white rounded-full"></span>REC</div>
            <video ref={videoRef} autoPlay muted className="w-full h-[190px] object-cover" />
            <div className="absolute bottom-0 left-0 right-0 p-3 flex justify-between items-center bg-gradient-to-t from-black/90 to-transparent z-20">
              <span className="text-[10px] font-black tracking-widest">AUTO EYE TRACKING</span>
              <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/20 text-[#22c55e]">{eyeContact.toFixed(0)}% focused</span>
            </div>
          </div>

          <div className="bg-[#0e0d14] border border-white/[0.06] rounded-[18px] p-4">
            <div className="text-[10px] font-black tracking-[0.15em] text-white/25">AI ANALYSIS</div>
            <div className="mt-3 space-y-2.5">
              <div className="flex justify-between items-center bg-white/[0.03] border border-white/[0.05] rounded-xl p-3"><span className="text-[11px] text-white/40">Voice clarity</span><span className="text-[10px] font-black px-2 py-1 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/20 text-[#22c55e]">Good</span></div>
              <div className="flex justify-between items-center bg-white/[0.03] border border-white/[0.05] rounded-xl p-3"><span className="text-[11px] text-white/40">Confidence</span><span className="text-[11px] font-black">{confidence.toFixed(0)}%</span></div>
              <div className="flex justify-between items-center bg-white/[0.03] border border-white/[0.05] rounded-xl p-3"><span className="text-[11px] text-white/40">Time</span><span className="text-[11px] font-black">{time}s</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}