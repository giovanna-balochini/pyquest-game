# 🐍 PyQuest

Plataforma gamificada de ensino de Python para crianças e adolescentes.

## Sobre o projeto

O PyQuest é um jogo educativo onde o aluno aprende Python completando missões, ganhando XP e recebendo dicas personalizadas de um tutor com inteligência artificial.

## Funcionalidades

- 🗺️ Mapa de mundos com fases progressivas
- 🐍 Mascote animado que reage ao código do aluno
- 🖥️ Editor de código com Python real rodando no browser (Pyodide)
- 🤖 Tutor IA com Claude API para dicas personalizadas
- ⭐ Sistema de XP e progresso
- 🎉 Animações e confete ao completar missões

## Tecnologias

- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- Pyodide (Python no browser)
- Claude API (Anthropic)
- Lucide React

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Criar o arquivo de variáveis de ambiente
cp .env.example .env
# Adicione sua chave da API Anthropic no .env

# Rodar o servidor de desenvolvimento
npm run dev
```

## Mundos disponíveis

| Mundo | Tema |
|-------|------|
| 🌲 Floresta do Print | print, variáveis, tipos |
| 🪨 Caverna dos If | condicionais, comparadores |
| 🌀 Labirinto dos Loops | for, while, range |
| 🗼 Torre das Listas | listas, dicionários |
| 🏰 Castelo das Funções | def, args, return |

## Autora

Giovanna Balochini