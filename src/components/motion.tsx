import { motion, MotionConfig, type HTMLMotionProps } from "motion/react"

/** A soft ease-out, close to iOS's default spring without the bounce. */
export const ease = [0.22, 1, 0.36, 1] as const

/** Turns transforms off when the reader has Reduce Motion on; opacity still fades. */
export function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

/** Rises into place on page load. */
export function Enter({
  delay = 0,
  y = 16,
  x = 0,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number; x?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.9, ease, delay }}
      {...props}
    />
  )
}

/** A section that rises into place the first time it scrolls into view. */
export function Section(props: HTMLMotionProps<"section">) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease }}
      {...props}
    />
  )
}
