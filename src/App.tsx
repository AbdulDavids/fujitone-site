import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { Body, ComingSoon, Footer, Heading, Nav } from "@/components/site"
import { Enter, Motion, Section } from "@/components/motion"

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

/** "Coming soon" in the primary style, with Learn More as the inverse button beside it. */
function Actions({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <ComingSoon />
      <Button
        asChild
        variant="outline"
        size="lg"
        className="h-12 rounded-full border-border bg-transparent px-7 text-[15px] hover:bg-accent"
      >
        <a href="#why">Learn More</a>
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
    <Motion>
      <div className="min-h-svh overflow-x-clip">
        <Nav root="./" />
        <main>
          {/* Hero */}
          <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-10 md:min-h-[calc(100svh-4rem)] md:grid-cols-[1fr_auto] md:gap-16 md:py-8">
            <div>
              <Enter>
                <img src="icon.png" alt="" className="mb-8 size-20 rounded-[22%] ring-1 ring-white/15 md:size-24" />
                <h1 className="text-[clamp(3.5rem,min(8vw,12svh),7rem)] font-semibold leading-none tracking-[-0.04em]">
                  FujiTone
                </h1>
              </Enter>
              <Enter delay={0.12}>
                <Body className="mt-6 text-xl">Manage your Fujifilm camera from your iPhone.</Body>
                <Actions className="mt-10" />
              </Enter>
            </div>
            <div className="flex w-full min-w-0 flex-row-reverse items-end [--h:min(112vw,30rem)] md:mx-auto md:w-auto md:[--h:min(calc(100svh-10rem),42rem,48vw)]">
              <Enter delay={0.2} y={48} className="relative z-10">
                <Screen
                  className="relative z-10 h-[var(--h)] w-auto max-w-none"
                  src="screens/slots.png"
                  alt="The Slots tab: the seven custom slots on a connected camera, each with its recipe."
                />
              </Enter>
              <Enter delay={0.45} y={8} x={-40}>
                <img
                  src="x100v.webp"
                  alt="A Fujifilm X100V."
                  className="mb-[calc(var(--h)*0.04)] -mr-[calc(var(--h)*0.3)] block w-[calc(var(--h)*0.76)] max-w-none [mask-image:linear-gradient(to_right,transparent,black_14%)] md:-mr-[calc(var(--h)*0.26)]"
                />
              </Enter>
            </div>
          </section>

          {/* Why */}
          <Section id="why" className="relative scroll-mt-8 overflow-hidden px-6 py-20 text-center md:py-40">
            <div aria-hidden className="dot-field absolute inset-0" />
            <div className="relative mx-auto max-w-4xl">
              <Heading className="md:text-6xl">Ever set up a film recipe on the camera itself?</Heading>
              <Body className="mx-auto mt-8 text-xl">
                FujiTone lets you build recipes on your iPhone and send them to the camera in one go.
              </Body>
            </div>
          </Section>

          {/* Editor */}
          <Section className="bg-[#0b0b0c] py-20 md:py-36">
            <Tabs
              defaultValue="tone"
              orientation="vertical"
              className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1fr_21rem] md:gap-24"
            >
              <div>
                <Heading>Build your recipes</Heading>
                <Body className="mt-6">
                  Pick your camera and see only the settings it has. Watch the preview change as you edit.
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
          </Section>

          {/* Apple Intelligence — secondary */}
          <Section className="bg-[#0b0b0c] py-20 md:py-28">
            <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-[1fr_auto] md:gap-24">
              <div>
                <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-4xl">
                  Or describe the look you want
                </h2>
                <Body className="mt-5 text-base">
                  Describe a look and Apple Intelligence drafts a recipe on your iPhone. You check it before you save
                  it.
                </Body>
              </div>
              <div className="mx-auto grid w-full max-w-[26rem] grid-cols-2 gap-5">
                <Screen src="screens/draft.png" alt="The Draft Recipe screen with a description and example prompts." />
                <Screen
                  src="screens/proposal.png"
                  alt="A proposed recipe called Summer Faded, with its colour grid and settings."
                />
              </div>
            </div>
          </Section>

          {/* Slots */}
          <Section id="slots" className="scroll-mt-8 mx-auto max-w-6xl px-6 py-20 md:py-36">
            <div className="max-w-3xl">
              <Heading>Manage your custom slots</Heading>
              <Body className="mt-6">
                Connect over USB and see what's in C1 to C7. Install a recipe into any slot, and FujiTone backs up what
                was there first.
              </Body>
            </div>
            <div className="mt-16 grid grid-cols-2 items-start gap-5 sm:gap-10 md:mt-20 md:max-w-[44rem]">
              <Screen src="screens/link.png" alt="The Link sheet: a connected X100VI with its model and connection." />
              <Screen
                src="screens/detail.png"
                alt="A recipe with its settings and an Install button."
                className="mt-24"
              />
            </div>
          </Section>

          <Separator className="mx-auto max-w-6xl" />

          {/* Transfer */}
          <Section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-28 md:grid-cols-[21rem_1fr] md:gap-24 md:py-36">
            <div className="order-2 mx-auto w-full max-w-[19rem] md:order-1 md:max-w-none">
              <Screen
                src="screens/import.png"
                alt="The Import Photos sheet over the Transfer tab, with USB Cable and Wi‑Fi options."
              />
            </div>
            <div className="order-1 md:order-2">
              <Heading>Import your photos</Heading>
              <Body className="mt-6">
                Copy JPEG and RAW files into a Fujifilm album in Photos, over USB or Wi‑Fi. Nothing on the card is
                changed.
              </Body>
            </div>
          </Section>

          <Separator className="mx-auto max-w-6xl" />

          {/* Cameras */}
          <Section className="mx-auto max-w-6xl px-6 py-20 md:py-36">
            <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-24">
              <div>
                <Heading className="md:text-5xl">Use it with your camera</Heading>
                <Body className="mt-6 text-base">Every X‑series body from the X‑T2 on.</Body>
              </div>
              <dl className="border-b border-border">
                {cameras.map((c) => (
                  <div
                    key={c.group}
                    className="grid gap-1 border-t border-border py-5 sm:grid-cols-[13rem_1fr] sm:gap-6"
                  >
                    <dt className="font-medium">{c.group}</dt>
                    <dd className="font-mono text-[13px] leading-6 text-muted-foreground">{c.models}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Section>

          {/* Get it */}
          <Section className="mx-auto max-w-6xl px-6 pb-32">
            <div className="flex flex-col items-start gap-10 border-t border-border pt-20 md:flex-row md:items-end md:justify-between">
              <Heading className="md:text-5xl">Get FujiTone on your iPhone</Heading>
              <div className="flex flex-wrap items-center gap-3">
                <ComingSoon />
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-border bg-transparent px-7 text-[15px] hover:bg-accent"
                >
                  <a href="pricing/">Pricing</a>
                </Button>
              </div>
            </div>
          </Section>
        </main>

        <Footer />
      </div>
    </Motion>
  )
}
