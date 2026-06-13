import {
  ArrowUpDown,
  ChevronRight,
  Gamepad2,
  ListChecks,
  Lock,
  Puzzle,
  Sparkles,
  Star,
  Target,
  Trophy,
  Bug,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GamerLayout from '../components/GamerLayout'
import GamerCard from '../components/GamerCard'
import Mascote from '../components/Mascote'
import { missoes } from '../data/missoes'
import { carregarProgresso, obterResumoNivel } from '../data/progresso'

const cores = {
  roxoEscuro: '#3b0764',
  roxo: '#7e22ce',
  amarelo: '#fbbf24',
  verde: '#16a34a',
  cinzaClaro: '#e5e7eb',
}

const mundos = [
    { id: 1, nome: 'Floresta do Print', emoji: '🌲', topico: 'print, variáveis, tipos', desbloqueado: true, estrelas: 3, primeiraMissaoId: 1 },
    { id: 2, nome: 'Caverna dos If', emoji: '🪨', topico: 'condicionais, comparadores', desbloqueado: true, estrelas: 1, primeiraMissaoId: 6 },
    { id: 3, nome: 'Labirinto dos Loops', emoji: '🌀', topico: 'for, while, range', desbloqueado: true, estrelas: 0, primeiraMissaoId: 9 },
    { id: 4, nome: 'Torre das Listas', emoji: '🗼', topico: 'listas, dicionários', desbloqueado: true, estrelas: 0, primeiraMissaoId: 11 },
    { id: 5, nome: 'Castelo das Funções', emoji: '🏰', topico: 'def, args, return', desbloqueado: true, estrelas: 0, primeiraMissaoId: 15 },
]

function MapaPage() {
  const navigate = useNavigate()
  const progresso = carregarProgresso()
  const resumoNivel = obterResumoNivel(progresso.xp)
  const missaoAtual = missoes.find(m => !progresso.missoesCompletas.includes(m.id)) ?? missoes[missoes.length - 1]
  const percentualGeral = Math.round((progresso.missoesCompletas.length / missoes.length) * 100)

  const mundosResumo = mundos.map(mundo => {
    const missoesDoMundo = missoes.filter(m => m.mundoId === mundo.id)
    const completas = missoesDoMundo.filter(m => progresso.missoesCompletas.includes(m.id)).length
    const proximaMissao = missoesDoMundo.find(m => !progresso.missoesCompletas.includes(m.id)) ?? missoesDoMundo[0]
    const percentual = missoesDoMundo.length === 0 ? 0 : Math.round((completas / missoesDoMundo.length) * 100)
    const estrelas = Math.min(3, Math.max(0, Math.round((percentual / 100) * 3)))

    return {
      ...mundo,
      completas,
      total: missoesDoMundo.length,
      percentual,
      estrelas,
      proximaMissaoId: proximaMissao?.id ?? mundo.primeiraMissaoId,
      proximaMissaoTitulo: proximaMissao?.titulo ?? 'Mundo completo',
    }
  })

  return (
    <GamerLayout maxWidthClassName="max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-[36px] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'radial-gradient(circle at 15% 10%, rgba(251,191,36,0.22), transparent 28%), radial-gradient(circle at 85% 25%, rgba(34,197,94,0.18), transparent 26%), linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))',
          }}
        />

        <div className="relative grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-white/85">
              <Target size={14} />
              Campaign screen
            </div>

            <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">Mapa de mundos</h1>
            <p style={{ color: cores.cinzaClaro }} className="mt-3 max-w-2xl text-sm leading-relaxed opacity-85 sm:text-base">
              Escolha um mundo, avance pelas missões e descubra novos desafios pelo caminho.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-white/65">
                  <Trophy size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Campanha</span>
                </div>
                <div className="mt-2 text-3xl font-black text-white">{percentualGeral}%</div>
                <div className="mt-1 text-sm text-white/65">
                  {progresso.missoesCompletas.length}/{missoes.length} missões
                </div>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-white/65">
                  <Star size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Level</span>
                </div>
                <div className="mt-2 text-3xl font-black text-white">Nv. {resumoNivel.nivel}</div>
                <div className="mt-1 text-sm text-white/65">{progresso.xp} XP acumulado</div>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-white/65">
                  <Target size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Foco</span>
                </div>
                <div className="mt-2 text-lg font-black text-white">{missaoAtual.mundo}</div>
                <div className="mt-1 text-sm text-white/65">Missão {missaoAtual.id}</div>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/15 bg-black/25 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/55">Recomendado</p>
                <h2 className="mt-2 text-2xl font-black text-white">{missaoAtual.titulo}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{missaoAtual.descricao}</p>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <Mascote estado="idle" />
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/missao?id=${missaoAtual.id}`)}
              className="mt-4 w-full rounded-2xl px-4 py-3 text-sm font-extrabold text-white shadow-lg"
              style={{ background: `linear-gradient(135deg, ${cores.roxo} 0%, ${cores.verde} 100%)` }}
            >
              Continuar jornada
            </motion.button>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="rounded-[34px] border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-md sm:p-5"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-white/85 text-xs font-extrabold uppercase tracking-wide">Mundos</div>
              <div className="mt-1 text-2xl font-black text-white">Campanha principal</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-extrabold text-white/80">
              5 zonas
            </div>
          </div>

          <div className="grid gap-3">
            {mundosResumo.map(mundo => (
              <motion.button
                key={mundo.id}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.03 * mundo.id }}
                onClick={() => navigate(`/missao?id=${mundo.proximaMissaoId}`)}
                disabled={!mundo.desbloqueado}
                className="group overflow-hidden rounded-[30px] border border-white/10 bg-black/20 p-5 text-left transition-colors hover:bg-black/25 disabled:opacity-50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl">
                        {mundo.emoji}
                      </div>
                      <div>
                        <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/55">
                          Mundo {mundo.id}
                        </div>
                        <div className="text-xl font-black text-white">{mundo.nome}</div>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-white/72">{mundo.topico}</p>
                  </div>

                  <div className="shrink-0 rounded-2xl bg-white/10 px-3 py-2 text-right">
                    <div className="text-xs font-bold uppercase tracking-wide text-white/55">Estrelas</div>
                    <div className="mt-1 flex items-center gap-1 text-amber-300">
                      {Array.from({ length: 3 }).map((_, index) => (
                        <Star key={index} size={14} fill={index < mundo.estrelas ? 'currentColor' : 'transparent'} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-wide text-white/55">
                      <span>Progresso</span>
                      <span>
                        {mundo.completas}/{mundo.total}
                      </span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-white/10">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${mundo.percentual}%`,
                          background: `linear-gradient(90deg, ${cores.amarelo} 0%, ${cores.verde} 100%)`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold uppercase tracking-wide text-white/55">Proxima</div>
                    <div className="mt-1 max-w-[220px] truncate text-sm font-bold text-white/85">
                      {mundo.proximaMissaoTitulo}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 text-white/78">
                  <div className="text-sm font-semibold">
                    {mundo.desbloqueado ? 'Entrar no mundo' : 'Bloqueado'}
                  </div>
                  {mundo.desbloqueado ? <ChevronRight size={20} /> : <Lock size={20} />}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="rounded-[34px] border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-md sm:p-5"
        >
          <div className="mb-4">
            <div className="text-white/85 text-xs font-extrabold uppercase tracking-wide">Arcade</div>
            <div className="mt-1 text-2xl font-black text-white">Desafios paralelos</div>
          </div>

          <div className="grid gap-3">
            <GamerCard
              icon={<Gamepad2 size={22} className="text-white" />}
              kicker="Arcade"
              title="Jogo da Memória"
              subtitle="Combine conceitos com código e registre mais uma vitória."
              right={<ChevronRight size={20} />}
              onClick={() => navigate('/minijogos/memoria')}
              gradient={`linear-gradient(135deg, ${cores.roxo} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
            />
            <GamerCard
              icon={<Puzzle size={22} className="text-white" />}
              kicker="Arcade"
              title="Quebra-cabeça do Código"
              subtitle="Monte comandos e treine leitura de sintaxe."
              right={<ChevronRight size={20} />}
              onClick={() => navigate('/minijogos/quebra-cabeca')}
              gradient={`linear-gradient(135deg, ${cores.verde} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
            />
            <GamerCard
              icon={<ListChecks size={22} className="text-white" />}
              kicker="Arcade"
              title="Complete a linha"
              subtitle="Um round rápido de escolhas para ganhar ritmo."
              right={<ChevronRight size={20} />}
              onClick={() => navigate('/minijogos/complete-a-linha')}
              gradient={`linear-gradient(135deg, ${cores.roxo} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
            />
            <GamerCard
              icon={<ArrowUpDown size={22} className="text-white" />}
              kicker="Arcade"
              title="Organize na ordem"
              subtitle="Reconstrua a lógica do código por sequência."
              right={<ChevronRight size={20} />}
              onClick={() => navigate('/minijogos/ordem')}
              gradient={`linear-gradient(135deg, ${cores.verde} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
            />
            <GamerCard
              icon={<Bug size={22} className="text-white" />}
              kicker="Arcade"
              title="Caça-erro"
              subtitle="Entre em modo detetive e encontre o bug."
              right={<ChevronRight size={20} />}
              onClick={() => navigate('/minijogos/caca-erro')}
              gradient={`linear-gradient(135deg, ${cores.roxo} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
            />
            <GamerCard
              icon={<Sparkles size={22} className="text-white" />}
              kicker="Recompensas"
              title="Conquistas e Loja"
              subtitle="Use seu XP como moeda para comprar recompensas."
              right={<ChevronRight size={20} />}
              onClick={() => navigate('/recompensas')}
              gradient={`linear-gradient(135deg, ${cores.amarelo} 0%, ${cores.roxoEscuro} 55%, ${cores.roxo} 160%)`}
            />
          </div>
        </motion.div>
      </div>
    </GamerLayout>
  )
}

export default MapaPage


    
