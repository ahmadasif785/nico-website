# Design System Strategy: The Culinary Kinetic

## 1. Overview & Creative North Star
**Creative North Star: "The Gourmet Pulse"**

This design system is not a template; it is a high-octane editorial experience designed to elevate fast food into a premium, sensory event. We are moving away from the "cheap" connotations of fast food by adopting **The Gourmet Pulse**—a philosophy that balances the raw energy of high-heat cooking with the clinical precision of modern luxury.

To break the "standard" digital look, we utilize **Intentional Asymmetry** and **Tonal Depth**. Layouts should feel like a high-end food magazine: bold typography overlapping high-resolution imagery, large white spaces contrasted against vibrant orange "heat zones," and a physical sense of layering that mimics the stacking of premium ingredients. 

## 2. Colors & Surface Philosophy
The palette is centered on "The Heat Scale"—a range of oranges that transition from a glowing ember to a sharp, modern flare.

### The "No-Line" Rule
**Borders are forbidden for structural sectioning.** We define boundaries through "Tonal Shifts." To separate a menu category from the header, shift the background from `surface` (#f9f6f5) to `surface-container-low` (#f3f0ef). This creates a sophisticated, seamless flow that feels architectural rather than "boxed in."

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
- **Base Layer:** `surface` (#f9f6f5) – The canvas.
- **Structural Nesting:** Use `surface-container` tiers to create depth. A high-priority "Special Offer" card should use `surface-container-lowest` (#ffffff) to "pop" against a `surface-container` (#eae7e7) section background.
- **Signature Textures (The Heat Gradient):** For primary CTAs and Hero moments, use a linear gradient: `primary` (#a13900) to `primary-container` (#ff793e) at a 135-degree angle. This adds "soul" and mimics the glow of a wood-fired oven.

### The "Glass & Gradient" Rule
For floating navigation or mobile "Add to Cart" bars, use **Glassmorphism**. Apply `surface-container-lowest` at 80% opacity with a `20px` backdrop blur. This allows the vibrant food photography to bleed through the UI, maintaining an energetic, immersive feel.

## 3. Typography: The Editorial Voice
We use typography to create a rhythmic "Sizzle." 

*   **Display & Headlines (Epilogue):** This is our "Sizzle." It’s bold, heavy, and unapologetic. Use `display-lg` for hero messaging with tight letter-spacing (-0.02em) to create a high-impact, modern look. 
*   **Body & Titles (Plus Jakarta Sans):** This is our "Slice." It provides the clean, functional cut. `body-lg` at 1rem provides an airy, premium reading experience.
*   **Hierarchical Contrast:** Always pair a `headline-lg` with a `body-md` in `on-surface-variant` (#5c5b5b). The contrast between the aggressive headline and the quiet, clean body text is what creates the "High-End Editorial" feel.

## 4. Elevation & Depth
In this system, depth is felt, not seen.

*   **The Layering Principle:** Avoid shadows where background shifts can do the work. If you place a `surface-container-highest` element on a `surface` background, the 4% difference in luminosity provides enough "lift" for the eye.
*   **Ambient Shadows:** When an element must float (e.g., a floating action button), use a "Heat Shadow." Use the `primary` color at 8% opacity with a `32px` blur and `12px` Y-offset. This makes the element look like it is glowing with heat rather than casting a cold grey shadow.
*   **The Ghost Border:** If accessibility requires a border (e.g., input fields), use `outline-variant` (#afadac) at 20% opacity. Never use a 100% opaque border; it breaks the fluid, organic feel of the brand.

## 5. Components

### Buttons: The Kinetic Trigger
*   **Primary:** A gradient from `primary` to `primary-container`. `border-radius: full`. Large horizontal padding (2rem). No border.
*   **Secondary:** `surface-container-highest` background with `on-surface` text. This feels integrated into the UI.
*   **States:** On hover, primary buttons should scale 102%—giving a "swelling" effect like rising dough.

### Cards: The Imagery Vessels
*   **Rules:** Forbid dividers. Use a `1.5rem` (`xl`) corner radius for food cards to feel friendly but modern. 
*   **Layout:** Content should be "nested" in a `surface-container-lowest` card placed on a `surface-container-low` background. 
*   **Imagery:** Food imagery should bleed off the top or side of the card, breaking the container's boundary to create a sense of abundance.

### Inputs & Selection
*   **Fields:** Use `surface-container-high` as the background. No border. On focus, transition the background to `surface-container-lowest` and add a 1px "Ghost Border" of `primary` at 40% opacity.
*   **Chips:** Use `secondary-container` (#e4e2e1) with `on-secondary-container` (#525151). When selected, flip to `primary` with `on-primary`.

### Specialized Component: The "Heat Map" Progress Bar
For order tracking, use a gradient bar that moves from `primary` (#a13900) to `tertiary-fixed` (#ff9477), simulating the cooking process from raw to perfectly fired.

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical margins. For example, a headline might be indented more than the body text to create a modern, editorial rhythm.
*   **Do** use high-quality, "extreme close-up" food photography where the steam and texture are visible.
*   **Do** allow elements to overlap. A pizza slice image should overlap a headline to create 3D depth.

### Don't:
*   **Don't** use 1px solid black or grey borders. They make the UI look like a banking app, not a pizza brand.
*   **Don't** use "Standard" drop shadows. If it doesn't look like an ambient glow, remove it.
*   **Don't** clutter. If a section feels "busy," increase the vertical spacing using the `1.5rem` or `2rem` scale. Let the brand breathe.
*   **Don't** use pure black (#000000) for text. Always use `on-surface` (#2f2f2e) to keep the "warmth" of the brand intact.