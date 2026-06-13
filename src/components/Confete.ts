import confetti from 'canvas-confetti'
import { carregarProgresso } from '../data/progresso'

export function dispararConfete() {
  const tipo = carregarProgresso().equipadoConfete ?? 'confete-classico'

  if (tipo === 'confete-estrelas') {
    confetti({
      particleCount: 70,
      spread: 85,
      origin: { y: 0.6 },
      startVelocity: 38,
      gravity: 0.8,
      scalar: 1.1,
      colors: ['#fde047', '#fbbf24', '#f59e0b', '#ffffff'],
    })
    setTimeout(() => {
      confetti({
        particleCount: 35,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.6 },
        startVelocity: 34,
        gravity: 0.85,
        scalar: 1.1,
        colors: ['#fde047', '#fbbf24', '#ffffff'],
      })
    }, 160)
    setTimeout(() => {
      confetti({
        particleCount: 35,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.6 },
        startVelocity: 34,
        gravity: 0.85,
        scalar: 1.1,
        colors: ['#fde047', '#fbbf24', '#ffffff'],
      })
    }, 320)
    return
  }

  if (tipo === 'confete-arcoiris') {
    confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.62 },
      startVelocity: 40,
      gravity: 0.95,
      scalar: 1,
      colors: ['#ef4444', '#f59e0b', '#fbbf24', '#22c55e', '#3b82f6', '#a855f7'],
    })
    return
  }

  if (tipo === 'confete-energia') {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      startVelocity: 44,
      gravity: 0.9,
      scalar: 1,
      colors: ['#7e22ce', '#22c55e', '#fbbf24', '#ec4899'],
    })
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 72,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        startVelocity: 40,
        gravity: 0.95,
        scalar: 1,
        colors: ['#7e22ce', '#22c55e', '#fbbf24'],
      })
    }, 160)
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 108,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        startVelocity: 40,
        gravity: 0.95,
        scalar: 1,
        colors: ['#7e22ce', '#22c55e', '#fbbf24'],
      })
    }, 320)
    return
  }

  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#7e22ce', '#fbbf24', '#22c55e', '#ec4899', '#3b82f6'],
  })
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 },
      colors: ['#7e22ce', '#fbbf24', '#22c55e'],
    })
  }, 200)
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 },
      colors: ['#7e22ce', '#fbbf24', '#22c55e'],
    })
  }, 400)
}
