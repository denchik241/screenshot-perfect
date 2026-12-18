import { createFileRoute } from "@tanstack/react-router";

// Relative in the static (GitHub Pages) build, "/" inside Lovable.
const base = import.meta.env.BASE_URL;
const boardImage = `${base}images/board.svg`;
const longPieceImage = `${base}images/long-piece.svg`;

const title = "Тетрис — классическая головоломка | Фан-страница";
const description =
  "Неофициальная фан-страница о Тетрисе: в чём суть игры, как убираются линии и зачем оставлять место для длинной фигуры.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const rules = [
  {
    accent: "bg-brand-yellow",
    title: "Двигай и поворачивай",
    text: "Фигура падает сверху. Сдвигай её влево и вправо, поворачивай и ускоряй падение, чтобы она встала на нужное место.",
  },
  {
    accent: "bg-brand-cyan",
    title: "Собирай линии",
    text: "Когда горизонтальный ряд заполнен без пропусков, он исчезает, а всё, что было выше, опускается.",
  },
  {
    accent: "bg-brand-purple",
    title: "Не дай полю заполниться",
    text: "Партия заканчивается, когда блоки доходят до верха и новой фигуре негде появиться.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background bg-grid text-foreground">
      <header className="sticky top-0 z-10 border-b border-border bg-background">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="font-display text-base text-foreground">
            Тетрис
          </a>
          <nav aria-label="Разделы страницы" className="flex gap-5 text-sm sm:text-base">
            <a href="#rules" className="text-muted-foreground hover:text-brand-cyan">
              Правила
            </a>
            <a href="#tip" className="text-muted-foreground hover:text-brand-cyan">
              Совет
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 sm:px-6">
        <section className="grid items-center gap-10 py-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:py-20">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-cyan">
              Классическая головоломка
            </p>
            <h1 className="mt-3 font-display text-5xl leading-none text-foreground sm:text-7xl md:text-8xl">
              Тетрис
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Фигуры падают, поле заполняется. Твоя задача — собрать как можно больше полных
              линий.
            </p>
            <a
              href="#rules"
              className="mt-8 inline-flex items-center rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Как играть
            </a>
          </div>
          <img
            src={boardImage}
            alt="Игровое поле: внизу цветные блоки, сверху падает фиолетовая фигура"
            width={264}
            height={408}
            fetchPriority="high"
            className="mx-auto h-auto w-56 rounded-lg border border-border sm:w-64 md:w-72"
          />
        </section>

        <section id="rules" className="scroll-mt-20 border-t border-border py-12 md:py-16">
          <h2 className="font-display text-2xl text-foreground sm:text-3xl">Как играть</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {rules.map((rule, index) => (
              <li key={rule.title} className="rounded-md border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-sm text-sm font-semibold text-primary-foreground ${rule.accent}`}
                  >
                    {index + 1}
                  </span>
                  <h3 className="min-w-0 text-lg font-semibold text-foreground">{rule.title}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">{rule.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="tip" className="scroll-mt-20 border-t border-border py-12 md:py-16">
          <div className="grid items-center gap-8 rounded-md border border-border bg-card p-5 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
                Совет
              </p>
              <h2 className="mt-2 font-display text-2xl leading-tight text-foreground sm:text-3xl">
                Оставь место для длинной фигуры
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Заполняй ряды ровно, но оставляй с краю проход шириной в одну клетку. Когда
                наберётся четыре ряда, длинная фигура встанет в этот проход вертикально и
                закроет сразу четыре линии одним ходом.
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Если длинная фигура долго не приходит, а поле растёт, не жди — закрой проход
                другими фигурами.
              </p>
            </div>
            <img
              src={longPieceImage}
              alt="Длинная голубая фигура над проходом шириной в одну клетку"
              width={192}
              height={276}
              loading="lazy"
              className="mx-auto h-auto w-36 rounded-lg border border-border sm:w-40"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <p className="mx-auto max-w-5xl px-4 py-6 text-sm text-muted-foreground sm:px-6">
          Неофициальная фан-страница
        </p>
      </footer>
    </div>
  );
}
