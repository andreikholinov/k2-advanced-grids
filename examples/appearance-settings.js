// Add AFTER your existing Configuration JavaScript (after K2AdvancedGridsConfig is defined).
// Do not replace your existing application configuration with a training example.
window.K2AdvancedGridsConfig.defaults = window.K2AdvancedGridsConfig.defaults || {};
window.K2AdvancedGridsConfig.defaults.appearance = {
    enabled: true,
    preset: "modern",
    density: "comfortable",
    header: {
        surface: "tinted",
        height: 44,
        textCase: "original",
        fontWeight: 650
    },
    rows: {
        height: 44,
        pattern: "striped"
    },
    borders: {
        radius: 10,
        lines: "horizontal"
    },
    selection: {
        style: "accent"
    },
    cardAppearance: {
        headerSurface: "inherit",
        density: "inherit",
        selection: "inherit"
    }
};
// Existing configurations already set this alias; keep both globals in sync.
window.K2GridFiltersConfig = window.K2AdvancedGridsConfig;
