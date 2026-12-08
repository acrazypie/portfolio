// Shared behaviour: language, theme, the home list, the app pages, and the letter transitions.
(function () {
  // Interface strings. Every key must exist in both languages.
  const STRINGS = {
    en: {
      navHome: "Home",
      navApps: "Apps",
      navAbout: "About",
      navContacts: "Contacts",
      heroGithub: "GitHub Profile",
      aboutTitle: "About",
      stackTitle: "Stack",
      contactEmail: "Email",
      heroTag: "developer · italy · 2026",
      heroDesc: "Builder of small things.<br>Always curious, always caffeinated.",
      aboutP1: "Developer with a tendency to go deep into rabbit holes. I build things to <strong>learn</strong> — and I learn by breaking things first.",
      aboutP2: "Passionate about Python, web development, and anything that makes a computer do something <strong>interesting</strong>. From steganography tools to REST APIs, each project is an excuse to explore a new technology.",
      contactsHeading: "Contact<br><em>me.</em>",
      contactsSub: "Direct lines and social profiles.",
      contactGithub: "GitHub",
      contactLinkedin: "LinkedIn",
      contactInstagram: "Instagram",
      contactKofi: "Ko-fi",
      footerCredit: "Elisa Genesio · egenesio.com",
      footerCopyright: "© 2026 · all rights reserved",
      appsTitle: 'Apps and projects',
      bio: 'A small studio of apps: a planner, a puzzle, a game and a palette, for the browser and Android.',
      extEgenesio: 'egenesio.com',
      extKofi: 'Ko-fi',
      donate: 'Donate on Ko-fi ↗',
      donateShort: 'Donate ↗',
      themeToLight: 'Light',
      themeToDark: 'Dark',
      langLabel: 'Language',
      themeLabel: 'Switch theme',
      linkWeb: 'Web App',
      linkSource: 'Code',
      linkApk: 'Download APK',
      linkSite: 'Site',
      linkSetup: 'Setup',
      linkCase: 'Case study',
      metaSlate: 'Time-block planner · Web and Android',
      metaSudoku: 'Logic grid · Web and Android',
      metaColor: 'Color game · Web and Android',
      metaPalette: 'Palette generator · Web',
      metaWayl: 'Social music log · Self-hosted',
      metaTegola: 'Cozy pixel-art game · Windows, Linux, macOS',
      linkItch: 'Play on itch.io',
      metaHints: 'Command-line tool · Open source',
      back: '← All apps',
      privacyLink: 'Privacy',
      termsLink: 'Terms',
      privacyTitle: 'Privacy policy',
      termsTitle: 'Terms of service',
      features: 'What it does',
      androidNote: 'Android: you may need to allow installs from this source the first time.',
      checking: 'Checking latest release',
      releasePage: 'release page',
      githubLatest: 'Latest release on GitHub'
    },
    it: {
      navHome: "Home",
      navApps: "App",
      navAbout: "Chi sono",
      navContacts: "Contatti",
      heroGithub: "GitHub Profile",
      aboutTitle: "Chi sono",
      stackTitle: "Stack",
      contactEmail: "Email",
      heroTag: "sviluppatrice · italia · 2026",
      heroDesc: "Costruttrice di piccole cose.<br>Sempre curiosa, sempre caffeinata.",
      aboutP1: "Sviluppatrice con la tendenza a esplorare a fondo i dettagli. Costruisco cose per <strong>imparare</strong> e imparo rompendo le cose per prima.",
      aboutP2: "Appassionata di Python, sviluppo web e di qualsiasi cosa che faccia fare qualcosa di <strong>interessante</strong> a un computer. Dagli strumenti di steganografia alle API REST, ogni progetto è un'occasione per esplorare una nuova tecnologia.",
      contactsHeading: "Contattami<br><em>pure.</em>",
      contactsSub: "Contatti diretti e profili social.",
      contactGithub: "GitHub",
      contactLinkedin: "LinkedIn",
      contactInstagram: "Instagram",
      contactKofi: "Ko-fi",
      footerCredit: "Elisa Genesio · egenesio.com",
      footerCopyright: "© 2026 · tutti i diritti riservati",
      appsTitle: 'App e progetti',
      bio: 'Un piccolo studio di app: un pianificatore, un gioco di enigmi, un gioco di colori e una tavolozza, per il browser e Android.',
      extEgenesio: 'egenesio.com',
      extKofi: 'Ko-fi',
      donate: 'Dona su Ko-fi ↗',
      donateShort: 'Dona ↗',
      themeToLight: 'Chiaro',
      themeToDark: 'Scuro',
      langLabel: 'Lingua',
      themeLabel: 'Cambia tema',
      linkWeb: 'Web App',
      linkSource: 'Codice',
      linkApk: 'Scarica APK',
      linkSite: 'Sito',
      linkSetup: 'Configurazione',
      linkCase: 'Caso studio',
      metaSlate: 'Pianificatore a blocchi orari · Web e Android',
      metaSudoku: 'Griglia logica · Web e Android',
      metaColor: 'Gioco di colori · Web e Android',
      metaPalette: 'Generatore di palette · Web',
      metaWayl: 'Registro musicale sociale · Self-hosted',
      metaTegola: 'Gioco pixel art rilassante · Windows, Linux, macOS',
      linkItch: 'Gioca su itch.io',
      metaHints: 'Strumento da riga di comando · Open source',
      back: '← Tutte le app',
      privacyLink: 'Privacy',
      termsLink: 'Termini',
      privacyTitle: 'Informativa privacy',
      termsTitle: 'Termini di servizio',
      features: 'Cosa fa',
      androidNote: 'Android: potrebbe essere necessario consentire l’installazione da questa fonte la prima volta.',
      checking: 'Controllo l’ultima versione',
      releasePage: 'pagina della release',
      githubLatest: 'Ultima release su GitHub'
    },
    de: {
      navHome: "Start",
      navApps: "Apps",
      navAbout: "Über mich",
      navContacts: "Kontakt",
      heroGithub: "GitHub Profile",
      aboutTitle: "Über mich",
      stackTitle: "Technologien",
      contactEmail: "E-Mail",
      heroTag: "entwicklerin · italien · 2026",
      heroDesc: "Erbauerin kleiner Dinge.<br>Immer neugierig, immer koffeiniert.",
      aboutP1: "Entwicklerin mit einer Neigung, in tiefe Kaninchenlöcher zu graben. Ich baue Dinge zum <strong>Lernen</strong> — und ich lerne, indem ich zuerst Dinge kaputtmache.",
      aboutP2: "Leidenschaftlich interessiert an Python, Webentwicklung und allem, das einem Computer etwas <strong>Interessantes</strong> zu tun bringt. Von Steganographie-Tools bis zu REST-APIs ist jedes Projekt eine Entschuldigung, eine neue Technologie zu erkunden.",
      contactsHeading: "Kontaktier<br><em>mich.</em>",
      contactsSub: "Direkte Kontakte und Social-Profile.",
      contactGithub: "GitHub",
      contactLinkedin: "LinkedIn",
      contactInstagram: "Instagram",
      contactKofi: "Ko-fi",
      footerCredit: "Elisa Genesio · egenesio.com",
      footerCopyright: "© 2026 · alle Rechte vorbehalten",
      appsTitle: 'Apps und Projekte',
      bio: 'Ein kleines App-Studio: ein Planer, ein Rätsel, ein Farbspiel und eine Palette, für den Browser und Android.',
      extEgenesio: 'egenesio.com',
      extKofi: 'Ko-fi',
      donate: 'Auf Ko-fi unterstützen ↗',
      donateShort: 'Unterstützen ↗',
      themeToLight: 'Hell',
      themeToDark: 'Dunkel',
      langLabel: 'Sprache',
      themeLabel: 'Design wechseln',
      linkWeb: 'Web-App',
      linkSource: 'Code',
      linkApk: 'APK herunterladen',
      linkSite: 'Website',
      linkSetup: 'Einrichtung',
      linkCase: 'Fallstudie',
      metaSlate: 'Zeitblock-Planer · Web und Android',
      metaSudoku: 'Logikrätsel · Web und Android',
      metaColor: 'Farbspiel · Web und Android',
      metaPalette: 'Palettengenerator · Web',
      metaWayl: 'Soziales Musik-Logbuch · Selbst gehostet',
      metaTegola: 'Gemütliches Pixel-Art-Spiel · Windows, Linux, macOS',
      linkItch: 'Auf itch.io spielen',
      metaHints: 'Kommandozeilen-Tool · Open Source',
      back: '← Alle Apps',
      privacyLink: 'Datenschutz',
      termsLink: 'Nutzungsbedingungen',
      privacyTitle: 'Datenschutzerklärung',
      termsTitle: 'Nutzungsbedingungen',
      features: 'Was sie macht',
      androidNote: 'Android: Beim ersten Mal musst du die Installation aus dieser Quelle eventuell erlauben.',
      checking: 'Letzte Version wird geprüft',
      releasePage: 'Release-Seite',
      githubLatest: 'Neueste Version auf GitHub'
    },
    fr: {
      navHome: "Accueil",
      navApps: "Apps",
      navAbout: "À propos",
      navContacts: "Contacts",
      heroGithub: "GitHub Profile",
      aboutTitle: "À propos",
      stackTitle: "Technologies",
      contactEmail: "Email",
      heroTag: "développeuse · italie · 2026",
      heroDesc: "Créatrice de petites choses.<br>Toujours curieuse, toujours caféinée.",
      aboutP1: "Développeuse avec une tendance à explorer les terriers des lapins. Je construis des choses pour <strong>apprendre</strong> — et j'apprends en cassant d'abord les choses.",
      aboutP2: "Passionnée par Python, le développement web et tout ce qui fait faire quelque chose d'<strong>intéressant</strong> à un ordinateur. Des outils de stéganographie aux API REST, chaque projet est une excuse pour explorer une nouvelle technologie.",
      contactsHeading: "Contactez<br><em>moi.</em>",
      contactsSub: "Contacts directs et réseaux sociaux.",
      contactGithub: "GitHub",
      contactLinkedin: "LinkedIn",
      contactInstagram: "Instagram",
      contactKofi: "Ko-fi",
      footerCredit: "Elisa Genesio · egenesio.com",
      footerCopyright: "© 2026 · tous droits réservés",
      appsTitle: 'Apps et projets',
      bio: 'Un petit studio d’applications : un planificateur, un casse-tête, un jeu de couleurs et une palette, pour le navigateur et Android.',
      extEgenesio: 'egenesio.com',
      extKofi: 'Ko-fi',
      donate: 'Soutenir sur Ko-fi ↗',
      donateShort: 'Soutenir ↗',
      themeToLight: 'Clair',
      themeToDark: 'Sombre',
      langLabel: 'Langue',
      themeLabel: 'Changer de thème',
      linkWeb: 'Appli web',
      linkSource: 'Code',
      linkApk: 'Télécharger l’APK',
      linkSite: 'Site',
      linkSetup: 'Installation',
      linkCase: 'Étude de cas',
      metaSlate: 'Planificateur par blocs horaires · Web et Android',
      metaSudoku: 'Grille logique · Web et Android',
      metaColor: 'Jeu de couleurs · Web et Android',
      metaPalette: 'Générateur de palettes · Web',
      metaWayl: 'Journal musical social · Auto-hébergé',
      metaTegola: 'Jeu pixel art cosy · Windows, Linux, macOS',
      linkItch: 'Jouer sur itch.io',
      metaHints: 'Outil en ligne de commande · Open source',
      back: '← Toutes les apps',
      privacyLink: 'Confidentialité',
      termsLink: 'Conditions',
      privacyTitle: 'Politique de confidentialité',
      termsTitle: 'Conditions d’utilisation',
      features: 'Ce qu’elle fait',
      androidNote: 'Android : vous devrez peut-être autoriser l’installation depuis cette source la première fois.',
      checking: 'Vérification de la dernière version',
      releasePage: 'page de la version',
      githubLatest: 'Dernière version sur GitHub'
    },
    es: {
      navHome: "Inicio",
      navApps: "Apps",
      navAbout: "Sobre mí",
      navContacts: "Contacto",
      heroGithub: "GitHub Profile",
      aboutTitle: "Sobre mí",
      stackTitle: "Tecnologías",
      contactEmail: "Email",
      heroTag: "desarrolladora · italia · 2026",
      heroDesc: "Constructora de cosas pequeñas.<br>Siempre curiosa, siempre cafeinada.",
      aboutP1: "Desarrolladora con tendencia a profundizar en madrigueras. Construyo cosas para <strong>aprender</strong> — y aprendo rompiendo cosas primero.",
      aboutP2: "Apasionada por Python, desarrollo web y cualquier cosa que haga que una computadora haga algo <strong>interesante</strong>. Desde herramientas de esteganografía hasta API REST, cada proyecto es una excusa para explorar una nueva tecnología.",
      contactsHeading: "Contacta<br><em>conmigo.</em>",
      contactsSub: "Contactos directos y perfiles sociales.",
      contactGithub: "GitHub",
      contactLinkedin: "LinkedIn",
      contactInstagram: "Instagram",
      contactKofi: "Ko-fi",
      footerCredit: "Elisa Genesio · egenesio.com",
      footerCopyright: "© 2026 · todos los derechos reservados",
      appsTitle: 'Apps y proyectos',
      bio: 'Un pequeño estudio de apps: un planificador, un rompecabezas, un juego de colores y una paleta, para el navegador y Android.',
      extEgenesio: 'egenesio.com',
      extKofi: 'Ko-fi',
      donate: 'Apoyar en Ko-fi ↗',
      donateShort: 'Apoyar ↗',
      themeToLight: 'Claro',
      themeToDark: 'Oscuro',
      langLabel: 'Idioma',
      themeLabel: 'Cambiar tema',
      linkWeb: 'App web',
      linkSource: 'Código',
      linkApk: 'Descargar APK',
      linkSite: 'Sitio',
      linkSetup: 'Configuración',
      linkCase: 'Caso de estudio',
      metaSlate: 'Planificador por bloques horarios · Web y Android',
      metaSudoku: 'Cuadrícula lógica · Web y Android',
      metaColor: 'Juego de colores · Web y Android',
      metaPalette: 'Generador de paletas · Web',
      metaWayl: 'Registro musical social · Autoalojado',
      metaTegola: 'Juego pixel art acogedor · Windows, Linux, macOS',
      linkItch: 'Jugar en itch.io',
      metaHints: 'Herramienta de línea de comandos · Código abierto',
      back: '← Todas las apps',
      privacyLink: 'Privacidad',
      termsLink: 'Términos',
      privacyTitle: 'Política de privacidad',
      termsTitle: 'Términos de servicio',
      features: 'Qué hace',
      androidNote: 'Android: puede que tengas que permitir la instalación desde esta fuente la primera vez.',
      checking: 'Comprobando la última versión',
      releasePage: 'página de la versión',
      githubLatest: 'Última versión en GitHub'
    },
    ja: {
      navHome: "ホーム",
      navApps: "アプリ",
      navAbout: "紹介",
      navContacts: "連絡先",
      heroGithub: "GitHub Profile",
      aboutTitle: "紹介",
      stackTitle: "技術",
      contactEmail: "メール",
      heroTag: "デベロッパー · イタリア · 2026",
      heroDesc: "小さなものを作る人。<br>常に的好奇心旺盛で、常にカフェイン摂取。",
      aboutP1: "ウサギの穴を深く掘り下げる傾向のあるデベロッパー。<strong>学ぶ</strong>ために物を構築します — と、まず物を壊すことで学びます。",
      aboutP2: "Python、Web開発、そしてコンピュータに<strong>興味深い</strong>ことをさせるあらゆることに情熱を持っています。ステガノグラフィツールからREST APIまで、各プロジェクトは新しいテクノロジーを探索する言い訳です。",
      contactsHeading: "連絡先<br><em>コンタクト。</em>",
      contactsSub: "ダイレクト連絡先とソーシャルプロフィール。",
      contactGithub: "GitHub",
      contactLinkedin: "LinkedIn",
      contactInstagram: "Instagram",
      contactKofi: "Ko-fi",
      footerCredit: "Elisa Genesio · egenesio.com",
      footerCopyright: "© 2026 · すべての著作権を保有",
      appsTitle: 'アプリとプロジェクト',
      bio: '小さなアプリのスタジオ：プランナー、パズル、色のゲーム、パレットを、ブラウザとAndroidで。',
      extEgenesio: 'egenesio.com',
      extKofi: 'Ko-fi',
      donate: 'Ko-fiで支援 ↗',
      donateShort: '支援 ↗',
      themeToLight: 'ライト',
      themeToDark: 'ダーク',
      langLabel: '言語',
      themeLabel: 'テーマを切り替え',
      linkWeb: 'Webアプリ',
      linkSource: 'コード',
      linkApk: 'APKをダウンロード',
      linkSite: 'サイト',
      linkSetup: 'セットアップ',
      linkCase: 'ケーススタディ',
      metaSlate: 'タイムブロック・プランナー · WebとAndroid',
      metaSudoku: 'ロジックグリッド · WebとAndroid',
      metaColor: 'カラーゲーム · WebとAndroid',
      metaPalette: 'パレット生成 · Web',
      metaWayl: 'ソーシャル音楽ログ · セルフホスト',
      metaTegola: 'まったりピクセルアートゲーム · Windows、Linux、macOS',
      linkItch: 'itch.ioで遊ぶ',
      metaHints: 'コマンドラインツール · オープンソース',
      back: '← すべてのアプリ',
      privacyLink: 'プライバシー',
      termsLink: '利用規約',
      privacyTitle: 'プライバシーポリシー',
      termsTitle: '利用規約',
      features: '主な機能',
      androidNote: 'Android：初回はこの配布元からのインストールを許可する必要があります。',
      checking: '最新リリースを確認中',
      releasePage: 'リリースページ',
      githubLatest: 'GitHubの最新リリース'
    }
  };

  const LETTER_NAMES = 12; // matches the stagger rules in css/site.css
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function safeGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function safeSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage blocked */ } }
  function sessionGet(key) { try { return sessionStorage.getItem(key); } catch (_) { return null; } }
  function sessionSet(key, value) { try { sessionStorage.setItem(key, value); } catch (_) { /* ignore */ } }
  function sessionDel(key) { try { sessionStorage.removeItem(key); } catch (_) { /* ignore */ } }
  function $(id) { return document.getElementById(id); }
  const LANGS = ['en', 'it', 'de', 'fr', 'es', 'ja'];
  function currentLang() { return LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'en'; }
  function allowedLangs() {
    const list = (document.body.dataset.langs || LANGS.join(',')).split(',').filter(l => LANGS.includes(l));
    return list.length ? list : ['en'];
  }
  function findApp(slug) { return (window.APPS || []).find(a => a.slug === slug); }

  // ---------- Language ----------
  function setLang(lang) {
    const t = STRINGS[lang] || STRINGS.en;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = t[el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const value = t[el.dataset.i18nHtml];
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', t[el.dataset.i18nAria]);
    });
    document.querySelectorAll('.lang-current').forEach(el => { el.textContent = lang.toUpperCase(); });
    document.querySelectorAll('.lang-menu [data-lang]').forEach(item => {
      item.setAttribute('aria-selected', String(item.dataset.lang === lang));
    });
    const themeBtn = $('theme');
    if (themeBtn) themeBtn.setAttribute('aria-label', t.themeLabel);
    paintTheme();
    paintHomeTaglines(lang);
    placeDock();
    applyCopy(lang);
    renderApp(lang);
    renderLegal(lang);
    safeSet('lang', lang);
  }

  // ---------- Theme (dark by default) ----------
  // Theme: light, dark, or system (follows the device). The stored value is the choice.
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  const NEXT_THEME = { light: 'dark', dark: 'system', system: 'light' };
  function currentPref() { return document.documentElement.dataset.pref || 'system'; }
  function resolveTheme(pref) { return pref === 'system' ? (systemDark.matches ? 'dark' : 'light') : pref; }
  function applyTheme(pref) {
    document.documentElement.dataset.pref = pref;
    document.documentElement.dataset.theme = resolveTheme(pref);
    safeSet('theme', pref);
    paintTheme();
  }
  systemDark.addEventListener('change', () => {
    if (currentPref() === 'system') document.documentElement.dataset.theme = resolveTheme('system');
  });

  function paintTheme() {
    const btn = $('theme');
    if (!btn) return;
    const t = STRINGS[currentLang()];
    btn.setAttribute('aria-label', t.themeLabel);
  }

  // Circle reveal from the click point. Falls back to an instant switch.
  function switchTheme(event) {
    const next = NEXT_THEME[currentPref()];
    if (!document.startViewTransition || reducedMotion.matches) {
      applyTheme(next);
      return;
    }
    const x = event.clientX;
    const y = event.clientY;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  }

  // ---------- Letters: each letter of a name can travel between the list and a page title ----------
  function splitLetters(el, text) {
    el.textContent = '';
    el.setAttribute('aria-label', text);
    [...text].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'l';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = ch;
      el.appendChild(s);
    });
  }

  // Only one name carries transition names at a time, so the names never clash.
  function nameLetters(el) {
    document.querySelectorAll('.l').forEach(s => { s.style.viewTransitionName = ''; });
    [...el.querySelectorAll('.l')].slice(0, LETTER_NAMES).forEach((s, i) => {
      s.style.viewTransitionName = 'vt-l' + i;
    });
  }

  // ---------- Home list ----------
  const prefetched = new Set();
  function prefetchPage(path) {
    if (prefetched.has(path)) return;
    prefetched.add(path);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = path;
    document.head.appendChild(link);
  }

  function buildHomeList() {
    const list = $('app-list');
    if (!list) return;
    (window.APPS || []).forEach((app, i) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'app-row';
      a.href = app.path;
      a.dataset.slug = app.slug;
      a.setAttribute('aria-label', app.name);

      const num = document.createElement('span');
      num.className = 'num';
      num.textContent = String(i + 1).padStart(2, '0');

      const mid = document.createElement('span');
      mid.className = 'row-mid';
      const title = document.createElement('span');
      title.className = 'row-title';
      splitLetters(title, app.name);
      const tag = document.createElement('span');
      tag.className = 'row-tag';
      tag.dataset.tagFor = app.slug;
      mid.append(title, tag);

      const arrow = document.createElement('span');
      arrow.className = 'row-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';

      a.append(num, mid, arrow);
      a.addEventListener('click', () => nameLetters(title));
      // Start loading the app page as soon as the reader points at it.
      const warm = () => prefetchPage(app.path);
      a.addEventListener('pointerenter', warm);
      a.addEventListener('touchstart', warm, { passive: true });
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function paintHomeTaglines(lang) {
    document.querySelectorAll('[data-tag-for]').forEach(el => {
      const app = findApp(el.dataset.tagFor);
      if (app) el.textContent = app.tagline[lang];
    });
  }

  // Coming back from an app page: its letters travel back to that row.
  function consumeBackArrival() {
    const slug = sessionGet('vt-back');
    if (!slug) return;
    sessionDel('vt-back');
    const title = document.querySelector('.app-row[data-slug="' + slug + '"] .row-title');
    if (title) nameLetters(title);
  }

  // ---------- App pages ----------
  function formatSize(bytes) {
    return bytes ? (bytes / (1024 * 1024)).toFixed(1) + ' MB' : '';
  }

  function renderApp(lang) {
    const app = findApp(document.body.dataset.app);
    if (!app || !$('app-name')) return;
    const title = $('app-name');
    document.title = 'eg | apps | ' + app.name.toLowerCase();
    splitLetters(title, app.name);
    nameLetters(title);
    $('app-tagline').textContent = app.tagline[lang];
    $('dl-web').href = app.web;
    const source = $('dl-source');
    if (source) source.href = 'https://github.com/' + (app.source || app.repo);

    const section = $('features-section');
    const list = $('features');
    if (section && list) {
      const items = app.features ? app.features[lang] : null;
      section.hidden = !items;
      list.innerHTML = '';
      (items || []).forEach(f => {
        const li = document.createElement('li');
        const h = document.createElement('h3');
        const p = document.createElement('p');
        h.textContent = f.t;
        p.textContent = f.d;
        li.append(h, p);
        list.appendChild(li);
      });
    }
    paintAppDownload(app, lang);
  }

  // Finds the newest .apk on the latest GitHub release. Cached for 10 minutes.
  let apkState = null;
  async function resolveApk(app) {
    const cacheKey = 'apk:' + app.repo;
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (cached && Date.now() - cached.at < 10 * 60 * 1000) return cached.data;
    } catch (_) { /* storage unavailable */ }

    const res = await fetch('https://api.github.com/repos/' + app.repo + '/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const rel = await res.json();
    const apks = (rel.assets || []).filter(a => /\.apk$/i.test(a.name));
    // Prefer a versioned file (e.g. app-1.2.apk) over a generic one.
    apks.sort((a, b) => Number(/\d+\.\d+/.test(b.name)) - Number(/\d+\.\d+/.test(a.name)));
    const data = {
      version: rel.tag_name,
      url: apks[0] ? apks[0].browser_download_url : null,
      size: apks[0] ? apks[0].size : 0
    };
    try { sessionStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), data })); } catch (_) { /* ignore */ }
    return data;
  }

  function paintAppDownload(app, lang) {
    const btn = $('dl-apk');
    const meta = $('dl-meta');
    if (!btn || !meta) return;
    const t = STRINGS[lang];
    btn.href = 'https://github.com/' + app.repo + '/releases/latest';
    btn.removeAttribute('download');
    if (!apkState || apkState.status === 'loading') {
      meta.textContent = t.checking;
    } else if (apkState.status === 'failed') {
      meta.textContent = t.githubLatest;
    } else {
      const d = apkState.data;
      if (d.url) {
        btn.href = d.url;
        btn.setAttribute('download', '');
        meta.textContent = d.version + ' · ' + formatSize(d.size);
      } else {
        meta.textContent = d.version + ' · ' + t.releasePage;
      }
    }
  }

  function loadAppApk() {
    const app = findApp(document.body.dataset.app);
    if (!app || app.apk === false || !$('dl-apk')) return;
    apkState = { status: 'loading' };
    paintAppDownload(app, currentLang());
    resolveApk(app).then(data => {
      apkState = { status: 'ready', data };
      paintAppDownload(app, currentLang());
    }).catch(() => {
      apkState = { status: 'failed' };
      paintAppDownload(app, currentLang());
    });
  }

  // ---------- Legal pages (privacy and terms) ----------
  function el(tag, cls) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    return node;
  }

  // Turns **bold** and [label](url) into nodes. Text is never parsed as HTML.
  function inline(text) {
    return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).filter(Boolean).map(part => {
      if (part.startsWith('**')) {
        const strong = el('strong');
        strong.textContent = part.slice(2, -2);
        return strong;
      }
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link && /^(\/|https:\/\/)/.test(link[2])) {
        const a = el('a');
        a.textContent = link[1];
        a.href = link[2];
        if (link[2].startsWith('https://')) { a.target = '_blank'; a.rel = 'noopener'; }
        return a;
      }
      return document.createTextNode(part);
    });
  }

  function para(text) {
    const p = el('p');
    p.append(...inline(text));
    return p;
  }

  function renderLegal(lang) {
    const kind = document.body.dataset.legal;
    const app = findApp(document.body.dataset.app);
    const docs = window.LEGAL_DOC && window.LEGAL_DOC[kind];
    const doc = docs && (docs[lang] || docs.it);
    if (!kind || !app || !doc || !$('legal-body')) return;
    const t = STRINGS[lang] || STRINGS.en;
    const heading = kind === 'privacy' ? t.privacyTitle : t.termsTitle;
    document.title = 'eg | apps | ' + app.name.toLowerCase() + ' | ' + kind;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = doc.description;
    $('legal-title').textContent = heading;
    $('legal-updated').textContent = doc.updated;

    const body = $('legal-body');
    body.innerHTML = '';
    doc.intro.forEach(text => body.appendChild(para(text)));
    doc.sections.forEach(section => {
      const block = el('section', 'legal-section');
      const h = el('h2');
      h.textContent = section.title;
      block.appendChild(h);
      section.blocks.forEach(item => {
        if (Array.isArray(item)) {
          const list = el('ul');
          item.forEach(entry => {
            const li = el('li');
            li.append(...inline(entry));
            list.appendChild(li);
          });
          block.appendChild(list);
        } else {
          block.appendChild(para(item));
        }
      });
      body.appendChild(block);
    });
  }

  // ---------- Long copy for pages that keep their text in lang/<code>.json (the case study) ----------
  const copyCache = {};
  function applyCopy(lang) {
    if (!document.body.dataset.copy) return;
    const loaded = copyCache[lang]
      ? Promise.resolve(copyCache[lang])
      : fetch('/lang/' + lang + '.json').then(r => (r.ok ? r.json() : null)).then(j => (copyCache[lang] = j));
    loaded.then(copy => {
      if (!copy || document.documentElement.lang !== lang) return;
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const value = copy[el.dataset.i18nHtml];
        if (value !== undefined) el.innerHTML = value;
      });
    }).catch(() => { /* keep the English text */ });
  }

  // ---------- Dock: the green pill sits behind the current page; it glides between pages ----------
  function placeDock() {
    const dock = document.querySelector('.dock');
    if (!dock) return;
    const pill = dock.querySelector('.dock__pill');
    const current = dock.querySelector('.dock__item[aria-current="page"]');
    if (!pill || !current) return;
    const left = current.offsetLeft + 'px', width = current.offsetWidth + 'px';
    // Coming from another page: the pill was at the clicked link's place, so glide from there.
    let from = null;
    const raw = sessionStorage.getItem('dockFrom');
    sessionStorage.removeItem('dockFrom');
    try {
      const f = raw && JSON.parse(raw);
      if (f && f.to === location.pathname && f.left) from = f;
    } catch (e) { /* ignore a stale or broken value */ }
    pill.style.left = left;
    pill.style.width = width;
    dock.classList.add('dock--ready');
    if (from) {
      pill.animate(
        [{ left: from.left, width: from.width }, { left: left, width: width }],
        { duration: 500, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    }
  }

  function rememberDock(e) {
    const pill = document.querySelector('.dock__pill');
    if (!pill) return;
    sessionStorage.setItem('dockFrom', JSON.stringify({
      to: e.currentTarget.getAttribute('href'), left: pill.style.left, width: pill.style.width
    }));
  }

  // ---------- Start ----------
  // The language dropdown: one toggle with a globe, one menu of codes (no flags).
  function buildLangMenus(allowed) {
    document.querySelectorAll('.lang-wrap').forEach(wrap => {
      const toggle = wrap.querySelector('.lang-toggle');
      const menu = wrap.querySelector('.lang-menu');
      if (!toggle || !menu) return;
      menu.innerHTML = '';
      allowed.forEach(code => {
        const li = document.createElement('li');
        li.dataset.lang = code;
        li.setAttribute('role', 'option');
        li.tabIndex = 0;
        li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); li.click(); } });
        li.textContent = code.toUpperCase();
        li.addEventListener('click', () => {
          setLang(code);
          menu.classList.remove('show');
          toggle.setAttribute('aria-expanded', 'false');
        });
        menu.appendChild(li);
      });
      toggle.addEventListener('click', e => {
        e.stopPropagation();
        const open = menu.classList.toggle('show');
        toggle.setAttribute('aria-expanded', String(open));
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.lang-menu.show').forEach(m => m.classList.remove('show'));
    });
    // Escape closes an open language menu and returns focus to its toggle.
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.lang-wrap').forEach(wrap => {
        const toggle = wrap.querySelector('.lang-toggle');
        const menu = wrap.querySelector('.lang-menu');
        if (!toggle || !menu || !menu.classList.contains('show')) return;
        menu.classList.remove('show');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      });
    });
  }

  // Other browsers: fetch the pages in the background so a click finds them ready.
  const SITE_PAGES = ["/", "/apps", "/about", "/contacts", "/apps/wayl/case", "/apps/sudoku", "/apps/sudoku/privacy", "/apps/sudoku/terms", "/apps/color", "/apps/color/privacy", "/apps/color/terms", "/apps/palette", "/apps/palette/privacy", "/apps/palette/terms", "/apps/slate", "/apps/slate/privacy", "/apps/slate/terms", "/apps/hints", "/apps/hints/privacy", "/apps/hints/terms", "/apps/wayl", "/apps/wayl/privacy", "/apps/wayl/terms"];
  function prefetchSite() {
    SITE_PAGES.forEach(path => {
      if (path !== location.pathname) prefetchPage(path);
    });
  }

  function init() {
    const storedTheme = safeGet('theme');
    applyTheme(['light', 'dark', 'system'].includes(storedTheme) ? storedTheme : 'system');
    buildHomeList();

    const allowed = allowedLangs();
    const storedLang = safeGet('lang');
    const browser = (navigator.language || '').split('-')[0];
    const pick = [storedLang, document.body.dataset.defaultLang, browser].find(l => allowed.includes(l));
    buildLangMenus(allowed);
    setLang(pick || allowed[0]);
    window.addEventListener('resize', placeDock);
    document.querySelectorAll('.dock__item').forEach(a => a.addEventListener('click', rememberDock));
    document.addEventListener('prerenderingchange', placeDock);  // a prerendered page is shown later
    prefetchSite();
    if (document.fonts) document.fonts.ready.then(placeDock);

    $('theme').addEventListener('click', switchTheme);

    if (document.body.dataset.page === 'home') {
      consumeBackArrival();
    } else {
      const back = $('back-link');
      if (back) back.addEventListener('click', () => sessionSet('vt-back', document.body.dataset.app));
      loadAppApk();
    }
  }

  init();
})();
