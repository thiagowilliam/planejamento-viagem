import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const variants = [
  'default',
  'accent',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'link',
] as const;
const sizes = ['sm', 'default', 'lg'] as const;

export default function ComponentsPage() {
  return (
    <main className="flex flex-col gap-16 p-16">
      <section className="flex flex-col gap-8">
        <h1 className="font-display text-2xl font-semibold text-foreground">
          Button
        </h1>

        <div className="flex flex-col gap-6">
          <h2 className="text-sm font-medium text-muted-foreground">
            Variantes
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            {variants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-sm font-medium text-muted-foreground">
            Tamanhos
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            {sizes.map((size) => (
              <Button key={size} size={size}>
                Botão {size}
              </Button>
            ))}
            <Button size="icon" aria-label="Avançar">
              <ArrowRight />
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-sm font-medium text-muted-foreground">
            Formato pill (CTAs de marketing)
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="accent" shape="pill" size="lg">
              Comece a planejar — é grátis
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              shape="pill"
              size="lg"
              className="border-foreground text-foreground"
            >
              Saiba mais
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-sm font-medium text-muted-foreground">
            Desabilitado
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button disabled>Default</Button>
            <Button variant="accent" disabled>
              Accent
            </Button>
            <Button variant="outline" disabled>
              Outline
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
