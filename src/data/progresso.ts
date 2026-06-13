export type Progresso = {
    xp: number
    missoesCompletas: number[]
    minijogosCompletos: string[]
    conquistas: string[]
    itensComprados: string[]
    equipadoMascote: string
    equipadoFundo: string
    equipadoConfete: string
    codigosMissoes: Record<string, string>
}

export type Conquista = {
    id: string
    titulo: string
    descricao: string
}

export type ItemLoja = {
    id: string
    tipo: 'mascote' | 'fundo' | 'confete'
    nome: string
    descricao: string
    emoji: string
    custo: number
}

export type ResumoNivel = {
    nivel: number
    xpAtualNivel: number
    xpProximoNivel: number
    percentual: number
}

export const CONQUISTAS: Conquista[] = [
    { id: 'primeira-missao', titulo: 'Primeira missão!', descricao: 'Complete 1 missão no modo história.' },
    { id: 'cinco-missoes', titulo: 'Aquecendo!', descricao: 'Complete 5 missões.' },
    { id: 'primeiro-minijogo', titulo: 'Jogador!', descricao: 'Complete 1 minijogo.' },
    { id: 'tres-minijogos', titulo: 'Gamer do Python', descricao: 'Complete 3 minijogos diferentes.' },
    { id: 'mestre-memoria', titulo: 'Memória de aço', descricao: 'Complete o jogo da memória no difícil.' },
    { id: 'colecionador', titulo: 'Colecionador', descricao: 'Compre 1 item na loja.' },
]

export const ITENS_LOJA: ItemLoja[] = [
    { id: 'mascote-snake', tipo: 'mascote', nome: 'Cobra', descricao: 'O mascote clássico do Python.', emoji: '🐍', custo: 0 },
    { id: 'mascote-dragon', tipo: 'mascote', nome: 'Dragão', descricao: 'Um dragão amigo que ama código.', emoji: '🐲', custo: 120 },
    { id: 'mascote-robot', tipo: 'mascote', nome: 'Robô', descricao: 'Modo robô programador ativado.', emoji: '🤖', custo: 180 },
    { id: 'mascote-unicorn', tipo: 'mascote', nome: 'Unicórnio', descricao: 'Um mascote mágico pra codar feliz.', emoji: '🦄', custo: 250 },
    { id: 'mascote-alien', tipo: 'mascote', nome: 'Alien', descricao: 'Código de outra galáxia.', emoji: '👾', custo: 320 },
    { id: 'fundo-roxo', tipo: 'fundo', nome: 'Roxo Gamer', descricao: 'O fundo clássico do PyQuest.', emoji: '🟣', custo: 0 },
    { id: 'fundo-aurora', tipo: 'fundo', nome: 'Aurora', descricao: 'Um céu colorido e mágico.', emoji: '🌈', custo: 140 },
    { id: 'fundo-oceano', tipo: 'fundo', nome: 'Oceano', descricao: 'Azul calmo com energia.', emoji: '🌊', custo: 160 },
    { id: 'fundo-lava', tipo: 'fundo', nome: 'Lava', descricao: 'Quente e poderoso.', emoji: '🌋', custo: 220 },
    { id: 'confete-classico', tipo: 'confete', nome: 'Confete Clássico', descricao: 'Explosão colorida padrão.', emoji: '🎉', custo: 0 },
    { id: 'confete-estrelas', tipo: 'confete', nome: 'Estrelas', descricao: 'Brilho dourado de vitória.', emoji: '✨', custo: 120 },
    { id: 'confete-arcoiris', tipo: 'confete', nome: 'Arco-íris', descricao: 'Cores bem vibrantes.', emoji: '🌈', custo: 160 },
    { id: 'confete-energia', tipo: 'confete', nome: 'Energia', descricao: 'Roxo e verde bem gamer.', emoji: '⚡', custo: 200 },
]

export function emojiMascotePorId(id: string) {
    return ITENS_LOJA.find(i => i.id === id && i.tipo === 'mascote')?.emoji ?? '🐍'
}

export function fundoCssPorId(id: string) {
    if (id === 'fundo-aurora') return 'radial-gradient(circle at 20% 20%, #f472b6, transparent 40%), radial-gradient(circle at 80% 30%, #22c55e, transparent 45%), linear-gradient(180deg, #1e1b4b 0%, #3b0764 55%, #0b1020 100%)'
    if (id === 'fundo-oceano') return 'radial-gradient(circle at 20% 30%, #38bdf8, transparent 45%), radial-gradient(circle at 80% 40%, #22c55e, transparent 55%), linear-gradient(180deg, #0f172a 0%, #0b3a6e 60%, #081b2b 100%)'
    if (id === 'fundo-lava') return 'radial-gradient(circle at 25% 30%, #fb7185, transparent 45%), radial-gradient(circle at 75% 35%, #f59e0b, transparent 55%), linear-gradient(180deg, #2a0a0a 0%, #7c2d12 60%, #140707 100%)'
    return 'linear-gradient(180deg, #3b0764 0%, #2e1065 55%, #140028 100%)'
}

const XP_POR_NIVEL = 120

export function obterResumoNivel(xp: number): ResumoNivel {
    const nivel = Math.floor(xp / XP_POR_NIVEL) + 1
    const xpAtualNivel = xp % XP_POR_NIVEL
    const percentual = Math.max(0, Math.min(100, Math.round((xpAtualNivel / XP_POR_NIVEL) * 100)))
    return {
        nivel,
        xpAtualNivel,
        xpProximoNivel: XP_POR_NIVEL,
        percentual,
    }
}

export function carregarProgresso(): Progresso {
    const salvo = localStorage.getItem('pyquest-progresso')
    if (salvo) {
        const progresso = JSON.parse(salvo) as Partial<Progresso>
        return {
            xp: progresso.xp ?? 0,
            missoesCompletas: progresso.missoesCompletas ?? [],
            minijogosCompletos: progresso.minijogosCompletos ?? [],
            conquistas: progresso.conquistas ?? [],
            itensComprados: progresso.itensComprados ?? [],
            equipadoMascote: progresso.equipadoMascote ?? 'mascote-snake',
            equipadoFundo: progresso.equipadoFundo ?? 'fundo-roxo',
            equipadoConfete: progresso.equipadoConfete ?? 'confete-classico',
            codigosMissoes: progresso.codigosMissoes ?? {},
        }
    }
    return {
        xp: 0,
        missoesCompletas: [],
        minijogosCompletos: [],
        conquistas: [],
        itensComprados: [],
        equipadoMascote: 'mascote-snake',
        equipadoFundo: 'fundo-roxo',
        equipadoConfete: 'confete-classico',
        codigosMissoes: {},
    }
}

export function salvarProgresso(progresso: Progresso) {
    localStorage.setItem('pyquest-progresso', JSON.stringify(progresso))
    window.dispatchEvent(new Event('pyquest-progresso'))
}

export function completarMissao(missaoID: number, xpGanho: number): Progresso {
    const progresso = carregarProgresso()
    if (!progresso.missoesCompletas.includes(missaoID)) {
        progresso.missoesCompletas.push(missaoID)
        progresso.xp += xpGanho
    }
    atualizarConquistas(progresso)
    salvarProgresso(progresso)
    return progresso
}

export function completarMinijogo(minijogoId: string, xpGanho: number): Progresso {
    const progresso = carregarProgresso()
    if (!progresso.minijogosCompletos.includes(minijogoId)) {
        progresso.minijogosCompletos.push(minijogoId)
        progresso.xp += xpGanho
    }
    atualizarConquistas(progresso)
    salvarProgresso(progresso)
    return progresso
}

function temConquista(progresso: Progresso, id: string) {
    return progresso.conquistas.includes(id)
}

function desbloquear(progresso: Progresso, id: string) {
    if (!temConquista(progresso, id)) progresso.conquistas.push(id)
}

export function atualizarConquistas(progresso: Progresso) {
    if (progresso.missoesCompletas.length >= 1) desbloquear(progresso, 'primeira-missao')
    if (progresso.missoesCompletas.length >= 5) desbloquear(progresso, 'cinco-missoes')
    if (progresso.minijogosCompletos.length >= 1) desbloquear(progresso, 'primeiro-minijogo')
    const dif = new Set(progresso.minijogosCompletos.map(id => id.split('-').slice(0, 1).join('-')))
    if (dif.size >= 3) desbloquear(progresso, 'tres-minijogos')
    if (progresso.minijogosCompletos.includes('memoria-1-dificil')) desbloquear(progresso, 'mestre-memoria')
    if (progresso.itensComprados.length >= 1) desbloquear(progresso, 'colecionador')
}

export function comprarItem(itemId: string): Progresso {
    const progresso = carregarProgresso()
    const item = ITENS_LOJA.find(i => i.id === itemId)
    if (!item) return progresso
    if (progresso.itensComprados.includes(itemId)) return progresso
    if (progresso.xp < item.custo) return progresso
    progresso.xp -= item.custo
    progresso.itensComprados.push(itemId)
    atualizarConquistas(progresso)
    salvarProgresso(progresso)
    return progresso
}

export function equiparMascote(itemId: string): Progresso {
    const progresso = carregarProgresso()
    const item = ITENS_LOJA.find(i => i.id === itemId && i.tipo === 'mascote')
    if (!item) return progresso
    if (item.custo > 0 && !progresso.itensComprados.includes(itemId)) return progresso
    progresso.equipadoMascote = itemId
    salvarProgresso(progresso)
    return progresso
}

export function equiparFundo(itemId: string): Progresso {
    const progresso = carregarProgresso()
    const item = ITENS_LOJA.find(i => i.id === itemId && i.tipo === 'fundo')
    if (!item) return progresso
    if (item.custo > 0 && !progresso.itensComprados.includes(itemId)) return progresso
    progresso.equipadoFundo = itemId
    salvarProgresso(progresso)
    return progresso
}

export function equiparConfete(itemId: string): Progresso {
    const progresso = carregarProgresso()
    const item = ITENS_LOJA.find(i => i.id === itemId && i.tipo === 'confete')
    if (!item) return progresso
    if (item.custo > 0 && !progresso.itensComprados.includes(itemId)) return progresso
    progresso.equipadoConfete = itemId
    salvarProgresso(progresso)
    return progresso
}

export function carregarCodigoMissao(missaoId: number, codigoInicial = '') {
    const progresso = carregarProgresso()
    return progresso.codigosMissoes[String(missaoId)] ?? codigoInicial
}

export function salvarCodigoMissao(missaoId: number, codigo: string): Progresso {
    const progresso = carregarProgresso()
    progresso.codigosMissoes[String(missaoId)] = codigo
    salvarProgresso(progresso)
    return progresso
}
