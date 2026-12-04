import { Footer, GITHUB_URL, Nav } from "@/components/site"

const sections = [
  {
    title: "No data collection",
    body: "FujiTone doesn't collect any data about you. It has no account, no analytics, no ads and no tracking, and it doesn't send anything to a server. Your recipes, slot backups and settings are stored on your iPhone, and they're deleted when you delete the app.",
  },
  {
    title: "Your camera",
    body: "FujiTone talks only to your camera. It connects over a USB cable, or over the camera's own Wi‑Fi network, and it uses Bluetooth to turn that Wi‑Fi on. iOS asks for your permission before FujiTone can use Bluetooth or your local network.",
  },
  {
    title: "Your photos",
    body: "When you import photos, FujiTone saves them to your photo library and keeps them together in a Fujifilm album. iOS asks for your permission first. FujiTone doesn't upload your photos anywhere.",
  },
  {
    title: "Apple Intelligence",
    body: "When you draft a recipe with Apple Intelligence, the description you type is processed on your iPhone by Apple's on-device model.",
  },
  {
    title: "Buying the app",
    body: "FujiTone is sold through the App Store. Apple handles the payment, and FujiTone never sees your payment details.",
  },
  {
    title: "This website",
    body: "This site doesn't use cookies or analytics. It's hosted on Cloudflare Pages, with a copy on GitHub Pages, and both may log visitors' IP addresses for security. The GitHub button loads the repository's star count from GitHub, so GitHub sees that request too.",
  },
]

export default function Privacy() {
  return (
    <div className="min-h-svh">
      <Nav root="../" />
      <main className="mx-auto max-w-3xl px-6 pt-20 pb-28 md:pt-28">
        <h1 className="text-4xl font-semibold tracking-[-0.03em] md:text-6xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated 4 December 2026</p>
        <div className="mt-16 space-y-12">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-3 text-pretty text-[17px] leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-xl font-semibold">Changes and questions</h2>
            <p className="mt-3 text-pretty text-[17px] leading-relaxed text-muted-foreground">
              If this policy changes, this page will be updated along with the date above. For questions, get in touch on{" "}
              <a className="text-foreground underline underline-offset-4" href={GITHUB_URL}>GitHub</a>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
