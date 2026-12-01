import { fontCharacters } from "#lib/panels/fontInfo.js"
import { t } from "../i18n.js"

export function openFontInfo(title, font) {
  new Dialog("minecraft_title_font_info", {
    title: t(title),
    width: 640,
    singleButton: true,
    component: {
      data: () => ({ description: font.description ?? null, characters: fontCharacters(font), label: t("Characters") }),
      template: `
        <div class="mtg-font-info">
          <p v-if="description">{{ description }}</p>
          <h4>{{ label }}</h4>
          <div class="mtg-characters">{{ characters }}</div>
        </div>
      `
    }
  }).show()
}
