# Сайт Chillit IDE

Astro, TypeScript и обычный CSS. Русская версия в корне, английская в `/en/`.

```bash
npm install
npm run dev      # http://localhost:4321/chillit-site/
npm run build    # готовый сайт в dist/
```

- Тексты и ссылки на загрузки: `src/i18n/texts.ts`
- Страница: `src/components/Landing.astro`, стили: `src/styles/site.css`
- Живой шар: `src/scripts/orb.ts`, остальное поведение: `src/scripts/site.ts`
- Ролики окна IDE: `public/media/ru` и `public/media/en`, делаются из дублей командой
  `tools/loops.py <папка с дублями> public/media/ru` (нужны ffmpeg и python3)
- Свой домен: поменять `site` и `base` в `astro.config.mjs`

Каждый push в `master` сам собирает и публикует сайт: `.github/workflows/pages.yml`.
