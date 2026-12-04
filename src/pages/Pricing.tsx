import { Body, ComingSoon, Footer, Nav } from "@/components/site"

export default function Pricing() {
  return (
    <div className="flex min-h-svh flex-col">
      <Nav root="../" />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-24">
        <h1 className="text-[clamp(5rem,14vw,11rem)] font-semibold leading-none tracking-[-0.05em]">$9.99</h1>
        <Body className="mt-8 text-xl">
          Pay once for FujiTone. There's no subscription, and every update is included.
        </Body>
        <div className="mt-10"><ComingSoon /></div>
      </main>
      <Footer />
    </div>
  )
}
