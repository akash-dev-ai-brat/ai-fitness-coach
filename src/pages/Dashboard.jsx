import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const [sessions, setSessions] = useState([])
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalReps: 0,
    totalWorkouts: 0,
    totalCalories: 0,
    streak: 0,
  })

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { navigate('/auth'); return }

    const { data: profileData } = await supabase
      .from('profiles').select('*').eq('id', user.id).single()
    setProfile(profileData)

    const { data: workouts } = await supabase
      .from('workout_sessions').select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (workouts) {
      setSessions(workouts)
      setStats({
        totalReps: workouts.reduce((sum, w) => sum + w.reps, 0),
        totalWorkouts: workouts.length,
        totalCalories: workouts.reduce((sum, w) => sum + (w.calories || 0), 0),
        streak: calculateStreak(workouts),
      })
    }
    setLoading(false)
  }

  const calculateStreak = (workouts) => {
    if (!workouts.length) return 0
    const dates = [...new Set(workouts.map(w => new Date(w.created_at).toDateString()))]
    let streak = 0
    const today = new Date()
    for (let i = 0; i < 30; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      if (dates.includes(d.toDateString())) streak++
      else break
    }
    return streak
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  const exerciseEmoji = { pushup: '💪', squat: '🦵', situp: '🔥' }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-green-400 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-4xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black">Hey {profile?.name || 'Athlete'} 👋</h1>
            <p className="text-gray-400 text-sm">Here's your fitness summary</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate('/workout')} className="bg-green-500 hover:bg-green-400 text-black font-bold px-4 py-2 rounded-xl text-sm transition">
              Start Workout
            </button>
            <button onClick={handleLogout} className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-xl text-sm transition">
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Reps', value: stats.totalReps, color: 'text-green-400', icon: '🏋️' },
            { label: 'Workouts', value: stats.totalWorkouts, color: 'text-blue-400', icon: '📅' },
            { label: 'Calories', value: stats.totalCalories, color: 'text-orange-400', icon: '🔥' },
            { label: 'Day Streak', value: stats.streak, color: 'text-yellow-400', icon: '⚡' },
          ].map((stat) => (
            <div key={stat.label} className="bg-gray-800 rounded-2xl p-4 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className={`text-3xl font-black ${stat.color}`}>{stat.value}</div>
              <div className="text-gray-400 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-gray-800 rounded-2xl p-6">
          <h2 className="font-black text-lg mb-4">Workout History</h2>
          {sessions.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🏃</div>
              <p className="text-gray-400">No workouts yet!</p>
              <button onClick={() => navigate('/workout')} className="mt-4 bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-2 rounded-xl transition">
                Start your first workout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {sessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between bg-gray-700/50 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{exerciseEmoji[session.exercise] || '💪'}</span>
                    <div>
                      <div className="font-semibold capitalize">{session.exercise}</div>
                      <div className="text-gray-400 text-xs">
                        {new Date(session.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', year: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-400 font-bold">{session.reps} reps</div>
                    <div className="text-gray-400 text-xs">{session.calories} cal</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}