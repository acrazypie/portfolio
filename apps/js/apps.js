// Single source of truth for every app on the site.
// Copy is in each language: en, it, de, fr, es, ja.
// To add an app: add an entry here, add its folder with an index.html, and add a row on the home page.
window.APPS = [
  {
    "slug": "slate",
    "name": "Slate",
    "path": "/apps/slate",
    "repo": "acrazypie/slate-mobile",
    "web": "https://slate.egenesio.com",
    "tagline": {
      "en": "A weekly time-block planner for students and young workers.",
      "it": "Un pianificatore settimanale a blocchi orari per studenti e giovani lavoratori.",
      "de": "Ein Wochenplaner mit Zeitblöcken für Studierende und junge Berufstätige.",
      "fr": "Un planificateur hebdomadaire par blocs horaires pour les étudiants et les jeunes actifs.",
      "es": "Un planificador semanal por bloques horarios para estudiantes y jóvenes trabajadores.",
      "ja": "学生や若い社会人のための、週単位のタイムブロック・プランナー。"
    },
    "features": {
      "en": [
        {
          "t": "Time blocks",
          "d": "Lay out your week in blocks and see where the time goes."
        },
        {
          "t": "Plan ahead",
          "d": "Move blocks around until the week fits."
        },
        {
          "t": "Web and Android",
          "d": "Use it in the browser or install the Android app."
        }
      ],
      "it": [
        {
          "t": "Blocchi orari",
          "d": "Organizza la settimana in blocchi e vedi dove va il tempo."
        },
        {
          "t": "Pianifica in anticipo",
          "d": "Sposta i blocchi finché la settimana torna."
        },
        {
          "t": "Web e Android",
          "d": "Usalo nel browser o installa l’app Android."
        }
      ],
      "de": [
        {
          "t": "Zeitblöcke",
          "d": "Plane deine Woche in Blöcken und sieh, wohin die Zeit geht."
        },
        {
          "t": "Vorausplanen",
          "d": "Verschiebe Blöcke, bis die Woche passt."
        },
        {
          "t": "Web und Android",
          "d": "Nutze sie im Browser oder installiere die Android-App."
        }
      ],
      "fr": [
        {
          "t": "Blocs horaires",
          "d": "Organise ta semaine en blocs et vois où passe le temps."
        },
        {
          "t": "Planifier à l’avance",
          "d": "Déplace les blocs jusqu’à ce que la semaine tienne."
        },
        {
          "t": "Web et Android",
          "d": "Utilise-la dans le navigateur ou installe l’app Android."
        }
      ],
      "es": [
        {
          "t": "Bloques horarios",
          "d": "Organiza tu semana en bloques y mira dónde va el tiempo."
        },
        {
          "t": "Planifica con antelación",
          "d": "Mueve los bloques hasta que la semana encaje."
        },
        {
          "t": "Web y Android",
          "d": "Úsala en el navegador o instala la app de Android."
        }
      ],
      "ja": [
        {
          "t": "タイムブロック",
          "d": "時間をブロックで区切って、どこに時間を使っているか確認。"
        },
        {
          "t": "先を計画",
          "d": "ブロックを動かして、一週間が収まるまで調整。"
        },
        {
          "t": "WebとAndroid",
          "d": "ブラウザで使うか、Androidアプリをインストール。"
        }
      ]
    }
  },
  {
    "slug": "sudoku",
    "name": "Sudoku",
    "path": "/apps/sudoku",
    "repo": "acrazypie/sudoku-mobile",
    "web": "https://sudoku.egenesio.com",
    "tagline": {
      "en": "Sudoku with a clean board and smooth moves.",
      "it": "Sudoku con una griglia pulita e mosse fluide.",
      "de": "Sudoku mit einem klaren Spielfeld und flüssigen Zügen.",
      "fr": "Sudoku avec une grille épurée et des gestes fluides.",
      "es": "Sudoku con un tablero limpio y movimientos fluidos.",
      "ja": "見やすい盤面とスムーズな操作の数独。"
    },
    "features": {
      "en": [
        {
          "t": "Clean grid",
          "d": "A focused board with nothing in the way of the numbers."
        },
        {
          "t": "Smooth play",
          "d": "Quick input and clear feedback on every move."
        },
        {
          "t": "Web and Android",
          "d": "Play in the browser or install the Android app."
        }
      ],
      "it": [
        {
          "t": "Griglia pulita",
          "d": "Una tavola essenziale, senza nulla che distragga dai numeri."
        },
        {
          "t": "Gioco fluido",
          "d": "Inserimento rapido e riscontro chiaro a ogni mossa."
        },
        {
          "t": "Web e Android",
          "d": "Gioca nel browser o installa l’app Android."
        }
      ],
      "de": [
        {
          "t": "Klares Raster",
          "d": "Ein übersichtliches Spielfeld, ohne dass etwas von den Zahlen ablenkt."
        },
        {
          "t": "Flüssiges Spielen",
          "d": "Schnelle Eingabe und klares Feedback bei jedem Zug."
        },
        {
          "t": "Web und Android",
          "d": "Spiel im Browser oder installiere die Android-App."
        }
      ],
      "fr": [
        {
          "t": "Grille épurée",
          "d": "Un plateau sobre, sans rien qui détourne des chiffres."
        },
        {
          "t": "Jeu fluide",
          "d": "Saisie rapide et retour clair à chaque coup."
        },
        {
          "t": "Web et Android",
          "d": "Joue dans le navigateur ou installe l’app Android."
        }
      ],
      "es": [
        {
          "t": "Cuadrícula limpia",
          "d": "Un tablero despejado, sin nada que distraiga de los números."
        },
        {
          "t": "Juego fluido",
          "d": "Entrada rápida y respuesta clara en cada jugada."
        },
        {
          "t": "Web y Android",
          "d": "Juega en el navegador o instala la app de Android."
        }
      ],
      "ja": [
        {
          "t": "見やすい盤面",
          "d": "数字の邪魔になるものがない、すっきりした盤面。"
        },
        {
          "t": "なめらかな操作",
          "d": "入力は素早く、どの手にも分かりやすい反応。"
        },
        {
          "t": "WebとAndroid",
          "d": "ブラウザで遊ぶか、Androidアプリをインストール。"
        }
      ]
    }
  },
  {
    "slug": "color",
    "name": "Color",
    "path": "/apps/color",
    "repo": "acrazypie/color-game-mobile",
    "web": "https://colorgame.egenesio.com",
    "tagline": {
      "en": "A quick color game that trains your eye one shade at a time.",
      "it": "Un gioco di colori veloce che allena l’occhio, una sfumatura alla volta.",
      "de": "Ein schnelles, einfaches Farbspiel, das dein Auge Schattierung für Schattierung trainiert.",
      "fr": "Un jeu de couleurs rapide et simple qui entraîne ton œil, nuance après nuance.",
      "es": "Un juego de colores rápido y sencillo que entrena tu vista, tono a tono.",
      "ja": "目が色の違いに慣れていく、手軽なカラーゲーム。"
    },
    "features": {
      "en": [
        {
          "t": "Quick rounds",
          "d": "Short games you can finish in a minute or two."
        },
        {
          "t": "Train your eye",
          "d": "Spot small differences between shades that look almost identical."
        },
        {
          "t": "Web and Android",
          "d": "Play in the browser or install the Android app."
        }
      ],
      "it": [
        {
          "t": "Partite rapide",
          "d": "Brevi partite da finire in uno o due minuti."
        },
        {
          "t": "Allena l’occhio",
          "d": "Riconosci piccole differenze tra sfumature quasi identiche."
        },
        {
          "t": "Web e Android",
          "d": "Gioca nel browser o installa l’app Android."
        }
      ],
      "de": [
        {
          "t": "Kurze Runden",
          "d": "Kurze Spiele, die du in ein bis zwei Minuten beenden kannst."
        },
        {
          "t": "Auge trainieren",
          "d": "Erkenne kleine Unterschiede zwischen fast gleichen Farbtönen."
        },
        {
          "t": "Web und Android",
          "d": "Spiel im Browser oder installiere die Android-App."
        }
      ],
      "fr": [
        {
          "t": "Parties rapides",
          "d": "De courtes parties à finir en une ou deux minutes."
        },
        {
          "t": "Entraîne ton œil",
          "d": "Repère de petites différences entre des nuances presque identiques."
        },
        {
          "t": "Web et Android",
          "d": "Joue dans le navigateur ou installe l’app Android."
        }
      ],
      "es": [
        {
          "t": "Partidas rápidas",
          "d": "Partidas cortas que puedes terminar en uno o dos minutos."
        },
        {
          "t": "Entrena la vista",
          "d": "Detecta pequeñas diferencias entre tonos casi idénticos."
        },
        {
          "t": "Web y Android",
          "d": "Juega en el navegador o instala la app de Android."
        }
      ],
      "ja": [
        {
          "t": "手軽なラウンド",
          "d": "1〜2分で終わる短いゲーム。"
        },
        {
          "t": "目を鍛える",
          "d": "ほとんど同じ色合いの小さな違いを見つけます。"
        },
        {
          "t": "WebとAndroid",
          "d": "ブラウザで遊ぶか、Androidアプリをインストール。"
        }
      ]
    }
  },
  {
    "slug": "palette",
    "name": "Palette",
    "path": "/apps/palette",
    "repo": "acrazypie/palette-mobile",
    "source": "acrazypie/colorPaletteGenerator",
    "web": "https://palette.egenesio.com",
    "tagline": {
      "en": "Harmonious palette generator with instant hex export.",
      "it": "Generatore di palette armoniche con esportazione immediata in esadecimale.",
      "de": "Ein schneller, privater Farbpaletten-Generator.",
      "fr": "Un générateur de palettes de couleurs rapide et privé.",
      "es": "Un generador de paletas de colores rápido y privado.",
      "ja": "速くて、プライバシーに配慮したカラーパレット生成ツール。"
    },
    "features": {
      "en": [
        {
          "t": "Harmonious palettes",
          "d": "Generate balanced palettes in one tap, or shake the phone for a new one."
        },
        {
          "t": "From any photo",
          "d": "Pick colours from a picture. The photo is analysed on your device and never uploaded."
        },
        {
          "t": "Export anywhere",
          "d": "Copy hex codes, or export as CSS, JSON or PNG, and share them with any app."
        }
      ],
      "it": [
        {
          "t": "Palette armoniche",
          "d": "Genera palette bilanciate con un tocco, o scuoti il telefono per una nuova."
        },
        {
          "t": "Da una foto qualsiasi",
          "d": "Scegli i colori da un’immagine. La foto viene analizzata sul dispositivo e non viene mai caricata."
        },
        {
          "t": "Esporta ovunque",
          "d": "Copia i codici esadecimali o esportali in CSS, JSON o PNG, e condividili con qualsiasi app."
        }
      ],
      "de": [
        {
          "t": "Harmonische Paletten",
          "d": "Erzeuge ausgewogene Paletten mit einem Tippen, oder schüttle das Telefon für eine neue."
        },
        {
          "t": "Aus jedem Foto",
          "d": "Wähle Farben aus einem Bild. Das Foto wird auf dem Gerät analysiert und nie hochgeladen."
        },
        {
          "t": "Überall exportieren",
          "d": "Kopiere Hex-Codes oder exportiere als CSS, JSON oder PNG und teile sie mit jeder App."
        }
      ],
      "fr": [
        {
          "t": "Palettes harmonieuses",
          "d": "Crée des palettes équilibrées d’une pression, ou secoue le téléphone pour en obtenir une nouvelle."
        },
        {
          "t": "À partir d’une photo",
          "d": "Choisis des couleurs dans une image. La photo est analysée sur ton appareil et jamais envoyée."
        },
        {
          "t": "Exporter partout",
          "d": "Copie les codes hexadécimaux ou exporte-les en CSS, JSON ou PNG, et partage-les avec n’importe quelle appli."
        }
      ],
      "es": [
        {
          "t": "Paletas armónicas",
          "d": "Genera paletas equilibradas con un toque, o agita el teléfono para obtener una nueva."
        },
        {
          "t": "Desde cualquier foto",
          "d": "Elige colores de una imagen. La foto se analiza en tu dispositivo y nunca se sube."
        },
        {
          "t": "Exporta donde quieras",
          "d": "Copia los códigos hex o expórtalos como CSS, JSON o PNG, y compártelos con cualquier app."
        }
      ],
      "ja": [
        {
          "t": "調和のとれたパレット",
          "d": "ワンタップでバランスの良いパレットを生成。スマホを振れば新しいパレットに。"
        },
        {
          "t": "どんな写真からも",
          "d": "画像から色を選べます。写真は端末内で解析され、アップロードされることはありません。"
        },
        {
          "t": "どこへでも書き出し",
          "d": "16進数コードをコピーしたり、CSS・JSON・PNGで書き出して、好きなアプリと共有できます。"
        }
      ]
    }
  },
  {
    "slug": "wayl",
    "name": "WAYL",
    "path": "/apps/wayl",
    "source": "acrazypie/wayl",
    "web": "https://getwayl.com",
    "apk": false,
    "features": {
      "en": [
        {
          "t": "Log what you play",
          "d": "Search any song, log what you listen to, save songs and build playlists."
        },
        {
          "t": "Your own server",
          "d": "Runs on a machine you control, with Docker. Your listening stays with you."
        },
        {
          "t": "Your music server",
          "d": "Connect Plex or Navidrome to see what you play and to stream your own music."
        },
        {
          "t": "Open source",
          "d": "Free software under the GNU GPL v3, with song data from MusicBrainz and ListenBrainz."
        }
      ],
      "it": [
        {
          "t": "Registra cosa ascolti",
          "d": "Cerca un brano, registra gli ascolti, salva i brani e crea playlist."
        },
        {
          "t": "Sul tuo server",
          "d": "Gira su una macchina che controlli, con Docker. Gli ascolti restano tuoi."
        },
        {
          "t": "Il tuo server musicale",
          "d": "Collega Plex o Navidrome per vedere cosa ascolti e per riprodurre la tua musica."
        },
        {
          "t": "Open source",
          "d": "Software libero sotto GNU GPL v3, con dati dei brani da MusicBrainz e ListenBrainz."
        }
      ],
      "de": [
        {
          "t": "Protokolliere, was du hörst",
          "d": "Suche nach jedem Song, protokolliere deine Hördaten, speichere Songs und erstelle Playlists."
        },
        {
          "t": "Dein eigener Server",
          "d": "Läuft auf einem Rechner, den du kontrollierst, mit Docker. Deine Hördaten bleiben bei dir."
        },
        {
          "t": "Dein Musikserver",
          "d": "Verbinde Plex oder Navidrome, um zu sehen, was du hörst, und deine eigene Musik zu streamen."
        },
        {
          "t": "Open Source",
          "d": "Freie Software unter der GNU GPL v3, mit Titeldaten von MusicBrainz und ListenBrainz."
        }
      ],
      "fr": [
        {
          "t": "Note ce que tu écoutes",
          "d": "Cherche n’importe quel morceau, note tes écoutes, enregistre des titres et crée des playlists."
        },
        {
          "t": "Ton propre serveur",
          "d": "Tourne sur une machine que tu contrôles, avec Docker. Tes écoutes restent chez toi."
        },
        {
          "t": "Ton serveur musical",
          "d": "Connecte Plex ou Navidrome pour voir ce que tu écoutes et diffuser ta propre musique."
        },
        {
          "t": "Open source",
          "d": "Logiciel libre sous GNU GPL v3, avec les données des morceaux de MusicBrainz et ListenBrainz."
        }
      ],
      "es": [
        {
          "t": "Registra lo que escuchas",
          "d": "Busca cualquier canción, registra lo que escuchas, guarda canciones y crea listas."
        },
        {
          "t": "Tu propio servidor",
          "d": "Funciona en una máquina que controlas, con Docker. Tus escuchas se quedan contigo."
        },
        {
          "t": "Tu servidor de música",
          "d": "Conecta Plex o Navidrome para ver lo que escuchas y reproducir tu propia música."
        },
        {
          "t": "Código abierto",
          "d": "Software libre bajo GNU GPL v3, con datos de canciones de MusicBrainz y ListenBrainz."
        }
      ],
      "ja": [
        {
          "t": "聴いた曲を記録",
          "d": "好きな曲を検索して、聴いた記録を残し、曲を保存してプレイリストを作成。"
        },
        {
          "t": "自分のサーバー",
          "d": "Dockerで、自分で管理するマシンに。聴取データは手元に残ります。"
        },
        {
          "t": "自分の音楽サーバー",
          "d": "PlexやNavidromeを接続して、聴いた曲の記録や自分の音楽のストリーミング。"
        },
        {
          "t": "オープンソース",
          "d": "GNU GPL v3の自由なソフトウェア。曲のデータはMusicBrainzとListenBrainzから。"
        }
      ]
    },
    "tagline": {
      "en": "A small social music log that you run on your own server.",
      "it": "Un piccolo registro musicale sociale che gestisci sul tuo server.",
      "de": "Ein kleines soziales Musik-Logbuch, das du auf deinem eigenen Server betreibst.",
      "fr": "Un petit journal musical social que tu fais tourner sur ton propre serveur.",
      "es": "Un pequeño registro musical social que ejecutas en tu propio servidor.",
      "ja": "自分のサーバーで動かす、小さなソーシャル音楽ログ。"
    }
  },
  {
    "slug": "hints",
    "name": "hints",
    "path": "/apps/hints",
    "source": "acrazypie/hints",
    "web": "https://github.com/acrazypie/hints/blob/main/docs/setup.md",
    "apk": false,
    "features": {
      "en": [
        {
          "t": "Your own library",
          "d": "Scan the tags of your music files. Nothing is uploaded."
        },
        {
          "t": "Similar artists",
          "d": "Get suggestions from Last.fm based on your favourite artists."
        },
        {
          "t": "Playlists and export",
          "d": "Save playlists and export them as M3U, CSV or JSON."
        },
        {
          "t": "Scriptable",
          "d": "Every list command can print JSON, so other tools can use the results."
        }
      ],
      "it": [
        {
          "t": "La tua libreria",
          "d": "Legge i tag dei tuoi file musicali. Non carica nulla."
        },
        {
          "t": "Artisti simili",
          "d": "Suggerimenti da Last.fm, basati sui tuoi artisti preferiti."
        },
        {
          "t": "Playlist ed esportazione",
          "d": "Salva le playlist ed esportale in M3U, CSV o JSON."
        },
        {
          "t": "Utilizzabile da script",
          "d": "Ogni comando di elenco può stampare JSON, utile per altri strumenti."
        }
      ],
      "de": [
        {
          "t": "Deine eigene Bibliothek",
          "d": "Lies die Tags deiner Musikdateien. Es wird nichts hochgeladen."
        },
        {
          "t": "Ähnliche Künstler",
          "d": "Vorschläge von Last.fm, basierend auf deinen Lieblingskünstlern."
        },
        {
          "t": "Playlists und Export",
          "d": "Speichere Playlists und exportiere sie als M3U, CSV oder JSON."
        },
        {
          "t": "Für Skripte nutzbar",
          "d": "Jeder Listenbefehl kann JSON ausgeben, damit andere Tools die Ergebnisse nutzen können."
        }
      ],
      "fr": [
        {
          "t": "Ta propre bibliothèque",
          "d": "Lit les tags de tes fichiers musicaux. Rien n’est envoyé."
        },
        {
          "t": "Artistes similaires",
          "d": "Des suggestions de Last.fm basées sur tes artistes préférés."
        },
        {
          "t": "Playlists et export",
          "d": "Enregistre des playlists et exporte-les en M3U, CSV ou JSON."
        },
        {
          "t": "Utilisable par script",
          "d": "Chaque commande de liste peut afficher du JSON, pour d’autres outils."
        }
      ],
      "es": [
        {
          "t": "Tu propia biblioteca",
          "d": "Lee las etiquetas de tus archivos de música. No se sube nada."
        },
        {
          "t": "Artistas similares",
          "d": "Sugerencias de Last.fm basadas en tus artistas favoritos."
        },
        {
          "t": "Listas y exportación",
          "d": "Guarda listas y exportalas como M3U, CSV o JSON."
        },
        {
          "t": "Apto para scripts",
          "d": "Cada comando de lista puede imprimir JSON, para otras herramientas."
        }
      ],
      "ja": [
        {
          "t": "自分のライブラリ",
          "d": "音楽ファイルのタグを読み取ります。何もアップロードされません。"
        },
        {
          "t": "似たアーティスト",
          "d": "お気に入りのアーティストをもとに、Last.fmから候補を提案。"
        },
        {
          "t": "プレイリストと書き出し",
          "d": "プレイリストを保存し、M3U、CSV、JSONで書き出し。"
        },
        {
          "t": "スクリプトで利用可能",
          "d": "リスト系のコマンドはJSONで出力でき、他のツールで使えます。"
        }
      ]
    },
    "tagline": {
      "en": "Music recommendations from the files you own, in the terminal.",
      "it": "Raccomandazioni musicali dai file che possiedi, dal terminale.",
      "de": "Musikempfehlungen aus deinen eigenen Dateien, im Terminal.",
      "fr": "Des recommandations musicales à partir de tes fichiers, depuis le terminal.",
      "es": "Recomendaciones musicales a partir de tus archivos, desde la terminal.",
      "ja": "自分の音楽ファイルから、ターミナルでおすすめを。"
    }
  },
  {
    "slug": "tegola",
    "name": "Tegola",
    "path": "/apps/tegola",
    "source": "acrazypie/tegola",
    "web": "https://egenesio.itch.io/tegola",
    "apk": false,
    "tagline": {
      "en": "A quiet night of fixing roofs and bonking robots.",
      "it": "Una notte tranquilla a riparare tetti e colpire robot.",
      "de": "Eine ruhige Nacht mit reparierten Dächern und verhauenen Robotern.",
      "fr": "Une nuit calme à réparer des toits et à cogner des robots.",
      "es": "Una noche tranquila arreglando tejados y dando golpes a robots.",
      "ja": "屋根を直して、ロボットを叩く、静かな夜。"
    },
    "features": {
      "en": [
        {
          "t": "Bonk",
          "d": "Click a robot to swing the hammer. Scuttlers pop in one hit, Pryers take two, Bruisers four."
        },
        {
          "t": "Sweep",
          "d": "Robots and crates burst into scraps. Run the cursor over them to pick them up."
        },
        {
          "t": "Fix",
          "d": "Hold on a broken roof for a second and three scraps patch it. No health, no timer, no game over."
        }
      ],
      "it": [
        {
          "t": "Colpisci",
          "d": "Clicca su un robot per colpire con il martello. Gli Scuttler cadono con un colpo, i Pryer con due, i Bruiser con quattro."
        },
        {
          "t": "Spazza",
          "d": "Robot e casse esplodono in frammenti. Passaci sopra con il cursore per raccoglierli."
        },
        {
          "t": "Ripara",
          "d": "Tieni premuto su un tetto rotto per un secondo e tre frammenti lo riparano. Niente vita, niente timer, niente game over."
        }
      ],
      "de": [
        {
          "t": "Hauen",
          "d": "Klick auf einen Roboter, um mit dem Hammer zuzuschlagen. Scuttler fallen mit einem Treffer, Pryer mit zwei, Bruiser mit vier."
        },
        {
          "t": "Fegen",
          "d": "Roboter und Kisten zerfallen in Scherben. Fahr mit dem Cursor darüber, um sie aufzusammeln."
        },
        {
          "t": "Reparieren",
          "d": "Halte ein kaputtes Dach eine Sekunde lang gedrückt, und drei Scherben flicken es. Keine Lebensenergie, kein Timer, kein Game Over."
        }
      ],
      "fr": [
        {
          "t": "Frapper",
          "d": "Clique sur un robot pour donner un coup de marteau. Les Scuttlers tombent en un coup, les Pryers en deux, les Bruisers en quatre."
        },
        {
          "t": "Balayer",
          "d": "Robots et caisses se brisent en morceaux. Passe le curseur dessus pour les ramasser."
        },
        {
          "t": "Réparer",
          "d": "Maintiens un toit cassé une seconde et trois morceaux le réparent. Pas de vie, pas de minuteur, pas de game over."
        }
      ],
      "es": [
        {
          "t": "Golpear",
          "d": "Haz clic en un robot para usar el martillo. Los Scuttler caen de un golpe, los Pryer de dos y los Bruiser de cuatro."
        },
        {
          "t": "Barrer",
          "d": "Los robots y las cajas estallan en restos. Pasa el cursor por encima para recogerlos."
        },
        {
          "t": "Reparar",
          "d": "Mantén pulsado un tejado roto un segundo y tres restos lo arreglan. Sin vida, sin tiempo, sin game over."
        }
      ],
      "ja": [
        {
          "t": "叩く",
          "d": "ロボットをクリックしてハンマーを振ります。スカトラーは一撃、プライヤーは二回、ブルーザーは四回です。"
        },
        {
          "t": "掃く",
          "d": "ロボットや箱は破片になって飛び散ります。カーソルを重ねて拾いましょう。"
        },
        {
          "t": "直す",
          "d": "壊れた屋根を一秒ほど押し続けると、破片3つで修理されます。体力も制限時間もゲームオーバーもありません。"
        }
      ]
    }
  }
];
