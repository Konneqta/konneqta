/**
 * Profile domain rules — pure business logic (no React, no Next.js).
 * Shared by the Konneqta web app (forms) and the mobile app so every client
 * enforces the same limits. These previously lived in a web *component*
 * file (components/card-layouts/CardBio.tsx), which made them unusable
 * from mobile.
 */

/**
 * Hard cap on bio length, enforced by the onboarding/edit form textareas
 * (maxLength). Existing longer bios are grandfathered: the card still
 * renders them in full and saving is never blocked.
 */
export const BIO_MAX_CHARS = 1500;
