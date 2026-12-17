# K2 Advanced Grids — Grid Appearance & Themes

**Engine 1.1.1 · Configuration Studio 0.11.1**

Grid Appearance & Themes is an opt-in visual layer for your existing K2 ListViews. It uses the active K2 Style Profile and leaves the native appearance unchanged by default.

## 1. Get started

1. Install Engine 1.1.1 in a non-production environment; back up your existing Engine, configuration and loader. Update the loader's engineVersion to 1.1.1.
2. In Configuration Studio 0.11.1, open your project and choose Shared Defaults or an individual ListView. Open Grid Appearance & Themes, enable appearance and choose a preset. Use Reset to preset defaults directly below the preset selector to compare preset designs.
3. Set density, header, rows, borders, selection and optional card header surface. Open Live Preview (bottom of the section), choose a simulated Style Profile, choose the View title state and reload the preview. It uses the bundled Engine and synthetic records, not your K2 server.
4. Generate/download the updated configuration and DataLabel Loader. Deploy to your K2 test environment and increment configVersion when changing configuration. Confirm the real Style Profile and native behavior before production.

For manual configuration, see below.

## 2. Minimal configuration

Add the property to your existing `defaults` object, not as a separate global:

```js
appearance: {
    enabled: true,
    preset: "modern"
}
```

Per-ListView override example (inside the already configured `grids` entry):

```js
appearance: {
    header: { surface: "accent" },
    selection: { style: "outline" },
    cardAppearance: { headerSurface: "surface" }
}
```

To restore Native just for that ListView:

```js
appearance: { enabled: false }
```

Appearance is opt-in. An absent appearance object, `enabled: false`, or `preset: "native"` renders the previous/native appearance. The existing Engine's functional modules still operate. Shared settings merge with the individual ListView's settings property by property, including nested groups. An explicit shared property remains in effect unless the ListView overrides it; choosing a preset does not erase explicitly inherited values. A ListView can opt in using both `enabled: true` and a non-Native preset.

## 3. Configuration reference

| Setting | Accepted values |
|---|---|
| `enabled` | Boolean, defaults to false |
| `preset` | `native`, `modern`, `minimal`, `contrast` (Accent Header) |
| `density` | `compact`, `comfortable`, `spacious` |
| `header.surface` | `tinted` (8% accent tint), `surface` (base profile surface), `accent` (solid accent) |
| `header.height` | 28–76 px, target minimum |
| `header.textCase` | `original`, `uppercase` |
| `header.fontWeight` | 400–700; preset default is 650; View title remains regular |
| `rows.height` | 28–76 px, target minimum; tall controls/content can expand |
| `rows.pattern` | `plain`, `striped` |
| `borders.radius` | 0–18 px |
| `borders.lines` | `horizontal`, `grid`, `none` (body separators hidden; header boundary retained) |
| `selection.style` | `accent`, `fill`, `outline`, `indicator` |
| `cardAppearance.headerSurface` | `inherit`, `tinted`, `surface`, `accent` |
| `cardAppearance.density`, `selection` | `inherit` (follow the grid configuration) |

Presets match the approved design: Modern (44/44 px, subtle stripes, radius 10), Minimal (36/36 px, plain rows, neutral header, radius 6), and Accent Header (46/44 px, plain rows, solid header, outline selection, radius 10). Selecting a non-default density sets target heights to 36/44/56 px if no explicit heights are present. Explicit heights take precedence. Appearance values are normalized and bounded before use.

Colors derive from the active K2 Style Profile, including main accent, list background, list item text, list border and heading text when available. KEDS-compatible tokens and computed native styles provide additional sources and fallback colors. The chosen column-header surface also styles the View title and KPI tiles; card headers follow unless explicitly overridden. Accent text is calculated for contrast. View titles retain the approved larger regular-weight typography; native collapse controls remain functional, and an absent title without collapse controls leaves no empty title bar. The outer frame remains rounded without clipping scrollable content. The Engine samples the palette at binding, explicit instance.refresh(), and keds-theme-changed. If a custom theme changes without this event, refresh the Engine.

Modern browser support for CSS color-mix and :has is required for Appearance. If unavailable, the appearance layer leaves the previous native design in place. It does not install controls, alter original K2 files, or implement new native row selection behavior.

## 4. Card behavior

- Card header inherits the grid header by default or can be overridden.
- Header typography, density, radius and selection mode follow the grid.
- Selected tinted cards use 4% accent tint while the header uses 8%.
- Selected surface cards retain the same base surface as the header; Tint Only has a thin accent edge as a fallback.
- Outline + Tint uses a continuous 2 px contour (outer border plus an inner pseudo-element over both header and body). Keyboard focus remains visible separately.
- Dark profiles retain their dark base surface rather than forcing white.

## 5. Runtime acceptance checklist

Use a non-editable, non-native-paged K2 ListView and a real form with existing data and configured features. Try at least one light Style Profile and one alternate/dark profile if available. Repeat with a second ListView on the same form.

| # | Test | Expected |
|---|---|---|
| 1 | Upgrade without appearance | Old configuration and visual appearance unchanged |
| 2 | Native, Modern, Minimal, Accent Header | Each preset takes effect; Native restores the previous appearance |
| 3 | Style Profile | Base surface/text/accent follow the profile; header foreground is readable |
| 4 | Header / row geometry | Height, density, typography, radius and grid lines follow settings |
| 5 | Hover and selection | All four styles visible; no lost native row selection/action behavior |
| 6 | Data Bars / Color Scales and conditional formatting | Semantic visualizations and conditional styles remain visible during hover and selection |
| 7 | Card View | Table and card header inheritance, explicit header override, all four selection modes; no loss of selection on mode switch |
| 8 | Card selected surfaces | Tinted body lighter than header in light profiles; surface body equals header; even outline |
| 9 | Pinning, reordering, visibility, RTL | Leading selection indicator follows visible logical first column; pinned cells opaque; RTL reverses logical start/end |
| 10 | Scrolling, sticky header, resizing and autofit | No clipping of grid content, controls or sticky header; scroll and resize continue to work |
| 11 | Quick Search, filters, paging, aggregation, grouping and merge | Existing features continue to work and layout remains aligned |
| 12 | Export and row context menu | CSV/Excel data and K2 actions unaffected |
| 13 | Multiple ListViews | Shared defaults, individual override, and a Native ListView coexist |
| 14 | Refresh/collapse/expand / runtime theme change | Styles bind again after K2 replaces a ListView; no duplicate controls or leaked style markers |
| 15 | Rollback | Prior Engine/config/loader restore previous behavior |

Inspect effective settings, palette and existing modules in the DevTools console:

```js
K2AdvancedGrids.instance.inspect()
```

## 6. Release and validation scope

Engine 1.1.1 is the stable version of the Outline selection hotfix (1.1.1-beta.1), confirmed on a real K2 test form. Studio uses the same Engine. The underlying appearance features were introduced in Engine 1.1.0. The automated tests in this distribution cover normalization, mocked Style Profile resolution and lifecycle, selection styling contracts, AutoFit measurement, and fallback behavior. Actual K2/browser validation remains application-specific; the author validated the beta on a real K2 test server. No blanket certification is implied.

Run tests with Node.js (no dependencies):

```sh
node tests/appearance.unit.cjs
node tests/appearance.startup.cjs
node tests/autofit.unit.cjs
```

This independent extension is not an official Nintex product. See the license and disclaimer.
