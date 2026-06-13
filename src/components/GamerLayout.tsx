import { AnimatePresence, motion } from 'framer-motion'
import { Contrast, Settings, Type, Volume2, X } from 'lucide-react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { carregarProgresso, fundoCssPorId } from '../data/progresso'

type Props = {
  children: ReactNode
  maxWidthClassName?: string
}

const cores = {
  roxoEscuro: '#3b0764',
  roxo: '#7e22ce',
  amarelo: '#fbbf24',
}

function GamerLayout({ children, maxWidthClassName }: Props) {
  const [painelAberto, setPainelAberto] = useState(false)
  const [fundoId, setFundoId] = useState(() => carregarProgresso().equipadoFundo ?? 'fundo-roxo')
  const [tamanhoTexto, setTamanhoTexto] = useState<'0' | '1' | '2'>(() => {
    const salvo = localStorage.getItem('pyquest-a11y-font')
    if (salvo === '0' || salvo === '1' || salvo === '2') return salvo
    const legado = localStorage.getItem('pyquest-a11y-large') === '1'
    return legado ? '1' : '0'
  })
  const [altoContraste, setAltoContraste] = useState(() => localStorage.getItem('pyquest-a11y-contrast') === '1')
  const [narracao, setNarracao] = useState(() => localStorage.getItem('pyquest-a11y-voice') === '1')

  useEffect(() => {
    function sync() {
      setFundoId(carregarProgresso().equipadoFundo ?? 'fundo-roxo')
    }
    window.addEventListener('pyquest-progresso', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('pyquest-progresso', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('pyquest-a11y-font', tamanhoTexto)
    localStorage.setItem('pyquest-a11y-large', tamanhoTexto === '0' ? '0' : '1')
  }, [tamanhoTexto])

  useEffect(() => {
    localStorage.setItem('pyquest-a11y-contrast', altoContraste ? '1' : '0')
  }, [altoContraste])

  useEffect(() => {
    localStorage.setItem('pyquest-a11y-voice', narracao ? '1' : '0')
  }, [narracao])

  const chips = [
    { id: 'c1', texto: 'print("Oi!")', left: '8%', top: '86px', rot: -6, d: 0, dx: 18 },
    { id: 'c2', texto: 'for i in range(3):', left: '12%', top: '210px', rot: 4, d: 0.2, dx: -14 },
    { id: 'c3', texto: 'if nivel >= 2:', left: '16%', top: '340px', rot: -2, d: 0.35, dx: 12 },
    { id: 'c4', texto: 'def magia():', right: '10%', top: '110px', rot: 7, d: 0.1, dx: -18 },
    { id: 'c5', texto: 'xp += 10', right: '12%', top: '250px', rot: -4, d: 0.25, dx: 14 },
    { id: 'c6', texto: 'lista = ["🐍", "⭐"]', right: '8%', top: '380px', rot: 3, d: 0.4, dx: -12 },
    { id: 'c7', texto: 'print("⭐")', left: '50%', top: '120px', rot: -3, d: 0.15, center: true, dx: 10 },
    { id: 'c8', texto: 'for _ in range(2):', left: '50%', top: '420px', rot: 5, d: 0.3, center: true, dx: -10 },
    { id: 'c9', texto: 'while energia > 0:', left: '22%', top: '610px', rot: -4, d: 0.45, dx: 12 },
    { id: 'c10', texto: 'energia -= 1', left: '56%', top: '560px', rot: 6, d: 0.55, center: true, dx: -12 },
    { id: 'c11', texto: 'mochila.append("🗝️")', right: '14%', top: '600px', rot: -6, d: 0.5, dx: 16 },
    { id: 'c12', texto: 'len(mochila)', left: '50%', top: '250px', rot: -2, d: 0.05, center: true, dx: 10 },
    { id: 'c13', texto: 'elif pontos >= 100:', right: '22%', top: '190px', rot: 5, d: 0.32, dx: -14 },
    { id: 'c14', texto: 'return "GG!"', left: '28%', top: '470px', rot: -7, d: 0.22, dx: 14 },
    { id: 'c15', texto: 'import random', right: '30%', top: '460px', rot: 8, d: 0.18, dx: -10 },
    { id: 'c16', texto: 'random.choice(["🐍","⭐"])', right: '18%', top: '320px', rot: -3, d: 0.28, dx: 12 },
    { id: 'c17', texto: 'input("Seu nome: ")', left: '14%', top: '120px', rot: 4, d: 0.12, dx: -12 },
  ] as const

  const pecas = [
    { id: 'p1', left: '5%', top: '140px', size: 92, rot: -8, d: 0 },
    { id: 'p2', left: '18%', top: '520px', size: 74, rot: 10, d: 0.2 },
    { id: 'p3', left: '32%', top: '86px', size: 66, rot: -14, d: 0.35 },
    { id: 'p4', left: '62%', top: '92px', size: 70, rot: 12, d: 0.15 },
    { id: 'p5', left: '78%', top: '520px', size: 84, rot: -6, d: 0.3 },
    { id: 'p6', left: '92%', top: '210px', size: 64, rot: 8, d: 0.4 },
  ] as const

  const fundo = useMemo(() => {
    return '#140028'
  }, [])

  const fundoCss = useMemo(() => {
    if (altoContraste) return fundo
    return fundoCssPorId(fundoId)
  }, [altoContraste, fundo, fundoId])

  return (
    <div
      data-a11y-font={tamanhoTexto}
      data-a11y-contrast={altoContraste ? '1' : '0'}
      data-a11y-voice={narracao ? '1' : '0'}
      style={{ background: fundoCss }}
      className={`relative overflow-hidden min-h-screen p-6 ${altoContraste ? 'contrast-125 saturate-150' : ''}`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 ${altoContraste ? 'opacity-[0.10]' : 'opacity-[0.08]'}`}
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <motion.div
        aria-hidden
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-30"
        style={{ background: `radial-gradient(circle at 30% 30%, ${cores.amarelo}, transparent 60%)` }}
        animate={{ x: [0, 20, 0], y: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-25"
        style={{ background: `radial-gradient(circle at 30% 30%, ${cores.roxo}, transparent 60%)` }}
        animate={{ x: [0, -20, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        aria-hidden
        className="hidden lg:block absolute -left-10 bottom-10 text-[140px] select-none pointer-events-none"
        animate={{ y: [0, -10, 0], rotate: [0, -2, 2, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ opacity: 0.12 }}
      >
        🐍
      </motion.div>
      <motion.div
        aria-hidden
        className="hidden lg:block absolute -right-8 top-10 text-[120px] select-none pointer-events-none"
        animate={{ y: [0, 10, 0], rotate: [0, 2, -2, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ opacity: 0.1 }}
      >
        🧩
      </motion.div>

      {pecas.map(p => (
        <motion.div
          aria-hidden
          key={p.id}
          className="hidden md:block absolute select-none pointer-events-none"
          style={{
            left: p.left,
            top: p.top,
            fontSize: `${p.size}px`,
            opacity: 0.12,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12, y: [0, -12, 0], rotate: [p.rot, p.rot + 6, p.rot] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: p.d }}
        >
          🧩
        </motion.div>
      ))}

      {chips.map(c => (
        <motion.div
          aria-hidden
          key={c.id}
          className="hidden md:block absolute font-mono text-[11px] px-3 py-2 rounded-2xl border border-white/10 bg-white/5 text-white/80 backdrop-blur-sm select-none pointer-events-none"
          style={{
            left: 'left' in c ? c.left : undefined,
            right: 'right' in c ? c.right : undefined,
            top: c.top,
            transform: `${'center' in c ? 'translateX(-50%) ' : ''}rotate(${c.rot}deg)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -10, 0], x: [0, c.dx, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: c.d }}
        >
          {c.texto}
        </motion.div>
      ))}

      <div className={`relative mx-auto flex flex-col gap-4 ${maxWidthClassName ?? 'max-w-lg'}`}>
        {children}
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => setPainelAberto(v => !v)}
        className="fixed bottom-5 right-5 z-50 rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur-md px-4 py-3 shadow-xl hover:bg-white/20 transition-colors flex items-center gap-2"
      >
        <Settings size={18} />
        Acessibilidade
      </motion.button>

      <AnimatePresence>
        {painelAberto && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-20 right-5 z-50 w-[320px] rounded-3xl border border-white/15 bg-white/10 text-white backdrop-blur-xl shadow-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold">Acessibilidade</div>
              <button
                type="button"
                onClick={() => setPainelAberto(false)}
                className="rounded-xl p-2 hover:bg-white/10 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-3 grid gap-2">
              <button
                type="button"
                onClick={() => setTamanhoTexto(v => (v === '0' ? '1' : v === '1' ? '2' : '0'))}
                className="w-full flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-2 font-semibold">
                  <Type size={18} />
                  Tamanho do texto
                </div>
                <div className="text-xs font-extrabold text-emerald-200">
                  {tamanhoTexto === '0' ? 'Normal' : tamanhoTexto === '1' ? 'Grande' : 'Gigante'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setAltoContraste(v => !v)}
                className="w-full flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-2 font-semibold">
                  <Contrast size={18} />
                  Alto contraste
                </div>
                <div className={`text-xs font-extrabold ${altoContraste ? 'text-emerald-200' : 'text-white/70'}`}>
                  {altoContraste ? 'ON' : 'OFF'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setNarracao(v => !v)}
                className="w-full flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-2 font-semibold">
                  <Volume2 size={18} />
                  Narração
                </div>
                <div className={`text-xs font-extrabold ${narracao ? 'text-emerald-200' : 'text-white/70'}`}>
                  {narracao ? 'ON' : 'OFF'}
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default GamerLayout
