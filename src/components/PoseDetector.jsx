import { useEffect, useRef, useState } from 'react'
import { useExercise } from '../hooks/useExercise'
import { exercises } from '../data/exercises'
import ExerciseSelector from './ExerciseSelector'
import StatsBar from './StatsBar'
import { supabase } from '../lib/supabase'

export default function PoseDetector() {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [confidence, setConfidence] = useState(0)
  const [exerciseId, setExerciseId] = useState('pushup')
  const [saved, setSaved] = useState(false)
  const poseRef = useRef(null)
  const cameraRef = useRef(null)

  const currentEx = exercises.find(e => e.id === exerciseId)
  const { reps, stage, feedback, angle, reset, process } = useExercise(exerciseId)
  const repsRef = useRef(0)

  useEffect(() => {
    repsRef.current = reps
  }, [reps])

  const handleSelectExercise = (id) => {
    reset()
    setSaved(false)
    setExerciseId(id)
  }

  const saveWorkout = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      alert('Please log in to save workouts!')
      return
    }
    if (repsRef.current === 0) {
      alert('Do at least 1 rep before saving!')
      return
    }
    const { error } = await supabase.from('workout_sessions').insert({
      user_id: user.id,
      exercise: exerciseId,
      reps: repsRef.current,
      duration_seconds: 0,
      calories: Math.round(repsRef.current * 0.5),
    })
    if (error) {
      alert('Error saving: ' + error.message)
    } else {
      setSaved(true)
      alert(`✅ Saved! ${repsRef.current} ${exerciseId} reps logged to your dashboard.`)
    }
  }

  useEffect(() => {
    const scripts = [
      'https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js',
      'https://cdn.jsdelivr.net/npm/@mediapipe/control_utils/control_utils.js',
      'https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js',
      'https://cdn.jsdelivr.net/npm/@mediapipe/pose/pose.js',
    ]

    let loaded = 0
    scripts.forEach((src) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        loaded++
        if (loaded === scripts.length) setTimeout(initPose, 500)
        return
      }
      const script = document.createElement('script')
      script.src = src
      script.crossOrigin = 'anonymous'
      script.onload = () => {
        loaded++
        if (loaded === scripts.length) setTimeout(initPose, 500)
      }
      document.body.appendChild(script)
    })

    function initPose() {
      const pose = new window.Pose({
        locateFile: (file) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
      })

      pose.setOptions({
        modelComplexity: 2,
        smoothLandmarks: true,
        enableSegmentation: false,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7,
      })

      pose.onResults((results) => {
        setLoading(false)
        const canvas = canvasRef.current
        const video = videoRef.current
        if (!canvas || !video) return

        const ctx = canvas.getContext('2d')
        canvas.width = video.videoWidth || 640
        canvas.height = video.videoHeight || 480
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height)

        if (!results.poseLandmarks) return

        window.drawConnectors(ctx, results.poseLandmarks, window.POSE_CONNECTIONS, {
          color: currentEx?.accent || '#00FF88',
          lineWidth: 2,
        })
        window.drawLandmarks(ctx, results.poseLandmarks, {
          color: '#FF0055',
          lineWidth: 1,
          radius: 4,
        })

        const lm = results.poseLandmarks
        const vis = (lm[11].visibility + lm[13].visibility + lm[23].visibility) / 3
        setConfidence(Math.round(vis * 100))

        if (vis < 0.6) return

        const joint = process(lm)

        if (joint) {
          ctx.beginPath()
          ctx.arc(
            joint.x * canvas.width,
            joint.y * canvas.height,
            14, 0, 2 * Math.PI
          )
          ctx.strokeStyle = currentEx?.accent || '#FACC15'
          ctx.lineWidth = 3
          ctx.stroke()
        }
      })

      poseRef.current = pose

      const startCamera = () => {
        if (!videoRef.current) {
          setTimeout(startCamera, 100)
          return
        }
        const camera = new window.Camera(videoRef.current, {
          onFrame: async () => {
            if (videoRef.current) {
              await pose.send({ image: videoRef.current })
            }
          },
          width: 640,
          height: 480,
        })
        camera.start()
        cameraRef.current = camera
      }
      startCamera()
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-6 p-6 min-h-screen">

      {/* Header */}
      <div className="w-full max-w-3xl flex items-center justify-between pt-4">
        <div>
          <h1 className="text-2xl font-black text-white">AI Fitness Coach</h1>
          <p className="text-gray-400 text-sm">Real-time pose detection</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={reset}
            className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition"
          >
            Reset
          </button>
          <button
            onClick={saveWorkout}
            className="bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded-xl text-sm font-bold transition"
          >
            {saved ? '✅ Saved!' : '💾 Save Workout'}
          </button>
        </div>
      </div>

      {/* Exercise Selector */}
      <ExerciseSelector selected={exerciseId} onSelect={handleSelectExercise} />

      {/* Tip */}
      <div className="w-full max-w-3xl bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-300">
        📷 <span className="text-white font-medium">Tip:</span> {currentEx?.tip}
      </div>

      {/* Webcam */}
      <div
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden"
        style={{ border: `2px solid ${currentEx?.accent}` }}
      >
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-10 gap-3">
            <div className="w-10 h-10 border-4 border-green-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-white text-sm">Loading AI model...</p>
          </div>
        )}
        <video ref={videoRef} className="hidden" />
        <canvas ref={canvasRef} className="w-full" />
        {!loading && (
          <div className="absolute bottom-3 left-3 right-3">
            <div className="bg-black/70 backdrop-blur rounded-xl px-4 py-2 text-white text-sm text-center">
              {feedback}
            </div>
          </div>
        )}
      </div>

      {/* Stats */}
      <StatsBar
        reps={reps}
        stage={stage}
        angle={angle}
        confidence={confidence}
        accent={currentEx?.accent}
      />

      {/* Go to dashboard */}
      <button
        onClick={() => window.location.href = '/dashboard'}
        className="text-gray-400 hover:text-white text-sm transition underline"
      >
        View Dashboard →
      </button>

    </div>
  )
}