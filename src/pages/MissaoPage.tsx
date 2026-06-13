import { ArrowLeft, Play, Loader, ChevronRight, Bot } from 'lucide-react'
import { useNavigate, useSearchParams, type NavigateFunction } from 'react-router-dom'
import { useMemo, useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { missoes, type Missao } from '../data/missoes'
import { completarMissao, carregarCodigoMissao, carregarProgresso, salvarCodigoMissao } from '../data/progresso'
import Mascote from '../components/Mascote'
import { dispararConfete } from '../components/Confete'
import TutorIA from '../components/TutorIA'
import GamerLayout from '../components/GamerLayout'

const cores = {
  roxoEscuro: '#3b0764',
  roxo: '#7e22ce',
  verde: '#16a34a',
  amarelo: '#fbbf24',
  vermelho: '#dc2626',
}

type PyodideRunner = {
  runPythonAsync: (code: string) => Promise<unknown>
}

type EstadoMascote = 'idle' | 'feliz' | 'triste' | 'pensando'

type PyodideRef = {
  current: PyodideRunner | null
}

type MissaoConteudoProps = {
  navigate: NavigateFunction
  missaoId: number
  missao: Missao
  missaoAnterior?: Missao
  proximaMissao?: Missao
  pyodideCarregado: boolean
  pyodideRef: PyodideRef
  xp: number
  setXp: (xp: number) => void
}

type ModoEntrada = 'texto' | 'blocos'

type PecaBloco = {
  id: string
  rotulo: string
  texto: string
}

function uid() {
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`
}

function codigoDoPrograma(programa: PecaBloco[]) {
  return programa.map(p => p.texto).join('')
}

function MissaoConteudo({
  navigate,
  missaoId,
  missao,
  missaoAnterior,
  proximaMissao,
  pyodideCarregado,
  pyodideRef,
  xp,
  setXp,
}: MissaoConteudoProps) {
  const codigoInicial = useMemo(() => carregarCodigoMissao(missao.id, missao.codigoInicial ?? ''), [missao.codigoInicial, missao.id])
  const [codigo, setCodigo] = useState(() => codigoInicial)
  const [resultado, setResultado] = useState<string | null>(null)
  const [sucesso, setSucesso] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [estadoMascote, setEstadoMascote] = useState<EstadoMascote>('idle')
  const [mostrarTutor, setMostrarTutor] = useState(false)
  const [modoEntrada, setModoEntrada] = useState<ModoEntrada>('texto')
  const [mostrarPython, setMostrarPython] = useState(false)
  const [programa, setPrograma] = useState<PecaBloco[]>(() =>
    codigoInicial.trim().length > 0 ? [{ id: uid(), rotulo: 'seu código', texto: codigoInicial }] : [],
  )
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  useEffect(() => {
    const codigoRestaurado = carregarCodigoMissao(missao.id, missao.codigoInicial ?? '')
    setCodigo(codigoRestaurado)
    setPrograma(codigoRestaurado.trim().length > 0 ? [{ id: uid(), rotulo: 'seu código', texto: codigoRestaurado }] : [])
    setResultado(null)
    setSucesso(false)
    setMostrarTutor(false)
    setMostrarPython(false)
    setEstadoMascote('idle')
  }, [missao.codigoInicial, missao.id])

  useEffect(() => {
    salvarCodigoMissao(missao.id, codigo)
  }, [codigo, missao.id])

  const blocos = useMemo(() => {
    const base = [
      { rotulo: 'nova linha', texto: '\n' },
      { rotulo: 'indent', texto: '  ' },
    ]

    if (missao.mundoId === 1) {
      const comuns = [
        { rotulo: 'print()', texto: 'print("")' },
        { rotulo: '""', texto: '""' },
        { rotulo: 'Olá, mundo!', texto: 'Olá, mundo!' },
        { rotulo: '42', texto: '42' },
        { rotulo: '10 + 5', texto: '10 + 5' },
      ]

      return [...comuns, ...base]
    }

    if (missao.mundoId === 2) {
      const comuns = [
        { rotulo: 'if', texto: 'if ' },
        { rotulo: 'print()', texto: 'print("")' },
        { rotulo: ':', texto: ':\n  ' },
        { rotulo: 'else:', texto: 'else:\n  ' },
        { rotulo: 'elif', texto: 'elif ' },
        { rotulo: '10 > 5', texto: '10 > 5' },
        { rotulo: '3 > 10', texto: '3 > 10' },
        { rotulo: '% 2 == 0', texto: '% 2 == 0' },
        { rotulo: '==', texto: '==' },
        { rotulo: '!=', texto: '!=' },
        { rotulo: '>=', texto: '>=' },
        { rotulo: '<=', texto: '<=' },
        { rotulo: '>', texto: '>' },
        { rotulo: '<', texto: '<' },
        { rotulo: 'numero', texto: 'numero' },
        { rotulo: '7', texto: '7' },
        { rotulo: '2', texto: '2' },
        { rotulo: 'maior', texto: 'maior' },
        { rotulo: 'menor', texto: 'menor' },
        { rotulo: 'sim', texto: 'sim' },
        { rotulo: 'não', texto: 'não' },
        { rotulo: 'par', texto: 'par' },
        { rotulo: 'impar', texto: 'impar' },
      ]

      return [...comuns, ...base]
    }

    if (missao.mundoId === 3) {
      const comuns = [
        { rotulo: 'for i in range()', texto: 'for i in range(1, 6):\n  print(i)' },
        { rotulo: 'range(1, 6)', texto: 'range(1, 6)' },
        { rotulo: 'print(i)', texto: 'print(i)' },
        { rotulo: '2 * i', texto: '2 * i' },
        { rotulo: 'print(2 * i)', texto: 'print(2 * i)' },
      ]

      return [...comuns, ...base]
    }

    if (missao.mundoId === 4) {
      const comuns = [
        { rotulo: 'frutas', texto: 'frutas' },
        { rotulo: '=', texto: ' = ' },
        { rotulo: '[]', texto: '[]' },
        { rotulo: '["maçã","banana","uva"]', texto: '["maçã", "banana", "uva"]' },
        { rotulo: 'append()', texto: '.append("")' },
        { rotulo: '"pera"', texto: '"pera"' },
        { rotulo: 'len()', texto: 'len()' },
        { rotulo: 'print()', texto: 'print()' },
        { rotulo: 'frutas[0]', texto: 'frutas[0]' },
        { rotulo: 'frutas[-1]', texto: 'frutas[-1]' },
        { rotulo: '()', texto: '()' },
        { rotulo: '{ }', texto: '{}' },
        { rotulo: 'add()', texto: '.add()' },
      ]

      return [...comuns, ...base]
    }

    if (missao.mundoId === 5) {
      const comuns = [
        { rotulo: 'def', texto: 'def ' },
        { rotulo: '():', texto: '():\n  ' },
        { rotulo: 'return', texto: 'return ' },
        { rotulo: 'print()', texto: 'print()' },
        { rotulo: '"oi"', texto: '"oi"' },
        { rotulo: '"Olá, "', texto: '"Olá, "' },
        { rotulo: '"!"', texto: '"!"' },
        { rotulo: 'saudacao', texto: 'saudacao' },
        { rotulo: 'somar', texto: 'somar' },
        { rotulo: 'dobro', texto: 'dobro' },
        { rotulo: 'nome', texto: 'nome' },
        { rotulo: 'a', texto: 'a' },
        { rotulo: 'b', texto: 'b' },
        { rotulo: '2', texto: '2' },
        { rotulo: '3', texto: '3' },
        { rotulo: '7', texto: '7' },
        { rotulo: '+', texto: ' + ' },
        { rotulo: '* 2', texto: ' * 2' },
        { rotulo: '(', texto: '(' },
        { rotulo: ')', texto: ')' },
        { rotulo: ',', texto: ', ' },
      ]

      return [...comuns, ...base]
    }

    return base
  }, [missao.mundoId])

  const paletaBlocos = useMemo<PecaBloco[]>(() => {
    const base = [
      { id: 'nl', rotulo: 'nova linha', texto: '\n' },
      { id: 'ind', rotulo: 'indent', texto: '  ' },
    ]

    if (missao.mundoId === 1) {
      return [
        { id: 'p1', rotulo: 'print(', texto: 'print(' },
        { id: 'p2', rotulo: ')', texto: ')' },
        { id: 'p3', rotulo: '"Olá, mundo!"', texto: '"Olá, mundo!"' },
        { id: 'p4', rotulo: '"Meu nome"', texto: '"Meu nome"' },
        { id: 'p5', rotulo: '42', texto: '42' },
        { id: 'p6', rotulo: '10', texto: '10' },
        { id: 'p7', rotulo: '5', texto: '5' },
        { id: 'p8', rotulo: '+', texto: ' + ' },
        { id: 'p9', rotulo: 'input(', texto: 'input(' },
        { id: 'p10', rotulo: '"?"', texto: '"?"' },
        ...base,
      ]
    }

    if (missao.mundoId === 2) {
      return [
        { id: 'i1', rotulo: 'if', texto: 'if ' },
        { id: 'i2', rotulo: 'elif', texto: 'elif ' },
        { id: 'i3', rotulo: 'else:', texto: 'else:\n  ' },
        { id: 'i4', rotulo: ':', texto: ':\n  ' },
        { id: 'i5', rotulo: 'print(', texto: 'print(' },
        { id: 'i6', rotulo: ')', texto: ')' },
        { id: 'i7', rotulo: '10', texto: '10' },
        { id: 'i8', rotulo: '5', texto: '5' },
        { id: 'i9', rotulo: '3', texto: '3' },
        { id: 'i10', rotulo: 'numero', texto: 'numero' },
        { id: 'i11', rotulo: '=', texto: ' = ' },
        { id: 'i12', rotulo: '7', texto: '7' },
        { id: 'i13', rotulo: '%', texto: ' % ' },
        { id: 'i14', rotulo: '2', texto: '2' },
        { id: 'i15', rotulo: '==', texto: ' == ' },
        { id: 'i16', rotulo: '!=', texto: ' != ' },
        { id: 'i17', rotulo: '>', texto: ' > ' },
        { id: 'i18', rotulo: '<', texto: ' < ' },
        { id: 'i19', rotulo: '>=', texto: ' >= ' },
        { id: 'i20', rotulo: '<=', texto: ' <= ' },
        { id: 'i21', rotulo: '"maior"', texto: '"maior"' },
        { id: 'i22', rotulo: '"menor"', texto: '"menor"' },
        { id: 'i23', rotulo: '"sim"', texto: '"sim"' },
        { id: 'i24', rotulo: '"não"', texto: '"não"' },
        { id: 'i25', rotulo: '"par"', texto: '"par"' },
        { id: 'i26', rotulo: '"impar"', texto: '"impar"' },
        { id: 'i27', rotulo: 'for', texto: 'for ' },
        { id: 'i28', rotulo: 'while', texto: 'while ' },
        ...base,
      ]
    }

    if (missao.mundoId === 3) {
      return [
        { id: 'l1', rotulo: 'for', texto: 'for ' },
        { id: 'l2', rotulo: 'i', texto: 'i' },
        { id: 'l3', rotulo: 'in', texto: ' in ' },
        { id: 'l4', rotulo: 'range(', texto: 'range(' },
        { id: 'l5', rotulo: ')', texto: ')' },
        { id: 'l6', rotulo: '1', texto: '1' },
        { id: 'l7', rotulo: '6', texto: '6' },
        { id: 'l8', rotulo: ',', texto: ', ' },
        { id: 'l9', rotulo: ':', texto: ':\n  ' },
        { id: 'l10', rotulo: 'print(', texto: 'print(' },
        { id: 'l11', rotulo: 'i', texto: 'i' },
        { id: 'l12', rotulo: '2', texto: '2' },
        { id: 'l13', rotulo: '*', texto: ' * ' },
        { id: 'l14', rotulo: 'break', texto: 'break' },
        ...base,
      ]
    }

    if (missao.mundoId === 4) {
      return [
        { id: 't1', rotulo: 'frutas', texto: 'frutas' },
        { id: 't2', rotulo: '=', texto: ' = ' },
        { id: 't3', rotulo: '[', texto: '[' },
        { id: 't4', rotulo: ']', texto: ']' },
        { id: 't5', rotulo: '"maçã"', texto: '"maçã"' },
        { id: 't6', rotulo: '"banana"', texto: '"banana"' },
        { id: 't7', rotulo: '"uva"', texto: '"uva"' },
        { id: 't8', rotulo: '"pera"', texto: '"pera"' },
        { id: 't9', rotulo: ',', texto: ', ' },
        { id: 't10', rotulo: '.append(', texto: '.append(' },
        { id: 't11', rotulo: 'print(', texto: 'print(' },
        { id: 't12', rotulo: 'len(', texto: 'len(' },
        { id: 't13', rotulo: ')', texto: ')' },
        { id: 't14', rotulo: 'frutas[0]', texto: 'frutas[0]' },
        { id: 't15', rotulo: 'frutas[-1]', texto: 'frutas[-1]' },
        { id: 't16', rotulo: '{}', texto: '{}' },
        { id: 't17', rotulo: '.add(', texto: '.add(' },
        ...base,
      ]
    }

    if (missao.mundoId === 5) {
      return [
        { id: 'f1', rotulo: 'def', texto: 'def ' },
        { id: 'f2', rotulo: 'saudacao', texto: 'saudacao' },
        { id: 'f3', rotulo: 'somar', texto: 'somar' },
        { id: 'f4', rotulo: 'dobro', texto: 'dobro' },
        { id: 'f5', rotulo: '(nome)', texto: '(nome)' },
        { id: 'f6', rotulo: '(a, b)', texto: '(a, b)' },
        { id: 'f7', rotulo: '():', texto: '():\n  ' },
        { id: 'f8', rotulo: 'return', texto: 'return ' },
        { id: 'f9', rotulo: 'print(', texto: 'print(' },
        { id: 'f10', rotulo: ')', texto: ')' },
        { id: 'f11', rotulo: '"oi"', texto: '"oi"' },
        { id: 'f12', rotulo: '"Olá, "', texto: '"Olá, "' },
        { id: 'f13', rotulo: 'nome', texto: 'nome' },
        { id: 'f14', rotulo: '"!"', texto: '"!"' },
        { id: 'f15', rotulo: '+', texto: ' + ' },
        { id: 'f16', rotulo: '* 2', texto: ' * 2' },
        { id: 'f17', rotulo: '2', texto: '2' },
        { id: 'f18', rotulo: '3', texto: '3' },
        { id: 'f19', rotulo: '7', texto: '7' },
        { id: 'f20', rotulo: 'class', texto: 'class ' },
        ...base,
      ]
    }

    return base
  }, [missao.mundoId])

  function adicionarPecaBloco(peca: PecaBloco) {
    setPrograma(p => {
      const novo = [...p, { id: uid(), rotulo: peca.rotulo, texto: peca.texto }]
      setCodigo(codigoDoPrograma(novo))
      return novo
    })
  }

  function moverPecaBloco(origem: number, destino: number) {
    setPrograma(p => {
      if (origem === destino) return p
      if (origem < 0 || destino < 0) return p
      if (origem >= p.length || destino >= p.length) return p
      const copia = [...p]
      const [item] = copia.splice(origem, 1)
      copia.splice(destino, 0, item)
      setCodigo(codigoDoPrograma(copia))
      return copia
    })
  }

  function removerPecaBloco(indice: number) {
    setPrograma(p => {
      const novo = p.filter((_, i) => i !== indice)
      setCodigo(codigoDoPrograma(novo))
      return novo
    })
  }

  function inserir(texto: string) {
    const el = textareaRef.current
    if (!el) {
      setCodigo(c => c + texto)
      return
    }

    const inicio = el.selectionStart ?? codigo.length
    const fim = el.selectionEnd ?? codigo.length
    const novo = codigo.slice(0, inicio) + texto + codigo.slice(fim)
    setCodigo(novo)

    const pos = inicio + texto.length
    window.requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(pos, pos)
    })
  }

  async function executarCodigo() {
    if (!pyodideCarregado) return
    const pyodide = pyodideRef.current
    if (!pyodide) return
    setCarregando(true)
    setResultado(null)
    setEstadoMascote('pensando')

    try {
      await pyodide.runPythonAsync(`
import sys
from io import StringIO
sys.stdout = StringIO()
      `)
      await pyodide.runPythonAsync(codigo)
      const output = await pyodide.runPythonAsync(`sys.stdout.getvalue()`)
      const outputLimpo = String(output).trim()

      if (missao.validar(outputLimpo)) {
        setResultado(`✅ Correto! Seu código imprimiu: "${outputLimpo}"`)
        setSucesso(true)
        setEstadoMascote('feliz')
        dispararConfete()
        const novoProgresso = completarMissao(missao.id, 50)
        setXp(novoProgresso.xp)
      } else if (outputLimpo === '') {
        setResultado('❌ Seu código não imprimiu nada. Use print()!')
        setSucesso(false)
        setEstadoMascote('triste')
      } else {
        setResultado(`❌ Quase! Seu código imprimiu: "${outputLimpo}"`)
        setSucesso(false)
        setEstadoMascote('triste')
      }
    } catch (erro: unknown) {
      const mensagem = erro instanceof Error ? erro.message : String(erro)
      setResultado(`🐛 Erro: ${mensagem}`)
      setSucesso(false)
      setEstadoMascote('triste')
    }

    setCarregando(false)
  }

  return (
    <GamerLayout>

        {/* Cabeçalho */}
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

        {/* Barra de progresso */}
        <div className="flex gap-1">
          {missoes.map(m => (
            <motion.div
              key={m.id}
              className="h-2 flex-1 rounded-full"
              animate={{
                backgroundColor: m.id <= missaoId ? cores.amarelo : 'rgba(255,255,255,0.2)',
              }}
              transition={{ duration: 0.4 }}
            />
          ))}
        </div>

        {/* Mascote */}
        <div className="flex justify-center py-2">
          <Mascote estado={estadoMascote} />
        </div>

        {/* Enunciado */}
        <motion.div
          key={missaoId}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl p-6 shadow-xl"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{missao.mundoEmoji}</span>
            <span style={{ color: cores.roxo }} className="text-sm font-semibold uppercase tracking-wide">
              {missao.mundo} — Missão {missao.id}
            </span>
          </div>
          <h2 className="text-zinc-800 text-xl font-bold mb-2">{missao.titulo}</h2>
          <p className="text-zinc-600 text-sm leading-relaxed">{missao.descricao}</p>
          <p className="mt-3 text-xs font-semibold text-zinc-500">
            Seu código desta missão fica salvo automaticamente para você continuar depois.
          </p>
        </motion.div>

        {/* Status Pyodide */}
        {!pyodideCarregado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/10 rounded-xl px-4 py-3 flex items-center gap-3"
          >
            <Loader size={16} className="text-white animate-spin" />
            <span className="text-white text-sm">Carregando Python... aguarde</span>
          </motion.div>
        )}

        {/* Editor */}
        <div className="bg-zinc-900 rounded-3xl overflow-hidden shadow-xl border border-white/10">
          <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="text-zinc-400 text-xs ml-2">missao.py</span>
            <div className="ml-auto flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  const proximo: ModoEntrada = modoEntrada === 'texto' ? 'blocos' : 'texto'
                  setResultado(null)
                  setSucesso(false)
                  setMostrarTutor(false)
                  setModoEntrada(proximo)
                  setMostrarPython(false)
                  setEstadoMascote('idle')
                  if (proximo === 'blocos') {
                    const novoPrograma =
                      codigo.trim().length > 0 ? [{ id: uid(), rotulo: 'seu código', texto: codigo }] : []
                    setPrograma(novoPrograma)
                    setCodigo(codigoDoPrograma(novoPrograma))
                  }
                }}
                className="px-3 py-1 rounded-xl text-xs font-extrabold bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                {modoEntrada === 'texto' ? 'Modo Blocos' : 'Modo Texto'}
              </motion.button>
              {modoEntrada === 'blocos' && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setMostrarPython(v => !v)}
                  className="px-3 py-1 rounded-xl text-xs font-extrabold bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  {mostrarPython ? 'Esconder Python' : 'Ver Python'}
                </motion.button>
              )}
            </div>
          </div>

          {modoEntrada === 'texto' && (
            <textarea
              ref={textareaRef}
              value={codigo}
              onChange={e => setCodigo(e.target.value)}
              placeholder="# Escreva seu código Python aqui..."
              className="w-full bg-zinc-900 text-green-400 font-mono text-sm p-4 outline-none resize-none"
              rows={8}
              spellCheck={false}
            />
          )}

          {modoEntrada === 'blocos' && (
            <div className="p-4 flex flex-col gap-3">
              <div
                className="rounded-2xl border border-white/10 bg-white/5 p-3"
                onDragOver={e => e.preventDefault()}
                onDrop={e => {
                  e.preventDefault()
                  const payload = e.dataTransfer.getData('text/plain')
                  if (!payload) return
                  if (payload.startsWith('builder:')) {
                    const origem = Number(payload.replace('builder:', ''))
                    if (Number.isNaN(origem)) return
                    moverPecaBloco(origem, programa.length - 1)
                    return
                  }
                  const peca = paletaBlocos.find(p => p.id === payload)
                  if (!peca) return
                  adicionarPecaBloco(peca)
                }}
              >
                <div className="text-white/80 text-xs font-extrabold uppercase tracking-wide mb-2">Monte com peças</div>
                <div className="flex flex-wrap gap-2 min-h-12">
                  {programa.length === 0 && (
                    <div className="text-white/60 text-sm font-semibold">Arraste ou clique nas peças abaixo 🧩</div>
                  )}
                  {programa.map((p, index) => (
                    <motion.button
                      key={p.id}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => removerPecaBloco(index)}
                      draggable
                      onDragStartCapture={e => {
                        e.dataTransfer.setData('text/plain', `builder:${index}`)
                        e.dataTransfer.effectAllowed = 'move'
                      }}
                      onDragOver={e => e.preventDefault()}
                      onDrop={e => {
                        e.preventDefault()
                        const payload = e.dataTransfer.getData('text/plain')
                        if (!payload) return
                        if (!payload.startsWith('builder:')) return
                        const origem = Number(payload.replace('builder:', ''))
                        if (Number.isNaN(origem)) return
                        moverPecaBloco(origem, index)
                      }}
                      className="px-3 py-2 rounded-2xl bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
                      title="Clique para remover (arraste para mover)"
                    >
                      {p.rotulo}
                    </motion.button>
                  ))}
                </div>
              </div>

              {mostrarPython && (
                <div className="rounded-2xl border border-white/10 bg-black/30 p-3 text-green-300 font-mono text-sm whitespace-pre-wrap">
                  {codigo.trim().length > 0 ? codigo : '# (monte as peças acima)'}
                </div>
              )}
            </div>
          )}
        </div>

        {modoEntrada === 'texto' && (
          <div className="flex flex-wrap gap-2">
            {blocos.map(b => (
              <motion.button
                key={b.rotulo}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => inserir(b.texto)}
                className="px-3 py-2 rounded-2xl bg-white/15 text-white text-sm font-semibold hover:bg-white/25 transition-colors"
              >
                {b.rotulo}
              </motion.button>
            ))}
          </div>
        )}

        {modoEntrada === 'blocos' && (
          <div className="flex flex-wrap gap-2">
            {paletaBlocos.map(b => (
              <motion.button
                key={b.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => adicionarPecaBloco(b)}
                draggable
                onDragStartCapture={e => {
                  e.dataTransfer.setData('text/plain', b.id)
                  e.dataTransfer.effectAllowed = 'copy'
                }}
                className="px-3 py-2 rounded-2xl bg-white/15 text-white text-sm font-semibold hover:bg-white/25 transition-colors"
                title="Clique para adicionar (ou arraste para cima)"
              >
                {b.rotulo}
              </motion.button>
            ))}
          </div>
        )}

        {/* Resultado */}
        <AnimatePresence>
          {resultado && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="rounded-2xl p-4 text-center font-semibold text-white"
              style={{ backgroundColor: sucesso ? cores.verde : cores.vermelho }}
            >
              {resultado}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap gap-3">
          {missaoAnterior && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setMostrarTutor(false)
                navigate(`/missao?id=${missaoAnterior.id}`)
              }}
              className="flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 font-bold text-white hover:bg-white/25 transition-colors"
            >
              <ArrowLeft size={18} />
              Missão anterior
            </motion.button>
          )}

          <AnimatePresence>
            {sucesso && proximaMissao && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => {
                  setMostrarTutor(false)
                  navigate(`/missao?id=${proximaMissao.id}`)
                }}
                style={{ backgroundColor: cores.roxo }}
                className="flex-1 flex items-center justify-center gap-2 text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity"
              >
                Próxima missão
                <ChevronRight size={20} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {mostrarTutor && (
            <TutorIA
              missaoTitulo={missao.titulo}
              missaoDescricao={missao.descricao}
              codigoAluno={codigo}
              onFechar={() => setMostrarTutor(false)}
            />
          )}
        </AnimatePresence>

        {/* Botões */}
        <div className="flex gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMostrarTutor(v => !v)}
            className="flex items-center gap-2 bg-white/20 text-white px-4 py-3 rounded-xl hover:bg-white/30 transition-colors"
          >
            <Bot size={18} />
            Tutor IA
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={executarCodigo}
            disabled={!pyodideCarregado || carregando}
            style={{ backgroundColor: cores.verde }}
            className="flex-1 flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {carregando ? <Loader size={18} className="animate-spin" /> : <Play size={18} />}
            {carregando ? 'Executando...' : 'Executar'}
          </motion.button>
        </div>

    </GamerLayout>
  )
}

function MissaoPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const missaoId = Number(searchParams.get('id') ?? 1)
  const missao = missoes.find(m => m.id === missaoId) ?? missoes[0]
  const missaoAnterior = missoes.find(m => m.id === missaoId - 1)
  const proximaMissao = missoes.find(m => m.id === missaoId + 1)

  const [pyodideCarregado, setPyodideCarregado] = useState(false)
  const [xp, setXp] = useState(carregarProgresso().xp)
  const pyodideRef = useRef<PyodideRunner | null>(null)

  useEffect(() => {
    async function carregarPyodide() {
      const { loadPyodide } = await import('pyodide')
      pyodideRef.current = (await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.29.4/full/',
      })) as PyodideRunner
      setPyodideCarregado(true)
    }
    carregarPyodide()
  }, [])

  return (
    <MissaoConteudo
      key={missaoId}
      navigate={navigate}
      missaoId={missaoId}
      missao={missao}
      missaoAnterior={missaoAnterior}
      proximaMissao={proximaMissao}
      pyodideCarregado={pyodideCarregado}
      pyodideRef={pyodideRef}
      xp={xp}
      setXp={setXp}
    />
  )
}

export default MissaoPage
