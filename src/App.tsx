import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

const GITHUB_URL = "https://github.com/AbdulDavids" // TODO: link the FujiTone app repository once it is public

/** A screenshot with the iPhone's screen corners. No device frame. */
function Screen({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src.replace("screens/", "framed/").replace(".png", ".webp")}
      alt={alt}
      className={cn("block h-auto w-full", className)}
    />
  )
}

function Heading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.025em] md:text-6xl", className)}>
      {children}
    </h2>
  )
}

function Body({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("max-w-[34rem] text-pretty text-lg leading-relaxed text-muted-foreground", className)}>{children}</p>
}

/** "Coming soon" in the primary style, with GitHub as the inverse button beside it. */
function Actions({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <span className="inline-flex h-12 items-center rounded-full bg-primary px-7 text-[15px] font-medium text-primary-foreground">
        Coming soon
      </span>
      <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-border bg-transparent px-7 text-[15px] hover:bg-accent">
        <a href={GITHUB_URL}>View on GitHub</a>
      </Button>
    </div>
  )
}

const editorTabs = [
  {
    value: "film",
    label: "Film",
    src: "screens/film.png",
    alt: "The Film tab: film simulation, Color, grain and Color Chrome settings under the preview.",
    text: "Film simulation, Color, grain and Color Chrome.",
  },
  {
    value: "wb",
    label: "WB",
    src: "screens/wb.png",
    alt: "The WB tab: a Kelvin slider from cooler to warmer, and a grid of tinted dots for the white balance shift.",
    text: "A Kelvin slider and a red–blue shift pad.",
  },
  {
    value: "tone",
    label: "Tone",
    src: "screens/tone.png",
    alt: "The Tone tab: a tone curve above the Highlight, Shadow and Dynamic Range settings.",
    text: "Highlight, Shadow and dynamic range, drawn as a curve.",
  },
]

const cameras = [
  { group: "X‑T2, X‑Pro2 & X100F", models: "X‑T2 · X‑Pro2 · X100F · X‑E3 · X‑T20 · X‑H1" },
  { group: "X‑T3 & X‑T30", models: "X‑T3 · X‑T30" },
  { group: "X‑Pro3 & X100V", models: "X‑Pro3 · X100V" },
  { group: "X‑T4, X‑S10 & X‑E4", models: "X‑T4 · X‑S10 · X‑E4 · X‑T30 II" },
  { group: "X‑T5, X‑H2 & X‑S20", models: "X‑T5 · X‑H2 · X‑H2S · X‑S20" },
  { group: "X100VI, X‑T50 & newer", models: "X100VI · X‑T50 · X‑M5 · X‑E5 · X‑T30 III" },
]

export default function App() {
  return (
    <div className="min-h-svh overflow-x-clip">

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-10 md:min-h-svh md:grid-cols-[1fr_auto] md:gap-16 md:py-8">
          <div>
            <img src="icon.png" alt="" className="mb-8 size-20 rounded-[22%] ring-1 ring-white/15 md:size-24" />
            <h1 className="text-[clamp(3.5rem,min(8vw,12svh),7rem)] font-semibold leading-none tracking-[-0.04em]">
              FujiTone
            </h1>
            <Body className="mt-6 text-xl">
              Manage your Fujifilm camera from your iPhone.
            </Body>
            <Actions className="mt-10" />
          </div>
          <div className="mx-auto flex flex-row-reverse items-end [--h:min(calc(100vw-3rem),34rem)] md:[--h:min(calc(100svh-8rem),42rem,48vw)]">
            <Screen className="relative z-10 h-[var(--h)] w-auto max-w-none" src="screens/slots.png" alt="The Slots tab: the seven custom slots on a connected camera, each with its recipe." />
            <img
              src="x100v.webp"
              alt="A Fujifilm X100V."
              className="mb-[calc(var(--h)*0.04)] -mr-[calc(var(--h)*0.26)] block w-[calc(var(--h)*0.76)] max-w-none"
            />
          </div>
        </section>

        <Separator className="mx-auto max-w-6xl" />

        {/* Slots */}
        <section className="mx-auto max-w-6xl px-6 py-28 md:py-36">
          <div className="max-w-3xl">
            <Heading>Your camera's custom slots</Heading>
            <Body className="mt-6">
              Connect over USB and see what's in C1 to C7. Install a recipe into any slot, and FujiTone backs up what
              was there first. Writing works on the X100VI and X‑E5 for now.
            </Body>
          </div>
          <div className="mt-16 grid grid-cols-2 items-start gap-5 sm:gap-10 md:mt-20 md:max-w-[44rem]">
            <Screen src="screens/link.png" alt="The Link sheet: a connected X100VI with its model and connection." />
            <Screen src="screens/detail.png" alt="A recipe with its settings and an Install button." className="mt-24" />
          </div>
        </section>

        <Separator className="mx-auto max-w-6xl" />

        {/* Transfer */}
        <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-28 md:grid-cols-[21rem_1fr] md:gap-24 md:py-36">
          <div className="order-2 mx-auto w-full max-w-[19rem] md:order-1 md:max-w-none">
            <Screen src="screens/import.png" alt="The Import Photos sheet over the Transfer tab, with USB Cable and Wi‑Fi options." />
          </div>
          <div className="order-1 md:order-2">
            <Heading>Photos from the camera</Heading>
            <Body className="mt-6">
              Copy JPEG and RAW files into a Fujifilm album in Photos, over USB or Wi‑Fi. Nothing on the card is
              changed.
            </Body>
          </div>
        </section>

        {/* Editor */}
        <section className="bg-[#0b0b0c] py-28 md:py-36">
          <Tabs defaultValue="tone" orientation="vertical" className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1fr_21rem] md:gap-24">
            <div>
              <Heading>Recipes for your camera</Heading>
              <Body className="mt-6">
                Build a recipe with only the settings your camera has. The preview above them shows what each change does.
              </Body>
              <TabsList variant="line" className="mt-12 h-auto w-full max-w-[34rem] flex-col items-stretch gap-0 p-0">
                {editorTabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="group h-auto flex-col items-start gap-1.5 rounded-none border-0 border-t border-border px-0 py-5 text-left whitespace-normal after:hidden data-active:bg-transparent"
                  >
                    <span className="text-base font-medium text-muted-foreground transition-colors group-data-[state=active]:text-foreground">
                      {tab.label}
                    </span>
                    <span className="hidden text-[15px] leading-relaxed font-normal text-muted-foreground group-data-[state=active]:block">
                      {tab.text}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            <div className="mx-auto w-full max-w-[19rem] md:max-w-none">
              {editorTabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value} className="mt-0">
                  <Screen src={tab.src} alt={tab.alt} />
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </section>

        {/* Apple Intelligence — secondary */}
        <section className="bg-[#0b0b0c] py-24 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-[1fr_auto] md:gap-24">
            <div>
              <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-4xl">
                Drafting with Apple Intelligence
              </h2>
              <Body className="mt-5 text-base">
                Describe a look and Apple Intelligence drafts a recipe on your iPhone. You check it before you save it.
              </Body>
            </div>
            <div className="mx-auto grid w-full max-w-[26rem] grid-cols-2 gap-5">
              <Screen src="screens/draft.png" alt="The Draft Recipe screen with a description and example prompts." />
              <Screen src="screens/proposal.png" alt="A proposed recipe called Summer Faded, with its colour grid and settings." />
            </div>
          </div>
        </section>

        {/* Cameras */}
        <section className="mx-auto max-w-6xl px-6 py-28 md:py-36">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-24">
            <div>
              <Heading className="md:text-5xl">Cameras</Heading>
              <Body className="mt-6 text-base">
                Every X‑series body from the X‑T2 on.
              </Body>
            </div>
            <dl className="border-b border-border">
              {cameras.map((c) => (
                <div key={c.group} className="grid gap-1 border-t border-border py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="font-medium">{c.group}</dt>
                  <dd className="font-mono text-[13px] leading-6 text-muted-foreground">{c.models}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-6xl px-6 pb-32">
          <div className="grid items-end gap-10 border-t border-border pt-20 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-[clamp(4rem,10vw,8rem)] font-semibold leading-none tracking-[-0.045em]">$9.99</p>
              <Body className="mt-6">Pay once. No subscription, and every update is included.</Body>
            </div>
            <Actions />
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 pb-12 text-xs leading-relaxed text-muted-foreground">
        <p className="max-w-2xl">
          FujiTone is built on FujiKit, an independent open-source project. Neither is made by or affiliated with FUJIFILM.
          Fujifilm, X‑T4, X100VI and the names of film simulations are trademarks of FUJIFILM Corporation.
        </p>
      </footer>
    </div>
  )
}
