import { motion, AnimatePresence } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { carregarProgresso, completarMinijogo } from '../data/progresso'
import Mascote from '../components/Mascote'
import { dispararConfete } from '../components/Confete'
import hero from '../assets/hero.png'
import GamerLayout from '../components/GamerLayout'

const cores = {
  roxoEscuro: '#3b0764',
  roxo: '#7e22ce',
  verde: '#16a34a',
  amarelo: '#fbbf24',
  vermelho: '#dc2626',
}

type ParId =
  | 'print'
  | 'variavel'
  | 'if'
  | 'for'
  | 'lista'
  | 'funcao'
  | 'while'
  | 'input'
  | 'random'

type Carta = {
  id: string
  parId: ParId
  tipo: 'conceito' | 'codigo'
  titulo: string
  conteudo: string
}

type EstadoMascote = 'idle' | 'feliz' | 'triste' | 'pensando'

function embaralhar<T>(itens: T[]): T[] {
  const copia = [...itens]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copia[i]
    copia[i] = copia[j]
    copia[j] = temp
  }
  return copia
}

const pares: Array<Omit<Carta, 'id' | 'tipo'> & { parId: ParId; codigo: string }> = [
  {
    parId: 'print',
    titulo: 'print()',
    conteudo: 'Mostra uma mensagem na tela.\nÉ como o jogo “falar” com você.',
    codigo: 'print("Oi!")',
  },
  {
    parId: 'variavel',
    titulo: 'variável',
    conteudo: 'Uma caixinha com nome.\nGuarda um valor para usar depois.',
    codigo: 'idade = 10\nprint(idade)',
  },
  {
    parId: 'if',
    titulo: 'if',
    conteudo: 'Uma escolha:\nSe algo for verdade, faz uma coisa.',
    codigo: 'idade = 10\nif idade >= 10:\n  print("Ok!")',
  },
  {
    parId: 'for',
    titulo: 'for',
    conteudo: 'Repete um número de vezes.\nÓtimo para contar: 0, 1, 2…',
    codigo: 'for i in range(3):\n  print(i)',
  },
  {
    parId: 'lista',
    titulo: 'lista',
    conteudo: 'Guarda vários itens juntos.\nOs itens ficam dentro de [ ]',
    codigo: 'frutas = ["maçã", "banana"]\nprint(frutas[0])',
  },
  {
    parId: 'funcao',
    titulo: 'função',
    conteudo: 'Um “poder” que você cria.\nDá pra usar várias vezes!',
    codigo: 'def somar(a, b):\n  return a + b\nprint(somar(2, 3))',
  },
  {
    parId: 'while',
    titulo: 'while',
    conteudo: 'Repete enquanto for verdade.\nQuando ficar falso, para.',
    codigo: 'energia = 3\nwhile energia > 0:\n  energia -= 1',
  },
  {
    parId: 'input',
    titulo: 'input()',
    conteudo: 'Pergunta algo e guarda a resposta.\nA resposta vira texto.',
    codigo: 'nome = input("Seu nome: ")\nprint("Oi, " + nome)',
  },
  {
    parId: 'random',
    titulo: 'random',
    conteudo: 'Sorteio (surpresa!).\nEscolhe uma opção aleatória.',
    codigo: 'import random\npremio = random.choice(["⭐", "🧩", "🗝️"])\nprint(premio)',
  },
]

function criarCartas(parIds: ParId[]): Carta[] {
  const paresAtivos = pares.filter(p => parIds.includes(p.parId))

  const cartas: Carta[] = []
  for (const par of paresAtivos) {
    cartas.push({
      id: `${par.parId}-conceito`,
      parId: par.parId,
      tipo: 'conceito',
      titulo: par.titulo,
      conteudo: par.conteudo,
    })
    cartas.push({
      id: `${par.parId}-codigo`,
      parId: par.parId,
      tipo: 'codigo',
      titulo: 'Exemplo',
      conteudo: par.codigo,
    })
  }

  return embaralhar(cartas)
}

function resumirCodigo(codigo: string) {
  const linhas = codigo.split('\n')
  const duas = linhas.slice(0, 2).join('\n')
  return linhas.length > 2 ? `${duas}\n…` : duas
}

function MinijogoMemoriaPage() {
  const navigate = useNavigate()
  const [xp, setXp] = useState(carregarProgresso().xp)
  const [modo, setModo] = useState<'facil' | 'normal' | 'dificil'>('facil')
  const parIdsAtivos = useMemo<ParId[]>(() => {
    if (modo === 'facil') return ['print', 'variavel', 'for']
    if (modo === 'normal') return ['print', 'variavel', 'if', 'for', 'lista', 'funcao']
    return ['print', 'variavel', 'if', 'for', 'lista', 'funcao', 'while', 'input', 'random']
  }, [modo])
  const [cartas, setCartas] = useState<Carta[]>(() => criarCartas(['print', 'variavel', 'for']))
  const [abertas, setAbertas] = useState<string[]>([])
  const [acertadas, setAcertadas] = useState<Set<string>>(new Set())
  const [tentativas, setTentativas] = useState(0)
  const [mensagem, setMensagem] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [travado, setTravado] = useState(false)
  const [shakeIds, setShakeIds] = useState<string[]>([])
  const [shakeToken, setShakeToken] = useState(0)
  const [estadoMascote, setEstadoMascote] = useState<EstadoMascote>('idle')
  const audioRef = useRef<AudioContext | null>(null)

  const paresTotal = useMemo(() => new Set(cartas.map(c => c.parId)).size, [cartas])
  const paresFeitos = useMemo(() => new Set([...acertadas]).size / 2, [acertadas])
  const completo = paresFeitos === paresTotal
  const recompensaXp = modo === 'facil' ? 40 : modo === 'normal' ? 80 : 120
  const minijogoId = modo === 'facil' ? 'memoria-1-facil' : modo === 'normal' ? 'memoria-1-normal' : 'memoria-1-dificil'

  function tocarSom(tipo: 'flip' | 'match' | 'win' | 'miss') {
    const AudioContextImpl = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextImpl) return

    const ctx = audioRef.current ?? new AudioContextImpl()
    audioRef.current = ctx
    if (ctx.state === 'suspended') void ctx.resume()

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    const agora = ctx.currentTime
    const preset = {
      flip: { freq: 740, dur: 0.05, vol: 0.08 },
      match: { freq: 988, dur: 0.09, vol: 0.1 },
      win: { freq: 1174, dur: 0.14, vol: 0.12 },
      miss: { freq: 220, dur: 0.08, vol: 0.08 },
    }[tipo]

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(preset.freq, agora)

    gain.gain.setValueAtTime(0, agora)
    gain.gain.linearRampToValueAtTime(preset.vol, agora + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, agora + preset.dur)

    osc.start(agora)
    osc.stop(agora + preset.dur)
  }

  function mostrarToast(texto: string) {
    setToast(texto)
    window.clearTimeout((mostrarToast as unknown as { t?: number }).t)
    ;(mostrarToast as unknown as { t?: number }).t = window.setTimeout(() => setToast(null), 1200)
  }

  function mostrarPreview(deck: Carta[]) {
    setTravado(true)
    setAbertas(deck.map(c => c.id))
    window.setTimeout(() => {
      setAbertas([])
      setTravado(false)
    }, 900)
  }

  function selecionarModo(novo: 'facil' | 'normal' | 'dificil') {
    setModo(novo)
    const ids =
      novo === 'facil'
        ? (['print', 'variavel', 'for'] as ParId[])
        : novo === 'normal'
          ? (['print', 'variavel', 'if', 'for', 'lista', 'funcao'] as ParId[])
          : (['print', 'variavel', 'if', 'for', 'lista', 'funcao', 'while', 'input', 'random'] as ParId[])
    const deck = criarCartas(ids)
    setCartas(deck)
    setAbertas([])
    setAcertadas(new Set())
    setTentativas(0)
    setMensagem(null)
    setToast(null)
    setTravado(false)
    setShakeIds([])
    setShakeToken(0)
    setEstadoMascote('idle')
    if (novo === 'facil') mostrarPreview(deck)
  }

  function reiniciar() {
    const deck = criarCartas(parIdsAtivos)
    setCartas(deck)
    setAbertas([])
    setAcertadas(new Set())
    setTentativas(0)
    setMensagem(null)
    setToast(null)
    setTravado(false)
    setShakeIds([])
    setShakeToken(0)
    setEstadoMascote('idle')
    if (modo === 'facil') mostrarPreview(deck)
  }

  function virar(carta: Carta) {
    if (travado) return
    if (acertadas.has(carta.id)) return
    if (abertas.includes(carta.id)) return
    if (abertas.length === 2) return

    const novasAbertas = [...abertas, carta.id]
    setAbertas(novasAbertas)
    tocarSom('flip')
    if (novasAbertas.length === 1) setEstadoMascote('pensando')

    if (novasAbertas.length === 2) {
      setTentativas(t => t + 1)
      const [idA, idB] = novasAbertas
      const cartaA = cartas.find(c => c.id === idA)
      const cartaB = cartas.find(c => c.id === idB)
      if (!cartaA || !cartaB) return

      const acertou = cartaA.parId === cartaB.parId && cartaA.tipo !== cartaB.tipo
      if (acertou) {
        tocarSom('match')
        const novo = new Set(acertadas)
        novo.add(cartaA.id)
        novo.add(cartaB.id)
        setAcertadas(novo)
        setAbertas([])
        setEstadoMascote('feliz')
        mostrarToast('✨ Par encontrado!')
        window.setTimeout(() => setEstadoMascote('idle'), 800)

        const paresAgora = new Set([...novo]).size / 2
        if (paresAgora === paresTotal) {
          const novoProgresso = completarMinijogo(minijogoId, recompensaXp)
          setXp(novoProgresso.xp)
          setMensagem(`✅ Mandou bem! Você ganhou ${recompensaXp} XP!`)
          tocarSom('win')
          dispararConfete()
        }
      } else {
        tocarSom('miss')
        setTravado(true)
        setShakeIds([idA, idB])
        setShakeToken(t => t + 1)
        setEstadoMascote('triste')
        window.setTimeout(() => setEstadoMascote('idle'), 900)
        window.setTimeout(() => {
          setAbertas([])
          setShakeIds([])
          setTravado(false)
        }, 750)
      }
    }
  }

  function estaAberta(carta: Carta) {
    return abertas.includes(carta.id) || acertadas.has(carta.id)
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
                Minijogo — Memória
              </p>
              <h2 className="text-zinc-800 text-2xl font-extrabold">Combine os pares</h2>
              <p className="text-zinc-600 text-sm leading-relaxed mt-1">
                Encontre o par certo: conceito e código em Python.
              </p>
            </div>
            <div className="shrink-0 flex flex-col items-end gap-2">
              <img
                src={hero}
                alt=""
                className="w-16 h-16 object-contain opacity-90"
                draggable={false}
              />
              <button
                onClick={reiniciar}
                className="flex items-center gap-2 bg-zinc-100 text-zinc-800 px-3 py-2 rounded-xl hover:bg-zinc-200 transition-colors text-sm font-semibold"
              >
                <RotateCcw size={16} />
                Reiniciar
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => selecionarModo('facil')}
              className="px-4 py-2 rounded-2xl text-sm font-extrabold border transition-colors"
              style={{
                backgroundColor: modo === 'facil' ? cores.roxo : '#fff',
                color: modo === 'facil' ? '#fff' : '#111827',
                borderColor: modo === 'facil' ? cores.roxo : 'rgba(0,0,0,0.08)',
              }}
            >
              Fácil (6 cartas)
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => selecionarModo('normal')}
              className="px-4 py-2 rounded-2xl text-sm font-extrabold border transition-colors"
              style={{
                backgroundColor: modo === 'normal' ? cores.roxo : '#fff',
                color: modo === 'normal' ? '#fff' : '#111827',
                borderColor: modo === 'normal' ? cores.roxo : 'rgba(0,0,0,0.08)',
              }}
            >
              Normal (12 cartas)
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => selecionarModo('dificil')}
              className="px-4 py-2 rounded-2xl text-sm font-extrabold border transition-colors"
              style={{
                backgroundColor: modo === 'dificil' ? cores.roxo : '#fff',
                color: modo === 'dificil' ? '#fff' : '#111827',
                borderColor: modo === 'dificil' ? cores.roxo : 'rgba(0,0,0,0.08)',
              }}
            >
              Difícil (18 cartas)
            </motion.button>
            <div className="text-xs text-zinc-500 font-semibold ml-auto">
              +{recompensaXp} XP
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-zinc-700">
              Pares: {paresFeitos}/{paresTotal}
            </div>
            <div className="text-sm text-zinc-500">
              Tentativas: {tentativas}
            </div>
          </div>

          <div className="mt-3">
            <div className="h-3 rounded-full bg-zinc-100 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: cores.roxo }}
                animate={{ width: `${Math.round((paresFeitos / paresTotal) * 100)}%` }}
                transition={{ type: 'spring', stiffness: 140, damping: 20 }}
              />
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <Mascote estado={estadoMascote} />
          </div>

          <div
            className={`mt-4 grid gap-4 ${modo === 'facil' ? 'grid-cols-2 sm:grid-cols-3' : modo === 'normal' ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'}`}
          >
            {cartas.map(carta => {
              const aberta = estaAberta(carta)
              const concluida = acertadas.has(carta.id)
              const agitar = shakeIds.includes(carta.id)
              const chave = agitar ? `${carta.id}-${shakeToken}` : carta.id
              const faceCor = carta.tipo === 'codigo' ? cores.roxo : cores.amarelo
              const conteudoVisivel = carta.tipo === 'codigo' ? resumirCodigo(carta.conteudo) : carta.conteudo

              return (
                <motion.button
                  key={chave}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => virar(carta)}
                  className={`relative rounded-2xl text-left overflow-hidden ${aberta ? 'z-10' : 'z-0'}`}
                  style={{
                    perspective: 900,
                  }}
                >
                  <motion.div
                    animate={agitar ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
                    transition={{ duration: 0.35 }}
                    className="relative aspect-square w-full"
                  >
                    <motion.div
                      className="absolute inset-0 rounded-2xl shadow-md"
                      animate={{ rotateY: aberta ? 0 : 180 }}
                      transition={{ duration: 0.45, ease: 'easeInOut' }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div
                        className="absolute inset-0 rounded-2xl border bg-white p-3 overflow-hidden flex flex-col"
                        style={{
                          backfaceVisibility: 'hidden',
                          borderColor: concluida ? cores.verde : 'rgba(0,0,0,0.08)',
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-xs font-extrabold uppercase tracking-wide" style={{ color: faceCor }}>
                            {carta.tipo === 'codigo' ? 'Código' : 'Conceito'}
                          </div>
                          {concluida && (
                            <div className="text-xs font-bold" style={{ color: cores.verde }}>
                              ✓
                            </div>
                          )}
                        </div>

                        <div className="mt-1 text-[15px] sm:text-sm font-extrabold text-zinc-900 leading-tight break-words">
                          {carta.titulo}
                        </div>

                        <div
                          className={
                            carta.tipo === 'codigo'
                              ? 'mt-2 min-h-0 flex-1 overflow-hidden text-[12px] leading-snug whitespace-pre-wrap break-words font-mono rounded-xl p-2'
                              : 'mt-2 min-h-0 flex-1 overflow-hidden text-[13px] leading-snug text-zinc-700'
                          }
                          style={carta.tipo === 'codigo'
                            ? { backgroundColor: '#f5f3ff', color: '#4c1d95' }
                            : undefined}
                        >
                          {conteudoVisivel}
                        </div>

                        {concluida && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute -top-2 -right-2 rounded-full p-2 shadow-lg"
                            style={{ backgroundColor: cores.verde }}
                          >
                            <Sparkles size={14} color="white" />
                          </motion.div>
                        )}
                      </div>

                      <div
                        className="absolute inset-0 rounded-2xl border p-3 flex items-center justify-center overflow-hidden"
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                          borderColor: 'rgba(255,255,255,0.25)',
                          background: `linear-gradient(135deg, ${cores.roxo} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`,
                        }}
                      >
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="text-4xl"
                        >
                          🐍
                        </motion.div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        <AnimatePresence>
          {mensagem && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="rounded-2xl p-4 text-center font-semibold text-white shadow-lg"
              style={{ backgroundColor: cores.verde }}
            >
              {mensagem}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="rounded-2xl px-4 py-3 text-center font-semibold text-white"
              style={{ backgroundColor: 'rgba(255,255,255,0.16)' }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {completo && (
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={reiniciar}
              className="w-full flex items-center justify-center gap-2 bg-white/20 text-white font-bold py-4 rounded-2xl hover:bg-white/30 transition-colors"
            >
              <RotateCcw size={18} />
              Jogar de novo
            </button>
            <button
              onClick={() => navigate('/mapa')}
              style={{ backgroundColor: cores.roxo }}
              className="w-full flex items-center justify-center gap-2 text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity"
            >
              Voltar ao mapa
            </button>
          </div>
        )}
    </GamerLayout>
  )
}

export default MinijogoMemoriaPage
