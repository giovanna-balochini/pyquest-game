import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, CheckCircle2, Lock, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GamerLayout from '../components/GamerLayout'
import hero from '../assets/hero.png'
import {
  CONQUISTAS,
  ITENS_LOJA,
  carregarProgresso,
  comprarItem,
  equiparConfete,
  equiparFundo,
  equiparMascote,
  fundoCssPorId,
  type Progresso,
} from '../data/progresso'

const cores = {
  roxo: '#7e22ce',
  verde: '#16a34a',
  amarelo: '#fbbf24',
  vermelho: '#dc2626',
}

function RecompensasPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<'conquistas' | 'loja'>('conquistas')
  const [progresso, setProgresso] = useState<Progresso>(() => carregarProgresso())
  const [toast, setToast] = useState<string | null>(null)

  const xp = progresso.xp

  function mostrarToast(texto: string) {
    setToast(texto)
    window.clearTimeout((mostrarToast as unknown as { t?: number }).t)
    ;(mostrarToast as unknown as { t?: number }).t = window.setTimeout(() => setToast(null), 1400)
  }

  const conquistasDesbloqueadas = useMemo(() => new Set(progresso.conquistas), [progresso.conquistas])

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
              Recompensas
            </p>
            <h2 className="text-zinc-800 text-2xl font-extrabold">Conquistas e Loja</h2>
            <p className="text-zinc-600 text-sm leading-relaxed mt-1">Ganhe XP e desbloqueie coisas legais.</p>
          </div>
          <img src={hero} alt="" className="w-16 h-16 object-contain opacity-90" draggable={false} />
        </div>

        <div className="mt-4 flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => setTab('conquistas')}
            className="px-4 py-2 rounded-2xl text-sm font-extrabold border transition-colors"
            style={{
              backgroundColor: tab === 'conquistas' ? cores.roxo : '#fff',
              color: tab === 'conquistas' ? '#fff' : '#111827',
              borderColor: tab === 'conquistas' ? cores.roxo : 'rgba(0,0,0,0.08)',
            }}
          >
            Conquistas
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => setTab('loja')}
            className="px-4 py-2 rounded-2xl text-sm font-extrabold border transition-colors"
            style={{
              backgroundColor: tab === 'loja' ? cores.roxo : '#fff',
              color: tab === 'loja' ? '#fff' : '#111827',
              borderColor: tab === 'loja' ? cores.roxo : 'rgba(0,0,0,0.08)',
            }}
          >
            Loja
          </motion.button>
          <div className="ml-auto text-xs text-zinc-500 font-semibold">Seu XP é sua moeda</div>
        </div>

        {tab === 'conquistas' ? (
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CONQUISTAS.map(c => {
              const ok = conquistasDesbloqueadas.has(c.id)
              return (
                <div
                  key={c.id}
                  className="rounded-3xl border p-4 flex items-start gap-3"
                  style={{ borderColor: 'rgba(0,0,0,0.08)', backgroundColor: ok ? '#f0fdf4' : '#f8fafc' }}
                >
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: ok ? cores.verde : '#e5e7eb', color: ok ? '#fff' : '#111827' }}
                  >
                    {ok ? <CheckCircle2 size={18} /> : <Lock size={18} />}
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold text-zinc-900 truncate">{c.titulo}</div>
                    <div className="text-sm text-zinc-600 leading-snug">{c.descricao}</div>
                    <div className="mt-2 text-xs font-bold" style={{ color: ok ? cores.verde : '#6b7280' }}>
                      {ok ? 'DESBLOQUEADA' : 'BLOQUEADA'}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="mt-5 grid gap-6">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wide text-zinc-500">Mascotes</div>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ITENS_LOJA.filter(i => i.tipo === 'mascote').map(item => {
                  const comprado = item.custo === 0 || progresso.itensComprados.includes(item.id)
                  const equipado = progresso.equipadoMascote === item.id
                  const podeComprar = !comprado && xp >= item.custo

                  return (
                    <div
                      key={item.id}
                      className="rounded-3xl border p-4 flex items-start gap-3"
                      style={{ borderColor: 'rgba(0,0,0,0.08)', backgroundColor: '#fff' }}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center text-2xl shrink-0">
                        {item.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-extrabold text-zinc-900 truncate">{item.nome}</div>
                        <div className="text-sm text-zinc-600 leading-snug">{item.descricao}</div>
                        <div className="mt-2 text-xs font-bold text-zinc-500">{item.custo === 0 ? 'GRÁTIS' : `${item.custo} XP`}</div>
                        <div className="mt-3 flex gap-2">
                          {!comprado ? (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              disabled={!podeComprar}
                              onClick={() => {
                                const novo = comprarItem(item.id)
                                setProgresso(novo)
                                if (novo.itensComprados.includes(item.id)) mostrarToast(`✨ Você comprou ${item.nome}!`)
                                else mostrarToast('⚠️ Você precisa de mais XP.')
                              }}
                              className="px-4 py-2 rounded-2xl text-sm font-extrabold text-white disabled:opacity-50"
                              style={{ backgroundColor: podeComprar ? cores.roxo : '#9ca3af' }}
                            >
                              Comprar
                            </motion.button>
                          ) : (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              disabled={equipado}
                              onClick={() => {
                                const novo = equiparMascote(item.id)
                                setProgresso(novo)
                                mostrarToast(`🐍 Mascote equipado: ${item.nome}`)
                              }}
                              className="px-4 py-2 rounded-2xl text-sm font-extrabold text-white disabled:opacity-60"
                              style={{ backgroundColor: equipado ? cores.verde : cores.roxo }}
                            >
                              {equipado ? 'Equipado' : 'Equipar'}
                            </motion.button>
                          )}
                          {comprado && (
                            <div className="px-3 py-2 rounded-2xl text-xs font-extrabold bg-zinc-100 text-zinc-700 flex items-center gap-2">
                              <Sparkles size={14} />
                              Seu item
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold uppercase tracking-wide text-zinc-500">Fundos</div>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ITENS_LOJA.filter(i => i.tipo === 'fundo').map(item => {
                  const comprado = item.custo === 0 || progresso.itensComprados.includes(item.id)
                  const equipado = progresso.equipadoFundo === item.id
                  const podeComprar = !comprado && xp >= item.custo

                  return (
                    <div
                      key={item.id}
                      className="rounded-3xl border p-4 flex items-start gap-3"
                      style={{ borderColor: 'rgba(0,0,0,0.08)', backgroundColor: '#fff' }}
                    >
                      <div
                        className="w-12 h-12 rounded-2xl border shrink-0"
                        style={{ background: fundoCssPorId(item.id), borderColor: 'rgba(0,0,0,0.08)' }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-extrabold text-zinc-900 truncate">
                          {item.emoji} {item.nome}
                        </div>
                        <div className="text-sm text-zinc-600 leading-snug">{item.descricao}</div>
                        <div className="mt-2 text-xs font-bold text-zinc-500">{item.custo === 0 ? 'GRÁTIS' : `${item.custo} XP`}</div>
                        <div className="mt-3 flex gap-2">
                          {!comprado ? (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              disabled={!podeComprar}
                              onClick={() => {
                                const novo = comprarItem(item.id)
                                setProgresso(novo)
                                if (novo.itensComprados.includes(item.id)) mostrarToast(`🖼️ Você comprou o fundo ${item.nome}!`)
                                else mostrarToast('⚠️ Você precisa de mais XP.')
                              }}
                              className="px-4 py-2 rounded-2xl text-sm font-extrabold text-white disabled:opacity-50"
                              style={{ backgroundColor: podeComprar ? cores.roxo : '#9ca3af' }}
                            >
                              Comprar
                            </motion.button>
                          ) : (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              disabled={equipado}
                              onClick={() => {
                                const novo = equiparFundo(item.id)
                                setProgresso(novo)
                                mostrarToast(`🟣 Fundo equipado: ${item.nome}`)
                              }}
                              className="px-4 py-2 rounded-2xl text-sm font-extrabold text-white disabled:opacity-60"
                              style={{ backgroundColor: equipado ? cores.verde : cores.roxo }}
                            >
                              {equipado ? 'Equipado' : 'Equipar'}
                            </motion.button>
                          )}
                          {comprado && (
                            <div className="px-3 py-2 rounded-2xl text-xs font-extrabold bg-zinc-100 text-zinc-700 flex items-center gap-2">
                              <Sparkles size={14} />
                              Seu item
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold uppercase tracking-wide text-zinc-500">Efeitos de vitória</div>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ITENS_LOJA.filter(i => i.tipo === 'confete').map(item => {
                  const comprado = item.custo === 0 || progresso.itensComprados.includes(item.id)
                  const equipado = progresso.equipadoConfete === item.id
                  const podeComprar = !comprado && xp >= item.custo

                  return (
                    <div
                      key={item.id}
                      className="rounded-3xl border p-4 flex items-start gap-3"
                      style={{ borderColor: 'rgba(0,0,0,0.08)', backgroundColor: '#fff' }}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center text-2xl shrink-0">
                        {item.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-extrabold text-zinc-900 truncate">{item.nome}</div>
                        <div className="text-sm text-zinc-600 leading-snug">{item.descricao}</div>
                        <div className="mt-2 text-xs font-bold text-zinc-500">{item.custo === 0 ? 'GRÁTIS' : `${item.custo} XP`}</div>
                        <div className="mt-3 flex gap-2">
                          {!comprado ? (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              disabled={!podeComprar}
                              onClick={() => {
                                const novo = comprarItem(item.id)
                                setProgresso(novo)
                                if (novo.itensComprados.includes(item.id)) mostrarToast(`🎉 Você comprou ${item.nome}!`)
                                else mostrarToast('⚠️ Você precisa de mais XP.')
                              }}
                              className="px-4 py-2 rounded-2xl text-sm font-extrabold text-white disabled:opacity-50"
                              style={{ backgroundColor: podeComprar ? cores.roxo : '#9ca3af' }}
                            >
                              Comprar
                            </motion.button>
                          ) : (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              disabled={equipado}
                              onClick={() => {
                                const novo = equiparConfete(item.id)
                                setProgresso(novo)
                                mostrarToast(`✨ Efeito equipado: ${item.nome}`)
                              }}
                              className="px-4 py-2 rounded-2xl text-sm font-extrabold text-white disabled:opacity-60"
                              style={{ backgroundColor: equipado ? cores.verde : cores.roxo }}
                            >
                              {equipado ? 'Equipado' : 'Equipar'}
                            </motion.button>
                          )}
                          {comprado && (
                            <div className="px-3 py-2 rounded-2xl text-xs font-extrabold bg-zinc-100 text-zinc-700 flex items-center gap-2">
                              <Sparkles size={14} />
                              Seu item
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="rounded-2xl px-4 py-3 text-center font-semibold text-white"
            style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </GamerLayout>
  )
}

export default RecompensasPage
