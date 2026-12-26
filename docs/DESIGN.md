# ARC2 design notes

The second version of the Anshu Road Carriers website: a daylight sand-and-orange look with brand navy, a black road and motion.

## Direction

- **Product:** a Hyderabad truck operator that moves full truck loads by road anywhere in India, booked with one call.
- **Character:** warm, exact, dependable.
- **World:** Indian national highways by day: sun-bleached sand, black asphalt, orange road studs, white containers with navy cabs.
- **Moments:** the hero highway with an electric truck driving through it; the booking journey, a road the truck drives along as you scroll; the fleet drawn to scale.
- **Signature:** orange road studs that light up in sequence above each section, as if a truck just passed.

## Tokens

| Role | Value |
| --- | --- |
| Background | sand `#F9F7F3`, alternate `#F5F2EC` |
| Surfaces | `#F0ECE3`, raised `#EBE5D9` |
| Text | brand navy in place of black: `#17325E`, secondary `#384761`, muted `#4A6189` (5.3:1 on surfaces) |
| Accent | burnt orange `#B53C0B` (hover `#9A330A`), white text on it (5.8:1) |
| Road | stays black `#0B0E14` with orange studs `#E8641E` |
| Trucks | white container `#F6F3EC`, navy cab `#22437A` to `#17325E`, the logo on the container |
| Type | Geist 400/500/600, Geist Mono for figures, labels and the phone number |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` everywhere |

## Logo

The original Anshu logo (double chevron, speed lines, ANSHU wordmark, ROAD CARRIERS band), shapes unchanged.
Only the colours change: the wordmark and left chevron are navy `#17325E`, red becomes burnt orange `#B53C0B`,
the ROAD CARRIERS lettering stays white. The app icon is the original favicon: navy tile, white and orange `#E8641E` chevrons.
Files: `brand/logo.svg` (header), `brand/logo-tagline.svg` (footer, truck livery), `brand/mark.svg`,
`brand/favicon.svg`, `brand/logo.png`, icons and `brand/og-image.png`.

## Motion

- Hero: the truck drives in, its headlights flick on, the road, lamps and pale city skyline move at their own depths (parallax).
- Numbers count up, sections rise in, the studs light up, the fleet lineup grows to scale.
- The booking journey and the promise marquee are tied to the scroll position.
- Page changes fade through a cross-document view transition.
- The hero loop has a **Pause motion** button (remembered between pages) and stops while off screen.
- With "reduce motion" switched on in the device settings, everything shows its final frame, still.

Only `transform` and `opacity` are animated. No libraries, no build step.

Design process: [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (@heydamir), CC BY 4.0.
