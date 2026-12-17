# K2 Advanced Grids

**Unlock the full potential of your Nintex K2 ListViews.**

K2 Advanced Grids is an independent JavaScript extension designed to enhance standard Nintex Automation K2 SmartForms ListViews with advanced data management, visualization, and user experience capabilities.

The component extends existing ListViews through client-side JavaScript and configuration without modifying the original Nintex K2 product files.

## Developer Portal

**[Visit the K2 Advanced Grids Developer Portal](https://k2advancedgrid.pages.dev/)**

The Developer Portal provides:

- Installation and deployment instructions
- Step-by-step training lessons
- 7 Developer Reference articles
- JavaScript API documentation
- Configuration examples
- Compatibility matrix
- Troubleshooting guide
- Downloadable runtime packages

## Configuration Studio

**[Launch K2 Advanced Grids Configuration Studio](https://k2advancedgridstudio.pages.dev/)**

The online Studio lets you discover ListView metadata, configure shared defaults and individual ListView overrides, preview features using synthetic records, and generate the configuration JavaScript and DataLabel Loader for your own K2 environment. No customer business records are required.

Studio is an online tool; its source and distribution are not included in this repository or the runtime package. The Engine can also be configured manually using JavaScript without Studio.

## Key Features

- Grid Appearance & Themes — Native, Modern, Minimal and Accent Header; active K2 Style Profile inheritance, customizable density, headers, selection, borders and card appearance
- Quick Search across loaded records, with configurable match highlighting
- Advanced filtering
- Pagination and Load More
- Aggregation and summary indicators
- Horizontal and vertical scrolling
- Sticky headers
- Column resizing and AutoFit
- Column reordering and pinning
- Column visibility management
- Cell merging
- Multi-level row grouping
- Boolean formatting
- Conditional formatting
- Data bars and color scales
- Persistent user preferences
- Row context menus
- Responsive Card View with an optional hidden table header and icon-based view switcher
- CSV export
- Native Excel (.xlsx) export
- JavaScript API
- Localization and RTL support

## Getting Started

1. Review the [Installation & Deployment guide](https://k2advancedgrid.pages.dev/installation-deployment.html), compatibility information and disclaimer. Start in a non-production K2 environment.
2. Download the matching Engine runtime package from [GitHub Releases](https://github.com/andreikholinov/k2-advanced-grids/releases) or the [Developer Portal Downloads](https://k2advancedgrid.pages.dev/downloads.html). Install the Engine on your K2 Runtime server.
3. Use [Configuration Studio](https://k2advancedgridstudio.pages.dev/) to generate your configuration and loader, or adapt a JavaScript example in `config/` and the sample loader in `deployment/` manually.
4. Upload the configuration to your K2 Runtime server and insert the corresponding loader in an HTML-enabled DataLabel on your K2 form. Save and test the form in Runtime.

The sample loader points to `purchase-orders.config.js` under `/Runtime/Runtime/Styles/K2AdvancedGrid/`. Adapt the paths and configuration identifiers to your environment. For upgrades, back up the Engine, configuration and loader; replace the Engine, update the loader's Engine version and verify the existing configurations before production use. Do not overwrite existing application configurations with training examples.

[Grid Appearance & Themes](https://k2advancedgrid.pages.dev/styling-themes.html) is opt-in and requires modern CSS support (color-mix and :has). Existing configurations keep their native appearance unless enabled.

Quick Search is opt-in and searches loaded records only. Match highlighting requires browser support for the CSS Custom Highlight API; filtering remains available without it.

## Compatibility

The original component was tested on Nintex Automation K2 5.9.1. Validate the current release against your own K2 version, browser and application configuration before production use.

Additional version compatibility information, browser requirements, and known limitations are documented in the [Compatibility Matrix](https://k2advancedgrid.pages.dev/compatibility-matrix.html).

## Current Version

- **Engine:** 1.1.1
- **Configuration Studio:** online (v0.11.1)
- **Developer Portal:** [online documentation](https://k2advancedgrid.pages.dev/)
- **Release status:** Release
- **License:** MIT
- **Distribution:** Free of charge

## License

The Engine and original software in this repository are distributed under the MIT License. The separate online Configuration Studio and Developer Portal content are not included in this distribution.

The software may be used, copied, modified, and distributed in commercial and non-commercial projects in accordance with the terms of the license.

See the [LICENSE](LICENSE) file for the full license text.

## Disclaimer

K2 Advanced Grids is an independent development by Andrey Kholinov.

It is not an official Nintex product and is not affiliated with, endorsed, certified, or supported by Nintex.

The software is provided "AS IS", without warranty of any kind. The author assumes no obligation to provide technical support, maintenance, updates, or further development.

Always validate the component in a non-production environment before deploying it to production.

Nintex and K2 are trademarks of their respective owners.

See [DISCLAIMER.md](DISCLAIMER.md) for additional information.

## Author

**Andrey Kholinov**

Copyright © 2026 Andrey Kholinov.

---

*Learn. Configure. Transform.*
