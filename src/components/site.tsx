import { cn } from "@/lib/utils"

export const GITHUB_URL = "https://github.com/AbdulDavids" // TODO: link the FujiTone app repository once it is public

/** Pages live at different depths, so links and images are relative to the site's root: "./" or "../". */
type Root = { root: string }

export function Nav({ root }: Root) {
  const link = "text-sm text-muted-foreground transition-colors hover:text-foreground"
  return (
    <header className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
      <a href={root} className="flex items-center gap-2.5 text-[15px] font-medium">
        <img src={`${root}icon.png`} alt="" className="size-6 rounded-[22%]" />
        FujiTone
      </a>
      <nav className="flex items-center gap-6">
        <a href={`${root}pricing/`} className={link}>Pricing</a>
        <a href={`${root}privacy/`} className={link}>Privacy</a>
        <a href={GITHUB_URL} className={link}>GitHub</a>
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-12 text-xs leading-relaxed text-muted-foreground">
      <p className="max-w-2xl">
        FujiTone is built on{" "}
        <a className="underline underline-offset-2 hover:text-foreground" href="https://github.com/maam00/fujikit">FujiKit</a>,
        an independent open-source project. Neither is made by or affiliated with FUJIFILM.
        Fujifilm, X‑T4, X100VI and the names of film simulations are trademarks of FUJIFILM Corporation.
      </p>
    </footer>
  )
}

export function Heading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.025em] md:text-6xl", className)}>
      {children}
    </h2>
  )
}

export function Body({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("max-w-[34rem] text-pretty text-lg leading-relaxed text-muted-foreground", className)}>{children}</p>
}

/** The App Store button until there's a listing to link to. */
export function ComingSoon() {
  return (
    <span className="inline-flex h-12 items-center rounded-full bg-primary px-7 text-[15px] font-medium text-primary-foreground">
      Coming soon
    </span>
  )
}
