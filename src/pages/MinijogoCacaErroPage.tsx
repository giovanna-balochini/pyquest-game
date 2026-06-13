import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Bug, CheckCircle2, RotateCcw, Volume2 } from 'lucide-react'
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

type CasoBase = {
  id: string
  titulo: string
  instrucao: string
  codigo: string
  opcoes: string[]
  correta: string
}

type Caso = {
  id: string
  titulo: string
  instrucao: string
  codigo: string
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

function prepararCaso(base: CasoBase): Caso {
  const opcoes = embaralhar(base.opcoes)
  const correta = opcoes.indexOf(base.correta)
  return { id: base.id, titulo: base.titulo, instrucao: base.instrucao, codigo: base.codigo, opcoes, correta }
}

function MinijogoCacaErroPage() {
  const navigate = useNavigate()
  const [xp, setXp] = useState(carregarProgresso().xp)
  const casosBase = useMemo<CasoBase[]>(
    () => [
      {
        id: 'c1',
        titulo: 'Parênteses',
        instrucao: 'Qual é o erro no código?',
        codigo: 'print "Oi!"',
        opcoes: ['Faltou () no print', 'Faltou aspas', 'Faltou if', 'Faltou range'],
        correta: 'Faltou () no print',
      },
      {
        id: 'c2',
        titulo: 'Dois pontos',
        instrucao: 'Qual é o erro no if?',
        codigo: 'if 10 > 5\n  print("maior")',
        opcoes: ['Faltou : no final do if', 'Faltou else', 'Faltou print', 'Faltou número'],
        correta: 'Faltou : no final do if',
      },
      {
        id: 'c3',
        titulo: 'Indentação',
        instrucao: 'Qual é o problema?',
        codigo: 'for i in range(3):\nprint(i)',
        opcoes: ['Faltou indentação no print', 'Faltou range', 'Faltou if', 'Faltou vírgula'],
        correta: 'Faltou indentação no print',
      },
      {
        id: 'c4',
        titulo: 'Lista ou tupla',
        instrucao: 'O que está errado?',
        codigo: 'frutas = ("maçã", "banana")\nfrutas.append("uva")',
        opcoes: ['Tupla não tem append (use lista [])', 'Faltou print', 'Faltou for', 'Faltou return'],
        correta: 'Tupla não tem append (use lista [])',
      },
      {
        id: 'c5',
        titulo: 'Igualdade',
        instrucao: 'Qual é o bug no if?',
        codigo: 'x = 3\nif x = 3:\n  print("ok")',
        opcoes: ['Usou = no lugar de ==', 'Faltou else', 'Faltou range', 'Faltou aspas'],
        correta: 'Usou = no lugar de ==',
      },
      {
        id: 'c6',
        titulo: 'For sem in',
        instrucao: 'O que está faltando?',
        codigo: 'for i range(3):\n  print(i)',
        opcoes: ['Faltou "in"', 'Faltou if', 'Faltou print', 'Faltou return'],
        correta: 'Faltou "in"',
      },
      {
        id: 'c7',
        titulo: 'Parêntese final',
        instrucao: 'Qual é o erro?',
        codigo: 'print("Oi!"',
        opcoes: ['Faltou fechar )', 'Faltou abrir (', 'Faltou dois pontos', 'Faltou for'],
        correta: 'Faltou fechar )',
      },
      {
        id: 'c8',
        titulo: 'Aspas',
        instrucao: 'Qual é o bug?',
        codigo: 'nome = "Ana\nprint(nome)',
        opcoes: ['Faltou fechar aspas', 'Faltou fechar )', 'Faltou ==', 'Faltou range'],
        correta: 'Faltou fechar aspas',
      },
      {
        id: 'c9',
        titulo: 'Função',
        instrucao: 'O que está faltando no def?',
        codigo: 'def soma(a, b)\n  return a + b',
        opcoes: ['Faltou : no final do def', 'Faltou print', 'Faltou else', 'Faltou número'],
        correta: 'Faltou : no final do def',
      },
      {
        id: 'c10',
        titulo: 'Range',
        instrucao: 'Qual é o problema?',
        codigo: 'for i in range:\n  print(i)',
        opcoes: ['range precisa de ()', 'Faltou else', 'Faltou return', 'Faltou lista'],
        correta: 'range precisa de ()',
      },
      {
        id: 'c11',
        titulo: 'Dicionário',
        instrucao: 'Qual é o bug?',
        codigo: 'pontos = {"ana": 10}\nprint(pontos[ana])',
        opcoes: ['Faltou aspas em "ana"', 'Faltou () no print', 'Faltou ==', 'Faltou for'],
        correta: 'Faltou aspas em "ana"',
      },
      {
        id: 'c12',
        titulo: 'Append',
        instrucao: 'O que está errado?',
        codigo: 'frutas = ["maçã"]\nfrutas.append["banana"]',
        opcoes: ['append usa () e não []', 'Faltou print', 'Faltou range', 'Faltou if'],
        correta: 'append usa () e não []',
      },
    ],
    [],
  )

  function criarCasos(): Caso[] {
    return embaralhar(casosBase).map(prepararCaso)
  }

  const [casos, setCasos] = useState<Caso[]>(() => criarCasos())

  const [idx, setIdx] = useState(0)
  const caso = casos[idx]
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const [travado, setTravado] = useState(false)
  const [estadoMascote, setEstadoMascote] = useState<EstadoMascote>('idle')
  const [toast, setToast] = useState<string | null>(null)

  const acertou = selecionada !== null && selecionada === caso.correta
  const terminou = idx === casos.length - 1 && acertou

  function resetar() {
    setCasos(criarCasos())
    setIdx(0)
    setSelecionada(null)
    setTravado(false)
    setEstadoMascote('idle')
    setToast(null)
  }

  function escolher(i: number) {
    if (travado) return
    if (selecionada !== null) return
    setSelecionada(i)
    setTravado(true)
    setEstadoMascote('pensando')
    window.setTimeout(() => {
      if (i === caso.correta) {
        setEstadoMascote('feliz')
        setToast('✅ Achou o bug!')
        if (idx === casos.length - 1) {
          const ganho = 70
          const novo = completarMinijogo('caca-1', ganho)
          setXp(novo.xp)
          dispararConfete()
          setToast(`🎉 Você completou! +${ganho} XP`)
        }
      } else {
        setEstadoMascote('triste')
        setToast('❌ Ainda não. Tente outra opção.')
      }
      window.setTimeout(() => {
        setEstadoMascote('idle')
        setTravado(false)
        if (i !== caso.correta) setSelecionada(null)
      }, 700)
    }, 220)
  }

  function proxima() {
    if (!acertou) return
    if (idx >= casos.length - 1) return
    setIdx(v => v + 1)
    setSelecionada(null)
    setToast(null)
  }

  const progresso = Math.round(((idx + (acertou ? 1 : 0)) / casos.length) * 100)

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
              Minijogo — Caça-erro
            </p>
            <h2 className="text-zinc-800 text-2xl font-extrabold">{caso.titulo}</h2>
            <p className="text-zinc-600 text-sm leading-relaxed mt-1">{caso.instrucao}</p>
          </div>
          <div className="shrink-0 flex flex-col items-end gap-2">
            <img src={hero} alt="" className="w-16 h-16 object-contain opacity-90" draggable={false} />
            <button
              type="button"
              onClick={() => falar(`${caso.titulo}. ${caso.instrucao}`)}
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
          {caso.codigo}
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {caso.opcoes.map((op, i) => {
            const marcada = selecionada === i
            const correta = selecionada !== null && marcada && i === caso.correta
            const errada = selecionada !== null && marcada && i !== caso.correta
            const cor = correta ? cores.verde : errada ? cores.vermelho : '#fff'
            const textoCor = correta || errada ? '#fff' : '#111827'
            return (
              <motion.button
                key={op}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => escolher(i)}
                className="rounded-2xl px-4 py-4 font-extrabold border shadow-sm text-left"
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
            {terminou ? <CheckCircle2 size={18} /> : <Bug size={18} />}
            {terminou ? 'Concluído' : 'Próxima'}
          </motion.button>
        </div>
      </motion.div>
    </GamerLayout>
  )
}

export default MinijogoCacaErroPage
