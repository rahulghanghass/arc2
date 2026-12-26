# ARC2 design notes

The second version of the Anshu Road Carriers website: a night-highway look with motion.

## Direction

- **Product:** a Hyderabad truck operator that moves full truck loads by road anywhere in India, booked with one call.
- **Character:** nocturnal, exact, unhurried power.
- **World:** Indian national highways at night: sodium street lamps, amber cat's-eye road studs, reflective tape on truck bodies.
- **Moments:** the hero highway with an electric truck driving through it; the booking journey, a road the truck drives along as you scroll; the fleet drawn to scale.
- **Signature:** amber cat's-eye studs that light up in sequence above each section, as if headlights just passed.

## Tokens

| Role | Value |
| --- | --- |
| Background | `#07090D`, alternate `#0A0D13` |
| Surfaces | `#10141B`, raised `#161B24` |
| Text | `#E8ECF2`, secondary `#A7B0BE`, muted `#7D8797` (5.4:1 on the background) |
| Accent | signal amber `#FFB224`, with `#07090D` text on it |
| Type | Geist 400/500/600, Geist Mono for figures, labels and the phone number |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` everywhere |

## Logo

The original Anshu logo (double chevron, speed lines, ANSHU wordmark, ROAD CARRIERS band), shapes unchanged.
Only the colours change for the dark theme: navy and white become off-white `#E8ECF2`, red becomes signal amber
`#FFB224`, and the ROAD CARRIERS lettering on the amber band is ink `#07090D`.
Files: `brand/logo.svg` (header), `brand/logo-tagline.svg` (footer, truck livery), `brand/mark.svg`,
`brand/favicon.svg`, `brand/logo.png`, icons and `brand/og-image.png`.

## Motion

- Hero: the truck drives in, its headlights flick on, the road, lamps and skyline move at their own depths (parallax).
- Numbers count up, sections rise in, the studs light up, the fleet lineup grows to scale.
- The booking journey and the promise marquee are tied to the scroll position.
- Page changes fade through a cross-document view transition.
- The hero loop has a **Pause motion** button (remembered between pages) and stops while off screen.
- With "reduce motion" switched on in the device settings, everything shows its final frame, still.

Only `transform` and `opacity` are animated. No libraries, no build step.

Design process: [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (@heydamir), CC BY 4.0.
