import { computed } from "vue"
import { keyed } from "../core/keyed.js"
import { PIXEL_FONTS, pixelPreview, pixelPreviewFamily } from "../font/pixelFonts.js"

function usePixelFonts({ state }) {
  const loaded = keyed()
  const current = computed(() => state.usingCustom.value && state.object.value.customFont.pixelFont ? state.object.value.customFont : null)
  const found = computed(() => {
    const term = state.search.value.trim().toLowerCase()
    if (!term) return PIXEL_FONTS
    return PIXEL_FONTS.filter(font => [font.id, font.name, font.en].some(text => text.toLowerCase().includes(term)))
  })

  function pick(font) {
    if (!state.pixelLoading.value && font.id !== current.value?.pixelFont) return state.pickPixel(font)
  }

  function preview(font) {
    pixelPreview(font).then(() => (loaded[font.id] = true), () => {})
  }

  return { current, found, loaded, loading: state.pixelLoading, pick, preview }
}

function tiles(get, { state }) {
  return state.found.value.map(font => ({
    key: font.id,
    label: font.id === state.loading.value ? "Loading..." : font.name,
    author: font.en,
    selected: font.id === state.current.value?.pixelFont,
    faded: !!state.loading.value && font.id !== state.loading.value,
    sample: { family: pixelPreviewFamily(font.id), text: "像素", shown: !!state.loaded[font.id], seen: () => state.preview(font) },
    pick: () => state.pick(font)
  }))
}

export const PIXEL_FONTS_GROUP = {
  type: "group",
  setup: usePixelFonts,
  controls: [
    { type: "hint", text: "No fonts match", shown: (get, { state }) => !state.found.value.length },
    { type: "tiles", scroll: true, items: tiles, shown: (get, { state }) => state.found.value.length > 0 }
  ]
}
