import { motion, type TargetAndTransition } from 'framer-motion'
import { useEffect, useState } from 'react'
import { carregarProgresso, emojiMascotePorId } from '../data/progresso'

type Estado = 'idle' | 'feliz' | 'triste' | 'pensando'

type Props = {
  estado: Estado
}

function Mascote({ estado }: Props) {
  const [mascoteId, setMascoteId] = useState(() => carregarProgresso().equipadoMascote ?? 'mascote-snake')

  useEffect(() => {
    function sync() {
      setMascoteId(carregarProgresso().equipadoMascote ?? 'mascote-snake')
    }
    window.addEventListener('pyquest-progresso', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('pyquest-progresso', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const animacoes: Record<Estado, TargetAndTransition> = {
    idle: {
      y: [0, -6, 0],
      transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
    },
    feliz: {
      y: [0, -20, 0, -14, 0],
      rotate: [0, -8, 8, -8, 0],
      transition: { duration: 0.6, repeat: 2 },
    },
    triste: {
      rotate: [-5, 5, -5],
      y: [0, 4, 0],
      transition: { duration: 0.4, repeat: 2 },
    },
    pensando: {
      rotate: [0, -5, 5, 0],
      transition: { duration: 1.5, repeat: Infinity },
    },
  }

  const olhos = {
    idle: '👀',
    feliz: '🤩',
    triste: '😢',
    pensando: '🤔',
  }

  const falas = {
    idle: 'Pronto para o próximo desafio? 🐍',
    feliz: 'Boa! Você mandou bem! 🎉',
    triste: 'Quase lá! Tente de novo! 💪',
    pensando: 'Hmm... deixa eu pensar...',
  }

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Balão de fala */}
      <motion.div
        key={estado}
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl px-4 py-2 text-sm font-semibold text-zinc-700 shadow-lg relative"
      >
        {falas[estado]}
        {/* Triângulo do balão */}
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0"
          style={{
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '8px solid white',
          }}
        />
      </motion.div>

      {/* Corpo do mascote */}
      <motion.div
        animate={animacoes[estado]}
        className="relative cursor-pointer select-none"
        style={{ fontSize: '64px', lineHeight: 1 }}
      >
        {emojiMascotePorId(mascoteId)}
        {/* Olhos sobrepostos */}
        <motion.div
          key={estado + '-olho'}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 text-2xl"
        >
          {olhos[estado]}
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Mascote
