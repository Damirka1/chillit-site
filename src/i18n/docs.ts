import type { Page } from './texts';

/** A key in a shortcut. `mod` is ⌘ on a Mac and Ctrl elsewhere, `alt` is ⌥ or Alt. */
export type Key = string;

export interface Preset {
  id: string; name: string; kind: string;
  url: string; model: string; key: string; ctx: string;
  run: string[]; note: string;
}

const ru = {
  common: {
    eyebrow: 'Документация', contents: 'На странице', next: 'Дальше', copy: 'Копировать', copied: 'Скопировано',
    empty: 'пусто', back: 'На главную',
  },
  how: {
    title: 'Как устроен Chillit IDE',
    description: 'Из чего сделан Chillit IDE: свой движок интерфейса AlloyUI, Metal и Vulkan, встроенные серверы языков и отладчики.',
    hero: { title: ['Как это', 'устроено.'], lead: 'Одно приложение на Swift. Интерфейс рисует видеокарта, языки понимают встроенные серверы, а SDK остаются вашими.' },
    layers: {
      id: 'layers', nav: 'Три слоя', title: 'Три слоя.',
      hint: 'Прокрутите, и окно разберётся на слои.',
      items: [
        { name: 'Chillit IDE', tag: 'Приложение', text: 'Редактор, проект, Git, сборка, отладка, терминал, ИИ и OpenProject. Чтение, индексация и сборка идут в фоне, поэтому печатать можно всегда.' },
        { name: 'AlloyUI', tag: 'Свой движок интерфейса', text: 'Окна, кнопки, списки, вкладки и сам редактор кода. Один код на Swift для macOS, Windows и Linux, без браузера и без чужого фреймворка.' },
        { name: 'Metal · Vulkan', tag: 'Видеокарта', text: 'Каждый кадр рисует видеокарта: Metal на macOS, Vulkan на Windows и Linux. Окно готово к работе через 0,14 с после запуска.' },
      ],
      wire: ['Окно', 'Проект', 'Вкладки', 'Редактор', 'ИИ', 'Терминал'],
    },
    facts: [
      { big: 'Swift', text: 'Один код для macOS, Windows и Linux.' },
      { big: '0', text: 'Браузеров внутри. Ни Electron, ни веб‑движка.' },
      { big: '0,14 с', text: 'От запуска до готового окна.' },
    ],
    langs: {
      id: 'languages', nav: 'Языки', title: 'Языки внутри.',
      lead: 'Для каждого языка IDE запускает свой сервер (LSP) и отладчик (DAP). Почти всё уже лежит в приложении, ставить ничего не нужно.',
      head: ['Язык', 'Проекты', 'Сервер языка', 'Отладчик'],
      rows: [
        ['Swift', 'Swift Package Manager, Xcode на macOS', 'SourceKit-LSP', 'lldb-dap'],
        ['C++ / C', 'CMake', 'clangd', 'lldb-dap'],
        ['C#', '.csproj в .sln и .slnx', 'csharp-ls', 'netcoredbg'],
        ['Java', 'Gradle', 'Eclipse JDT LS', 'Java Debug Server'],
        ['Kotlin', 'Gradle, Android', 'Kotlin Language Server', 'kotlin-debug-adapter'],
        ['Python', 'Скрипты, pyproject.toml, .venv', 'Pyright', 'debugpy'],
        ['JavaScript / TypeScript', 'Node.js, npm', 'TypeScript Language Server', 'vscode-js-debug'],
        ['HTML, CSS, SCSS, Less', 'Веб‑проекты', 'VS Code HTML и CSS', '—'],
        ['Tailwind CSS', 'Проекты с Tailwind', 'Tailwind CSS Language Server', '—'],
      ],
      note: 'SourceKit-LSP и lldb-dap приходят вместе со Swift или Xcode.',
    },
    split: {
      id: 'sdk', nav: 'SDK', title: 'Наше и ваше.',
      ours: { title: 'Уже в приложении', items: ['Серверы языков и отладчики', 'Node.js и npm', 'Java для JDT LS и Kotlin (Temurin 25 и 21)', 'Драйверы баз данных: по запросу, с проверкой SHA‑256'] },
      yours: { title: 'Выбираете вы', items: ['Python', '.NET SDK', 'JDK', 'CMake', 'Swift или LLVM', 'Android SDK'] },
      text: 'SDK задаются в «Настройки → SDK». Терминал, сборка, тесты, отладка и серверы языков получают их первыми в PATH, а ещё JAVA_HOME и DOTNET_ROOT. Пустое поле значит «найти в PATH». Поэтому проект может жить на любой версии JDK.',
    },
    store: {
      id: 'storage', nav: 'Что где лежит', title: 'Что где лежит.',
      items: [
        { k: 'Ключи и токены', v: 'В Keychain на macOS, в Диспетчере учётных данных Windows, на Linux в Secret Service через secret-tool. В файл настроек они не попадают.' },
        { k: 'Настройки', v: 'В профиле пользователя. Каждый проект помнит свои вкладки, закрепления, раскладку и конфигурацию запуска.' },
        { k: 'Свои конфигурации запуска', v: '.chillit/run-configurations.json в проекте: их можно положить в Git.' },
        { k: 'Локальная история', v: 'Снимки при сохранении, переименовании, удалении и рефакторинге. Можно сравнить и вернуть, даже удалённый файл.' },
        { k: 'Сеть', v: 'Один прокси (HTTP или SOCKS5) для ИИ, OpenProject, загрузки драйверов и запущенных инструментов.' },
      ],
    },
  },
  models: {
    title: 'Свои модели в Chillit IDE',
    description: 'Как подключить к Chillit IDE свою модель: Ollama, LM Studio, llama.cpp, vLLM, DeepSeek, OpenRouter и любой сервер, совместимый с OpenAI.',
    hero: { title: ['Ваша', 'модель.'], lead: 'Chillit работает с любым сервером, совместимым с OpenAI: на вашем компьютере, в сети компании или в облаке.' },
    setup: {
      id: 'setup', nav: 'Подключение', title: 'Подключение за минуту.',
      lead: 'Выберите сервер. Поля можно скопировать в «Настройки → ИИ» как есть, затем нажмите «Проверить подключение».',
      window: 'Настройки → ИИ', test: 'Проверить подключение',
      fields: { name: 'Название', url: 'Адрес (base URL)', model: 'ID модели', key: 'Ключ API', ctx: 'Окно контекста' },
      run: 'Запуск сервера', example: 'ID модели здесь для примера: подставьте свою.',
    },
    presets: [
      { id: 'ollama', name: 'Ollama', kind: 'На вашем компьютере', url: 'http://localhost:11434/v1', model: 'gemma4:26b', key: '', ctx: '32768',
        run: ['ollama pull gemma4:26b', 'ollama serve'], note: 'Ключ не нужен. Gemma 4 26B — MoE: работают 4B параметров из 26B, весит около 18 ГБ. Мощнее — qwen4:35b-a3b, около 37 ГБ. ID модели такой же, как в ollama list.' },
      { id: 'lmstudio', name: 'LM Studio', kind: 'На вашем компьютере', url: 'http://localhost:1234/v1', model: '', key: '', ctx: '32768',
        run: [], note: 'В LM Studio загрузите модель и включите сервер на вкладке Developer. Порт по умолчанию 1234, ключ не нужен. Пустой ID: IDE возьмёт модель с сервера, а если их несколько, впишите ID, который LM Studio показывает у модели.' },
      { id: 'llamacpp', name: 'llama.cpp', kind: 'На вашем компьютере', url: 'http://localhost:8080', model: '', ctx: '32768',
        key: '', run: ['llama-server -m model.gguf -c 32768 --port 8080'], note: 'Адрес можно без /v1, IDE допишет его сама. ID модели можно не указывать: сервер обслуживает одну модель.' },
      { id: 'vllm', name: 'vLLM', kind: 'Сервер компании', url: 'http://gpu-server:8000/v1', model: '', ctx: '131072', key: '$LLM_KEY',
        run: ['vllm serve Qwen/Qwen4-35B-A3B --max-model-len 131072 --host 0.0.0.0'], note: 'Пустой ID: IDE спросит у сервера список моделей и возьмёт ту, у которой окно контекста совпадает с вашим. Ключ нужен, только если сервер запущен с ‑‑api‑key.' },
      { id: 'deepseek', name: 'DeepSeek', kind: 'Облако', url: 'https://api.deepseek.com/v1', model: 'deepseek-v4-pro', key: '$DEEPSEEK_KEY', ctx: '1048576',
        run: [], note: 'Быстрее и дешевле — deepseek-flash. Если поле ключа пустое, IDE сама возьмёт DEEPSEEK_KEY или DEEPSEEK_API_KEY из окружения.' },
      { id: 'openrouter', name: 'OpenRouter', kind: 'Облако', url: 'https://openrouter.ai/api/v1', model: 'qwen/qwen4-35b-a3b', key: '$OPENROUTER_API_KEY', ctx: '1048576',
        run: [], note: 'Одним ключом открывает модели многих поставщиков. ID берите из каталога OpenRouter, например google/gemma-4-26b-a4b-it.' },
    ] as Preset[],
    rules: {
      id: 'rules', nav: 'Три правила', title: 'Три правила.',
      items: [
        { k: '/v1', v: 'Если в адресе нет пути, IDE допишет /v1 сама. Так отвечают vLLM, llama.cpp и почти все серверы.' },
        { k: 'Пустой ID', v: 'IDE запросит /models и возьмёт модель с таким же окном контекста, как в профиле. Если такой нет, первую, что сообщает длину контекста.' },
        { k: '$ПЕРЕМЕННАЯ', v: 'Адрес и ключ можно задать ссылкой на переменную окружения: $LLM_URL, $DEEPSEEK_KEY. Ключ, введённый как есть, уходит в системное хранилище ключей.' },
      ],
    },
    uses: {
      id: 'uses', nav: 'Где помогает', title: 'Где помогает ИИ.',
      items: [
        { name: 'Чат', keys: [['mod', 'Shift', 'I']], text: 'Об открытом файле или выделении. Ответ идёт потоком, вместе с размышлениями модели. У кода есть «Копировать», «Вставить» и «Применить», а «Применить» сначала показывает diff.' },
        { name: 'Подсказки в строке', keys: [['Tab'], ['alt', '→'], ['alt', '\\']], text: 'Серый текст прямо в коде. Tab принимает подсказку, следующее сочетание берёт одно слово, последнее просит подсказку сразу.' },
        { name: 'Правка выделения', keys: [['mod', 'K']], text: 'Опишите словами, что поменять. Правка придёт как предпросмотр, и вы решите, применять ли её.' },
        { name: 'Агент', keys: [], text: 'В режиме «План» он только читает проект и предлагает шаги. В режиме «Изменения» правит файлы и запускает программы, если вы это разрешили.' },
        { name: 'Сообщение коммита', keys: [], text: 'По выбранным изменениям и в стиле ваших последних коммитов.' },
        { name: 'Базы данных', keys: [], text: 'Объяснит схему или ошибку в отдельном чате. Сам SQL не выполняет.' },
      ] as { name: string; keys: Key[][]; text: string }[],
    },
    sees: {
      id: 'privacy', nav: 'Что видит модель', title: 'Что видит модель.',
      lead: 'Только то, что нужно для ответа. С локальной моделью код не покидает ваш компьютер.',
      yes: 'Видит', no: 'Не видит',
      items: [
        { yes: true, text: 'Путь открытого файла, строку курсора и выделение.' },
        { yes: true, text: 'Текст файла в пределах размера контекста, который вы задали.' },
        { yes: true, text: 'Другие файлы проекта, если агенту нужно их прочитать.' },
        { yes: true, text: 'Задачи OpenProject, но только после вашего разрешения, в одном проекте и на 30 минут.' },
        { yes: false, text: 'Ваши ключи API: их хранит система.' },
        { yes: false, text: 'Ваш код без спроса: любая правка сначала показывается вам.' },
      ],
    },
    tune: {
      id: 'tuning', nav: 'Тонкая настройка', title: 'Тонкая настройка.',
      items: [
        { k: 'Профили', v: 'Несколько серверов и моделей, у каждой свои настройки.' },
        { k: 'Контекст в чате', v: 'Сколько кода отправлять вместе с вопросом.' },
        { k: 'Размышления', v: 'Включить или выключить рассуждения модели.' },
        { k: 'Температура и длина ответа', v: 'Для чата и правок. Подсказкам в строке IDE сама ставит низкую температуру.' },
      ],
    },
    faq: {
      id: 'help', nav: 'Если не работает', title: 'Если не работает.',
      items: [
        { q: '«Сервер не перечисляет модели»', a: 'Сервер не отдал список /models. Впишите ID модели вручную.' },
        { q: 'Ошибка 401', a: 'Проверьте ключ. Если он задан как $ПЕРЕМЕННАЯ, приложение должно её видеть: программы, открытые из Dock или Finder, не читают .zshrc. Тогда впишите ключ в поле, он уйдёт в Keychain.' },
        { q: 'Сервер на другом компьютере не отвечает', a: 'Сервер должен слушать не только localhost. Для Ollama это OLLAMA_HOST=0.0.0.0, для llama.cpp и vLLM ключ ‑‑host 0.0.0.0. Ещё проверьте прокси в настройках IDE.' },
        { q: 'Ответы обрываются', a: 'Увеличьте длину ответа в профиле или окно контекста на сервере.' },
      ],
    },
  },
  openproject: {
    title: 'OpenProject в Chillit IDE',
    description: 'Как подключить Chillit IDE к своему OpenProject: настройка OAuth или Keycloak для администратора и вход для разработчика.',
    hero: { title: ['Ваш', 'OpenProject.'], lead: 'Доска, диаграмма Ганта и задачи прямо в IDE. Администратор один раз регистрирует приложение, а дальше каждый просто входит.' },
    role: { id: 'connect', nav: 'Подключение', title: 'Кто вы?', admin: 'Я администратор', dev: 'Я разработчик' },
    admin: {
      ways: { oauth: 'Вход через OpenProject', keycloak: 'Через Keycloak' },
      oauth: {
        lead: 'Обычный вход OpenProject. IDE не видит пароль, секрет приложения не нужен.',
        steps: [
          'Проверьте, что OpenProject открывается по HTTPS с доверенным сертификатом. Адреса с http:// IDE не принимает.',
          'Откройте Administration → Authentication → OAuth applications и добавьте приложение с такими полями.',
          'Сохраните и раздайте разработчикам Client ID. Это не секрет.',
        ],
        fields: [['Name', 'ChillIt IDE'], ['Redirect URI', 'http://127.0.0.1:47821/callback'], ['Scopes', 'api_v3'], ['Confidential', 'Выключено'], ['Client credentials user', 'Пусто']],
        note: 'Redirect URI должен совпасть целиком, вместе с портом и /callback.',
      },
      keycloak: {
        lead: 'Если в компании вход через Keycloak, IDE входит по коду устройства и не открывает порт.',
        steps: [
          'В realm, где уже настроен OpenProject, создайте OpenID Connect client с такими полями.',
          'В Client scopes назначьте ему scope api_v3 (Optional или Default) с включённым Include in token scope.',
          'Добавьте маппер Audience. В Included Client Audience выберите Client ID, с которым OpenProject подключён к realm, и включите Add to access token.',
          'Проверьте токен в Client scopes → Evaluate: issuer, audience и api_v3 в scope.',
        ],
        fields: [['Client ID', 'chillit-ide'], ['Client authentication', 'Off'], ['OAuth 2.0 Device Authorization Grant', 'On'], ['Standard flow, Implicit flow, Direct access grants', 'Off'], ['Redirect URIs, Web origins', 'Пусто']],
        note: 'Не давайте клиенту административных ролей и не запрашивайте offline_access.',
      },
    },
    dev: {
      steps: [
        { t: 'Откройте вход', text: 'Нажмите OP в верхней панели IDE или галочку OpenProject под ИИ‑ассистентом.' },
        { t: 'Введите адреса', text: 'Адрес OpenProject без /api/v3 и Client ID от администратора. Для Keycloak ещё issuer целиком, вместе с /realms/имя.' },
        { t: 'Войдите в браузере', text: 'Войдите как обычно и разрешите доступ, браузер вернёт вас в IDE. В Keycloak введите код, который показала IDE.' },
      ],
      warn: 'Вводите только тот код, который появился в вашей IDE после вашего входа. Код, присланный кем‑то, не вводите никогда.',
      after: 'После перезапуска IDE входит сама: refresh token хранится в системном хранилище ключей.',
    },
    features: {
      id: 'features', nav: 'Что вы получите', title: 'Что вы получите.',
      items: [
        { name: 'Начать работу', text: 'IDE создаёт ветку задачи и переводит задачу в «В работе». Коммиты получают её номер, а время на ветке можно списать.' },
        { name: 'Канбан', text: 'Колонки по статусам. Перенос карточки проверяется по workflow и ждёт подтверждения.' },
        { name: 'Гант', text: 'Потяните полоску, и IDE покажет, какие задачи сдвинутся следом и на сколько дней.' },
        { name: 'Разбить с ИИ', text: 'Задача превращается в подзадачи с типами, story points, оценками и датами. Вы видите всё до создания.' },
        { name: 'Сегодня', text: 'Что сказать на стендапе: просроченные задачи, ожидающие, планы и коммиты.' },
        { name: 'ИИ в проекте', text: 'Разрешите ИИ доступ к одному проекту на 30 минут. Его черновики вы проверяете и применяете сами.' },
      ],
      kanban: 'Карточку задачи переносят в колонку «В работе»', gantt: 'На диаграмме Ганта переносят задачу, зависимые сдвигаются',
    },
    safe: {
      id: 'security', nav: 'Безопасность', title: 'Безопасно по умолчанию.',
      items: [
        { k: 'PKCE', v: 'Вход по authorization code с PKCE (S256). Пароль видит только OpenProject.' },
        { k: '127.0.0.1:47821', v: 'Порт открыт только на время входа, не дольше 10 минут, и недоступен из сети. IDE принимает лишь ответ со своим одноразовым state.' },
        { k: 'Токены', v: 'Refresh token лежит в системном хранилище, access token живёт только в памяти. «Выйти» удаляет токен и отзывает его на сервере.' },
        { k: 'ИИ', v: 'Доступ к одному проекту на 30 минут. Черновик живёт 15 минут и применяется только вашей кнопкой.' },
      ],
    },
    faq: {
      id: 'help', nav: 'Если не получилось', title: 'Если не получилось.',
      items: [
        { q: 'OpenProject пишет про неверный клиент или redirect URI', a: 'Сверьте Client ID и Redirect URI, вместе с портом и /callback.' },
        { q: 'Turn off Confidential…', a: 'Приложение создано с включённым Confidential. Выключите его в OpenProject.' },
        { q: 'Port 47821 is in use by another app', a: 'Порт занят другой программой или вторым окном входа.' },
        { q: 'Браузер не вернулся в IDE', a: 'Проверьте, не блокирует ли защитная программа адрес 127.0.0.1.' },
        { q: '401 после входа через Keycloak', a: 'Проверьте audience, scope api_v3 и issuer. Учётная запись должна быть связана с OpenProject: один раз войдите в его веб‑интерфейс через Keycloak.' },
        { q: '403', a: 'У пользователя нет нужной роли в этом проекте.' },
      ],
    },
  },
  order: ['how', 'models', 'openproject'] as Page[],
};

const en: typeof ru = {
  common: {
    eyebrow: 'Documentation', contents: 'On this page', next: 'Next', copy: 'Copy', copied: 'Copied',
    empty: 'empty', back: 'Home',
  },
  how: {
    title: 'How Chillit IDE works',
    description: 'What Chillit IDE is made of: its own AlloyUI interface engine, Metal and Vulkan, bundled language servers and debuggers.',
    hero: { title: ['How it', 'works.'], lead: 'One app in Swift. The graphics card draws the interface, bundled servers understand the languages, and the SDKs stay yours.' },
    layers: {
      id: 'layers', nav: 'Three layers', title: 'Three layers.',
      hint: 'Scroll, and the window comes apart into layers.',
      items: [
        { name: 'Chillit IDE', tag: 'The app', text: 'Editor, project, Git, builds, debugging, terminal, AI and OpenProject. Reading, indexing and builds run in the background, so you can always type.' },
        { name: 'AlloyUI', tag: 'Its own interface engine', text: 'Windows, buttons, lists, tabs and the code editor itself. One Swift code base for macOS, Windows and Linux, with no browser and no borrowed framework.' },
        { name: 'Metal · Vulkan', tag: 'The graphics card', text: 'The graphics card draws every frame: Metal on macOS, Vulkan on Windows and Linux. The window is ready 0.14 s after launch.' },
      ],
      wire: ['Window', 'Project', 'Tabs', 'Editor', 'AI', 'Terminal'],
    },
    facts: [
      { big: 'Swift', text: 'One code base for macOS, Windows and Linux.' },
      { big: '0', text: 'Browsers inside. No Electron, no web engine.' },
      { big: '0.14 s', text: 'From launch to a ready window.' },
    ],
    langs: {
      id: 'languages', nav: 'Languages', title: 'Languages inside.',
      lead: 'For each language the IDE starts its own server (LSP) and debugger (DAP). Nearly all of them ship with the app, so there is nothing to install.',
      head: ['Language', 'Projects', 'Language server', 'Debugger'],
      rows: [
        ['Swift', 'Swift Package Manager, Xcode on macOS', 'SourceKit-LSP', 'lldb-dap'],
        ['C++ / C', 'CMake', 'clangd', 'lldb-dap'],
        ['C#', '.csproj in .sln and .slnx', 'csharp-ls', 'netcoredbg'],
        ['Java', 'Gradle', 'Eclipse JDT LS', 'Java Debug Server'],
        ['Kotlin', 'Gradle, Android', 'Kotlin Language Server', 'kotlin-debug-adapter'],
        ['Python', 'Scripts, pyproject.toml, .venv', 'Pyright', 'debugpy'],
        ['JavaScript / TypeScript', 'Node.js, npm', 'TypeScript Language Server', 'vscode-js-debug'],
        ['HTML, CSS, SCSS, Less', 'Web projects', 'VS Code HTML and CSS', '—'],
        ['Tailwind CSS', 'Projects with Tailwind', 'Tailwind CSS Language Server', '—'],
      ],
      note: 'SourceKit-LSP and lldb-dap come with Swift or Xcode.',
    },
    split: {
      id: 'sdk', nav: 'SDKs', title: 'Ours and yours.',
      ours: { title: 'Already in the app', items: ['Language servers and debuggers', 'Node.js and npm', 'Java for JDT LS and Kotlin (Temurin 25 and 21)', 'Database drivers: on request, checked by SHA‑256'] },
      yours: { title: 'You choose', items: ['Python', '.NET SDK', 'JDK', 'CMake', 'Swift or LLVM', 'Android SDK'] },
      text: 'SDKs are set in Settings → SDKs. The terminal, builds, tests, debugging and language servers get them first on PATH, along with JAVA_HOME and DOTNET_ROOT. An empty field means “look it up on PATH”. So a project can use any JDK version.',
    },
    store: {
      id: 'storage', nav: 'What is stored where', title: 'What is stored where.',
      items: [
        { k: 'Keys and tokens', v: 'In the Keychain on macOS, in Windows Credential Manager, and on Linux in the Secret Service through secret-tool. They never go into the settings file.' },
        { k: 'Settings', v: 'In your user profile. Each project remembers its tabs, pins, layout and run configuration.' },
        { k: 'Your run configurations', v: '.chillit/run-configurations.json in the project, so they can go into Git.' },
        { k: 'Local History', v: 'Snapshots on save, rename, delete and refactoring. Compare and restore, even a deleted file.' },
        { k: 'Network', v: 'One proxy (HTTP or SOCKS5) for AI, OpenProject, driver downloads and the tools it starts.' },
      ],
    },
  },
  models: {
    title: 'Your own models in Chillit IDE',
    description: 'How to connect your own model to Chillit IDE: Ollama, LM Studio, llama.cpp, vLLM, DeepSeek, OpenRouter and any OpenAI-compatible server.',
    hero: { title: ['Your', 'model.'], lead: 'Chillit works with any OpenAI-compatible server: on your computer, in your company network or in the cloud.' },
    setup: {
      id: 'setup', nav: 'Connecting', title: 'Connected in a minute.',
      lead: 'Pick a server. Copy the fields into Settings → AI as they are, then press Test connection.',
      window: 'Settings → AI', test: 'Test connection',
      fields: { name: 'Name', url: 'Base URL', model: 'Model ID', key: 'API key', ctx: 'Context window' },
      run: 'Start the server', example: 'The model ID is an example: use your own.',
    },
    presets: [
      { id: 'ollama', name: 'Ollama', kind: 'On your computer', url: 'http://localhost:11434/v1', model: 'gemma4:26b', key: '', ctx: '32768',
        run: ['ollama pull gemma4:26b', 'ollama serve'], note: 'No key needed. Gemma 4 26B is a MoE: 4B of its 26B parameters work at a time, and it weighs about 18 GB. Stronger is qwen4:35b-a3b, about 37 GB. The model ID is the one ollama list shows.' },
      { id: 'lmstudio', name: 'LM Studio', kind: 'On your computer', url: 'http://localhost:1234/v1', model: '', key: '', ctx: '32768',
        run: [], note: 'In LM Studio, load a model and start the server on the Developer tab. The default port is 1234, no key needed. Empty ID: the IDE takes a model from the server; if there are several, type the ID LM Studio shows for the model.' },
      { id: 'llamacpp', name: 'llama.cpp', kind: 'On your computer', url: 'http://localhost:8080', model: '', ctx: '32768',
        key: '', run: ['llama-server -m model.gguf -c 32768 --port 8080'], note: 'The address can go without /v1, the IDE adds it. The model ID can stay empty: the server serves one model.' },
      { id: 'vllm', name: 'vLLM', kind: 'Company server', url: 'http://gpu-server:8000/v1', model: '', ctx: '131072', key: '$LLM_KEY',
        run: ['vllm serve Qwen/Qwen4-35B-A3B --max-model-len 131072 --host 0.0.0.0'], note: 'Empty ID: the IDE asks the server for its models and takes the one whose context window matches yours. A key is needed only if the server runs with ‑‑api‑key.' },
      { id: 'deepseek', name: 'DeepSeek', kind: 'Cloud', url: 'https://api.deepseek.com/v1', model: 'deepseek-v4-pro', key: '$DEEPSEEK_KEY', ctx: '1048576',
        run: [], note: 'Faster and cheaper is deepseek-flash. With the key field empty, the IDE takes DEEPSEEK_KEY or DEEPSEEK_API_KEY from the environment.' },
      { id: 'openrouter', name: 'OpenRouter', kind: 'Cloud', url: 'https://openrouter.ai/api/v1', model: 'qwen/qwen4-35b-a3b', key: '$OPENROUTER_API_KEY', ctx: '1048576',
        run: [], note: 'One key opens models of many providers. Take the ID from the OpenRouter catalog, such as google/gemma-4-26b-a4b-it.' },
    ],
    rules: {
      id: 'rules', nav: 'Three rules', title: 'Three rules.',
      items: [
        { k: '/v1', v: 'If the address has no path, the IDE adds /v1. That is where vLLM, llama.cpp and almost every server answer.' },
        { k: 'Empty ID', v: 'The IDE asks /models and takes the model with the same context window as the profile. If none matches, the first one that reports a context length.' },
        { k: '$VARIABLE', v: 'The address and key can point at an environment variable: $LLM_URL, $DEEPSEEK_KEY. A key typed as is goes to the system’s key store.' },
      ],
    },
    uses: {
      id: 'uses', nav: 'Where it helps', title: 'Where AI helps.',
      items: [
        { name: 'Chat', keys: [['mod', 'Shift', 'I']], text: 'About the open file or the selection. Answers stream along with the model’s thinking. Code has Copy, Insert and Apply, and Apply shows a diff first.' },
        { name: 'Inline suggestions', keys: [['Tab'], ['alt', '→'], ['alt', '\\']], text: 'Grey text right in the code. Tab accepts it, the next combination takes one word, the last asks for a suggestion right away.' },
        { name: 'Edit the selection', keys: [['mod', 'K']], text: 'Say in words what to change. The edit comes as a preview, and you decide whether to apply it.' },
        { name: 'Agent', keys: [], text: 'In Plan mode it only reads the project and proposes steps. In Changes mode it edits files and runs programs, if you allowed that.' },
        { name: 'Commit message', keys: [], text: 'From the changes you picked, in the style of your recent commits.' },
        { name: 'Databases', keys: [], text: 'Explains a schema or an error in a separate chat. It never runs SQL itself.' },
      ],
    },
    sees: {
      id: 'privacy', nav: 'What the model sees', title: 'What the model sees.',
      lead: 'Only what it needs to answer. With a local model your code never leaves your computer.',
      yes: 'Sees', no: 'Does not see',
      items: [
        { yes: true, text: 'The path of the open file, the caret line and the selection.' },
        { yes: true, text: 'The text of the file, within the context size you set.' },
        { yes: true, text: 'Other files of the project, when the agent needs to read them.' },
        { yes: true, text: 'OpenProject tasks, but only after you allow it, in one project and for 30 minutes.' },
        { yes: false, text: 'Your API keys: the system keeps them.' },
        { yes: false, text: 'Your code without asking: every edit is shown to you first.' },
      ],
    },
    tune: {
      id: 'tuning', nav: 'Fine tuning', title: 'Fine tuning.',
      items: [
        { k: 'Profiles', v: 'Several servers and models, each with its own settings.' },
        { k: 'Context in chat', v: 'How much code goes along with a question.' },
        { k: 'Thinking', v: 'Turn the model’s reasoning on or off.' },
        { k: 'Temperature and answer length', v: 'For chat and edits. Inline suggestions get a low temperature automatically.' },
      ],
    },
    faq: {
      id: 'help', nav: 'If it does not work', title: 'If it does not work.',
      items: [
        { q: '“The server lists no models”', a: 'The server did not return /models. Type the model ID yourself.' },
        { q: 'Error 401', a: 'Check the key. If it is a $VARIABLE, the app has to see it: apps opened from the Dock or Finder do not read .zshrc. Then type the key into the field, and it goes to the Keychain.' },
        { q: 'A server on another computer does not answer', a: 'The server has to listen beyond localhost: OLLAMA_HOST=0.0.0.0 for Ollama, ‑‑host 0.0.0.0 for llama.cpp and vLLM. Also check the proxy in the IDE settings.' },
        { q: 'Answers stop halfway', a: 'Raise the answer length in the profile or the context window on the server.' },
      ],
    },
  },
  openproject: {
    title: 'OpenProject in Chillit IDE',
    description: 'How to connect Chillit IDE to your OpenProject: OAuth or Keycloak setup for the administrator and sign-in for developers.',
    hero: { title: ['Your', 'OpenProject.'], lead: 'The board, the Gantt chart and the tasks right in the IDE. The administrator registers the app once, and then everyone just signs in.' },
    role: { id: 'connect', nav: 'Connecting', title: 'Who are you?', admin: 'I am the administrator', dev: 'I am a developer' },
    admin: {
      ways: { oauth: 'Sign in with OpenProject', keycloak: 'With Keycloak' },
      oauth: {
        lead: 'The usual OpenProject sign-in. The IDE never sees the password and needs no app secret.',
        steps: [
          'Make sure OpenProject opens over HTTPS with a trusted certificate. The IDE does not accept http:// addresses.',
          'Open Administration → Authentication → OAuth applications and add an app with these fields.',
          'Save it and give the Client ID to the developers. It is not a secret.',
        ],
        fields: [['Name', 'ChillIt IDE'], ['Redirect URI', 'http://127.0.0.1:47821/callback'], ['Scopes', 'api_v3'], ['Confidential', 'Off'], ['Client credentials user', 'Empty']],
        note: 'The Redirect URI has to match exactly, port and /callback included.',
      },
      keycloak: {
        lead: 'If your company signs in through Keycloak, the IDE uses a device code and opens no port.',
        steps: [
          'In the realm where OpenProject is already set up, create an OpenID Connect client with these fields.',
          'In Client scopes, assign it the api_v3 scope (Optional or Default) with Include in token scope on.',
          'Add an Audience mapper. In Included Client Audience pick the Client ID OpenProject uses with the realm, and turn on Add to access token.',
          'Check the token in Client scopes → Evaluate: issuer, audience and api_v3 in scope.',
        ],
        fields: [['Client ID', 'chillit-ide'], ['Client authentication', 'Off'], ['OAuth 2.0 Device Authorization Grant', 'On'], ['Standard flow, Implicit flow, Direct access grants', 'Off'], ['Redirect URIs, Web origins', 'Empty']],
        note: 'Give the client no admin roles and do not request offline_access.',
      },
    },
    dev: {
      steps: [
        { t: 'Open the sign-in', text: 'Press OP in the top bar of the IDE or the OpenProject checkmark below AI Assistant.' },
        { t: 'Enter the addresses', text: 'The OpenProject address without /api/v3 and the Client ID from your administrator. For Keycloak also the full issuer, with /realms/name.' },
        { t: 'Sign in in the browser', text: 'Sign in as usual and allow access, and the browser brings you back to the IDE. With Keycloak, enter the code the IDE shows.' },
      ],
      warn: 'Enter only the code that appeared in your IDE after you started signing in. Never enter a code someone sent you.',
      after: 'After a restart the IDE signs in by itself: the refresh token is kept in the system’s key store.',
    },
    features: {
      id: 'features', nav: 'What you get', title: 'What you get.',
      items: [
        { name: 'Start work', text: 'The IDE creates the task’s branch and moves the task to In progress. Commits carry its number, and the time on the branch can be logged.' },
        { name: 'Kanban', text: 'Lanes by status. Moving a card is checked against the workflow and waits for confirmation.' },
        { name: 'Gantt', text: 'Drag a bar and the IDE shows which tasks move with it and by how many days.' },
        { name: 'Break down with AI', text: 'A task becomes subtasks with types, story points, estimates and dates. You see all of it before anything is created.' },
        { name: 'Today', text: 'What to say at the stand-up: late tasks, waiting ones, plans and commits.' },
        { name: 'AI in the project', text: 'Give the AI access to one project for 30 minutes. You review and apply its drafts yourself.' },
      ],
      kanban: 'A task card is moved to the In progress column', gantt: 'A task is moved in the Gantt chart and the dependent ones follow',
    },
    safe: {
      id: 'security', nav: 'Security', title: 'Safe by default.',
      items: [
        { k: 'PKCE', v: 'Sign-in by authorization code with PKCE (S256). Only OpenProject sees the password.' },
        { k: '127.0.0.1:47821', v: 'The port is open only while you sign in, ten minutes at most, and cannot be reached from the network. The IDE accepts only the answer with its own one-time state.' },
        { k: 'Tokens', v: 'The refresh token lives in the system store, the access token only in memory. Sign out deletes the token and revokes it on the server.' },
        { k: 'AI', v: 'Access to one project for 30 minutes. A draft lives 15 minutes and is applied only by your button.' },
      ],
    },
    faq: {
      id: 'help', nav: 'If it did not work', title: 'If it did not work.',
      items: [
        { q: 'OpenProject says the client or redirect URI is wrong', a: 'Check the Client ID and the Redirect URI, port and /callback included.' },
        { q: 'Turn off Confidential…', a: 'The app was created with Confidential on. Turn it off in OpenProject.' },
        { q: 'Port 47821 is in use by another app', a: 'Another program or a second sign-in window holds the port.' },
        { q: 'The browser did not come back to the IDE', a: 'Check whether security software blocks the address 127.0.0.1.' },
        { q: '401 after signing in with Keycloak', a: 'Check the audience, the api_v3 scope and the issuer. The account has to be linked to OpenProject: sign in to its web interface through Keycloak once.' },
        { q: '403', a: 'The user has no role in this project that allows it.' },
      ],
    },
  },
  order: ['how', 'models', 'openproject'],
};

export const docs = { ru, en };
export type Docs = typeof ru;
