/**
 * EDIT: site settings.
 * This is the one place for the calendar link, the public email, and social URLs.
 * Change them here. The pages read this file and update matching links.
 *
 * calendlyUrl
 *   Full https://calendly.com/… link for the consultation.
 *   The booking page embeds it and also links out to the same URL.
 *
 * email
 *   Used for mailto links (footer, booking fallback, FAQ, connect).
 *
 * socials
 *   id must stay the same (the icons look for these ids).
 *   Change href if a profile URL changes. Use a full https URL.
 */
window.SITE = {
  calendlyUrl: "https://calendly.com/realbyrex",
  email: "realbyrex@gmail.com",
  socials: [
    { id: "instagram", name: "Instagram", href: "https://instagram.com/realbyrexj" },
    { id: "facebook", name: "Facebook", href: "https://facebook.com/realbyrexj" },
    { id: "tiktok", name: "TikTok", href: "https://tiktok.com/@realbyrexj" },
    { id: "pinterest", name: "Pinterest", href: "https://pinterest.com/realbyrexj" },
    { id: "x", name: "X", href: "https://x.com/realbyrexj" }
  ]
};
