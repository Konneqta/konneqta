/**
 * Card front-face layouts — now sourced from @konneqta/cards/personal
 * (the single source of truth shared with Konneqta Teams).
 *
 * This shim keeps every existing `./card-layouts` /
 * `@/components/card-layouts` import working unchanged (same pattern as
 * lib/themes.ts → @konneqta/shared). The old type names are aliased so any
 * type-level imports keep compiling.
 *
 * The flip-card BACK (social links + QR + actions) stays app-side in
 * ProfileCard — only fronts are shared.
 */
export { renderCardFront } from "@konneqta/cards/personal";
export type {
  CardFrontProps as CardLayoutProps,
  CardProfile as CardLayoutProfile,
} from "@konneqta/cards/personal";
