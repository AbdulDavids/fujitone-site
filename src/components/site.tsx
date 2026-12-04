import { StarIcon } from "lucide-react"

import {
  GithubStars,
  GithubStarsIcon,
  GithubStarsLogo,
  GithubStarsNumber,
  GithubStarsParticles,
} from "@/components/animate-ui/primitives/animate/github-stars"
import { cn } from "@/lib/utils"

/** The repository the GitHub link and star count point to. Swap in the app's repository once it's public. */
export const GITHUB_REPO = { username: "AbdulDavids", repo: "fujitone-site" }
export const GITHUB_URL = `https://github.com/${GITHUB_REPO.username}/${GITHUB_REPO.repo}`

/** Animate UI's GitHub Stars: the logo, a count that slides up to the repository's stars, and a star that bursts when it lands. */
function GitHubLink() {
  return (
    <GithubStars asChild {...GITHUB_REPO}>
      <a
        href={GITHUB_URL}
        aria-label="FujiTone on GitHub"
        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground [&_svg]:size-4"
      >
        <GithubStarsLogo />
        <GithubStarsNumber className="tabular-nums" />
        <GithubStarsParticles className="text-yellow-500">
          <GithubStarsIcon icon={StarIcon} size={15} className="fill-neutral-700 stroke-neutral-700" activeClassName="text-yellow-500" />
        </GithubStarsParticles>
      </a>
    </GithubStars>
  )
}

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
        <GitHubLink />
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
