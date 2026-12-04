import { ComingSoon, Footer, Nav } from "@/components/site"
import { Enter, Motion } from "@/components/motion"

const included = [
  { title: "Custom slots", text: "See and install recipes in C1 to C7 over USB." },
  { title: "Recipes", text: "Build recipes for X‑series cameras from the X‑T2 on." },
  { title: "Photo import", text: "JPEG and RAW into Photos, over USB or Wi‑Fi." },
  { title: "Apple Intelligence", text: "Draft a recipe from a description of a look." },
]

export default function Pricing() {
  return (
    <Motion>
      <div className="flex min-h-svh flex-col">
        <Nav root="../" />
        <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-20 text-center">
          <Enter className="flex flex-col items-center">
            <img src="../icon.png" alt="" className="size-20 rounded-[22%] ring-1 ring-white/15" />
            <p className="mt-6 text-lg font-medium">FujiTone</p>
            <h1 className="mt-6 text-[clamp(4.5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.05em]">$9.99</h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Pay once. No subscription, and every update is included.
            </p>
            <div className="mt-10">
              <ComingSoon />
            </div>
          </Enter>
          <Enter delay={0.25} className="w-full">
            <dl className="mt-20 grid w-full grid-cols-1 border-t border-border text-left sm:grid-cols-2">
              {included.map((item, i) => (
                <div
                  key={item.title}
                  className={"border-b border-border py-6 sm:px-6 " + (i % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0")}
                >
                  <dt className="font-medium">{item.title}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{item.text}</dd>
                </div>
              ))}
            </dl>
          </Enter>
        </main>
        <Footer />
      </div>
    </Motion>
  )
}
