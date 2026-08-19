/**
 * Host side of `dsh-model-picker-search`.
 *
 * The enhanced model picker lives entirely in the browser client; it reuses
 * the official `modelDirectories` service, so the host plugin is intentionally
 * a no-op. It exists so the package is a valid cordis plugin on both sides.
 */
export function apply() {}
