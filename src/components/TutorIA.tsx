import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, Loader, X } from 'lucide-react'

type Props = {
  missaoTitulo: string
  missaoDescricao: string
  codigoAluno: string
  onFechar: () => void
}

const cores = {
  roxo: '#7e22ce',
  roxoEscuro: '#3b0764',
}

function TutorIA({ missaoTitulo, missaoDescricao, codigoAluno, onFechar }: Props) {
  const [dica, setDica] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)

  async function pedirDica() {
    setCarregando(true)
    setDica(null)

    try {
      const resposta = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 300,
          messages: [
            {
              role: 'user',
              content: `Você é o Py, um tutor simpático de Python para crianças e adolescentes.
              
A missão é: "${missaoTitulo}" — ${missaoDescricao}

O código que o aluno escreveu foi:
\`\`\`python
${codigoAluno || '(ainda não escreveu nada)'}
\`\`\`

Dê uma dica curta e animada em português, com no máximo 3 frases. 
NÃO entregue a resposta direta. Seja encorajador e use emojis. 
Fale como se fosse uma cobrinha amiga chamada Py.`,
            },
          ],
        }),
      })

      const dados = await resposta.json()
      const texto = dados.content?.[0]?.text
      setDica(texto ?? 'Hmm, não consegui pensar numa dica agora. Tente de novo!')
    } catch {
      setDica('Ops! Tive um problema para pensar numa dica. Tente de novo! 🐍')
    }

    setCarregando(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="bg-white rounded-2xl p-5 shadow-xl"
    >
      {/* Cabeçalho */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div style={{ backgroundColor: cores.roxo }} className="p-2 rounded-xl">
            <Bot size={18} color="white" />
          </div>
          <div>
            <p className="font-bold text-zinc-800 text-sm">Tutor Py</p>
            <p className="text-xs text-zinc-500">Assistente de Python com IA</p>
          </div>
        </div>
        <button
          onClick={onFechar}
          className="text-zinc-400 hover:text-zinc-600 transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* Dica */}
      <AnimatePresence mode="wait">
        {!dica && !carregando && (
          <motion.p
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-zinc-600 text-sm mb-4"
          >
            Oi! Sou o Py 🐍 Posso analisar seu código e dar uma dica personalizada. Quer tentar?
          </motion.p>
        )}

        {carregando && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 mb-4"
          >
            <Loader size={16} className="animate-spin" style={{ color: cores.roxo }} />
            <p className="text-zinc-600 text-sm">O Py está pensando numa dica pra você...</p>
          </motion.div>
        )}

        {dica && (
          <motion.div
            key="dica"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl p-4 mb-4 text-sm leading-relaxed text-zinc-700"
            style={{ backgroundColor: '#f5f3ff' }}
          >
            {dica}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={pedirDica}
        disabled={carregando}
        style={{ backgroundColor: cores.roxo }}
        className="w-full flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl disabled:opacity-50 transition-opacity"
      >
        {carregando ? (
          <><Loader size={16} className="animate-spin" /> Pensando...</>
        ) : (
          <><Bot size={16} /> {dica ? 'Pedir outra dica' : 'Pedir dica ao Py'}</>
        )}
      </motion.button>
    </motion.div>
  )
}

export default TutorIA