export type Missao = {
  id: number
  mundoId: number
  mundo: string
  mundoEmoji: string
  titulo: string
  descricao: string
  dica: string
  codigoInicial?: string
  validar: (output: string) => boolean
}

export const missoes: Missao[] = [

  // 🌲 Mundo 1 — Floresta do Print
  {
    id: 1, mundoId: 1, mundo: 'Floresta do Print', mundoEmoji: '🌲',
    titulo: 'Diga olá ao mundo!',
    descricao: 'Use print() para exibir: Olá, mundo!',
    dica: 'Tente: print("Olá, mundo!")',
    validar: o => o.toLowerCase().includes('olá, mundo') || o.toLowerCase().includes('ola, mundo'),
  },
  {
    id: 2, mundoId: 1, mundo: 'Floresta do Print', mundoEmoji: '🌲',
    titulo: 'Seu nome na tela',
    descricao: 'Use print() para exibir o seu nome.',
    dica: 'Tente: print("Seu Nome")',
    validar: o => o.trim().length > 0,
  },
  {
    id: 3, mundoId: 1, mundo: 'Floresta do Print', mundoEmoji: '🌲',
    titulo: 'Duas mensagens',
    descricao: 'Use print() duas vezes para exibir duas linhas diferentes.',
    dica: 'Você pode usar print() mais de uma vez!',
    validar: o => o.trim().split('\n').length >= 2,
  },
  {
    id: 4, mundoId: 1, mundo: 'Floresta do Print', mundoEmoji: '🌲',
    titulo: 'Números também!',
    descricao: 'Use print() para exibir o número 42.',
    dica: 'Tente: print(42) — sem aspas para números!',
    validar: o => o.trim() === '42',
  },
  {
    id: 5, mundoId: 1, mundo: 'Floresta do Print', mundoEmoji: '🌲',
    titulo: 'Conta simples',
    descricao: 'Use print() para exibir o resultado de 10 + 5.',
    dica: 'Tente: print(10 + 5)',
    validar: o => o.trim() === '15',
  },

  // 🪨 Mundo 2 — Caverna dos If
  {
    id: 6, mundoId: 2, mundo: 'Caverna dos If', mundoEmoji: '🪨',
    titulo: 'Maior ou menor?',
    descricao: 'Escreva um if que imprime "maior" se 10 > 5.',
    dica: 'Tente: if 10 > 5: print("maior")',
    codigoInicial: '# Use if para comparar números\n',
    validar: o => o.trim().toLowerCase() === 'maior',
  },
  {
    id: 7, mundoId: 2, mundo: 'Caverna dos If', mundoEmoji: '🪨',
    titulo: 'Senão...',
    descricao: 'Use if/else para imprimir "sim" se 3 > 10, senão imprimir "não".',
    dica: 'Use if ... : ... else: ...',
    codigoInicial: '# Use if e else\n',
    validar: o => o.trim().toLowerCase() === 'não' || o.trim().toLowerCase() === 'nao',
  },
  {
    id: 8, mundoId: 2, mundo: 'Caverna dos If', mundoEmoji: '🪨',
    titulo: 'Par ou ímpar?',
    descricao: 'Verifique se o número 7 é par ou ímpar. Imprima "par" ou "impar".',
    dica: 'Use o operador % — se numero % 2 == 0, é par!',
    codigoInicial: 'numero = 7\n# Verifique se é par ou ímpar\n',
    validar: o => o.trim().toLowerCase() === 'impar' || o.trim().toLowerCase() === 'ímpar',
  },

  // 🌀 Mundo 3 — Labirinto dos Loops
  {
    id: 9, mundoId: 3, mundo: 'Labirinto dos Loops', mundoEmoji: '🌀',
    titulo: 'Contando até 5',
    descricao: 'Use um for para imprimir os números de 1 a 5, um por linha.',
    dica: 'Tente: for i in range(1, 6): print(i)',
    codigoInicial: '# Use for e range()\n',
    validar: o => o.trim() === '1\n2\n3\n4\n5',
  },
  {
    id: 10, mundoId: 3, mundo: 'Labirinto dos Loops', mundoEmoji: '🌀',
    titulo: 'Tabuada do 2',
    descricao: 'Imprima a tabuada do 2 de 1 a 5 (2, 4, 6, 8, 10).',
    dica: 'Use for i in range(1, 6): print(2 * i)',
    codigoInicial: '# Calcule a tabuada do 2\n',
    validar: o => o.trim() === '2\n4\n6\n8\n10',
  },

  // 🗼 Mundo 4 — Torre das Listas
  {
    id: 11, mundoId: 4, mundo: 'Torre das Listas', mundoEmoji: '🗼',
    titulo: 'Primeiro item',
    descricao: 'Crie uma lista de frutas e imprima a primeira fruta.',
    dica: 'Ex.: frutas = ["maçã", "banana", "uva"] e depois print(frutas[0])',
    codigoInicial: '# Crie uma lista chamada frutas\n',
    validar: o => {
      const v = o.trim().toLowerCase()
      return v === 'maçã' || v === 'maca' || v.includes('maçã') || v.includes('maca')
    },
  },
  {
    id: 12, mundoId: 4, mundo: 'Torre das Listas', mundoEmoji: '🗼',
    titulo: 'Quantos itens?',
    descricao: 'Crie uma lista com 3 itens e imprima o tamanho dela (len).',
    dica: 'Ex.: print(len(frutas))',
    codigoInicial: '# Crie uma lista com 3 itens\n',
    validar: o => o.trim() === '3',
  },
  {
    id: 13, mundoId: 4, mundo: 'Torre das Listas', mundoEmoji: '🗼',
    titulo: 'Adicionar item',
    descricao: 'Adicione um item na lista e imprima o novo tamanho.',
    dica: 'Use frutas.append("pera") e depois print(len(frutas))',
    codigoInicial: 'frutas = ["maçã", "banana", "uva"]\n# Adicione mais 1 fruta\n',
    validar: o => o.trim() === '4',
  },
  {
    id: 14, mundoId: 4, mundo: 'Torre das Listas', mundoEmoji: '🗼',
    titulo: 'Último item',
    descricao: 'Depois de adicionar "pera", imprima a última fruta.',
    dica: 'Ex.: print(frutas[-1])',
    codigoInicial: 'frutas = ["maçã", "banana", "uva"]\nfrutas.append("pera")\n# Imprima a última fruta\n',
    validar: o => o.trim().toLowerCase() === 'pera',
  },

  // 🏰 Mundo 5 — Castelo das Funções
  {
    id: 15, mundoId: 5, mundo: 'Castelo das Funções', mundoEmoji: '🏰',
    titulo: 'Seu primeiro poder',
    descricao: 'Crie uma função chamada saudacao() que imprime "oi" e chame ela.',
    dica: 'Use def saudacao(): e dentro print("oi")',
    codigoInicial: '# Crie a função saudacao()\n',
    validar: o => o.trim().toLowerCase().includes('oi'),
  },
  {
    id: 16, mundoId: 5, mundo: 'Castelo das Funções', mundoEmoji: '🏰',
    titulo: 'Somar',
    descricao: 'Crie somar(a, b) e imprima o resultado de somar(2, 3).',
    dica: 'A função pode retornar a + b. Depois: print(somar(2, 3))',
    codigoInicial: '# Crie somar(a, b)\n',
    validar: o => o.trim() === '5',
  },
  {
    id: 17, mundoId: 5, mundo: 'Castelo das Funções', mundoEmoji: '🏰',
    titulo: 'Olá, nome!',
    descricao: 'Crie saudacao(nome) e imprima "Olá, Ana!" chamando a função.',
    dica: 'Use print("Olá, " + nome + "!") ou f-string',
    codigoInicial: '# Crie saudacao(nome)\n',
    validar: o => {
      const v = o.trim().toLowerCase()
      return v.includes('olá') || v.includes('ola')
    },
  },
  {
    id: 18, mundoId: 5, mundo: 'Castelo das Funções', mundoEmoji: '🏰',
    titulo: 'Dobro',
    descricao: 'Crie dobro(n) e imprima o resultado de dobro(7).',
    dica: 'dobro pode retornar n * 2',
    codigoInicial: '# Crie dobro(n)\n',
    validar: o => o.trim() === '14',
  },
]
