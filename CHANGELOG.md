# Changelog

## 1.1.1 — Outline Selection Fix

### Fixed

- Row selection in Outline mode now follows the full height of each table cell, including Boolean icon and badge cells. The horizontal outline no longer steps inward when Boolean content is shorter than the row.
- The frame uses the active accent color and logical start/end edges. Boolean formatting, conditional colors, data visualizations, card appearance and existing configuration semantics are unchanged.
- Configuration Studio 0.11.1 bundles the same Engine for Live Preview and generates loaders targeting 1.1.1. Existing 1.1.0 projects and discovery data remain supported.

### Upgrade

Back up the installed Engine and loader. Replace `engine/k2ag.engine.js` and set `engineVersion` to `1.1.1` (or regenerate the loader in Studio 0.11.1). No configuration migration is required. Test on a non-production K2 form before rolling out.

- [Developer Portal](https://k2advancedgrid.pages.dev/)
- [Configuration Studio](https://k2advancedgridstudio.pages.dev/)

Independent software, MIT License. Not an official Nintex product.

## 1.1.0 — Grid Appearance & Themes

### Highlights

- Opt-in appearance profiles: Native K2, Modern, Minimal and Accent Header.
- Active K2 Style Profile inheritance, contrast-aware accent headers, shared View title, column-header and KPI surfaces, configurable card header surface.
- Customizable density, header height, text case and weight, row height and striping, radius, grid lines and four selection styles.
- Preserves native View title visibility and collapsible behavior; correct rounded corners even without a title.
- Selection remains visible on conditionally formatted rows while preserving visualizations; column AutoFit measures the actual content and spacing.
- Configuration Studio 0.11.0 provides visual authoring, shared defaults and per-ListView overrides, reset to preset defaults and a real-Engine synthetic Live Preview with simulated Style Profiles.

### Upgrade

Back up the installed Engine, configuration and loader. Replace engine/k2ag.engine.js and update engineVersion to 1.1.0, or regenerate the loader with Studio 0.11.0. Existing configuration files do not need migration. Appearance is disabled unless explicitly enabled; Native K2 keeps original appearance. Modern styling requires CSS color-mix() and :has() support; the appearance layer is skipped on unsupported browsers. Validate on a non-production K2 form before rolling out.

- [Appearance guide](https://k2advancedgrid.pages.dev/styling-themes.html)
- [Configuration Studio](https://k2advancedgridstudio.pages.dev/)
- [Installation & Deployment](https://k2advancedgrid.pages.dev/installation-deployment.html)

Independent software, MIT License. Not an official Nintex product.

## 1.0.0-beta.1.0.6

### Highlights

- Compatibility with the online K2 Advanced Grids Configuration Studio (visual configuration, synthetic-data preview and deployment generation).
- Opt-in Quick Search across loaded records with configurable match behavior and highlighting; combined with column filters.
- Optional hiding of the table header in Card View.
- Icon-based Table / Card View switcher with localized accessibility labels (English and Arabic).
- Revised Engine toolbar order: Quick Search, Table / Card View, Export, Manage columns.
- Conditional formatting improvements for badge alignment, row backgrounds and native selection states.
- Cell merging fixes for internal borders and cleanup.
- Cumulative UI and stability improvements.

### Upgrade and compatibility

Back up the Engine, configuration files and DataLabel Loader. Replace `engine/k2ag.engine.js`, update the loader to request Engine `1.0.0-beta.1.0.6` (or regenerate it in Studio), and validate existing configurations in non-production K2. Quick Search is disabled unless explicitly enabled. Search is limited to loaded records; match highlighting requires the CSS Custom Highlight API. No configuration migration is intended; verify application-specific behavior before rollout.

- [Configuration Studio](https://k2advancedgridstudio.pages.dev/)
- [Learning Portal](https://k2advancedgrid.pages.dev/)
- [Installation & Deployment](https://k2advancedgrid.pages.dev/installation-deployment.html)

This is a public beta of an independent extension, not an official Nintex product. See the license and disclaimer.


## 1.0.0-beta.1.0
Frozen beta engine; MIT notice added without functional change.
