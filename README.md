# Maré

Maré é um planejador inteligente de viagens: cruza previsão do tempo, tabela de marés e orçamento do usuário para montar o roteiro ideal.

O design do produto vive em um arquivo Pencil (`pencil-lunaris.pen`) e é a fonte de verdade para cores, tipografia e geometria usadas no código — veja [CLAUDE.md](./CLAUDE.md) para os detalhes e convenções de implementação.

## Stack

- **[Next.js](https://nextjs.org)** (App Router, diretório `src/`)
- **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com)**
- **[shadcn/ui](https://ui.shadcn.com)** com **[Base UI](https://base-ui.com)** como primitivo acessível (em vez de Radix)
- **[tailwind-variants](https://www.tailwind-variants.org)** para variantes de componentes (substitui `class-variance-authority`)
- **[lucide-react](https://lucide.dev)** como biblioteca de ícones
- **ESLint** + **Prettier** (lint e formatação)
- **pnpm** como gerenciador de pacotes

## Getting Started

Instale as dependências e rode o servidor de desenvolvimento:

```bash
pnpm install
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) para ver o resultado.

Existe também uma página de showcase dos componentes de UI em [http://localhost:3000/components](http://localhost:3000/components) (`src/app/components/page.tsx`), usada para visualizar todas as variantes de cada componente conforme são criados.

## Comandos úteis

```bash
pnpm dev          # servidor de desenvolvimento
pnpm build        # build de produção
pnpm lint         # checar problemas (ESLint)
pnpm lint:fix     # corrigir automaticamente
pnpm format       # formatar arquivos (Prettier)
pnpm format:check # checar formatação sem alterar arquivos
```

## Estrutura

```
src/
  app/                # rotas (App Router)
    components/        # página de showcase dos componentes de UI
    globals.css        # tokens de design (cores, fontes, radii) e Tailwind
    layout.tsx          # layout raiz e fontes (Inter + DM Sans)
  components/ui/       # componentes de UI (Button, ...)
  lib/                  # utilitários (ex.: cn)
```

## Componentes disponíveis

- **Button** (`src/components/ui/button.tsx`) — variantes `default`, `accent`, `secondary`, `outline`, `ghost`, `destructive` e `link`; tamanhos `sm`, `default`, `lg` e `icon`; formato `pill` para CTAs de marketing.
