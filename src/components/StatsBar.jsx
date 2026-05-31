export default function StatsBar({ reps, stage, angle, confidence, accent }) {
  return (
    <div className="w-full max-w-3xl grid grid-cols-4 gap-3">
      <div className="bg-gray-800 rounded-2xl p-4 text-center">
        <div className="text-gray-400 text-xs mb-1">REPS</div>
        <div className="text-5xl font-black" style={{ color: accent }}>{reps}</div>
      </div>
      <div className="bg-gray-800 rounded-2xl p-4 text-center">
        <div className="text-gray-400 text-xs mb-1">STAGE</div>
        <div className="text-2xl font-bold text-yellow-400">{stage}</div>
      </div>
      <div className="bg-gray-800 rounded-2xl p-4 text-center">
        <div className="text-gray-400 text-xs mb-1">ANGLE</div>
        <div className="text-2xl font-bold text-blue-400">{angle}°</div>
      </div>
      <div className="bg-gray-800 rounded-2xl p-4 text-center">
        <div className="text-gray-400 text-xs mb-1">CONFIDENCE</div>
        <div
          className="text-2xl font-bold"
          style={{ color: confidence > 70 ? '#22c55e' : confidence > 40 ? '#facc15' : '#ef4444' }}
        >
          {confidence}%
        </div>
      </div>
    </div>
  )
}