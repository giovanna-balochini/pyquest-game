import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = {
  icon?: ReactNode
  kicker?: string
  title: string
  subtitle?: string
  right?: ReactNode
  disabled?: boolean
  onClick?: () => void
  gradient?: string
}

function GamerCard({ icon, kicker, title, subtitle, right, disabled, onClick, gradient }: Props) {
  const kickerTexto = kicker ?? ''
  const subtituloTexto = subtitle ?? ''
  const tooltip = [kickerTexto, title, subtituloTexto].filter(Boolean).join('\n')

  return (
    <div className="group relative w-full">
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={disabled ? undefined : { y: -2 }}
        whileTap={disabled ? undefined : { scale: 0.98 }}
        onClick={disabled ? undefined : onClick}
        aria-label={tooltip}
        className="relative overflow-hidden w-full min-h-[172px] rounded-3xl p-5 text-left flex items-center gap-4 shadow-xl hover:shadow-2xl border border-white/15 disabled:opacity-50 disabled:cursor-not-allowed transition-shadow"
        style={{
          background:
            gradient ??
            'linear-gradient(135deg, rgba(126,34,206,1) 0%, rgba(59,7,100,1) 55%, rgba(251,191,36,1) 160%)',
        }}
        disabled={disabled}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.22), transparent 55%)' }}
        />
        <div
          aria-hidden
          className="absolute -left-1/2 top-0 h-full w-1/2 rotate-12 bg-white/10 blur-sm opacity-0 group-hover:opacity-100 group-hover:translate-x-[240%] transition-all duration-700"
        />
        {icon && (
          <div className="relative z-10 w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            {icon}
          </div>
        )}
        <div className="relative z-10 flex-1 min-w-0">
          <div className="text-white/90 text-xs font-semibold uppercase tracking-wide leading-snug break-words">
            {kickerTexto}
          </div>
          <p className="text-white text-base font-extrabold mt-0.5 leading-snug break-words">{title}</p>
          <p className="text-white/85 text-xs mt-1 leading-snug break-words">{subtituloTexto}</p>
        </div>
        {right && <div className="relative z-10 text-white shrink-0">{right}</div>}
      </motion.button>

      <div
        aria-hidden
        className="pointer-events-none absolute left-3 right-3 -top-2 -translate-y-full opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 z-50"
      >
        <div className="rounded-2xl border border-white/15 bg-zinc-950/90 text-white px-4 py-3 shadow-2xl backdrop-blur-md whitespace-pre-wrap text-sm leading-snug">
          {tooltip}
        </div>
      </div>
    </div>
  )
}

export default GamerCard
