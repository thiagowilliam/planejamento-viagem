# CLAUDE.md — Padrões do Projeto

## Stack

- **Next.js** (App Router, `src/` dir)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (base de componentes)
- **ESLint e Prettier** (lint + format)
- **pnpm** (package manager)

---

## Padrões de criação de componentes UI

### Localização

Todos os componentes de UI ficam em `src/components/ui/`.

### Primitivo base

Use sempre `@base-ui/react` como primitivo acessível (já incluído pelo shadcn):

```tsx
import { Button as ButtonPrimitive } from '@base-ui/react/button';
```

### Variantes com `tailwind-variants`

Use **`tailwind-variants`** (`tv`) para definir variantes. **Não use** `class-variance-authority` (cva) nem `twMerge` diretamente — o `tv` já faz o merge de classes automaticamente quando `className` é passado junto com as variantes.

```tsx
import { tv, type VariantProps } from 'tailwind-variants';

const component = tv({
  base: ['classes-base-aqui'],
  variants: {
    variant: {
      default: '...',
      outline: '...',
    },
    size: {
      sm: '...',
      default: '...',
      lg: '...',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});
```

### Passando `className` — sem `twMerge` explícito

O `tailwind-variants` resolve o merge automaticamente. Passe `className` diretamente na chamada da função de variantes:

```tsx
// ✅ Correto
className={button({ variant, size, className })}

// ❌ Errado — twMerge redundante
className={twMerge(button({ variant, size, className }))}
```

### Tipagem do componente

Combine o tipo do primitivo com `VariantProps`:

```tsx
type ButtonProps = ButtonPrimitive.Props & VariantProps<typeof button>;

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={button({ variant, size, className })}
      {...props}
    />
  );
}
```

### Exports

Exporte sempre o componente e a função de variantes (útil para composição):

```tsx
export { Button, button as buttonVariants };
```

### Diretiva `"use client"`

Adicione `"use client"` apenas em componentes interativos (que usam hooks, eventos do browser etc).

---

## Configuração de fonte padrão

Use `--default-font-family` no bloco `@theme` do `globals.css` para definir a fonte padrão do projeto. O preflight do Tailwind v4 aplica essa variável automaticamente no `html`/`:host` — **não use classes utilitárias** como `font-sans` no `html` nem `font-[NomeDaFonte]` em componentes.

```css
/* globals.css */
@theme inline {
  --font-sans: var(--font-inter); /* aponta para a variável do next/font */
  --default-font-family: var(--font-inter); /* preflight aplica globalmente */
}
```

```tsx
/* layout.tsx — registra a fonte via next/font e expõe como variável CSS */
const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });
```

Nunca use `font-[Inter]`, `font-primary` ou classes de fonte hardcoded em componentes — a fonte padrão já está configurada globalmente.

---

## Design System — Referências do Pencil

O design base vem do arquivo `.pen` em `pencil-lunaris.pen`. É um design light-only (sem modo dark).

### Cores (CSS custom properties)

| Token                    | Valor     | Uso                                             |
| ------------------------ | --------- | ----------------------------------------------- |
| `--background`           | `#F7F3EC` | Fundo principal (bege claro)                    |
| `--foreground`           | `#1C2B2E` | Texto principal                                 |
| `--card`                 | `#FFFFFF` | Superfície de cards                             |
| `--card-foreground`      | `#1C2B2E` | Texto em cards                                  |
| `--primary`              | `#0E7C86` | Verde-azulado — ações principais, links, ícones |
| `--primary-foreground`   | `#FFFFFF` | Texto sobre fundo primary                       |
| `--accent`               | `#E8734A` | Coral — CTAs de destaque (marketing/landing)    |
| `--accent-foreground`    | `#FFFFFF` | Texto sobre fundo accent                        |
| `--secondary`            | `#E6F3F4` | Superfície sutil (tom de primary)               |
| `--secondary-foreground` | `#0E7C86` | Texto sobre fundo secondary                     |
| `--muted`                | `#F0EBE3` | Fundo neutro sutil                              |
| `--muted-foreground`     | `#8A9A9D` | Texto secundário / descrições                   |
| `--destructive`          | `#D93C15` | Ações destrutivas                               |
| `--success`              | `#2D9F5A` | Estados de sucesso                              |
| `--border` / `--input`   | `#E2DDD5` | Borda sutil de cards e campos                   |
| `--ring`                 | `#0E7C86` | Anel de foco                                    |

### Tipografia

| Fonte   | Variável CSS     | Uso                       | Classe Tailwind     |
| ------- | ---------------- | ------------------------- | ------------------- |
| Inter   | `--font-inter`   | Corpo, UI, labels, botões | padrão (sem classe) |
| DM Sans | `--font-dm-sans` | Títulos, headings, logo   | `font-display`      |

**Não use** `font-sans` explicitamente em componentes — já é o padrão via `--default-font-family`.
**Use** `font-display` quando precisar de DM Sans (títulos, headings, wordmark "Maré").

### Geometria

| Propriedade                          | Valor                     |
| ------------------------------------ | ------------------------- |
| Border radius — pequeno (`sm`)       | `8px` / `rounded-sm`      |
| Border radius — médio (`md`)         | `12px` / `rounded-md`     |
| Border radius — grande (`lg`)        | `16px` / `rounded-lg`     |
| Border radius — pill/botão marketing | `9999px` / `rounded-full` |
| Padding de seção (landing)           | `80px 60px`               |
| Padding de card body                 | `32px 28px`               |
| Padding de botão — sm                | `10px 20px`               |
| Padding de botão — default/lg        | `16px 32px`               |

Botões usam `rounded-sm` (8px) por padrão (contexto de app/formulário). Use a variante `shape="pill"` do `Button` para o formato arredondado total usado em CTAs de landing/marketing.

---

## Página de showcase

Existe uma página de showcase de componentes em `src/app/components/page.tsx`.
Ao criar ou alterar um componente UI, adicione todas as suas variantes nessa página.

---

## Comandos úteis

```bash
pnpm dev          # servidor de desenvolvimento
pnpm build        # build de produção
pnpm lint         # checar problemas (ESLint)
pnpm lint:fix     # corrigir automaticamente
pnpm format       # formatar arquivos (Prettier)
```
