import { exercises } from '../data/exercises'

export default function ExerciseSelector({ selected, onSelect }) {
  return (
    <div className="w-full max-w-3xl">
      <h2 className="text-gray-400 text-sm font-medium mb-3 uppercase tracking-widest">
        Choose Exercise
      </h2>
      <div className="grid grid-cols-3 gap-3">
        {exercises.map((ex) => (
          <button
            key={ex.id}
            onClick={() => onSelect(ex.id)}
            className={`rounded-2xl p-4 text-left transition-all duration-200 border-2 ${
              selected === ex.id
                ? 'border-white bg-white/10 scale-105'
                : 'border-gray-700 bg-gray-800/60 hover:border-gray-500'
            }`}
          >
            <div className="text-3xl mb-2">{ex.emoji}</div>
            <div className="text-white font-semibold text-sm">{ex.name}</div>
            <div className="text-gray-400 text-xs mt-1">{ex.muscle}</div>
          </button>
        ))}
      </div>
    </div>
  )
}