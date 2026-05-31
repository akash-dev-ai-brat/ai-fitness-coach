import { useRef, useState } from 'react'

function calculateAngle(a, b, c) {
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x)
  let angle = Math.abs(radians * 180.0 / Math.PI)
  if (angle > 180) angle = 360 - angle
  return angle
}

function smooth(buffer, val, size = 6) {
  buffer.push(val)
  if (buffer.length > size) buffer.shift()
  return buffer.reduce((a, b) => a + b, 0) / buffer.length
}

export function useExercise(exerciseType) {
  const [reps, setReps] = useState(0)
  const [stage, setStage] = useState('—')
  const [feedback, setFeedback] = useState('Get in position...')
  const [angle, setAngle] = useState(0)

  const stageRef = useRef(null)
  const repsRef = useRef(0)
  const downRef = useRef(false)
  const buffer = useRef([])

  const reset = () => {
    repsRef.current = 0
    setReps(0)
    setStage('—')
    setFeedback('Get in position...')
    stageRef.current = null
    downRef.current = false
    buffer.current = []
  }

  const process = (lm) => {
    if (!lm) return null

    let a, b, c, raw

    if (exerciseType === 'pushup') {
      const lVis = lm[11].visibility + lm[13].visibility + lm[15].visibility
      const rVis = lm[12].visibility + lm[14].visibility + lm[16].visibility
      a = lVis > rVis ? lm[11] : lm[12]
      b = lVis > rVis ? lm[13] : lm[14]
      c = lVis > rVis ? lm[15] : lm[16]
      raw = calculateAngle(a, b, c)
      const smoothed = smooth(buffer.current, raw)
      setAngle(Math.round(smoothed))

      if (smoothed < 75) {
        if (stageRef.current !== 'down') {
          stageRef.current = 'down'
          downRef.current = true
          setStage('DOWN')
          setFeedback('✅ Good depth! Now push up!')
        }
      } else if (smoothed > 155) {
        if (stageRef.current === 'down' && downRef.current) {
          repsRef.current += 1
          setReps(repsRef.current)
          setFeedback(`💪 Rep ${repsRef.current} counted!`)
          downRef.current = false
        }
        stageRef.current = 'up'
        setStage('UP')
      } else if (smoothed >= 75 && smoothed <= 120) {
        setFeedback('⬇️ Lower your body more')
      } else {
        setFeedback('⬆️ Push all the way up')
      }
      return b // elbow to highlight

    } else if (exerciseType === 'squat') {
      // Hip(23/24), Knee(25/26), Ankle(27/28)
      const lVis = lm[23].visibility + lm[25].visibility + lm[27].visibility
      const rVis = lm[24].visibility + lm[26].visibility + lm[28].visibility
      a = lVis > rVis ? lm[23] : lm[24]
      b = lVis > rVis ? lm[25] : lm[26]
      c = lVis > rVis ? lm[27] : lm[28]
      raw = calculateAngle(a, b, c)
      const smoothed = smooth(buffer.current, raw)
      setAngle(Math.round(smoothed))

      if (smoothed < 90) {
        if (stageRef.current !== 'down') {
          stageRef.current = 'down'
          downRef.current = true
          setStage('DOWN')
          setFeedback('✅ Great squat depth!')
        }
      } else if (smoothed > 160) {
        if (stageRef.current === 'down' && downRef.current) {
          repsRef.current += 1
          setReps(repsRef.current)
          setFeedback(`💪 Rep ${repsRef.current} counted!`)
          downRef.current = false
        }
        stageRef.current = 'up'
        setStage('UP')
      } else if (smoothed >= 90 && smoothed <= 130) {
        setFeedback('⬇️ Squat lower — past 90°')
      } else {
        setFeedback('⬆️ Stand fully upright')
      }
      return b // knee to highlight

    } else if (exerciseType === 'situp') {
      // Shoulder(11/12), Hip(23/24), Knee(25/26)
      const lVis = lm[11].visibility + lm[23].visibility + lm[25].visibility
      const rVis = lm[12].visibility + lm[24].visibility + lm[26].visibility
      a = lVis > rVis ? lm[11] : lm[12]
      b = lVis > rVis ? lm[23] : lm[24]
      c = lVis > rVis ? lm[25] : lm[26]
      raw = calculateAngle(a, b, c)
      const smoothed = smooth(buffer.current, raw)
      setAngle(Math.round(smoothed))

      if (smoothed < 55) {
        if (stageRef.current !== 'up') {
          stageRef.current = 'up'
          downRef.current = true
          setStage('UP')
          setFeedback('✅ Good crunch! Now go back down')
        }
      } else if (smoothed > 110) {
        if (stageRef.current === 'up' && downRef.current) {
          repsRef.current += 1
          setReps(repsRef.current)
          setFeedback(`💪 Rep ${repsRef.current} counted!`)
          downRef.current = false
        }
        stageRef.current = 'down'
        setStage('DOWN')
      } else {
        setFeedback('⬆️ Crunch up further')
      }
      return b // hip to highlight
    }
  }

  return { reps, stage, feedback, angle, reset, process }
}