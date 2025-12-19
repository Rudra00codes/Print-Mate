# PrintMate Design System

This design system is inspired by the **NebulaNow** high-tech premium aesthetic. It prioritizes dark mode, glassmorphism, and high-impact accents to create a "Service-as-a-Product" feel for campus printing.

---

## 1. Core Visual Language

*   **Vibe:** Premium, Tech-Forward, Clean, Reliable.
*   **Mobile-First Priority:** Optimized for one-handed use and small viewports.
*   **Surfaces:** Deep blacks with subtle "glass" overlays and high-contrast touch zones.
*   **Accents:** Vibrancy through high-contrast orange and functional greens.
*   **Backgrounds:** Subtle textures (Dot grids, radial glows) that don't distract from core actions.

---

## 2. Mobile-Centric UX Patterns

### Thumb Zone Optimization
- **Interactive Elements:** Place critical actions (Order, Upload, Checkout) in the lower 1/3 of the screen for easy thumb reach.
- **Navigation:** Use a Bottom Navigation Bar for primary app sections.
- **Gestures:** Implement swipe-to-dismiss for cards and pull-to-refresh for order status updates.

### Touch Targets
- **Minimum Size:** `48px x 48px` for all clickable elements.
- **Spacing:** Ensure at least `8px` of separation between interactive elements to prevent "fat-finger" errors.

---

## 3. Color Palette

### Base Colors
-   **Background (Deep):** `#000000` (Pure Black)
-   **Surface (Elevated):** `#0A0A0A` (Rich Dark Gray for cards and sections)
-   **Surface (Overlay):** `rgba(255, 255, 255, 0.03)` (Glass background)

### Accent Colors
-   **Primary (Amber):** `#F59E0B` (Used for Hero CTA, primary buttons, and logo)
-   **Secondary (Cyber Green):** `#10B981` (Used for "Successful" status, "Delivered", and pricing)
-   **Error (Red):** `#EF4444` (Used for "Cancelled" status and critical warnings)

### Border/Decorative
-   **Glass Border:** `rgba(255, 255, 255, 0.1)` (Ultra-thin 1px borders)
-   **Subtle Text:** `#94A3B8` (Slate-400 for secondary info)

---

## 4. Typography

-   **Primary Font:** `Sora` (Sans-serif)
-   **Secondary Font:** `Inter` (For technical IDs and stats)

### Type Scale
-   **Display:** `72px / 1.1` (Hero Headlines, Bold)
-   **H1:** `48px / 1.2` (Section Headers)
-   **H2:** `32px / 1.3` (Component Titles)
-   **Body:** `16px / 1.6` (Regular text)
-   **Caps:** `12px / 1.5` (Letter spacing: 0.1em - for category labels)

---

## 5. Layout & Grids

-   **Bento Grid:** Use a 12-column grid layout for the features section with varied row spans.
-   **Spacing System:** 4px base (4, 8, 16, 24, 32, 48, 64, 96).
-   **Container:** Max-width `1280px` with 24px padding on mobile.

---

## 6. Components

### Bottom Navigation Bar (Mobile Primary)
- **Position:** Fixed at bottom: `bottom: 0px`.
- **Blur:** `backdrop-filter: blur(20px)`.
- **Background:** `rgba(10, 10, 10, 0.8)`.
- **Active State:** Amber icon with subtle glow.

### Drawers & Sheets (Mobile Config)
- Use **Bottom Sheets** (Vaul style) instead of centere modals for:
    - Adding files
    - Selecting print options
    - Choosing delivery locations
- **Corner Radius:** `24px 24px 0px 0px` (Top rounded).

### Glass Cards (Mobile List Items)
-   **Background:** `linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)`
-   **Border:** `1px solid rgba(255,255,255,0.1)`
-   **Blur:** `backdrop-filter: blur(12px)`
-   **Radius:** `16px`
-   **Interaction:** Visual feedback on touch (slight scale down).

### Primary Button (Full-Width Action)
-   **Background:** `#F59E0B`
-   **Text:** `#000000` (Bold)
-   **Width:** Usually `100%` on mobile viewports for easier reach.
-   **Shadow:** `0px 0px 20px rgba(245, 158, 11, 0.2)`
-   **Animation:** Ripple effect or scale-down on active state.

### Input Fields
-   **Background:** `rgba(255, 255, 255, 0.05)`
-   **Border:** `1px solid rgba(255, 255, 255, 0.1)`
-   **Focus:** `border-color: #F59E0B; outline: none`

---

## 6. Effects & Animations

-   **Radial Background Glows:** Large, low-opacity orange/purple blurs behind key sections to add depth.
-   **Dot Grid Texture:** A repeating 1px dot pattern on the hero background.
-   **Micro-interactions:**
    -   Smooth spring transitions for hover states.
    -   Staggered fade-ins for bento items on scroll.

---

## 7. Iconography
-   **Style:** Thin-line icons (matching Lucide React or Phosphor Icons).
-   **Color:** `#FFFFFF` with occasional accent-colored icons.
