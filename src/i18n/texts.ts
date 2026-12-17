const release = 'https://github.com/Damirka1/ChillIt-IDE/releases/download/v0.8.0';

export const links = {
  mac: `${release}/ChillIt-0.8.0-arm64.dmg`,
  windows: `${release}/ChillIt-0.8.0-windows-x64-setup.exe`,
  zip: `${release}/ChillIt-0.8.0-windows-x64.zip`,
  linux: `${release}/ChillIt-0.8.0-linux-x64.AppImage`,
  tar: `${release}/ChillIt-0.8.0-linux-x64.tar.gz`,
  notes: 'https://github.com/Damirka1/ChillIt-IDE/releases/tag/v0.8.0',
  github: 'https://github.com/Damirka1/ChillIt-IDE',
};

/** The documentation pages and their paths after the language prefix. */
export const pages = { how: 'how-it-works/', models: 'models/', openproject: 'openproject/' } as const;
export type Page = keyof typeof pages;

/** The order of the pictures language-0 … language-7. */
export const languages = ['Swift', 'Kotlin', 'C#', 'C++', 'Python', 'TypeScript', 'Java', 'CSS'];

const ru = {
  lang: 'ru',
  title: 'Chillit IDE: код на выдохе',
  description: 'Быстрая родная среда разработки для macOS, Windows и Linux. Код, телефон, задачи и ИИ в одном окне.',
  other: { label: 'English', path: 'en/' },
  nav: { download: 'Скачать', home: 'Chillit IDE, на главную', more: 'Ещё', docs: { how: 'Как устроено', models: 'Свои модели', openproject: 'OpenProject' } },
  more: { ask: 'Подключить свою модель', tasks: 'Подключить OpenProject', native: 'Как это устроено' },
  hero: {
    title: ['Код', 'на выдохе.'],
    text: 'Chillit IDE: быстрая родная среда разработки для macOS, Windows и Linux. Код, телефон, задачи и ИИ в одном окне.',
    download: 'Скачать бету', film: 'Смотреть ролик', length: '1:06',
    phases: ['Вдох', 'Пауза', 'Выдох'], orb: 'Шар дышит по схеме 4‑7‑8', window: 'Окно Chillit IDE: код на Kotlin и приложение на экране телефона',
  },
  work: {
    label: 'Как проходит работа',
    steps: [
      { word: 'Пишите.', text: 'Редактор не отстаёт от рук. Дополнение, переход к объявлению, переименование и быстрые исправления уже на месте.', shot: 'typing', alt: 'В редакторе набирают строку кода на Kotlin' },
      { word: 'Спрашивайте.', text: 'ИИ видит открытый файл, а правки показывает до того, как они попадут в код. Подойдёт любой совместимый с OpenAI сервер, в том числе Ollama или LM Studio на вашем компьютере.', shot: 'assistant', alt: 'ИИ-ассистент предлагает правку, её принимают после просмотра изменений' },
      { word: 'Запускайте.', text: 'Экран телефона или эмулятора живёт прямо в окне. Там же его файлы и журнал приложения.', shot: 'running', alt: 'Приложение запущено на экране телефона внутри IDE' },
    ],
  },
  debug: {
    title: 'Остановите время.',
    text: 'Значения появляются рядом с кодом. Наведите курсор на переменную, и она раскроется.',
    step: 'Сделать шаг', again: 'Ещё раз', states: ['Строка 13. Время стоит.', 'Строка 14. Появился index.', 'Строка 15. Появился phase.', 'Внутри phase: выдох, 8 секунд.'],
    note: 'Один отладчик для Swift, Kotlin, Java, C#, C++, Python и JavaScript.', alt: 'Отладчик идёт по строкам и показывает значения переменных',
  },
  tasks: {
    title: 'Задачи рядом с кодом.',
    text: 'Доска вашего OpenProject открывается во вкладке. Начните задачу, и IDE сама создаст для неё ветку.',
    title2: 'Сроки тоже здесь.',
    text2: 'Потяните полоску на диаграмме Ганта и сразу увидите, какие задачи сдвинутся следом.',
    kanban: 'Карточку задачи переносят в колонку «В работе»', gantt: 'На диаграмме Ганта переносят задачу, зависимые сдвигаются',
  },
  commit: { title: 'Коммит напишет ИИ.', text: 'Из выбранных изменений и в стиле ваших последних коммитов. Вам остаётся прочитать и нажать кнопку.', alt: 'ИИ пишет сообщение коммита' },
  languages: { title: 'Говорит на вашем языке.', text: 'Для большинства языков сервер и отладчик уже внутри. Ещё HTML, JavaScript, SCSS и Tailwind CSS.', alt: 'Код в редакторе, язык:' },
  speed: {
    number: '0,14', unit: 'с', title: 'от запуска до готового окна.', run: 'Запустить', text: 'Нажмите, и окно откроется ровно за столько.',
    note: 'Медиана 10 запусков релизной сборки, Mac на Apple M4 с 16 ГБ памяти, декабрь 2026.', alt: 'Готовое к работе окно IDE',
  },
  native: { left: ['macOS.', 'Metal.'], right: ['Windows, Linux.', 'Vulkan.'], text: 'Всё родное, на Swift. Интерфейс рисует видеокарта, без браузера внутри.' },
  get: {
    title: 'Скачайте и выдохните.', text: 'Сейчас это бета 0.8.0, она бесплатна.',
    mac: 'Для macOS', macNote: 'macOS 26, Apple Silicon, 475 МБ', windows: 'Для Windows', windowsNote: 'Windows x64, 310 МБ', zip: 'Архив для Windows без установки', linux: 'Для Linux', linuxNote: 'Linux x64, AppImage, 505 МБ', tar: 'Архив tar.gz для Linux',
    first: 'Первый запуск',
    why: 'Бета ещё не подписана сертификатом, поэтому система спросит, доверяете ли вы ей.',
    macHow: 'macOS: откройте приложение и закройте предупреждение. Затем в «Системных настройках» выберите «Конфиденциальность и безопасность» и нажмите «Всё равно открыть».',
    windowsHow: 'Windows: в синем окне нажмите «Подробнее», затем «Выполнить в любом случае».',
    linuxHow: 'Linux: разрешите файлу запуск (chmod +x) и откройте его. Нужен драйвер видеокарты с Vulkan. Если AppImage не стартует, поставьте libfuse2 или возьмите архив tar.gz.',
  },
  foot: { notes: 'Что нового в 0.8.0', source: 'GitHub', docs: 'Как это устроено' },
  film: { close: 'Закрыть', label: 'Ролик о Chillit IDE' },
};

const en: typeof ru = {
  lang: 'en',
  title: 'Chillit IDE: code on the exhale',
  description: 'A fast native IDE for macOS, Windows and Linux. Code, phone, tasks and AI in one window.',
  other: { label: 'Русский', path: '' },
  nav: { download: 'Download', home: 'Chillit IDE, home', more: 'More', docs: { how: 'How it works', models: 'Your models', openproject: 'OpenProject' } },
  more: { ask: 'Connect your own model', tasks: 'Connect OpenProject', native: 'How it works' },
  hero: {
    title: ['Code on', 'the exhale.'],
    text: 'Chillit IDE is a fast native IDE for macOS, Windows and Linux. Code, phone, tasks and AI in one window.',
    download: 'Download the beta', film: 'Watch the film', length: '1:06, in Russian',
    phases: ['Inhale', 'Hold', 'Exhale'], orb: 'The orb breathes 4‑7‑8', window: 'The Chillit IDE window: Kotlin code and the app on a phone screen',
  },
  work: {
    label: 'How the work goes',
    steps: [
      { word: 'Write.', text: 'The editor keeps up with your hands. Completion, go to definition, rename and quick fixes are all there.', shot: 'typing', alt: 'A line of Kotlin is typed in the editor' },
      { word: 'Ask.', text: 'The AI sees the open file and shows its edits before they reach your code. Any OpenAI-compatible server works, including Ollama or LM Studio on your own machine.', shot: 'assistant', alt: 'The AI assistant suggests an edit, which is accepted after a review' },
      { word: 'Run.', text: 'The screen of a phone or an emulator lives right in the window, next to its files and the log of the app.', shot: 'running', alt: 'The app runs on a phone screen inside the IDE' },
    ],
  },
  debug: {
    title: 'Stop time.',
    text: 'Values appear next to the code. Point at a variable and it opens up.',
    step: 'Take a step', again: 'Again', states: ['Line 13. Time stands still.', 'Line 14. There is index.', 'Line 15. There is phase.', 'Inside phase: exhale, 8 seconds.'],
    note: 'One debugger for Swift, Kotlin, Java, C#, C++, Python and JavaScript.', alt: 'The debugger steps through lines and shows the values of variables',
  },
  tasks: {
    title: 'Tasks next to the code.',
    text: 'The board of your OpenProject opens in a tab. Start a task and the IDE creates a branch for it.',
    title2: 'Dates live here too.',
    text2: 'Drag a bar in the Gantt chart and see at once which tasks move with it.',
    kanban: 'A task card is moved to the In progress column', gantt: 'A task is moved in the Gantt chart and the dependent ones follow',
  },
  commit: { title: 'AI writes the commit.', text: 'From the changes you picked, in the style of your recent commits. You read it and press the button.', alt: 'The AI writes a commit message' },
  languages: { title: 'It speaks your language.', text: 'For most languages the server and the debugger are already inside. HTML, JavaScript, SCSS and Tailwind CSS too.', alt: 'Code in the editor, language:' },
  speed: {
    number: '0.14', unit: 's', title: 'from launch to a ready window.', run: 'Launch', text: 'Press it, and the window opens in exactly that time.',
    note: 'Median of 10 launches of a release build, Apple M4 Mac with 16 GB of memory, December 2026.', alt: 'An IDE window ready for work',
  },
  native: { left: ['macOS.', 'Metal.'], right: ['Windows, Linux.', 'Vulkan.'], text: 'All native, in Swift. The graphics card draws the interface, with no browser inside.' },
  get: {
    title: 'Download and exhale.', text: 'This is beta 0.8.0, and it is free.',
    mac: 'For macOS', macNote: 'macOS 26, Apple silicon, 475 MB', windows: 'For Windows', windowsNote: 'Windows x64, 310 MB', zip: 'Windows zip without setup', linux: 'For Linux', linuxNote: 'Linux x64, AppImage, 505 MB', tar: 'Linux tar.gz archive',
    first: 'First launch',
    why: 'The beta is not signed with a certificate yet, so the system asks whether you trust it.',
    macHow: 'macOS: open the app and close the warning. Then go to System Settings, Privacy & Security, and press Open Anyway.',
    windowsHow: 'Windows: press More info in the blue window, then Run anyway.',
    linuxHow: 'Linux: allow the file to run (chmod +x) and open it. You need a graphics driver with Vulkan. If the AppImage does not start, install libfuse2 or take the tar.gz archive.',
  },
  foot: { notes: 'What is new in 0.8.0', source: 'GitHub', docs: 'How it works' },
  film: { close: 'Close', label: 'The Chillit IDE film' },
};

export const texts = { ru, en };
export type Texts = typeof ru;
