import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, RotateCcw, Volume2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { carregarProgresso, completarMinijogo } from '../data/progresso'
import { dispararConfete } from '../components/Confete'
import GamerLayout from '../components/GamerLayout'
import Mascote from '../components/Mascote'
import hero from '../assets/hero.png'

const cores = {
  roxo: '#7e22ce',
  verde: '#16a34a',
  amarelo: '#fbbf24',
  vermelho: '#dc2626',
}

type EstadoMascote = 'idle' | 'feliz' | 'triste' | 'pensando'

type Questao = {
  id: string
  titulo: string
  prompt: string
  linha: string
  opcoes: string[]
  correta: number
}

function falar(texto: string) {
  if (localStorage.getItem('pyquest-a11y-voice') !== '1') return
  if (!('speechSynthesis' in window)) return
  const u = new SpeechSynthesisUtterance(texto)
  u.lang = 'pt-BR'
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

function MinijogoCompleteLinhaPage() {
  const navigate = useNavigate()
  const [xp, setXp] = useState(carregarProgresso().xp)
  const questoes = useMemo<Questao[]>(
    () => [
      {
        id: 'q1',
        titulo: 'Print',
        prompt: 'Complete a linha para mostrar exatamente a mensagem "Oi!":',
        linha: 'print(____)',
        opcoes: ['"Oi!"', 'Oi!', '10', '[]'],
        correta: 0,
      },
      {
        id: 'q2',
        titulo: 'Variável',
        prompt: 'Complete a linha para guardar o número 10 na variável idade:',
        linha: 'idade = ____',
        opcoes: ['10', '"10"', '== 10', '[10]'],
        correta: 0,
      },
      {
        id: 'q3',
        titulo: 'If',
        prompt: 'Complete a linha para verificar se idade é igual a 10:',
        linha: 'if idade == ____:',
        opcoes: ['10', '"idade"', 'True', '[]'],
        correta: 0,
      },
      {
        id: 'q4',
        titulo: 'Lista',
        prompt: 'Complete para criar uma lista com a fruta "maçã":',
        linha: 'frutas = [____]',
        opcoes: ['"maçã"', 'maçã', 'print("maçã")', '10 + 5'],
        correta: 0,
      },
      {
        id: 'q5',
        titulo: 'Loop',
        prompt: 'Complete para repetir 3 vezes:',
        linha: 'for i in range(____):',
        opcoes: ['3', '"3"', 'i', 'print'],
        correta: 0,
      },
    ],
    [],
  )

  const [idx, setIdx] = useState(0)
  const questao = questoes[idx]
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const [travado, setTravado] = useState(false)
  const [estadoMascote, setEstadoMascote] = useState<EstadoMascote>('idle')
  const [toast, setToast] = useState<string | null>(null)

  const acertou = selecionada !== null && selecionada === questao.correta
  const terminou = idx === questoes.length - 1 && acertou

  function resetar() {
    setIdx(0)
    setSelecionada(null)
    setTravado(false)
    setEstadoMascote('idle')
    setToast(null)
  }

  function escolher(opcao: number) {
    if (travado) return
    if (selecionada !== null) return
    setSelecionada(opcao)
    setTravado(true)
    setEstadoMascote('pensando')
    window.setTimeout(() => {
      if (opcao === questao.correta) {
        setEstadoMascote('feliz')
        setToast('✅ Certo!')
        if (idx === questoes.length - 1) {
          const ganho = 60
          const novo = completarMinijogo('linha-1', ganho)
          setXp(novo.xp)
          dispararConfete()
          setToast(`🎉 Você completou! +${ganho} XP`)
        }
      } else {
        setEstadoMascote('triste')
        setToast('❌ Quase! Tente de novo.')
      }
      window.setTimeout(() => {
        setEstadoMascote('idle')
        setTravado(false)
        if (opcao !== questao.correta) setSelecionada(null)
      }, 700)
    }, 250)
  }

  function proxima() {
    if (!acertou) return
    if (idx === questoes.length - 1) return
    setIdx(i => i + 1)
    setSelecionada(null)
    setToast(null)
  }

  const progresso = Math.round(((idx + (acertou ? 1 : 0)) / questoes.length) * 100)

  return (
    <GamerLayout maxWidthClassName="max-w-4xl">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/mapa')}
          className="flex items-center gap-2 text-white opacity-70 hover:opacity-100 transition-opacity"
        >
          <ArrowLeft size={18} />
          Voltar ao mapa
        </button>
        <motion.div
          key={xp}
          initial={{ scale: 1.4 }}
          animate={{ scale: 1 }}
          style={{ backgroundColor: cores.amarelo, color: '#78350f' }}
          className="px-3 py-1 rounded-full text-sm font-bold"
        >
          ⭐ {xp} XP
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-white rounded-3xl p-6 shadow-xl"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p style={{ color: cores.roxo }} className="text-sm font-semibold uppercase tracking-wide">
              Minijogo — Complete a linha
            </p>
            <h2 className="text-zinc-800 text-2xl font-extrabold">{questao.titulo}</h2>
            <p className="text-zinc-600 text-sm leading-relaxed mt-1">{questao.prompt}</p>
          </div>
          <div className="shrink-0 flex flex-col items-end gap-2">
            <img src={hero} alt="" className="w-16 h-16 object-contain opacity-90" draggable={false} />
            <button
              type="button"
              onClick={() => falar(`${questao.titulo}. ${questao.prompt}. ${questao.linha.replace('____', 'espaço em branco')}`)}
              className="flex items-center gap-2 bg-zinc-100 text-zinc-800 px-3 py-2 rounded-xl hover:bg-zinc-200 transition-colors text-sm font-semibold"
            >
              <Volume2 size={16} />
              Ouvir
            </button>
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <Mascote estado={estadoMascote} />
        </div>

        <div className="mt-4">
          <div className="h-3 rounded-full bg-zinc-100 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: cores.roxo }}
              animate={{ width: `${progresso}%` }}
              transition={{ type: 'spring', stiffness: 140, damping: 20 }}
            />
          </div>
        </div>

        <div className="mt-5 rounded-3xl bg-zinc-900 text-green-300 font-mono text-sm px-4 py-4 whitespace-pre-wrap">
          {questao.linha.replace('____', selecionada === null ? '____' : questao.opcoes[selecionada])}
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {questao.opcoes.map((op, i) => {
            const marcada = selecionada === i
            const correta = selecionada !== null && marcada && i === questao.correta
            const errada = selecionada !== null && marcada && i !== questao.correta
            const cor = correta ? cores.verde : errada ? cores.vermelho : '#fff'
            const textoCor = correta || errada ? '#fff' : '#111827'

            return (
              <motion.button
                key={op}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => escolher(i)}
                className="rounded-2xl px-4 py-4 font-extrabold border shadow-sm"
                style={{ backgroundColor: cor, color: textoCor, borderColor: 'rgba(0,0,0,0.08)' }}
              >
                {op}
              </motion.button>
            )
          })}
        </div>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-4 rounded-2xl px-4 py-3 text-center font-semibold text-white"
              style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={resetar}
            className="flex items-center justify-center gap-2 bg-zinc-100 text-zinc-800 font-bold py-3 rounded-2xl hover:bg-zinc-200 transition-colors"
          >
            <RotateCcw size={18} />
            Reiniciar
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={proxima}
            disabled={!acertou || terminou}
            style={{ backgroundColor: cores.verde }}
            className="flex items-center justify-center gap-2 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {terminou ? <CheckCircle2 size={18} /> : <CheckCircle2 size={18} />}
            {terminou ? 'Concluído' : 'Próxima'}
          </motion.button>
        </div>
      </motion.div>

      {terminou && (
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/mapa')}
          style={{ backgroundColor: cores.roxo }}
          className="w-full flex items-center justify-center gap-2 text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity"
        >
          <ArrowLeft size={18} />
          Voltar ao mapa
        </motion.button>
      )}
    </GamerLayout>
  )
}

export default MinijogoCompleteLinhaPage
