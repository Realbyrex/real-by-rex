# Real by Rex

A static photography site for Real by Rex. It is plain HTML, CSS, and JavaScript. There is no build step, no database, and no paid plugin. The pages can be hosted free on GitHub Pages, Netlify, or Cloudflare Pages.

## Preview on your computer

From this folder:

```bash
python3 -m http.server 8741
```

Open [http://127.0.0.1:8741](http://127.0.0.1:8741).

Any static file server works. Opening `index.html` directly can work too, but a local server is the reliable way to check the gallery and the calendar.

## What is already filled in

- The name, the line “real photos. real memories.”, the email `realbyrex@gmail.com`, and the social profiles (`realbyrexj`).
- Session packages stay Essential $250, Signature $425, and Premier $600. Additional photographs are 5 for $70, 10 for $130, 20 for $240, and 30 for $330.
- The booking steps: consultation first, session afterward.
- The Rialto street photograph is the home hero (`images/hero/rialto-street.jpg` and `.webp`). That frame, the Cafe Revy photograph, and the two drink photographs are the portfolio, and they fill the home showcase. Each has a JPEG and a WebP.
- Rex’s portrait is on About Me (`images/about/rex.jpg` and `.webp`), with his own introduction and “The experience.”
- The FAQ is Rex’s questions, grouped by booking, sessions, packages, and delivery.
- Portrait, couple, and family files are still in `images/portfolio/`, marked `placeholder: true` in `js/gallery-data.js`, and are not shown. Set `placeholder` to false, or remove that line, when a real photograph replaces one.
- The consultation calendar is `https://calendly.com/realbyrex`, set in `js/config.js`. The Booking page embeds it and also links out to it.

## Replace a photograph

The portfolio is driven by one list: `js/gallery-data.js`.

1. Save the new file in the matching folder:
   - `images/portfolio/moments/`
   - `images/portfolio/portraits/`
   - `images/portfolio/couples/`
   - `images/portfolio/families/`
2. Use a WebP and a JPEG of the same picture when you can. A long edge around 1600 pixels is enough for the grid. The hero can be wider, around 2000–2400 pixels.
3. Add or edit an entry in `window.GALLERY`:

```js
{
  src: "images/portfolio/portraits/evening-walk.jpg",
  webp: "images/portfolio/portraits/evening-walk.webp",
  alt: "Two people walking side by side on a shaded path",
  caption: "Evening walk",
  category: "portraits",
  width: 1200,
  height: 1600,
  featured: false
}
```

- `category` must be `"moments"`, `"portraits"`, `"couples"`, or `"families"`.
- `alt` should describe what is actually in the photograph. Do not leave “Your photo here” on a real picture.
- `width` and `height` are the pixel size of the file you saved.
- Every photograph that is not marked `placeholder: true` appears in the portfolio and on the home showcase.
- `webp` is optional. If you only have a JPEG, omit that line.
- Delete the placeholder entry, and the placeholder file, once a real photograph takes its place.

### Home hero

The large photograph at the top of the home page is not in the gallery list. It is the `<img>` in `index.html` inside `<figure class="hero-media">`.

Replace both of these together:

- `images/hero/rialto-street.webp`
- `images/hero/rialto-street.jpg`

Then update that image’s `alt`, `width`, and `height`, and the short line “Rialto, at dusk” if the photograph changes. The headline sits on a cream panel over the picture so it stays readable.

### About portrait

`about.html` uses `images/about/rex.jpg` and `images/about/rex.webp`. Replace both files together and update the `alt` text and the `width` and `height`.

## Set the Calendly link

The consultation link is already:

```js
calendlyUrl: "https://calendly.com/realbyrex",
```

in `js/config.js`. The Booking page embeds that calendar and shows a button that opens the same link in a new tab. The email address stays on the page as well.

To point the calendar somewhere else, replace that URL with another full `https://calendly.com/…` link. If the link is missing, the booking page tells the visitor to use email. The site does not invent appointment times.

## Edit the words

| What to write | Where |
| --- | --- |
| Home | `index.html` — hero, photograph grid, package list, and the three session lines |
| About Me | `about.html` — Rex’s own introduction and “The experience” |
| FAQ | `faq.html` — grouped questions in his wording |
| Package price or inclusion | `packages.html`, including the additional-photograph table |

Do not add benefits that are not part of the package. Creative direction is not an inclusion. There is no cart and no checkout. “Book a consultation” only opens the booking page.

## Email and social links

`js/config.js` is the place to change:

- `email` (currently `realbyrex@gmail.com`)
- `socials` — Instagram, Facebook, TikTok, Pinterest, and X

The footer, Connect page, booking fallback, and FAQ pick these up when the page loads. The same profiles are also written in the small structured-data block at the bottom of `index.html` (`sameAs` and `email`). If you change a profile, update that block too so the two stay in agreement.

## Colors and type

The page background is antique cream `#F5EBD7`. Ochre `#C9973E`, terracotta `#B85C38`, and moss `#7A8450` are the accents. Body text is the dark ink `#1C1612`.

Essential, Signature, and Premier use slate `#71869A`, sage `#879477`, and champagne `#C5A46D` on the package cards only.

Large titles are Playfair Display. Navigation, buttons, and body text are Jost. Both are included in `fonts/` under the SIL Open Font License (Playfair Display by Claus Eggers Sørensen; Jost by indestructible type*).

## Review period (remove at launch)

The site is not meant to be found in search until January 1. Two things enforce that:

- Every page has `<meta name="robots" content="noindex, nofollow">`.
- `robots.txt` is `Disallow: /`.

On launch day, delete that meta tag from each HTML file and replace `robots.txt` with:

```
User-agent: *
Allow: /
```

## Deploy free

The site is the files in this folder. Do not set a build command. Publish the root of the repository.

### GitHub Pages

1. Create a GitHub repository and push this project to the `main` branch.
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`. Save.
5. Wait for the green check, then open the `https://<user>.github.io/<repo>/` address GitHub shows.

A `.nojekyll` file is already included so Pages serves the folders as they are. Links are relative, so the site works both as a project site (`username.github.io/repo`) and as a user site.

### Netlify

Drag this folder onto [https://app.netlify.com/drop](https://app.netlify.com/drop), or connect the repository with the build command empty and the publish directory set to `.` (the root).

### Cloudflare Pages

Create a Pages project from the repository. Leave the build command empty. Set the output directory to the repository root.

## Still to supply

Rex still needs to add:

- Real photographs for Portraits, Couples, and Families, plus alt text in `js/gallery-data.js`
- Optional: a public site URL in the social-preview tags, and a replacement for `images/og.png` if a photograph should be used when the link is shared

Nothing here charges a client, stores a payment, or pretends a calendar booking already exists.
