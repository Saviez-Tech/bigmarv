// constants/tabMetrics.ts
// Single source of truth — must match (tabs)/_layout.tsx exactly

export const TAB_METRICS = {
    BAR_HEIGHT: 60,   // visible bar height (excluding safe area)
    FAB_RADIUS: 34,   // purple circle radius
    FAB_GAP: 4,   // gap between FAB bottom and bar top
    BOTTOM_INSET: 0,    // bar is flush to bottom — safe area handled internally
    // Total height from bar top to FAB top
    get TOTAL() {
        // content must clear: bar height + FAB gap + FAB radius (bottom half)
        return this.BAR_HEIGHT + this.FAB_GAP + this.FAB_RADIUS;
    },
};