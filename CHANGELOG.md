# Changelog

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
