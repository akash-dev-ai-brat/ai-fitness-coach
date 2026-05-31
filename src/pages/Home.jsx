import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const features = [
  { icon: '🎯', title: 'Real-Time Rep Counting', desc: 'AI counts only correct reps. Half reps and wrong form are automatically ignored.', color: 'from-green-500/20 to-green-500/5', border: 'border-green-500/30' },
  { icon: '🦴', title: 'Pose Detection', desc: 'MediaPipe tracks 33 body landmarks at 30fps to analyze every movement in real time.', color: 'from-blue-500/20 to-blue-500/5', border: 'border-blue-500/30' },
  { icon: '📐', title: 'Form Correction', desc: 'Joint angles are calculated live. Get instant feedback like "Lower your body more".', color: 'from-purple-500/20 to-purple-500/5', border: 'border-purple-500/30' },
  { icon: '⚡', title: 'Works Instantly', desc: 'No app download. No wearable. Just open the website, allow camera, and start.', color: 'from-yellow-500/20 to-yellow-500/5', border: 'border-yellow-500/30' },
  { icon: '🏋️', title: 'Multiple Exercises', desc: 'Push-ups, squats, and sit-ups supported. More exercises coming soon.', color: 'from-orange-500/20 to-orange-500/5', border: 'border-orange-500/30' },
  { icon: '🔒', title: '100% Private', desc: 'All processing happens in your browser. Your camera feed never leaves your device.', color: 'from-red-500/20 to-red-500/5', border: 'border-red-500/30' },
]

const exercises = [
  { name: 'Push-Ups', emoji: '💪', muscle: 'Chest · Triceps', color: 'bg-green-500/10 border-green-500/40' },
  { name: 'Squats', emoji: '🦵', muscle: 'Quads · Glutes', color: 'bg-blue-500/10 border-blue-500/40' },
  { name: 'Sit-Ups', emoji: '🔥', muscle: 'Core · Abs', color: 'bg-orange-500/10 border-orange-500/40' },
]

const steps = [
  { num: '01', title: 'Open the app', desc: 'No signup needed. Works directly in your browser.' },
  { num: '02', title: 'Allow camera', desc: 'Your webcam is used only for pose detection. Nothing is recorded.' },
  { num: '03', title: 'Choose exercise', desc: 'Pick from push-ups, squats, or sit-ups.' },
  { num: '04', title: 'Start moving', desc: 'AI tracks your body and counts reps automatically.' },
]

export default function Home() {
  const navigate = useNavigate()
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start === 33) clearInterval(timer)
    }, 40)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">

      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-800 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏃</span>
          <span className="font-black text-lg">FitAI</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-gray-400 hover:text-white text-sm transition">Features</a>
          <a href="#exercises" className="text-gray-400 hover:text-white text-sm transition">Exercises</a>
          <a href="#how" className="text-gray-400 hover:text-white text-sm transition">How it works</a>
          <button onClick={() => navigate('/auth')} className="bg-green-500 hover:bg-green-400 text-black font-bold px-4 py-2 rounded-xl text-sm transition">
  Start Free
</button>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-1.5 text-green-400 text-sm mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          AI-Powered · Real-Time · Free
        </div>
        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
          Your Personal
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
            AI Fitness Trainer
          </span>
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          No gym membership. No personal trainer fees. Just open your browser, let the AI watch your form, and get real-time feedback on every rep.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button onClick={() => navigate('/auth')} className="bg-green-500 hover:bg-green-400 text-black font-black px-8 py-4 rounded-2xl text-lg transition transform hover:scale-105">
  Start Working Out →
</button>
          <a href="#how" className="border border-gray-700 hover:border-gray-500 text-white px-8 py-4 rounded-2xl text-lg transition">
            See How It Works
          </a>
        </div>
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-16">
          <div className="text-center">
            <div className="text-4xl font-black text-green-400">{count}</div>
            <div className="text-gray-500 text-sm mt-1">Body landmarks</div>
          </div>
          <div className="text-center border-x border-gray-800">
            <div className="text-4xl font-black text-blue-400">30fps</div>
            <div className="text-gray-500 text-sm mt-1">Detection speed</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-purple-400">3</div>
            <div className="text-gray-500 text-sm mt-1">Exercises</div>
          </div>
        </div>
      </section>

      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-black mb-3">Everything a trainer does, powered by AI</h2>
          <p className="text-gray-400">Built with Google MediaPipe — the same tech used in Google Meet and YouTube.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className={`rounded-2xl p-6 bg-gradient-to-b ${f.color} border ${f.border}`}>
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="exercises" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-black mb-3">Supported exercises</h2>
          <p className="text-gray-400">More exercises being added. Request your favourite.</p>
        </div>
        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {exercises.map((ex) => (
            <div key={ex.name} onClick={() => navigate('/workout')} className={`rounded-2xl p-6 text-center border ${ex.color} cursor-pointer hover:scale-105 transition`}>
              <div className="text-5xl mb-3">{ex.emoji}</div>
              <div className="font-bold">{ex.name}</div>
              <div className="text-gray-400 text-xs mt-1">{ex.muscle}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-black mb-3">How it works</h2>
          <p className="text-gray-400">Ready in under 10 seconds.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.num}>
              <div className="w-12 h-12 rounded-2xl bg-gray-800 border border-gray-700 flex items-center justify-center font-black text-green-400 text-sm mb-4">
                {s.num}
              </div>
              <h3 className="font-bold mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-black mb-4">Ready to train smarter?</h2>
          <p className="text-gray-400 mb-8 text-lg">No sign up. No download. Start in seconds.</p>
          <button onClick={() => navigate('/auth')} className="bg-green-500 hover:bg-green-400 text-black font-black px-10 py-4 rounded-2xl text-xl transition transform hover:scale-105">
  Start Working Out — It's Free →
</button>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-xl">🏃</span>
          <span className="font-bold text-white">FitAI</span>
        </div>
        Built with React · MediaPipe · Tailwind CSS
      </footer>

    </div>
  )
}