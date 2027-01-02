# @yatoday/astro-ui Component Library

This document provides a comprehensive reference for the `@yatoday/astro-ui` component library. Copy this file into projects that use the library to help AI assistants understand available components.

## About This Library

**@yatoday/astro-ui** is a component library built primarily for Astro, with partial Svelte 5 support. It provides 56 ready-to-use UI components for building modern websites.

- **NPM Package**: `@yatoday/astro-ui`
- **Repository**: https://github.com/yatoday-dev/astro-ui
- **Documentation**: https://astro-ui.dev.yatoday.es
- **Current Version**: 0.16.2 (early development, stable at v1.0)


## Installation & Usage

### Install the Package

```bash
npm install @yatoday/astro-ui
```

### Import Components

```astro
---
// Astro components
import { Button, Card1, WidgetHero1 } from '@yatoday/astro-ui/astro';

// Svelte components (limited availability)
import { Button, Card0 } from '@yatoday/astro-ui/svelte';

// Utilities
import { cn, trimSlash, createPath } from '@yatoday/astro-ui';
---
```

### Required Styles

Add the library's Tailwind CSS to your project:

```css
/* In your global CSS */
@import '@yatoday/astro-ui/styles/themes/default.css';
```

Or configure Tailwind to include the library's content:

```js
// tailwind.config.js
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './node_modules/@yatoday/astro-ui/dist/**/*.{astro,svelte,js,ts}'
  ]
}
```

---

## Component Catalog

### Interactive Components

#### Button
Versatile button component supporting both button and anchor elements.

```astro
<Button variant="primary" size="lg">Click me</Button>
<Button href="/about" variant="outline">Learn More</Button>
<Button variant="ghost" icon="tabler:settings" />
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default'` \| `'primary'` \| `'accent'` \| `'destructive'` \| `'outline'` \| `'ghost'` \| `'link'` | `'default'` | Visual style |
| `size` | `'default'` \| `'sm'` \| `'lg'` \| `'icon'` | `'default'` | Button size |
| `text` | `string` | - | Button text (alternative to slot) |
| `icon` | `string` | - | Icon name |
| `href` | `string` | - | Makes button an anchor element |
| `type` | `'button'` \| `'submit'` \| `'reset'` | `'button'` | Button type |

**Svelte**: Fully implemented

---

#### QuantitySwitch
Quantity selector with increment/decrement buttons.

```astro
<QuantitySwitch value={1} variant="outline" size="default" />
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default'` \| `'primary'` \| `'accent'` \| `'destructive'` \| `'outline'` \| `'ghost'` | `'default'` | Visual style |
| `size` | `'default'` \| `'sm'` \| `'lg'` | `'default'` | Component size |
| `value` | `number` | `0` | Current quantity |

**Svelte**: Fully implemented

---

#### CopyToClipboard
Button to copy text to clipboard.

```astro
<CopyToClipboard text="Text to copy" variant="outline" />
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | - | Text to copy |
| `variant` | Button variants | `'default'` | Button style |
| `size` | Button sizes | `'default'` | Button size |

**Svelte**: Fully implemented

---

#### DarkMode
Dark mode toggle button.

```astro
<DarkMode initialMode="system" />
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `initialMode` | `'system'` \| `'light'` \| `'dark'` \| `'light:only'` \| `'dark:only'` | `'system'` | Initial mode |
| `label` | `string` | - | Accessibility label |
| `iconName` | `string` | - | Custom icon |

---

#### BackToTopButton
Scroll-to-top button that appears after scrolling.

```astro
<BackToTopButton scrollOffset={400} />
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `scrollOffset` | `number` | `300` | Scroll distance before showing |
| `selector` | `string` | - | Target element selector |
| `label` | `string` | `'Back to top'` | Name and tooltip, in the language of the page |

---

#### CookieConsent
GDPR/cookie consent banner with Google Consent Mode v2 support.

```astro
<CookieConsent
  title="Cookie Settings"
  description="We use cookies..."
  allowText="Accept All"
  denyText="Reject All"
  position="bottom"
/>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | - | Banner title |
| `description` | `string` | - | Banner description |
| `allowText` | `string` | - | Accept button text |
| `denyText` | `string` | - | Reject button text |
| `position` | `'bottom'` \| `'top'` \| `'center'` | `'bottom'` | Banner position |
| `cookieName` | `string` | - | Cookie name for consent |
| `cookieExpireDays` | `number` | - | Cookie expiration |
| `googleAnalyticsId` | `string` | - | GA ID for consent mode |
| `purposes` | `('analytics'` \| `'advertising')[]` | `['analytics']` | Purposes asked for; several purposes add a per-purpose choice |
| `purposeLabels` | `object` | English texts | `{ title, description }` per purpose for that choice |
| `settingsText` | `string` | `'Customize'` | Button that opens the per-purpose choice |
| `saveText` | `string` | `'Save selection'` | Button that saves the per-purpose choice |

---

### Card Components

All cards extend `Card0` with different feature combinations.

#### Card0
Base card component with image, content, and badge positioning.

```astro
<Card0 image={{ src: '/img.jpg', alt: 'Image' }}>
  <p>Card content</p>
  <Fragment slot="badge">Featured</Fragment>
</Card0>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `image` | `Image` | - | Card image |
| `as` | `string` | `'article'` | HTML tag |
| `badge` | `string` | - | Badge text (or use slot) |
| `badgeTopRight` | `string` | - | Top-right badge |
| `badgeBottomRight` | `string` | - | Bottom-right badge |
| `badgeBottomLeft` | `string` | - | Bottom-left badge |
| `widths` | `number[]` | - | Responsive image widths |
| `sizes` | `string` | - | Image sizes attribute |

**Svelte**: Fully implemented

---

#### Card1
Feature card with title, description, icon, actions, data points, and links.

```astro
<Card1
  title="Feature"
  description="Description text"
  icon="tabler:star"
  callToAction={{ text: 'Learn More', href: '/feature' }}
  data={[{ name: 'Price', value: '$99' }]}
/>
```

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Card title |
| `description` | `string` | Card description |
| `icon` | `string` | Icon name |
| `callToAction` | `ToAction \| ToAction[]` | Action button(s) |
| `data` | `NameValue[]` | Key-value data points |
| `links` | `Link[]` | Additional links |
| `asHeader` | `string` | Title HTML tag |

---

#### Card2
Simplified card with title, description, icon, and single CTA.

```astro
<Card2
  title="Service"
  description="Service description"
  icon="tabler:rocket"
  url="/service"
/>
```

---

#### Card3
Card with title, description, badge, and multiple CTAs.

```astro
<Card3
  title="Product"
  description="Product info"
  badge="New"
  callToAction={[
    { text: 'Buy', href: '/buy' },
    { text: 'Details', href: '/details', variant: 'outline' }
  ]}
/>
```

---

#### Card4
Card with icon, title, description, and footer slot.

```astro
<Card4
  title="FAQ Item"
  description="Answer to frequently asked question"
  icon="tabler:help"
/>
```

---

#### Card5
Card with author information support.

```astro
<Card5
  title="Article"
  description="Article excerpt"
  author="John Doe"
  authorDescription="Software Engineer"
  image={{ src: '/author.jpg', alt: 'Author' }}
/>
```

---

#### Card6
Card variant with image sizing controls.

```astro
<Card6
  title="Gallery Item"
  description="Item description"
  image={{ src: '/item.jpg', alt: 'Item' }}
  widths={[400, 800]}
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

---

#### Card7
Minimal card with icon, title, description, and single CTA.

```astro
<Card7
  title="Quick Link"
  description="Brief description"
  icon="tabler:arrow-right"
  callToAction={{ text: 'Go', href: '/page' }}
/>
```

---

### Widget Components

Widgets are high-level section components for building page layouts. All widgets extend `WidgetWrapper`.

#### WidgetWrapper
Base wrapper for all widgets providing consistent styling.

```astro
<WidgetWrapper id="section" isDark={false} containerClass="max-w-6xl">
  <p>Section content</p>
</WidgetWrapper>
```

| Prop | Type | Description |
|------|------|-------------|
| `id` | `string` | Section ID |
| `isDark` | `boolean` | Dark background variant |
| `containerClass` | `string` | Container CSS classes |
| `bg` | `string` | Background element (slot content) |
| `as` | `string` | HTML tag (default: `section`) |

---

#### WidgetHero0 / WidgetHero1 / WidgetHero2
Hero section variants with different layouts.

```astro
<WidgetHero1
  title="Welcome"
  description="Hero description"
  tagline="Tagline"
  image={{ src: '/hero.jpg', alt: 'Hero' }}
  actions={[
    { text: 'Get Started', href: '/start', variant: 'primary' },
    { text: 'Learn More', href: '/about', variant: 'outline' }
  ]}
/>
```

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Hero title |
| `description` | `string` | Hero description |
| `tagline` | `string` | Small tagline above title |
| `image` | `Image` | Hero image |
| `actions` | `ToAction[]` | CTA buttons |
| `stats` | `Stat[]` | Statistics to display |
| `links` | `Link[]` | Additional links |
| `position` | `string` | Content position |

---

#### WidgetHeroSlider
Hero slider with multiple slides.

```astro
<WidgetHeroSlider
  height="600px"
  withNavigation
  withPagination
  items={[
    { title: 'Slide 1', description: '...', image: {...} },
    { title: 'Slide 2', description: '...', image: {...} }
  ]}
/>
```

---

#### WidgetNavbar
The header of a site: logo, menu and actions in a row that folds into a menu behind the burger. Universal by composition: a
site changes any part with `classes`, any word with `labels`, and puts anything into any region or panel with a slot.
**Never write a header of your own and never add a prop for one site: use a slot.**

```astro
<WidgetNavbar
  isSticky
  breakpoint="lg"
  foldedPanels="closed"
  links={[
    { text: 'Home', href: '/' },
    { text: 'Products', key: 'products', href: '/products/', split: true, mega: true, links: [
      { text: 'Windows', links: [{ text: 'PVC', href: '/products/pvc/', icon: 'tabler:window', description: 'Best price' }] }
    ]},
    { text: 'Offer', key: 'offer' }
  ]}
  classes={{ links: 'text-muted-foreground hover:text-foreground', megaHeading: 'normal-case tracking-normal' }}
>
  <a slot="logo" href="/">Logo</a>
  <p slot="panel-products-after">Under the columns of «Products»</p>
  <div slot="panel-offer">Anything: a picture, a form, a component</div>
</WidgetNavbar>
```

| Prop | Type | Description |
|------|------|-------------|
| `links` | `IMenuLink[]` | Items; `links` makes a panel, `mega` makes them columns, `split` keeps the words a link, `key` names the item's slots, `look` and `width` change its panel |
| `actions` | `ToAction[]` | Action buttons |
| `isSticky`, `scrollOffset` | `boolean`, `number` | Sticky header, and where it takes `classes.pinned` |
| `breakpoint` | `'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | Width from which the links are laid out in a row (default `md`) |
| `foldedPanels` | `'open' \| 'closed'` | Panels in the folded menu: all open, or each by a press |
| `labels` | `{ nav, toggle, theme, panel }` | Words for screen readers, in the language of the page |
| `classes` | by part | Replace the colours of a part and win over its geometry; the parts are listed in the docs |

Slots: `logo`, `actions`, `quick-actions`, `toggle-menu`, `folded-menu`, `top`, `bottom`, `bg`, `trigger-<key>`, `panel-<key>`,
`panel-<key>-before`, `panel-<key>-after`.

---

#### WidgetNavbarFlyout
`WidgetNavbar` whose items share one panel that moves and changes its size from item to item. The same props, classes and slots.

---

#### LinkColumns
Columns of links under their titles, for a panel of the navbar, a footer or a page. `look`: `rows`, `tiles`, `text`.

```astro
<LinkColumns look="text" class="grid grid-cols-4 gap-8" columns={[{ title: 'Company', links: [{ text: 'About', href: '/about/' }] }]} />
```

---

#### WidgetFooter
The logo with what stands under it, columns of links, the last line. Any part takes `classes` or a slot: `top`, `bottom`,
`before-main`, `after-main`, `brand`, `logo`, `subscribe`, `columns`, `base`, `social`, `note`, `bg`.

```astro
<WidgetFooter
  links={[{ title: 'Company', links: [{ text: 'About', href: '/about/' }, { text: 'Careers', href: '/careers/' }] }]}
  socialLinks={[{ icon: 'tabler:brand-twitter', href: 'https://twitter.com/...', ariaLabel: 'Twitter' }]}
  note="© 2024 Company. All rights reserved."
>
  <LinkColumns slot="before-main" look="text" class="grid grid-cols-4 gap-8" columns={[...]} />
</WidgetFooter>
```

---

#### WidgetContent
Content section with image, items, hotspots, and CTA.

```astro
<WidgetContent
  title="Features"
  subtitle="What we offer"
  isReversed
  image={{ src: '/content.jpg', alt: 'Features' }}
  items={[
    { title: 'Feature 1', description: 'Description', icon: 'tabler:check' },
    { title: 'Feature 2', description: 'Description', icon: 'tabler:check' }
  ]}
  callToAction={{ text: 'Learn More', href: '/features' }}
/>
```

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Section title |
| `subtitle` | `string` | Section subtitle |
| `tagline` | `string` | Tagline above title |
| `image` | `Image` | Section image |
| `items` | `Item[]` | Feature items |
| `isReversed` | `boolean` | Reverse image/content order |
| `columns` | `number` | Items grid columns |
| `callToAction` | `ToAction` | CTA button |

---

#### WidgetFeaturesCard
Features section with card grid.

```astro
<WidgetFeaturesCard
  title="Our Services"
  columns={3}
  items={[
    { title: 'Service 1', description: '...', icon: 'tabler:star' },
    { title: 'Service 2', description: '...', icon: 'tabler:heart' }
  ]}
/>
```

---

#### WidgetFaq1 / WidgetFaq2 / WidgetFaq3
FAQ sections - card grid (Faq1), compact accordion (Faq2) or full-width editorial accordion with large type and plus/minus toggle (Faq3).

```astro
<WidgetFaq2
  title="FAQ"
  openFirstItem
  items={[
    { title: 'Question 1?', description: 'Answer 1' },
    { title: 'Question 2?', description: 'Answer 2' }
  ]}
/>
```

All three take the same `classes`, merged over the defaults: `container`, `headline.{container,title,subtitle,tagline}`,
`list`, `item`, `title`, `description`, `icon`; the accordions also `trigger` and `content`. `icon` sets the icon,
`class` styles the section, `schema={false}` leaves out the FAQPage JSON-LD on a page that already has one.

An item of WidgetFaq3 is a native `<details>` with the question as a heading: `asQuestion` sets its tag (`h3`).

```astro
<WidgetFaq3
  title="FAQ"
  icon="tabler:chevron-down"
  classes={{ trigger: 'py-5', title: 'text-lg md:text-xl font-medium' }}
  items={[{ title: 'Question 1?', description: 'Answer 1' }]}
/>
```

---

#### WidgetTestimonials
Testimonials grid section.

```astro
<WidgetTestimonials
  title="What People Say"
  columns={3}
  items={[
    { description: 'Great product!', author: 'John', authorDescription: 'CEO' },
    { description: 'Highly recommend', author: 'Jane', authorDescription: 'Designer' }
  ]}
/>
```

`quotes` sets the marks around the text (`['“', '”']`, `false` for none), `classes.list` the grid, `classes.items` every
part of a review (see Card5): `container`, `description`, `divider`, `footer`, `author`, `authorDescription`.

---

#### WidgetStats
Statistics widget section.

```astro
<WidgetStats
  title="Our Impact"
  items={[
    { name: 'Customers', value: '10K+' },
    { name: 'Projects', value: '500+' }
  ]}
/>
```

---

#### WidgetBrands
Brand logos display section.

```astro
<WidgetBrands
  title="Trusted By"
  images={[
    { src: '/brands/logo1.svg', alt: 'Brand 1' },
    { src: '/brands/logo2.svg', alt: 'Brand 2' }
  ]}
/>
```

---

#### WidgetSteps1 / WidgetStepsTimeline
Process/steps sections.

```astro
<WidgetStepsTimeline
  title="How It Works"
  items={[
    { title: 'Step 1', description: 'First step', icon: 'tabler:number-1' },
    { title: 'Step 2', description: 'Second step', icon: 'tabler:number-2' }
  ]}
/>
```

`columns={2..4}` on WidgetSteps1 puts the steps side by side under the headline, the slot `after-items` goes under them.

---

#### WidgetCallToAction1
Call-to-action widget section.

```astro
<WidgetCallToAction1
  title="Ready to Start?"
  subtitle="Join thousands of happy customers"
  actions={[
    { text: 'Get Started', href: '/signup', variant: 'primary' }
  ]}
/>
```

`classes.panel` with a background makes a card of it inside the section; `classes.actions` styles the group of buttons.

---

#### WidgetCardSlider
Card slider widget with Swiper.

```astro
<WidgetCardSlider
  title="Featured"
  withNavigation
  items={[...cardItems]}
/>
```

`via` is the card of the slides: Card1 by default, Card2, Card3, or Card5 for testimonials. `class` is for the section,
`classes`: `container`, `headline.{container,title,subtitle,tagline}`, `swiper`, `slide`, `button` (both arrows). `labels` and `breakpoints` are
those of SwiperSlider.

---

#### PhotoSwipeLightbox
Opens photos full size in a PhotoSwipe lightbox; renders nothing itself. Put it
once on a page: every element marked `data-photoswipe` becomes a gallery of its
`a[data-pswp-width]` links (`href` the full-size image, `data-pswp-width` and
`data-pswp-height` its size). `data-pswp-caption` on a link shows that text under
the photo. PhotoSwipe's CSS is loaded when a lightbox first opens.
WidgetSwiperPhotoSlider includes it; use it for a site's own photo grid.

```astro
---
import { getImage } from 'astro:assets';
import { Image, PhotoSwipeLightbox } from '@yatoday/astro-ui/astro';
const full = await getImage({ src: photo, width: photo.width, format: 'webp' });
---
<div data-photoswipe>
  <a href={full.src} data-pswp-width={full.attributes.width} data-pswp-height={full.attributes.height}
     data-pswp-caption="Bathroom ceiling replaced after a leak">
    <Image src={photo} alt="…" />
  </a>
</div>
<PhotoSwipeLightbox />
```

---

#### WidgetSwiperPhotoSlider
Photo slider widget with a PhotoSwipe lightbox.

```astro
<WidgetSwiperPhotoSlider
  title="Gallery"
  imagesFolder="/images/gallery"
  withNavigation
/>
```

The slides are every image in `src/assets/images/<imagesFolder>/`, in filename
order (alt text per file via `alts`, keyed by filename). To set the order in
code instead, pass `images`, a list of `{ src, alt }` with `src` an imported
image: the slides are shown in the list's order, so files can keep stable names
and a new photo goes first by going first in the list, with no renaming.

```astro
---
import heater from '~/assets/images/projects/heater.jpg';
import ceiling from '~/assets/images/projects/ceiling.jpg';
---
<WidgetSwiperPhotoSlider
  title="Recent works"
  images={[
    { src: heater, alt: 'Wall heater fitted in a bathroom' },
    { src: ceiling, alt: 'Bathroom ceiling replaced after a leak' },
  ]}
/>
```

A list item may also carry a `caption`: text shown under the photo when it is
open full size in the lightbox (see PhotoSwipeLightbox).

> **⚠️ Dev-server gotcha — add `photoswipe` to `optimizeDeps.include`.**
> This widget loads the lightbox core via a lazy `() => import('photoswipe')`
> that only fires on the first thumbnail click. Vite's boot-time dep scan never
> walks that branch, so it discovers `photoswipe` mid-session, re-optimizes, and
> the already-initialized lightbox then 504s on `photoswipe.js?v=<stale>`
> ("Outdated Optimize Dep") — the gallery zoom breaks until a dev-server restart.
> In any site that renders this widget, add to `astro.config.ts`:
> ```ts
> vite: {
>   optimizeDeps: { include: ['photoswipe', 'photoswipe/lightbox'] },
> }
> ```
> If you `npm link` this library (so its deps nest instead of hoisting), also add
> `"photoswipe"` as a direct dependency of the site so the specifier resolves.

---

### Layout & SEO Components

#### Layout
Page layout wrapper with metadata support.

```astro
<Layout
  title="Page Title"
  description="Page description"
  openGraph={{ image: '/og-image.jpg' }}
>
  <main>Page content</main>
</Layout>
```

`class` goes on `<html>`. `bodyClass` is merged over the `<body>` defaults
(`antialiased bg-background text-foreground tracking-tight`) with `tailwind-merge`,
so a conflicting class replaces its default: `bodyClass="tracking-normal"` keeps
the face's own letter spacing.

---

#### Metadata / SEO
SEO metadata components.

```astro
<Metadata
  title="Page Title"
  description="Description"
  canonical="https://example.com/page"
  openGraph={{ title: 'OG Title', image: '/og.jpg' }}
/>
```

Language tags follow the `i18n` block of `config.yaml`:

- `og:locale` is `language_TERRITORY` for every language (`uk` → `uk_UA`), the
  territory being CLDR's likely one unless `i18n.ogLocales` names another
  (`{ en: en_GB }`); the page's other languages are listed as `og:locale:alternate`.
- hreflang is derived by swapping the leading `/{locale}/` segment. A path
  without one (a 404, `/legal/…`) gets no hreflang unless its locale config has a
  single language, and `alternateUrls` overrides the derivation.
- A page with `robots.index: false` gets no canonical (unless the `canonical`
  prop is passed) and no hreflang.

The Twitter card is derived from the OpenGraph data, so `twitter:title`,
`twitter:description`, `twitter:image` and `twitter:image:alt` need no
configuration. Override any of them — or set the handles and card type — through
`twitter`, either as a prop or under `metadata.twitter` in `config.yaml`:

| Prop | Type | Description |
|------|------|-------------|
| `cardType` | `string` | `twitter:card`; defaults to `summary_large_image` when an OG image exists, otherwise `summary` |
| `site` | `string` | `twitter:site`, e.g. `@yatoday` |
| `handle` | `string` | `twitter:creator` |
| `title` | `string` | Defaults to the OpenGraph title |
| `description` | `string` | Defaults to the OpenGraph description |
| `image` | `string` | Defaults to the first OpenGraph image |
| `imageAlt` | `string` | Defaults to the first OpenGraph image's alt text |

---

#### Analytics
Google Analytics and GTM integration.

```astro
<Analytics googleAnalyticsId="G-XXXXXXX" partytown />
```

---

#### SiteVerification
Site verification meta tags.

```astro
<SiteVerification googleSiteVerificationId="xxx" />
```

---

### Image Components

#### Image
Optimized image component using unpic.

```astro
<Image
  src="/photo.jpg"
  alt="Description"
  width={800}
  height={600}
  layout="constrained"
/>
```

| Prop | Type | Description |
|------|------|-------------|
| `src` | `string` | Image source |
| `alt` | `string` | Alt text |
| `width` | `number` | Image width |
| `height` | `number` | Image height |
| `layout` | `'fixed'` \| `'constrained'` \| `'fullWidth'` \| `'cover'` \| `'responsive'` \| `'contained'` | Layout mode |
| `loading` | `'lazy'` \| `'eager'` | Loading strategy |

---

#### ZoomedImage
Image with zoom functionality on click.

```astro
<ZoomedImage src="/photo.jpg" alt="Click to zoom" />
```

---

#### ImagePreload
Preload link tags for critical images (LCP optimization).

```astro
<ImagePreload src="/hero.jpg" fetchpriority="high" />
```

---

#### ImageGalleryIkea
IKEA-style image gallery with vertical thumbnail navigation.

```astro
<ImageGalleryIkea
  images={[
    { src: '/img1.jpg', alt: 'Image 1' },
    { src: '/img2.jpg', alt: 'Image 2' }
  ]}
  withNavigation
/>
```

---

#### PointMap
Interactive hotspot/point map with popup cards.

```astro
<PointMap
  via={Card2}
  items={[
    { x: 25, y: 30, title: 'Feature 1', description: '...' },
    { x: 75, y: 60, title: 'Feature 2', description: '...' }
  ]}
  pointsDisplayMode="hover"
/>
```

---

### Navigation Components

#### Breadcrumbs / BreadcrumbsItem
Breadcrumb navigation with structured data.

```astro
<Breadcrumbs
  ariaLabel="Breadcrumb"
  items={[
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { label: 'Current Page', currentPage: true }
  ]}
/>
```

---

### Content Components

#### Headline
Section headline with title, subtitle, and tagline.

```astro
<Headline
  title="Section Title"
  subtitle="Section subtitle text"
  tagline="Tagline"
  position="center"
/>
```

---

#### HeroSection
Hero content section (used inside WidgetHeroSlider).

```astro
<HeroSection
  title="Hero Title"
  description="Description"
  image={{ src: '/hero.jpg', alt: 'Hero' }}
  callToAction={[{ text: 'CTA', href: '/action' }]}
/>
```

---

#### Timeline
Vertical timeline component.

```astro
<Timeline
  defaultIcon="tabler:circle"
  items={[
    { title: '2020', description: 'Event 1' },
    { title: '2021', description: 'Event 2' }
  ]}
/>
```

---

#### Stats0
Statistics display component.

```astro
<Stats0
  items={[
    { name: 'Users', value: '10K+' },
    { name: 'Revenue', value: '$1M+' }
  ]}
/>
```

---

### Utility Components

#### ConditionalWrapper
Conditionally wraps content based on a condition.

```astro
<ConditionalWrapper condition={hasLink} href="/link">
  <span>Content</span>
</ConditionalWrapper>
```

**Svelte**: Fully implemented

---

#### Background
Simple background wrapper.

```astro
<Background isDark>
  <div>Content with dark background</div>
</Background>
```

---

### Grid Components

#### ItemGrid0 / ItemGrid1
Responsive grid layouts.

```astro
<ItemGrid0 columns={3}>
  <Card2 title="Item 1" />
  <Card2 title="Item 2" />
  <Card2 title="Item 3" />
</ItemGrid0>
```

---

### Slider Components

#### SwiperSlider
Generic Swiper slider wrapper. Slides must be `<swiper-slide>` elements (the
Swiper web component ignores `<div class="swiper-slide">`).

```astro
<SwiperSlider id="my-slider" withNavigation>
  <swiper-slide>Slide 1</swiper-slide>
  <swiper-slide>Slide 2</swiper-slide>
</SwiperSlider>
```

`classes.swiper` is for the row of slides, `classes.button` for both arrows.

Its words are English by default; a page in another language passes its own. WidgetCardSlider, WidgetSwiperPhotoSlider
and WidgetHeroSlider take the same `labels`:

```astro
<SwiperSlider
  labels={{
    prev: 'Diapositiva anterior',
    next: 'Diapositiva siguiente',
    first: 'Esta es la primera diapositiva',
    last: 'Esta es la última diapositiva',
  }}
>
```

Until Swiper loads, the slides are plain blocks one under another, and the page jumps when they become a row. To avoid
it, give the slider `classes={{ swiper: 'flex overflow-hidden' }}` and the slides the widths of `breakpoints`
(`shrink-0 w-full lg:w-1/3`), with `spaceBetween: 0` and the gap as padding of the slides.

---

## Common Types

```typescript
// Action button
type ToAction = {
  text?: string;
  href?: string;
  icon?: string;
  variant?: ButtonVariant;
  class?: string;
}

// Image
type Image = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

// Menu link (supports nesting)
type IMenuLink = {
  text: string;
  href?: string;
  links?: IMenuLink[];
  icon?: string;
}

// Name-value pair
type NameValue = {
  name: string;
  value: string;
}

// FAQ item
type FaqItem = {
  question: string;
  answer: string;
}

// Testimonial
type Testimonial = {
  testimonial: string;
  name: string;
  job?: string;
  image?: Image;
}
```

---

## Contributing to the Library

If you need to modify the library for your project:

### Local Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/yatoday-dev/astro-ui.git
cd astro-ui

# 2. Install dependencies
npm install

# 3. Start development server (documentation site)
npm run dev

# 4. Link locally for testing in other projects
npm link

# In your project:
npm link @yatoday/astro-ui
```

### Making Changes

```bash
# Run checks before committing
npm run check          # All checks (Astro, ESLint, Prettier)
npm run fix            # Auto-fix issues

# Build for testing
npm run build:package  # Build NPM package (outputs to dist/)

# After local changes, rebuild:
npm run build:local
# Changes will be reflected in linked projects
```

### Creating New Components

```bash
# Generate component scaffold
npm run create-component MyComponent

# This creates:
# src/components/MyComponent/
#   ├── MyComponent.astro
#   ├── MyComponent.svelte (stub)
#   └── types.ts
```

### Testing

```bash
npm test              # Run tests once
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

### Key Files

| File | Purpose |
|------|---------|
| `src/components/` | All component source files |
| `src/utils/` | Utility functions |
| `src/assets/styles/themes/` | CSS theme files |
| `scripts/build.js` | Build orchestration |
| `scripts/buildImports.js` | Auto-generates entry points |
| `dist/` | NPM package output (auto-generated) |

### Important Notes

- **Never edit `dist/` files directly** - they are auto-generated
- Entry points (`dist/astro.js`, `dist/svelte.js`) are created by scanning components
- Use `cn()` utility for class merging (handles Tailwind conflicts)
- Follow Svelte 5 patterns: `$props()`, `$bindable()`, `{@render}`
- Check `CLAUDE.md` in the repository for detailed development guidelines

---

## Quick Reference

### Most Used Components

| Component | Use Case |
|-----------|----------|
| `Button` | Actions, links, CTAs |
| `Card1` / `Card2` | Feature cards, content cards |
| `WidgetHero1` | Hero sections |
| `WidgetNavbar` / `WidgetNavbarFlyout` | Navigation header |
| `LinkColumns` | Columns of links, in a panel or a footer |
| `WidgetFooter` | Page footer |
| `WidgetContent` | Content sections with image |
| `WidgetFeaturesCard` | Feature grids |
| `WidgetFaq2` | FAQ accordion |
| `WidgetFaq3` | Full-width FAQ accordion |
| `Image` | Optimized images |
| `Headline` | Section headers |

### Import Cheatsheet

```astro
---
// All Astro components
import {
  Button,
  Card1, Card2, Card3,
  WidgetHero1, WidgetNavbar, WidgetFooter,
  WidgetContent, WidgetFeaturesCard,
  Image, Headline
} from '@yatoday/astro-ui/astro';

// Utilities
import { cn, trimSlash, createPath } from '@yatoday/astro-ui';
---
```
