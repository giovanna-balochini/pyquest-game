import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Mascote from '../components/Mascote'
import { dispararConfete } from '../components/Confete'
import hero from '../assets/hero.png'
import { carregarProgresso, completarMinijogo } from '../data/progresso'
import GamerLayout from '../components/GamerLayout'

const cores = {
  roxoEscuro: '#3b0764',
  roxo: '#7e22ce',
  verde: '#16a34a',
  amarelo: '#fbbf24',
  vermelho: '#dc2626',
}

type EstadoMascote = 'idle' | 'feliz' | 'triste' | 'pensando'

type Peca = {
  id: string
  texto: string
}

type Fase = {
  id: 'fase-1' | 'fase-2'
  titulo: string
  instrucao: string
  alvo: string[]
  banco: Peca[]
  dica: string
}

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

function montarCodigo(itens: Array<Peca | null>) {
  return itens.map(p => p?.texto ?? '').join('')
}

function mesmoCodigo(a: Array<Peca | null>, b: string[]) {
  const atual = a.map(p => p?.texto ?? '')
  if (atual.length !== b.length) return false
  for (let i = 0; i < b.length; i++) {
    if (atual[i] !== b[i]) return false
  }
  return true
}

function criarFases(): Fase[] {
  return [
    {
      id: 'fase-1',
      titulo: 'Diga olá ao mundo',
      instrucao: 'Monte o comando para mostrar: Olá, mundo!',
      alvo: ['print', '(', '"Olá, mundo!"', ')'],
      banco: embaralhar([
        { id: 'p', texto: 'print' },
        { id: 'lp', texto: '(' },
        { id: 'msg', texto: '"Olá, mundo!"' },
        { id: 'rp', texto: ')' },
        { id: 'x1', texto: 'for' },
        { id: 'x2', texto: 'if' },
        { id: 'x3', texto: 'range(3)' },
      ]),
      dica: 'Dica: começa com print e precisa de parênteses ()',
    },
    {
      id: 'fase-2',
      titulo: 'Ganhe XP',
      instrucao: 'Monte o código para somar 10 pontos: xp += 10',
      alvo: ['xp', ' ', '+=', ' ', '10'],
      banco: embaralhar([
        { id: 'xp', texto: 'xp' },
        { id: 'sp1', texto: ' ' },
        { id: 'op', texto: '+=' },
        { id: 'sp2', texto: ' ' },
        { id: 'n', texto: '10' },
        { id: 'x1', texto: '=' },
        { id: 'x2', texto: 'print' },
      ]),
      dica: 'Dica: use o operador += para “somar e guardar”',
    },
  ]
}

function MinijogoQuebraCabecaPage() {
  const navigate = useNavigate()
  const [xp, setXp] = useState(carregarProgresso().xp)
  const fases = useMemo(() => criarFases(), [])
  const [faseIndex, setFaseIndex] = useState(0)
  const fase = fases[faseIndex]

  const [banco, setBanco] = useState<Peca[]>(() => [...fase.banco])
  const [slots, setSlots] = useState<Array<Peca | null>>(() => Array(fase.alvo.length).fill(null))
  const [estadoMascote, setEstadoMascote] = useState<EstadoMascote>('idle')
  const [mensagem, setMensagem] = useState<string | null>(null)
  const [mostrarDica, setMostrarDica] = useState(false)
  const [dragId, setDragId] = useState<string | null>(null)
  const [highlightSlot, setHighlightSlot] = useState<number | null>(null)
  const toqueRef = useRef(false)

  const completoFase = mesmoCodigo(slots, fase.alvo)
  const codigoAtual = montarCodigo(slots)

  function reiniciarFase(novoIndex = faseIndex) {
    const f = fases[novoIndex]
    setFaseIndex(novoIndex)
    setBanco([...f.banco])
    setSlots(Array(f.alvo.length).fill(null))
    setEstadoMascote('idle')
    setMensagem(null)
    setMostrarDica(false)
    setDragId(null)
    setHighlightSlot(null)
  }

  function pegarNoBanco(id: string) {
    return banco.find(p => p.id === id) ?? null
  }

  function removerDoBanco(id: string) {
    setBanco(b => b.filter(p => p.id !== id))
  }

  function devolverAoBanco(peca: Peca) {
    setBanco(b => [...b, peca])
  }

  function colocarNoSlot(peca: Peca, slotIndex: number) {
    setSlots(s => {
      const atual = s[slotIndex]
      const novo = [...s]
      novo[slotIndex] = peca
      if (atual) devolverAoBanco(atual)
      return novo
    })
    removerDoBanco(peca.id)
  }

  function removerDoSlot(slotIndex: number) {
    setSlots(s => {
      const atual = s[slotIndex]
      if (atual) devolverAoBanco(atual)
      const novo = [...s]
      novo[slotIndex] = null
      return novo
    })
  }

  function tentarConcluir() {
    toqueRef.current = true
    if (completoFase) {
      setEstadoMascote('feliz')
      dispararConfete()
      const isUltima = faseIndex === fases.length - 1
      if (isUltima) {
        const ganho = 60
        const novoProgresso = completarMinijogo('puzzle-1', ganho)
        setXp(novoProgresso.xp)
        setMensagem(`✅ Você montou tudo! +${ganho} XP`)
      } else {
        setMensagem('✅ Boa! Próxima fase liberada!')
      }
    } else {
      setEstadoMascote('triste')
      setMensagem('❌ Quase! Tente trocar as peças.')
      window.setTimeout(() => setEstadoMascote('idle'), 900)
    }
  }

  function irProximaFase() {
    if (faseIndex < fases.length - 1) {
      reiniciarFase(faseIndex + 1)
    } else {
      navigate('/mapa')
    }
  }

  return (
    <GamerLayout maxWidthClassName="max-w-lg">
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
                Minijogo — Quebra-cabeça
              </p>
              <h2 className="text-zinc-800 text-2xl font-extrabold">{fase.titulo}</h2>
              <p className="text-zinc-600 text-sm leading-relaxed mt-1">{fase.instrucao}</p>
            </div>
            <img src={hero} alt="" className="w-16 h-16 object-contain opacity-90" draggable={false} />
          </div>

          <div className="mt-4 flex justify-center">
            <Mascote estado={estadoMascote} />
          </div>

          <div className="mt-4 rounded-3xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-zinc-800">Monte aqui:</p>
              <button
                onClick={() => setMostrarDica(v => !v)}
                className="text-xs font-bold rounded-xl px-3 py-2 bg-zinc-100 hover:bg-zinc-200 transition-colors text-zinc-800"
              >
                {mostrarDica ? 'Fechar dica' : 'Dica'}
              </button>
            </div>

            <AnimatePresence>
              {mostrarDica && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-3 rounded-2xl px-4 py-3 text-sm font-semibold"
                  style={{ backgroundColor: '#f5f3ff', color: '#4c1d95' }}
                >
                  {fase.dica}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 grid grid-cols-6 gap-2">
              {slots.map((slot, i) => (
                <motion.div
                  key={i}
                  onDragOver={e => {
                    e.preventDefault()
                    setHighlightSlot(i)
                  }}
                  onDragLeave={() => setHighlightSlot(null)}
                  onDrop={e => {
                    e.preventDefault()
                    setHighlightSlot(null)
                    const id = e.dataTransfer.getData('text/plain')
                    const peca = pegarNoBanco(id)
                    if (!peca) return
                    colocarNoSlot(peca, i)
                  }}
                  className="rounded-2xl border p-2 h-14 flex items-center justify-center"
                  style={{
                    borderColor: highlightSlot === i ? cores.roxo : 'rgba(0,0,0,0.12)',
                    backgroundColor: slot ? '#fff' : 'rgba(0,0,0,0.02)',
                  }}
                >
                  {slot ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => removerDoSlot(i)}
                      className="w-full h-full rounded-xl px-2 font-mono text-[12px] font-bold text-zinc-900 bg-zinc-100"
                      title="Clique para remover"
                    >
                      {slot.texto}
                    </motion.button>
                  ) : (
                    <div className="text-[10px] font-bold text-zinc-400">🧩</div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl bg-zinc-900 text-green-300 font-mono text-xs px-4 py-3 whitespace-pre-wrap">
              {codigoAtual || '# (monte as peças)'}
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm font-semibold text-zinc-800 mb-2">Peças:</p>
            <div className="flex flex-wrap gap-2">
              {banco.map(peca => (
                <motion.button
                  key={peca.id}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  draggable
                  onDragStartCapture={e => {
                    setDragId(peca.id)
                    e.dataTransfer.setData('text/plain', peca.id)
                    e.dataTransfer.effectAllowed = 'move'
                  }}
                  onDragEndCapture={() => setDragId(null)}
                  onClick={() => {
                    const slotVazio = slots.findIndex(s => s === null)
                    if (slotVazio === -1) return
                    colocarNoSlot(peca, slotVazio)
                  }}
                  className="rounded-2xl px-4 py-2 font-mono text-xs font-bold border"
                  style={{
                    borderColor: dragId === peca.id ? cores.roxo : 'rgba(0,0,0,0.12)',
                    backgroundColor: '#fff',
                    color: '#111827',
                  }}
                  title="Arraste para um slot (ou clique para colocar)"
                >
                  {peca.texto}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => reiniciarFase()}
              className="flex items-center justify-center gap-2 bg-zinc-100 text-zinc-800 font-bold py-3 rounded-2xl hover:bg-zinc-200 transition-colors"
            >
              <RotateCcw size={18} />
              Reiniciar
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={tentarConcluir}
              style={{ backgroundColor: cores.verde }}
              className="flex items-center justify-center gap-2 text-white font-bold py-3 rounded-2xl hover:opacity-90 transition-opacity"
            >
              <Sparkles size={18} />
              Testar
            </motion.button>
          </div>
        </motion.div>

        <AnimatePresence>
          {mensagem && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="rounded-2xl p-4 text-center font-semibold text-white shadow-lg"
              style={{ backgroundColor: completoFase ? cores.verde : cores.vermelho }}
            >
              {mensagem}
            </motion.div>
          )}
        </AnimatePresence>

        {completoFase && (
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={irProximaFase}
            style={{ backgroundColor: cores.roxo }}
            className="w-full flex items-center justify-center gap-2 text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity"
          >
            <Sparkles size={18} />
            {faseIndex < fases.length - 1 ? 'Próxima fase' : 'Voltar ao mapa'}
          </motion.button>
        )}
    </GamerLayout>
  )
}

export default MinijogoQuebraCabecaPage
