import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

// ─────────────────────────────────────────────────────────────────────────────
// STATIC DATA
// ─────────────────────────────────────────────────────────────────────────────

const CHARACTERS = [
  { id: 'school',   label: 'School Student',   emoji: '🎒', income: 2500,  needs: 1100, color: '#3b82f6', bg: 'from-blue-100 to-blue-50',   diff: 'Easy',   desc: 'Pocket money & small gigs. Tight budget!' },
  { id: 'college',  label: 'College Student',   emoji: '📚', income: 8000,  needs: 4200, color: '#8b5cf6', bg: 'from-purple-100 to-purple-50', diff: 'Medium', desc: 'Stipend + part-time. Manage wisely!' },
  { id: 'employee', label: 'Young Employee',    emoji: '💼', income: 25000, needs: 13000,color: '#10b981', bg: 'from-green-100 to-green-50',   diff: 'Hard',   desc: 'First salary! Big responsibilities.' },
]

const EVENTS = [
  { id: 1,  emoji: '📱', title: 'Phone Screen Cracked!',    desc: 'You dropped your phone. Screen is shattered!',
    choices: [
      { text: '🔧 Repair it',          bal: -800,   hap: -5,  health:  3, note: 'Smart! Fixed properly.' },
      { text: '📱 Buy cheap phone',     bal: -1500,  hap:  5,  health: -5, note: 'Costly but worked.' },
      { text: '😬 Use it cracked',      bal:  0,     hap: -15, health: -8, note: 'Saved cash but painful!' },
    ]},
  { id: 2,  emoji: '🎬', title: 'Movie Night with Friends!', desc: 'Friends want movie + dinner. Join them?',
    choices: [
      { text: '🍿 Go & enjoy fully',    bal: -700,   hap: 20,  health: -5, note: 'Great fun, spent a lot!' },
      { text: '🎟 Just the movie',      bal: -250,   hap: 10,  health:  2, note: 'Good balance!' },
      { text: '🏠 Skip & stay home',   bal:  0,     hap: -10, health:  5, note: 'Saved ₹700 but missed out.' },
    ]},
  { id: 3,  emoji: '🤒', title: 'Medical Emergency!',       desc: 'Feeling unwell. Need to see a doctor.',
    choices: [
      { text: '🏥 Visit doctor now',    bal: -1200,  hap: -5,  health: 10, note: 'Health first! Correct!' },
      { text: '💊 Pharmacy only',       bal: -400,   hap: -10, health: -5, note: 'Saved some but risky.' },
      { text: '🛏 Rest & ignore',       bal:  0,     hap: -20, health:-15, note: 'Dangerous decision!' },
    ]},
  { id: 4,  emoji: '🛍', title: 'Festival Mega Sale!',      desc: 'Huge discounts everywhere online!',
    choices: [
      { text: '📋 Buy wish-list only',  bal: -600,   hap: 15,  health:  3, note: 'Disciplined shopping!' },
      { text: '🛒 Shopping spree!',     bal: -2500,  hap: 25,  health:-12, note: 'Fun but expensive!' },
      { text: '💪 Skip the sale',       bal:  0,     hap: -5,  health:  8, note: 'Champion saver!' },
    ]},
  { id: 5,  emoji: '🎓', title: 'Scholarship Bonus!',       desc: 'Surprise reward for your performance!',
    choices: [
      { text: '🏦 Save all of it',      bal: 2500,   hap: 10,  health: 12, note: 'Brilliant! Emergency fund grows!', isSaving: true },
      { text: '📈 Invest half',         bal: 1500,   hap: 10,  health:  8, note: 'Balanced approach!', isSaving: true },
      { text: '🎉 Celebrate big!',      bal:  800,   hap: 30,  health: -5, note: 'Some fun is okay!' },
    ]},
  { id: 6,  emoji: '🚲', title: 'Bike Broke Down!',         desc: 'Your bicycle needs urgent repair.',
    choices: [
      { text: '🔧 Repair immediately',  bal: -900,   hap: -5,  health:  5, note: 'Stay mobile!' },
      { text: '🚶 Walk instead',        bal:  0,     hap: -15, health: -5, note: 'Saved ₹900 but tiring.' },
      { text: '🚌 Use public transport',bal: -200,   hap: -5,  health:  2, note: 'Affordable workaround!' },
    ]},
  { id: 7,  emoji: '🎁', title: 'Surprise Gift Money!',     desc: 'A relative gifted you money unexpectedly!',
    choices: [
      { text: '🏦 Add to savings',      bal: 3000,   hap: 15,  health: 12, note: 'Excellent choice!', isSaving: true },
      { text: '📊 Invest wisely',       bal: 2000,   hap: 12,  health:  8, note: 'Smart investor!', isSaving: true },
      { text: '🎂 Treat yourself',      bal:  800,   hap: 25,  health: -3, note: 'Some reward is fine!' },
    ]},
  { id: 8,  emoji: '👛', title: 'Lost Your Wallet!',        desc: 'You lost your wallet with some cash.',
    choices: [
      { text: '🚔 File report & cancel', bal: -500,  hap: -15, health:  3, note: 'Responsible action!' },
      { text: '😤 Accept the loss',     bal: -1200,  hap: -20, health: -8, note: 'Painful lesson!' },
      { text: '🍀 Only lost ₹200',      bal: -200,   hap: -5,  health:  2, note: 'Got lucky this time!' },
    ]},
  { id: 9,  emoji: '✈️', title: 'School Trip Opportunity!', desc: 'Educational trip announced. Want to go?',
    choices: [
      { text: '🌍 Go for it!',          bal: -2500,  hap: 30,  health:  5, note: 'Memories last forever!' },
      { text: '📸 Day trip only',       bal: -800,   hap: 15,  health:  3, note: 'Good balance!' },
      { text: '🏦 Skip & save',         bal:  0,     hap: -10, health:  8, note: 'Disciplined but missed fun.' },
    ]},
  { id: 10, emoji: '⚡', title: 'Electricity Bill Surge!',  desc: 'Bill was double this month!',
    choices: [
      { text: '💡 Pay from savings',    bal: -1500,  hap: -10, health:  5, note: 'Emergency fund to the rescue!' },
      { text: '📋 Pay in installments', bal: -600,   hap: -8,  health:  2, note: 'Smart negotiation!' },
      { text: '💳 Take small loan',     bal:  0,     hap: -15, health:-10, note: 'Risky - now have debt!', addLoan: 1500 },
    ]},
  { id: 11, emoji: '📚', title: 'Online Course Sale!',      desc: 'Skill-building course heavily discounted!',
    choices: [
      { text: '🎯 Invest in skills!',   bal: -800,   hap: 20,  health: 10, note: 'Skills = future income!' },
      { text: '🆓 Find free version',   bal:  0,     hap: 10,  health:  5, note: 'Smart! Free learning!' },
      { text: '⏭ Skip for now',        bal:  0,     hap: -3,  health:  0, note: 'Maybe next time.' },
    ]},
  { id: 12, emoji: '🏠', title: 'Rent Increased!',          desc: 'Landlord raised rent by ₹500 next month!',
    choices: [
      { text: '📊 Accept & adjust',     bal: -500,   hap: -10, health: -3, note: 'Adapt and survive!' },
      { text: '🤝 Negotiate rent',      bal: -200,   hap: -5,  health:  2, note: 'Great negotiation skills!' },
      { text: '🔍 Find cheaper place',  bal:  0,     hap: -15, health:  5, note: 'Long-term saving!' },
    ]},
]

const LOAN_OPTIONS = [
  { id: 'laptop',    emoji: '💻', name: 'Laptop Loan',    amount: 15000, rate: 12, months: 6 },
  { id: 'bike',      emoji: '🚲', name: 'Bicycle Loan',   amount: 8000,  rate: 10, months: 4 },
  { id: 'emergency', emoji: '🚨', name: 'Emergency Loan', amount: 5000,  rate: 18, months: 3 },
  { id: 'course',    emoji: '📖', name: 'Course Loan',    amount: 3000,  rate:  8, months: 3 },
]

const INVEST_OPTIONS = [
  { id: 'fd',      emoji: '🏦', name: 'Fixed Deposit',  risk: 'Low',    returns: [4,5,5,6,4,5],   color: '#10b981', desc: 'Steady & safe returns' },
  { id: 'mutual',  emoji: '📊', name: 'Mutual Fund',    risk: 'Medium', returns: [12,-5,15,8,-3,18],color: '#3b82f6', desc: 'Balanced risk & reward' },
  { id: 'stocks',  emoji: '📈', name: 'Stock Trading',  risk: 'High',   returns: [30,-20,40,-15,25,-30],color:'#f97316',desc:'Big gains OR big losses!' },
  { id: 'paper',   emoji: '📝', name: 'Paper Trading',  risk: 'None',   returns: [10,-8,15,-5,12,20],  color: '#8b5cf6', desc: 'Practice mode – no real risk', isPaper: true },
]

const TIPS = [
  { emoji: '💳', topic: 'PAN Card',           text: 'PAN Card tracks all your financial activity. It\'s required for banking, taxes, and big purchases in India.' },
  { emoji: '📈', topic: 'Credit Score',        text: 'A score above 750 helps you get loans easily at lower interest rates. Pay bills on time!' },
  { emoji: '💸', topic: 'EMI',                 text: 'EMI = Equated Monthly Installment. Missing even one EMI can hurt your credit score significantly.' },
  { emoji: '🏦', topic: 'Savings',             text: 'Saving even ₹100/day builds a strong emergency fund over time. Start small, stay consistent!' },
  { emoji: '📊', topic: 'Investing',           text: 'Money in savings earns interest. Money invested in stocks or mutual funds can grow much faster!' },
  { emoji: '🎯', topic: '50/30/20 Rule',       text: '50% for Needs, 30% for Wants, 20% for Savings. This simple rule can change your financial life!' },
  { emoji: '📉', topic: 'Demand & Supply',     text: 'When many people want something (high demand) but it\'s rare (low supply), prices go up!' },
  { emoji: '💰', topic: 'Money vs Currency',   text: 'Currency is physical – notes and coins. Money also includes digital payments, gold, and assets.' },
  { emoji: '🏛', topic: 'Loans',               text: 'Loans help in emergencies, but every rupee borrowed must be returned WITH interest. Borrow wisely!' },
  { emoji: '🧠', topic: 'Financial Discipline',text: 'The habit of saving before spending – not after – is the #1 secret of financially successful people.' },
  { emoji: '🔄', topic: 'Compound Interest',  text: 'Interest on interest! ₹1000 at 10%/year becomes ₹2594 in 10 years without adding a single rupee.' },
  { emoji: '🛡', topic: 'Emergency Fund',      text: 'Always keep 3–6 months of expenses saved. This is your financial safety net for life\'s surprises.' },
]

const BADGES = [
  { id: 'saver',    emoji: '🏆', name: 'Smart Saver',      desc: 'Saved 20%+ every month',        check: (g) => (g.savingMonths || 0) >= 6 },
  { id: 'budget',   emoji: '🎯', name: 'Budget Master',    desc: 'Followed 50/30/20 consistently', check: (g) => (g.budgetMonths || 0) >= 6 },
  { id: 'debtfree', emoji: '🦸', name: 'Debt Free Hero',   desc: 'Finished with no active loan',   check: (g) => !g.loan },
  { id: 'investor', emoji: '📈', name: 'Risk Taker',       desc: 'Tried investing at least once',  check: (g) => (g.hasInvested || false) },
  { id: 'happy',    emoji: '😄', name: 'Happy Spender',    desc: 'Happiness stayed above 60%',     check: (g) => g.happiness >= 60 },
  { id: 'survivor', emoji: '🎉', name: '12-Month Survivor',desc: 'Completed all 12 months!',       check: (g) => g.month > 12 },
]

// ─────────────────────────────────────────────────────────────────────────────
// HELPER UTILS
// ─────────────────────────────────────────────────────────────────────────────
const fmt  = (n) => '₹' + Math.abs(Math.round(n)).toLocaleString('en-IN')
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const pick  = (arr) => arr[Math.floor(Math.random() * arr.length)]

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }
const fadeIn = { hidden: { opacity: 0 },         show: { opacity: 1 } }

// ─────────────────────────────────────────────────────────────────────────────
// SMALL REUSABLE UI BITS
// ─────────────────────────────────────────────────────────────────────────────

function Btn({ children, onClick, color = 'blue', sm, disabled, className = '' }) {
  const palette = {
    blue:   'bg-blue-500 hover:bg-blue-600 text-white',
    green:  'bg-emerald-500 hover:bg-emerald-600 text-white',
    orange: 'bg-orange-500 hover:bg-orange-600 text-white',
    purple: 'bg-purple-500 hover:bg-purple-600 text-white',
    red:    'bg-red-500 hover:bg-red-600 text-white',
    gray:   'bg-slate-200 hover:bg-slate-300 text-slate-700',
  }
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.04 }}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      onClick={onClick}
      disabled={disabled}
      className={`${palette[color]} font-bold rounded-2xl cursor-pointer border-none transition-all
        ${sm ? 'px-4 py-2 text-sm' : 'px-6 py-3 text-base'}
        ${disabled ? 'opacity-40 cursor-not-allowed' : ''}
        ${className}`}
    >
      {children}
    </motion.button>
  )
}

function Card({ children, className = '', gradient }) {
  return (
    <div className={`bg-white rounded-3xl shadow-lg p-5 ${gradient ? `bg-gradient-to-br ${gradient}` : ''} ${className}`}>
      {children}
    </div>
  )
}

function StatCard({ emoji, label, value, color = 'text-blue-600', bg = 'from-blue-50 to-blue-100' }) {
  return (
    <motion.div variants={fadeUp} className={`bg-gradient-to-br ${bg} rounded-3xl p-4 text-center shadow-md`}>
      <div className="text-3xl mb-1">{emoji}</div>
      <div className={`font-black text-xl ${color} fredoka`}>{value}</div>
      <div className="text-xs text-slate-500 font-bold uppercase tracking-wide mt-1">{label}</div>
    </motion.div>
  )
}

function MeterBar({ value, max = 100, color }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={{ width: pct + '%' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />
    </div>
  )
}

function Tip({ tip }) {
  return (
    <motion.div
      key={tip.topic}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-amber-200 rounded-3xl p-4 shadow-md"
    >
      <div className="flex items-start gap-3">
        <span className="text-3xl">{tip.emoji}</span>
        <div>
          <div className="font-black text-amber-700 text-sm mb-1">💡 {tip.topic}</div>
          <div className="text-slate-700 text-sm font-semibold leading-relaxed">{tip.text}</div>
        </div>
      </div>
    </motion.div>
  )
}

function Confetti() {
  const colors = ['#3b82f6','#10b981','#f59e0b','#f97316','#8b5cf6','#ec4899','#ef4444']
  const pieces = Array.from({ length: 55 }, (_, i) => ({
    id: i, color: colors[i % colors.length],
    left: Math.random() * 100, delay: Math.random() * 2,
    size: Math.random() * 12 + 5,
  }))
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece absolute"
          style={{ left: p.left + '%', top: '-20px', background: p.color,
            width: p.size, height: p.size, borderRadius: 3,
            animationDelay: p.delay + 's' }} />
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN 1 – LANDING
// ─────────────────────────────────────────────────────────────────────────────
function Landing({ onStart }) {
  const pie503020 = [
    { name: 'Needs 50%',   value: 50, color: '#3b82f6' },
    { name: 'Wants 30%',   value: 30, color: '#f97316' },
    { name: 'Savings 20%', value: 20, color: '#10b981' },
  ]
  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-purple-100 flex flex-col items-center justify-center p-6">

      <motion.div variants={fadeUp} className="text-center mb-6">
        <div className="text-7xl mb-3 float-anim">🏦</div>
        <h1 className="fredoka text-5xl md:text-6xl text-slate-800 leading-tight">
          12 Month Money
        </h1>
        <h1 className="fredoka text-5xl md:text-6xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight mb-3">
          Survival 🚀
        </h1>
        <p className="text-slate-600 text-lg font-bold max-w-md mx-auto">
          Can you manage your money for 12 months without going broke? Let's find out!
        </p>
      </motion.div>

      {/* 50/30/20 explainer */}
      <motion.div variants={fadeUp} className="bg-white rounded-3xl shadow-xl p-6 mb-6 max-w-lg w-full">
        <h2 className="fredoka text-2xl text-center text-slate-800 mb-4">🎯 The 50/30/20 Rule</h2>
        <div className="flex items-center gap-4">
          <PieChart width={120} height={120}>
            <Pie data={pie503020} cx={55} cy={55} outerRadius={55} dataKey="value" startAngle={90} endAngle={-270}>
              {pie503020.map((e, i) => <Cell key={i} fill={e.color} />)}
            </Pie>
          </PieChart>
          <div className="flex-1 space-y-2">
            {[
              { pct:'50%', label:'Needs',   icon:'🏠', color:'bg-blue-100 text-blue-700',   bar:'bg-blue-400' },
              { pct:'30%', label:'Wants',   icon:'🎮', color:'bg-orange-100 text-orange-700',bar:'bg-orange-400' },
              { pct:'20%', label:'Savings', icon:'💰', color:'bg-green-100 text-green-700',  bar:'bg-green-400' },
            ].map(r => (
              <div key={r.label} className="flex items-center gap-2">
                <span className={`${r.color} rounded-xl px-2 py-1 text-xs font-black`}>{r.icon} {r.pct} {r.label}</span>
                <div className="flex-1 bg-slate-100 rounded-full h-2">
                  <div className={`${r.bar} h-2 rounded-full`} style={{ width: r.pct }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Feature pills */}
      <motion.div variants={fadeUp} className="flex flex-wrap gap-2 justify-center mb-6 max-w-md">
        {['📅 12 Months','🎲 Random Events','💳 Loans & EMI','📈 Investing','🏆 Achievements'].map(f => (
          <span key={f} className="bg-white text-slate-700 font-bold text-sm px-4 py-2 rounded-full shadow-md">{f}</span>
        ))}
      </motion.div>

      <motion.div variants={fadeUp}>
        <Btn onClick={onStart} color="blue" className="text-xl px-10 py-4 shadow-xl">
          🎮 Start Game
        </Btn>
      </motion.div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN 2 – CHARACTER SELECT
// ─────────────────────────────────────────────────────────────────────────────
function CharSelect({ onSelect }) {
  const [sel, setSel] = useState(null)
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-orange-50 flex flex-col items-center justify-center p-6">
      <motion.div initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-8">
        <h2 className="fredoka text-4xl text-slate-800 mb-2">👤 Choose Your Character</h2>
        <p className="text-slate-500 font-bold">Each character has different income & challenges!</p>
      </motion.div>

      <div className="flex flex-col gap-4 w-full max-w-lg mb-8">
        {CHARACTERS.map((c, i) => (
          <motion.div key={c.id}
            initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSel(c.id)}
            className={`bg-gradient-to-r ${c.bg} rounded-3xl p-5 cursor-pointer transition-all shadow-md
              ${sel === c.id ? 'ring-4 scale-[1.02]' : 'hover:scale-[1.01]'}`}
            style={{ ringColor: c.color, outline: sel === c.id ? `3px solid ${c.color}` : 'none' }}
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl">{c.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-black text-xl text-slate-800">{c.label}</h3>
                  <span className="text-xs font-black px-3 py-1 rounded-full" style={{ background: c.color + '25', color: c.color }}>
                    {c.diff}
                  </span>
                </div>
                <p className="text-slate-500 text-sm font-semibold mb-2">{c.desc}</p>
                <div className="flex gap-6 text-sm">
                  <div><span className="text-slate-400 font-bold">Income: </span>
                  <span className="font-black text-emerald-600">{fmt(c.income)}/month</span></div>
                  <div><span className="text-slate-400 font-bold">Needs: </span>
                    <span className="font-black text-red-500">{fmt(c.needs)}</span></div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Btn
        onClick={() => {
          const chosen = CHARACTERS.find(c => c.id === sel)
          if (chosen) onSelect(chosen)
        }}
        disabled={!sel}
        color="purple"
        className="px-10 py-4 text-xl shadow-xl"
      >
        🚀 Continue
      </Btn>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────
// MAIN GAME
// ─────────────────────────────────────────────────────────

export default function App() {
  const [started, setStarted] = useState(false)
  const [character, setCharacter] = useState(null)

  const [month, setMonth] = useState(1)
  const [balance, setBalance] = useState(10000)
  const [savings, setSavings] = useState(2000)
  const [loan, setLoan] = useState(0)
  const [creditScore, setCreditScore] = useState(720)
  const [happiness, setHappiness] = useState(80)
  const [financialHealth, setFinancialHealth] = useState(75)

  const [currentEvent, setCurrentEvent] = useState(pick(EVENTS))
  const [tip, setTip] = useState(pick(TIPS))
  const [history, setHistory] = useState([])

  useEffect(() => {
    if (character) {
      setBalance(character.income)
    }
  }, [character])

  const nextMonth = useCallback(() => {
    const income = character?.income || 0
    const expense = character?.needs || 0

    let updated = balance + income - expense

    if (loan > 0) {
      updated -= 1000
    }

    setBalance(updated)

    if (updated < 0) {
      setFinancialHealth(v => clamp(v - 10, 0, 100))
      setHappiness(v => clamp(v - 8, 0, 100))
    } else {
      setFinancialHealth(v => clamp(v + 3, 0, 100))
    }

    setHistory(prev => [
      ...prev,
      {
        month,
        balance: updated,
      },
    ])

    setMonth(v => v + 1)
    setCurrentEvent(pick(EVENTS))
    setTip(pick(TIPS))
  }, [balance, loan, month, character])

  if (!started) {
    return <Landing onStart={() => setStarted(true)} />
  }

  if (!character) {
    return <CharSelect onSelect={setCharacter} />
  }

  if (month > 12) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center p-6">
        <Card className="max-w-2xl w-full text-center">
          <Confetti />

          <div className="text-7xl mb-4">🎉</div>

          <h1 className="fredoka text-5xl text-slate-800 mb-4">
            You Survived 12 Months!
          </h1>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <StatCard emoji="💰" label="Final Balance" value={fmt(balance)} />
            <StatCard emoji="🏦" label="Savings" value={fmt(savings)} />
            <StatCard emoji="📈" label="Credit Score" value={creditScore} />
            <StatCard emoji="❤️" label="Happiness" value={`${happiness}%`} />
          </div>

          <div className="mt-8">
            <h2 className="fredoka text-3xl mb-4">🏆 Badges Earned</h2>

            <div className="flex flex-wrap gap-3 justify-center">
              {BADGES.filter(b =>
                b.check({
                  month,
                  happiness,
                  loan,
                })
              ).map(b => (
                <div
                  key={b.id}
                  className="bg-yellow-100 border-2 border-yellow-300 rounded-2xl px-4 py-3 shadow"
                >
                  <div className="text-3xl">{b.emoji}</div>
                  <div className="font-black text-sm">{b.name}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-purple-100 p-6">

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fredoka text-5xl text-center mb-8 text-slate-800"
      >
        💰 Month {month} / 12
      </motion.h1>

      {/* Stats */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <StatCard emoji="💵" label="Balance" value={fmt(balance)} />
        <StatCard emoji="🏦" label="Savings" value={fmt(savings)} />
        <StatCard emoji="📈" label="Credit Score" value={creditScore} />
        <StatCard emoji="❤️" label="Happiness" value={`${happiness}%`} />
      </motion.div>

      {/* Event */}
      <Card className="mb-8">
        <div className="text-center">
          <div className="text-6xl mb-3">{currentEvent.emoji}</div>

          <h2 className="fredoka text-3xl text-slate-800 mb-2">
            {currentEvent.title}
          </h2>

          <p className="text-slate-500 font-semibold mb-6">
            {currentEvent.desc}
          </p>

          <div className="grid gap-4">
            {currentEvent.choices.map((choice, idx) => (
              <Btn
                key={idx}
                color="blue"
                onClick={() => {
                  setBalance(v => v + choice.bal)
                  setHappiness(v => clamp(v + choice.hap, 0, 100))
                  setFinancialHealth(v =>
                    clamp(v + choice.health, 0, 100)
                  )

                  if (choice.addLoan) {
                    setLoan(v => v + choice.addLoan)
                  }

                  nextMonth()
                }}
              >
                {choice.text}
              </Btn>
            ))}
          </div>
        </div>
      </Card>

      {/* Chart */}
      <Card className="mb-8">
        <h2 className="fredoka text-2xl mb-4 text-slate-800">
          📊 Financial Journey
        </h2>

        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#3b82f6"
                fill="#93c5fd"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Finance Tip */}
      <AnimatePresence mode="wait">
        <Tip key={tip.topic} tip={tip} />
      </AnimatePresence>
    </div>
  )
}