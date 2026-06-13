import {
  ArrowUpDown,
  BadgeCheck,
  Bug,
  ChevronRight,
  Gamepad2,
  ListChecks,
  Map,
  Puzzle,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GamerLayout from '../components/GamerLayout'
import GamerCard from '../components/GamerCard'
import Mascote from '../components/Mascote'
import hero from '../assets/hero.png'
import { missoes } from '../data/missoes'
import { carregarProgresso, CONQUISTAS, emojiMascotePorId, ITENS_LOJA, obterResumoNivel } from '../data/progresso'

const cores = {
  roxoEscuro: '#3b0764',
  roxo: '#7e22ce',
  verde: '#16a34a',
  cinza: '#6b7280',
  amarelo: '#fbbf24',
}

function HomePage() {
  const navigate = useNavigate()
  const progresso = carregarProgresso()
  const resumoNivel = obterResumoNivel(progresso.xp)
  const missaoAtual = missoes.find(m => !progresso.missoesCompletas.includes(m.id)) ?? missoes[missoes.length - 1]
  const missoesCompletas = progresso.missoesCompletas.length
  const minijogosCompletos = progresso.minijogosCompletos.length
  const conquistasDesbloqueadas = progresso.conquistas.length
  const itensDesbloqueados = progresso.itensComprados.length + ITENS_LOJA.filter(item => item.custo === 0).length
  const faltamXp = resumoNivel.xpProximoNivel - resumoNivel.xpAtualNivel
  const mascoteEmoji = emojiMascotePorId(progresso.equipadoMascote)
  const fundoEquipado = ITENS_LOJA.find(item => item.id === progresso.equipadoFundo)?.nome ?? 'Roxo Gamer'
  const confeteEquipado = ITENS_LOJA.find(item => item.id === progresso.equipadoConfete)?.nome ?? 'Confete Clássico'
  const percentualCampanha = Math.round((missoesCompletas / missoes.length) * 100)

  return (
    <GamerLayout maxWidthClassName="max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-[36px] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
      >
        <div
          className="absolute inset-0 opacity-80"
          aria-hidden
          style={{
            background: `radial-gradient(circle at top left, rgba(251,191,36,0.25), transparent 32%), radial-gradient(circle at 85% 20%, rgba(34,197,94,0.18), transparent 26%), linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 100%)`,
          }}
        />

        <div className="relative grid gap-6 lg:grid-cols-[1.3fr_0.9fr] lg:items-stretch">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-white/90">
              <Sparkles size={14} />
              Seu desafio de hoje
            </div>
            <h1 className="mt-4 max-w-xl text-4xl font-black leading-tight text-white sm:text-5xl">
              Aprenda Python jogando.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              Explore missões, encare minijogos e ganhe recompensas enquanto aprende com desafios
              rápidos e divertidos.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/missao?id=${missaoAtual.id}`)}
                className="rounded-2xl px-5 py-3 text-sm font-extrabold text-white shadow-lg"
                style={{ background: `linear-gradient(135deg, ${cores.verde} 0%, ${cores.roxo} 100%)` }}
              >
                Começar agora
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/mapa')}
                className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-extrabold text-white hover:bg-white/15 transition-colors"
              >
                Abrir mapa
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/recompensas')}
                className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-extrabold text-white hover:bg-white/15 transition-colors"
              >
                Ver recompensas
              </motion.button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-[28px] border border-white/15 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-white/70">
                  <Star size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Level</span>
                </div>
                <div className="mt-3 text-3xl font-black text-white">Nv. {resumoNivel.nivel}</div>
                <div className="mt-1 text-sm text-white/65">{faltamXp} XP para subir</div>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${resumoNivel.percentual}%`,
                      background: `linear-gradient(90deg, ${cores.amarelo} 0%, ${cores.verde} 100%)`,
                    }}
                  />
                </div>
              </div>

              <div className="rounded-[28px] border border-white/15 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-white/70">
                  <Rocket size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Campanha</span>
                </div>
                <div className="mt-3 text-3xl font-black text-white">{percentualCampanha}%</div>
                <div className="mt-1 text-sm text-white/65">
                  {missoesCompletas}/{missoes.length} missões completas
                </div>
              </div>

              <div className="rounded-[28px] border border-white/15 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-white/70">
                  <Trophy size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Conquistas</span>
                </div>
                <div className="mt-3 text-3xl font-black text-white">
                  {conquistasDesbloqueadas}/{CONQUISTAS.length}
                </div>
                <div className="mt-1 text-sm text-white/65">Desbloqueios permanentes</div>
              </div>

              <div className="rounded-[28px] border border-white/15 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-white/70">
                  <Gamepad2 size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Arcade</span>
                </div>
                <div className="mt-3 text-3xl font-black text-white">{minijogosCompletos}</div>
                <div className="mt-1 text-sm text-white/65">Minijogos registrados</div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-black/25 p-5">
            <div
              aria-hidden
              className="absolute right-0 top-0 h-40 w-40 rounded-full blur-3xl"
              style={{ background: `radial-gradient(circle, rgba(126,34,206,0.45), transparent 65%)` }}
            />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/60">Objetivo ativo</p>
                <h2 className="mt-2 text-2xl font-black text-white">{missaoAtual.titulo}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{missaoAtual.descricao}</p>
              </div>
              <img src={hero} alt="" className="h-16 w-16 shrink-0 object-contain opacity-95" draggable={false} />
            </div>

            <div className="mt-5 rounded-[28px] border border-white/10 bg-white/10 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-white/60">Próximo mundo</p>
                  <p className="mt-1 text-lg font-extrabold text-white">
                    {missaoAtual.mundoEmoji} {missaoAtual.mundo}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 px-3 py-2 text-right">
                  <div className="text-xs font-bold uppercase tracking-wide text-white/55">Recompensa</div>
                  <div className="text-lg font-black" style={{ color: cores.amarelo }}>
                    +50 XP
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-center">
                <Mascote estado="idle" />
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                <div className="flex items-center gap-2 text-white/70">
                  <Shield size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Mascote</span>
                </div>
                <div className="mt-2 text-lg font-black text-white">
                  {mascoteEmoji} equipado
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                <div className="flex items-center gap-2 text-white/70">
                  <Map size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Fundo</span>
                </div>
                <div className="mt-2 text-sm font-bold text-white/90">{fundoEquipado}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                <div className="flex items-center gap-2 text-white/70">
                  <BadgeCheck size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">Vitoria</span>
                </div>
                <div className="mt-2 text-sm font-bold text-white/90">{confeteEquipado}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div className="rounded-[32px] border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur-md">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/65">Seu progresso</p>
          <h2 className="mt-2 text-2xl font-black text-white">Como você está indo</h2>

          <div className="mt-5 grid gap-3">
            <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-white/55">XP total</p>
                  <div className="mt-1 text-3xl font-black text-white">{progresso.xp}</div>
                </div>
                <div className="rounded-2xl bg-white/10 px-3 py-2 text-sm font-extrabold" style={{ color: cores.amarelo }}>
                  Explorador Python
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-white/55">Itens liberados</p>
                <div className="mt-2 text-2xl font-black text-white">{itensDesbloqueados}</div>
                <div className="mt-1 text-sm text-white/65">Itens que você já liberou</div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-white/55">Ritmo atual</p>
                <div className="mt-2 text-2xl font-black text-white">
                  {missoesCompletas >= 10 ? 'Mandando muito' : missoesCompletas >= 5 ? 'Em ritmo forte' : 'Começando'}
                </div>
                <div className="mt-1 text-sm text-white/65">Com base nas missões concluídas</div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur-md">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/65">Próximos passos</p>
          <h2 className="mt-2 text-2xl font-black text-white">O que vem agora</h2>

          <div className="mt-5 grid gap-3">
            <div className="rounded-[24px] border border-emerald-300/20 bg-emerald-400/10 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-100/75">Campanha</p>
                  <div className="mt-1 text-lg font-black text-white">Finalizar {missaoAtual.mundo}</div>
                  <div className="mt-1 text-sm text-white/70">Próxima missão: #{missaoAtual.id}</div>
                </div>
                <Rocket size={20} className="text-emerald-200" />
              </div>
            </div>

            <div className="rounded-[24px] border border-amber-300/20 bg-amber-400/10 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-amber-100/75">Level up</p>
                  <div className="mt-1 text-lg font-black text-white">Ganhar mais {faltamXp} XP</div>
                  <div className="mt-1 text-sm text-white/70">Chegue ao nível {resumoNivel.nivel + 1}</div>
                </div>
                <Star size={20} className="text-amber-200" />
              </div>
            </div>

            <div className="rounded-[24px] border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-fuchsia-100/75">Colecao</p>
                  <div className="mt-1 text-lg font-black text-white">
                    Desbloquear {Math.max(CONQUISTAS.length - conquistasDesbloqueadas, 0)} conquistas restantes
                  </div>
                  <div className="mt-1 text-sm text-white/70">Complete missões e minijogos para liberar tudo</div>
                </div>
                <Trophy size={20} className="text-fuchsia-200" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <GamerCard
          icon={<Rocket size={22} className="text-white" />}
          kicker="Campanha"
          title="Missões"
          subtitle="Avance pela jornada principal e desbloqueie novas etapas"
          right={<ChevronRight size={20} />}
          onClick={() => navigate('/mapa')}
          gradient={`linear-gradient(135deg, ${cores.verde} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
        />

        <GamerCard
          icon={<Gamepad2 size={22} className="text-white" />}
          kicker="Arcade"
          title="Jogo da Memória"
          subtitle="Encontre os pares certos e treine conceitos de um jeito leve"
          right={<ChevronRight size={20} />}
          onClick={() => navigate('/minijogos/memoria')}
          gradient={`linear-gradient(135deg, ${cores.roxo} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
        />

        <GamerCard
          icon={<Puzzle size={22} className="text-white" />}
          kicker="Arcade"
          title="Quebra-cabeça do Código"
          subtitle="Monte comandos como peças e descubra a lógica do código"
          right={<ChevronRight size={20} />}
          onClick={() => navigate('/minijogos/quebra-cabeca')}
          gradient={`linear-gradient(135deg, ${cores.verde} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
        />

        <GamerCard
          icon={<ListChecks size={22} className="text-white" />}
          kicker="Arcade"
          title="Complete a linha"
          subtitle="Teste sua atenção escolhendo a peça certa para cada linha"
          right={<ChevronRight size={20} />}
          onClick={() => navigate('/minijogos/complete-a-linha')}
          gradient={`linear-gradient(135deg, ${cores.roxo} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
        />

        <GamerCard
          icon={<ArrowUpDown size={22} className="text-white" />}
          kicker="Arcade"
          title="Organize na ordem"
          subtitle="Coloque o código na ordem certa e veja a lógica aparecer"
          right={<ChevronRight size={20} />}
          onClick={() => navigate('/minijogos/ordem')}
          gradient={`linear-gradient(135deg, ${cores.verde} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
        />

        <GamerCard
          icon={<Bug size={22} className="text-white" />}
          kicker="Arcade"
          title="Caça-erro"
          subtitle="Encontre o bug escondido e salve o código do desafio"
          right={<ChevronRight size={20} />}
          onClick={() => navigate('/minijogos/caca-erro')}
          gradient={`linear-gradient(135deg, ${cores.roxo} 0%, ${cores.roxoEscuro} 55%, ${cores.amarelo} 160%)`}
        />

        <GamerCard
          icon={<Sparkles size={22} className="text-white" />}
          kicker="Recompensas"
          title="Conquistas e Loja"
          subtitle="Use seu XP para liberar visuais e acompanhar suas conquistas"
          right={<ChevronRight size={20} />}
          onClick={() => navigate('/recompensas')}
          gradient={`linear-gradient(135deg, ${cores.amarelo} 0%, ${cores.roxoEscuro} 55%, ${cores.roxo} 160%)`}
        />
      </div>
    </GamerLayout>
  )
}

export default HomePage
