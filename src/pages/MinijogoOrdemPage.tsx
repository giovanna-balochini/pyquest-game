import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles, Volume2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GamerLayout from '../components/GamerLayout'
import Mascote from '../components/Mascote'
import hero from '../assets/hero.png'
import { dispararConfete } from '../components/Confete'
import { carregarProgresso, completarMinijogo } from '../data/progresso'

const cores = {
  roxo: '#7e22ce',
  verde: '#16a34a',
  amarelo: '#fbbf24',
  vermelho: '#dc2626',
}

type EstadoMascote = 'idle' | 'feliz' | 'triste' | 'pensando'

type Fase = {
  id: string
  titulo: string
  instrucao: string
  passos: string[]
  embaralhado: string[]
}

function falar(texto: string) {
  if (localStorage.getItem('pyquest-a11y-voice') !== '1') return
  if (!('speechSynthesis' in window)) return
  const u = new SpeechSynthesisUtterance(texto)
  u.lang = 'pt-BR'
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

function embaralhar<T>(itens: T[]) {
  const copia = [...itens]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copia[i]
    copia[i] = copia[j]
    copia[j] = temp
  }
  return copia
}

function MinijogoOrdemPage() {
  const navigate = useNavigate()
  const [xp, setXp] = useState(carregarProgresso().xp)
  const fases = useMemo<Fase[]>(
    () => {
      const f1 = ['for i in range(1, 4):', '  print(i)']
      const f2 = ['frutas = ["maçã", "banana"]', 'print(len(frutas))']
      const f3 = ['def dobro(n):', '  return n * 2', 'print(dobro(7))']
      const f4 = ['if 10 > 5:', '  print("maior")', 'else:', '  print("menor")']
      const f5 = ['energia = 3', 'while energia > 0:', '  print(energia)', '  energia -= 1', 'print("fim")']
      const f6 = ['frutas = []', 'frutas.append("maçã")', 'frutas.append("banana")', 'print(frutas)']
      const f7 = ['def soma(a, b):', '  return a + b', 'print(soma(2, 3))']
      const f8 = ['pontos = {"ana": 10, "bob": 7}', 'print(pontos["ana"])']
      return [
        { id: 'f1', titulo: 'Ordem do for', instrucao: 'Coloque o código na ordem certa.', passos: f1, embaralhado: embaralhar(f1) },
        { id: 'f2', titulo: 'Ordem da lista', instrucao: 'Primeiro cria, depois usa.', passos: f2, embaralhado: embaralhar(f2) },
        { id: 'f3', titulo: 'Ordem da função', instrucao: 'Defina a função, depois use.', passos: f3, embaralhado: embaralhar(f3) },
        { id: 'f4', titulo: 'Ordem do if/else', instrucao: 'Condições vêm antes das ações.', passos: f4, embaralhado: embaralhar(f4) },
        { id: 'f5', titulo: 'Ordem do while', instrucao: 'Prepare a variável e depois faça o loop.', passos: f5, embaralhado: embaralhar(f5) },
        { id: 'f6', titulo: 'Ordem do append', instrucao: 'Crie a lista, adicione itens, depois mostre.', passos: f6, embaralhado: embaralhar(f6) },
        { id: 'f7', titulo: 'Ordem da soma', instrucao: 'Defina a função, depois chame.', passos: f7, embaralhado: embaralhar(f7) },
        { id: 'f8', titulo: 'Ordem do dicionário', instrucao: 'Crie o dicionário, depois acesse o valor.', passos: f8, embaralhado: embaralhar(f8) },
      ]
    },
    [],
  )

  const [faseIndex, setFaseIndex] = useState(0)
  const fase = fases[faseIndex]
  const [ordem, setOrdem] = useState<string[]>(() => embaralhar(fases[0].passos))
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [estadoMascote, setEstadoMascote] = useState<EstadoMascote>('idle')
  const [toast, setToast] = useState<string | null>(null)
  const [concluida, setConcluida] = useState(false)

  function reiniciar() {
    const nova = embaralhar(fases[faseIndex].passos)
    setOrdem(nova)
    setDragIndex(null)
    setEstadoMascote('idle')
    setToast(null)
    setConcluida(false)
  }

  function irProxima() {
    if (faseIndex >= fases.length - 1) {
      navigate('/mapa')
      return
    }
    const prox = faseIndex + 1
    setFaseIndex(prox)
    setOrdem(embaralhar(fases[prox].passos))
    setDragIndex(null)
    setEstadoMascote('idle')
    setToast(null)
    setConcluida(false)
  }

  function testar() {
    setEstadoMascote('pensando')
    window.setTimeout(() => {
      const ok = ordem.join('\n') === fase.passos.join('\n')
      if (ok) {
        setEstadoMascote('feliz')
        setToast('✅ Perfeito! Ordem correta!')
        setConcluida(true)
        dispararConfete()
        if (faseIndex === fases.length - 1) {
          const ganho = 70
          const novo = completarMinijogo('ordem-1', ganho)
          setXp(novo.xp)
          setToast(`🎉 Você completou! +${ganho} XP`)
        }
      } else {
        setEstadoMascote('triste')
        setToast('❌ Ainda não. Tente trocar a ordem.')
        window.setTimeout(() => setEstadoMascote('idle'), 800)
      }
    }, 220)
  }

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
              Minijogo — Organize na ordem
            </p>
            <h2 className="text-zinc-800 text-2xl font-extrabold">{fase.titulo}</h2>
            <p className="text-zinc-600 text-sm leading-relaxed mt-1">{fase.instrucao}</p>
          </div>
          <div className="shrink-0 flex flex-col items-end gap-2">
            <img src={hero} alt="" className="w-16 h-16 object-contain opacity-90" draggable={false} />
            <button
              type="button"
              onClick={() => falar(`${fase.titulo}. ${fase.instrucao}`)}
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

        <div className="mt-4 rounded-3xl bg-zinc-900 text-green-300 font-mono text-sm p-4 whitespace-pre-wrap">
          {ordem.map((linha, i) => (
            <motion.div
              key={`${linha}-${i}`}
              draggable={!concluida}
              onDragStartCapture={e => {
                setDragIndex(i)
                e.dataTransfer.setData('text/plain', String(i))
                e.dataTransfer.effectAllowed = 'move'
              }}
              onDragOver={e => e.preventDefault()}
              onDrop={e => {
                e.preventDefault()
                const origem = Number(e.dataTransfer.getData('text/plain'))
                if (Number.isNaN(origem)) return
                if (origem === i) return
                setOrdem(atual => {
                  const copia = [...atual]
                  const [item] = copia.splice(origem, 1)
                  copia.splice(i, 0, item)
                  return copia
                })
              }}
              className={`rounded-2xl px-3 py-3 mb-2 border ${dragIndex === i ? 'border-white/30 bg-white/10' : 'border-white/10 bg-white/5'}`}
            >
              {linha}
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-4 rounded-2xl px-4 py-3 text-center font-semibold text-white"
              style={{ backgroundColor: concluida ? cores.verde : cores.vermelho }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={reiniciar}
            className="flex items-center justify-center gap-2 bg-zinc-100 text-zinc-800 font-bold py-3 rounded-2xl hover:bg-zinc-200 transition-colors"
          >
            <RotateCcw size={18} />
            Reiniciar
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={concluida ? irProxima : testar}
            style={{ backgroundColor: concluida ? cores.roxo : cores.verde }}
            className="flex items-center justify-center gap-2 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition-opacity"
          >
            {concluida ? <CheckCircle2 size={18} /> : <Sparkles size={18} />}
            {concluida ? (faseIndex === fases.length - 1 ? 'Voltar ao mapa' : 'Próxima') : 'Testar'}
          </motion.button>
        </div>
      </motion.div>
    </GamerLayout>
  )
}

export default MinijogoOrdemPage
