const previewLoads = new Map()

export const PIXEL_FONTS = [
  { id: "isas-song", name: "中科院宋体点阵", en: "ISAS Song", url: "https://fontpixel.com/downloads/isas-song-24px-square.woff2" },
  { id: "fusion-pixel", name: "缝合像素", en: "Fusion Pixel", url: "https://fontpixel.com/downloads/fusion-pixel-proportional-zh-Hans-12px-square.woff2" },
  { id: "poxiao-pixel", name: "破晓像素", en: "Poxiao Pixel", url: "https://fontpixel.com/downloads/poxiao-pixel-12px-square.woff2" },
  { id: "fusion-bold-pixel", name: "缝合粗像素", en: "Fusion Bold Pixel", url: "https://fontpixel.com/downloads/fusion-bold-pixel-proportional-zh-Hans-12px-square.woff2" },
  { id: "quan-pixel", name: "全小素", en: "Quan Pixel", url: "https://fontpixel.com/downloads/quan-pixel-8px-square.woff2" },
  { id: "chang-ban-dian-song", name: "长坂点宋", en: "ChangBanDianSong", url: "https://fontpixel.com/downloads/chang-ban-dian-song-proportional-zh-Hans-16px-square.woff2" },
  { id: "wqy-bitmap-song", name: "文泉驿点阵宋体", en: "WQY Bitmap Song", url: "https://fontpixel.com/downloads/wqy-bitmap-song-monospaced-16px-square.woff2" },
  { id: "xiu-zhen-xiang-su-ti", name: "袖珍像素体", en: "XiuZhenXiangSuTi", url: "https://fontpixel.com/downloads/xiu-zhen-xiang-su-ti-8px-square.woff2" },
  { id: "chill-bitmap", name: "寒蝉点阵体", en: "Chill Bitmap", url: "https://fontpixel.com/downloads/chill-bitmap-8px-square.woff2" },
  { id: "ren-ou-fang-song-16", name: "人偶仿宋16", en: "RenOuFangSong 16", url: "https://fontpixel.com/downloads/ren-ou-fang-song-16-17px-square.woff2" },
  { id: "chusung", name: "粗宋", en: "Chusung", url: "https://fontpixel.com/downloads/chusung-16px-square.woff2" },
  { id: "uranus-pixel", name: "天王星像素", en: "Uranus Pixel", url: "https://fontpixel.com/downloads/uranus-pixel-14px-square.woff2" }
]

export function pixelFontById(id) {
  return PIXEL_FONTS.find(font => font.id === id) ?? null
}

export function pixelFontSource(font) {
  return { kind: "outline", pixelFont: font.id, fileName: `${font.id}.woff2`, data: font.url, height: 40 }
}

export function pixelPreviewFamily(id) {
  return `mtg-pixel-${id}`
}

export function pixelPreview(font) {
  if (typeof FontFace === "undefined" || typeof document === "undefined") return Promise.resolve()
  if (!previewLoads.has(font.id)) {
    const face = new FontFace(pixelPreviewFamily(font.id), `url("${font.url}") format("woff2")`)
    previewLoads.set(font.id, face.load().then(loaded => {
      document.fonts.add(loaded)
      return loaded
    }).catch(err => {
      previewLoads.delete(font.id)
      throw err
    }))
  }
  return previewLoads.get(font.id)
}
