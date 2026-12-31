const MILLENNIUM_IS_CLIENT_MODULE = true;
const pluginName = "daily-random-theme";

(window.PLUGIN_LIST ||= {})[pluginName] ||= {};
window.MILLENNIUM_SIDEBAR_NAVIGATION_PANELS ||= {};

const STEAM_LOCALE_MAP = {
  english: "en", en: "en",
  italian: "it", it: "it",
  spanish: "es", es: "es",
  latam: "latam", "es-419": "latam",
  french: "fr", fr: "fr",
  german: "de", de: "de",
  portuguese: "pt", pt: "pt",
  brazilian: "pt-BR", "pt-br": "pt-BR",
  russian: "ru", ru: "ru",
  japanese: "ja", ja: "ja",
  koreana: "ko", korean: "ko", ko: "ko",
  schinese: "zh-CN", "zh-cn": "zh-CN", "zh-hans": "zh-CN",
  tchinese: "zh-TW", "zh-tw": "zh-TW", "zh-hant": "zh-TW",
  polish: "pl", pl: "pl",
  turkish: "tr", tr: "tr",
  ukrainian: "uk", uk: "uk",
  dutch: "nl", nl: "nl",
  swedish: "sv", sv: "sv",
  danish: "da", da: "da",
  finnish: "fi", fi: "fi",
  norwegian: "no", no: "no", nb: "no", nn: "no",
  hungarian: "hu", hu: "hu",
  czech: "cs", cs: "cs",
  romanian: "ro", ro: "ro",
  greek: "el", el: "el",
  bulgarian: "bg", bg: "bg",
  thai: "th", th: "th",
  vietnamese: "vi", vi: "vi",
  indonesian: "id", id: "id",
};

const TRANSLATIONS = {
  en: {
    loading: "Loading settings...",
    loadErr: "Error loading status: {err}",
    currentStatus: "Current status",
    statusDesc: "Theme set for next launch: {theme}{datePart}",
    lastChangePart: " (last change: {date})",
    rollNowLabel: "Pick a new theme now",
    rollNowDesc: "Immediately picks a new random theme from enabled ones (applied on next Steam restart).",
    rollNowBtn: "Pick now",
    rollingBtn: "Picking...",
    rolledMsg: "Theme picked for next Steam restart: {theme}",
    rollErrMsg: "Could not pick a theme ({err}).",
    everyStartLabel: "Change on every Steam launch",
    everyStartDesc: "When off, changes once per day on first launch. When on, picks a new theme on every launch.",
    savedEveryStart: "Mode saved: changes on every Steam launch.",
    savedDaily: "Mode saved: changes once per day.",
    themesTitle: "Themes in rotation ({active}/{total})",
    themesDesc: "Enable or exclude themes from automatic selection.",
  },
  it: {
    loading: "Caricamento impostazioni...",
    loadErr: "Errore lettura stato: {err}",
    currentStatus: "Stato attuale",
    statusDesc: "Tema impostato per il prossimo avvio: {theme}{datePart}",
    lastChangePart: " (ultimo cambio: {date})",
    rollNowLabel: "Estrai un nuovo tema adesso",
    rollNowDesc: "Sceglie subito un nuovo tema casuale tra quelli attivi (si applichera al prossimo riavvio di Steam).",
    rollNowBtn: "Estrai ora",
    rollingBtn: "Estrazione...",
    rolledMsg: "Tema estratto per il prossimo riavvio di Steam: {theme}",
    rollErrMsg: "Nessun tema estratto ({err}).",
    everyStartLabel: "Cambia ad ogni avvio di Steam",
    everyStartDesc: "Se disattivato, cambia una sola volta al giorno al primo avvio. Se attivato, estrae un tema nuovo ad ogni avvio.",
    savedEveryStart: "Modalita salvata: cambia ad ogni avvio di Steam.",
    savedDaily: "Modalita salvata: cambia una volta al giorno.",
    themesTitle: "Temi inclusi nella rotazione ({active}/{total})",
    themesDesc: "Attiva o disattiva i temi che possono essere estratti automaticamente.",
  },
  es: {
    loading: "Cargando ajustes...",
    loadErr: "Error al cargar el estado: {err}",
    currentStatus: "Estado actual",
    statusDesc: "Tema configurado para el próximo inicio: {theme}{datePart}",
    lastChangePart: " (último cambio: {date})",
    rollNowLabel: "Elegir un nuevo tema ahora",
    rollNowDesc: "Elige de inmediato un tema aleatorio entre los activos (se aplicará al reiniciar Steam).",
    rollNowBtn: "Elegir ahora",
    rollingBtn: "Eligiendo...",
    rolledMsg: "Tema elegido para el próximo reinicio de Steam: {theme}",
    rollErrMsg: "No se pudo elegir un tema ({err}).",
    everyStartLabel: "Cambiar en cada inicio de Steam",
    everyStartDesc: "Si está desactivado, cambia una vez al día. Si está activado, elige un tema nuevo cada vez.",
    savedEveryStart: "Modo guardado: cambia en cada inicio de Steam.",
    savedDaily: "Modo guardado: cambia una vez al día.",
    themesTitle: "Temas en rotación ({active}/{total})",
    themesDesc: "Activa o excluye temas de la selección automática.",
  },
  latam: {
    loading: "Cargando configuración...",
    loadErr: "Error al cargar el estado: {err}",
    currentStatus: "Estado actual",
    statusDesc: "Tema para el próximo inicio: {theme}{datePart}",
    lastChangePart: " (último cambio: {date})",
    rollNowLabel: "Elegir un tema nuevo ahora",
    rollNowDesc: "Elige al instante un tema al azar entre los activos (se aplicará al reiniciar Steam).",
    rollNowBtn: "Elegir ahora",
    rollingBtn: "Eligiendo...",
    rolledMsg: "Tema elegido para el próximo reinicio de Steam: {theme}",
    rollErrMsg: "No se pudo elegir un tema ({err}).",
    everyStartLabel: "Cambiar cada vez que inicia Steam",
    everyStartDesc: "Si está desactivado, cambia una vez al día. Si está activado, elige un tema nuevo en cada inicio.",
    savedEveryStart: "Modo guardado: cambia en cada inicio de Steam.",
    savedDaily: "Modo guardado: cambia una vez al día.",
    themesTitle: "Temas en rotación ({active}/{total})",
    themesDesc: "Activa o excluye temas de la selección automática.",
  },
  fr: {
    loading: "Chargement des paramètres...",
    loadErr: "Erreur de chargement : {err}",
    currentStatus: "État actuel",
    statusDesc: "Thème prévu au prochain démarrage : {theme}{datePart}",
    lastChangePart: " (dernier changement : {date})",
    rollNowLabel: "Choisir un nouveau thème maintenant",
    rollNowDesc: "Sélectionne immédiatement un thème aléatoire parmi ceux activés (appliqué au prochain redémarrage de Steam).",
    rollNowBtn: "Choisir",
    rollingBtn: "Sélection...",
    rolledMsg: "Thème sélectionné pour le prochain redémarrage : {theme}",
    rollErrMsg: "Impossible de choisir un thème ({err}).",
    everyStartLabel: "Changer à chaque démarrage de Steam",
    everyStartDesc: "Désactivé : change une fois par jour. Activé : choisit un nouveau thème à chaque lancement.",
    savedEveryStart: "Mode enregistré : change à chaque démarrage de Steam.",
    savedDaily: "Mode enregistré : change une fois par jour.",
    themesTitle: "Thèmes dans la rotation ({active}/{total})",
    themesDesc: "Activez ou excluez les thèmes de la sélection automatique.",
  },
  de: {
    loading: "Einstellungen werden geladen...",
    loadErr: "Fehler beim Laden: {err}",
    currentStatus: "Aktueller Status",
    statusDesc: "Design für den nächsten Start: {theme}{datePart}",
    lastChangePart: " (letzte Änderung: {date})",
    rollNowLabel: "Jetzt neues Design wählen",
    rollNowDesc: "Wählt sofort ein zufälliges Design aus den aktiven Designs (wird beim nächsten Steam-Neustart aktiv).",
    rollNowBtn: "Jetzt wählen",
    rollingBtn: "Wird gewählt...",
    rolledMsg: "Design für den nächsten Steam-Neustart gewählt: {theme}",
    rollErrMsg: "Design konnte nicht gewählt werden ({err}).",
    everyStartLabel: "Bei jedem Steam-Start wechseln",
    everyStartDesc: "Aus: einmal täglich beim ersten Start. Ein: bei jedem Steam-Start ein neues Design.",
    savedEveryStart: "Modus gespeichert: wechselt bei jedem Steam-Start.",
    savedDaily: "Modus gespeichert: wechselt einmal täglich.",
    themesTitle: "Designs in der Rotation ({active}/{total})",
    themesDesc: "Designs für die automatische Auswahl aktivieren oder ausschließen.",
  },
  pt: {
    loading: "A carregar definições...",
    loadErr: "Erro ao carregar estado: {err}",
    currentStatus: "Estado atual",
    statusDesc: "Tema definido para o próximo arranque: {theme}{datePart}",
    lastChangePart: " (última alteração: {date})",
    rollNowLabel: "Escolher novo tema agora",
    rollNowDesc: "Escolhe de imediato um tema aleatório entre os ativos (aplicado no próximo reinício do Steam).",
    rollNowBtn: "Escolher agora",
    rollingBtn: "A escolher...",
    rolledMsg: "Tema escolhido para o próximo reinício do Steam: {theme}",
    rollErrMsg: "Não foi possível escolher um tema ({err}).",
    everyStartLabel: "Mudar a cada arranque do Steam",
    everyStartDesc: "Desativado: muda uma vez por dia. Ativado: escolhe um tema novo em cada arranque.",
    savedEveryStart: "Modo guardado: muda a cada arranque do Steam.",
    savedDaily: "Modo guardado: muda uma vez por dia.",
    themesTitle: "Temas na rotação ({active}/{total})",
    themesDesc: "Ativa ou exclui temas da seleção automática.",
  },
  "pt-BR": {
    loading: "Carregando configurações...",
    loadErr: "Erro ao carregar status: {err}",
    currentStatus: "Status atual",
    statusDesc: "Tema definido para a próxima inicialização: {theme}{datePart}",
    lastChangePart: " (última troca: {date})",
    rollNowLabel: "Sortear um novo tema agora",
    rollNowDesc: "Escolhe na hora um tema aleatório entre os ativos (aplicado ao reiniciar o Steam).",
    rollNowBtn: "Sortear agora",
    rollingBtn: "Sorteando...",
    rolledMsg: "Tema sorteado para o próximo reinício do Steam: {theme}",
    rollErrMsg: "Não foi possível sortear um tema ({err}).",
    everyStartLabel: "Trocar a cada inicialização do Steam",
    everyStartDesc: "Desativado: troca uma vez por dia. Ativado: sorteia um novo tema a cada inicialização.",
    savedEveryStart: "Modo salvo: troca a cada inicialização do Steam.",
    savedDaily: "Modo salvo: troca uma vez por dia.",
    themesTitle: "Temas na rotação ({active}/{total})",
    themesDesc: "Ative ou exclua temas da seleção automática.",
  },
  ru: {
    loading: "Загрузка настроек...",
    loadErr: "Ошибка загрузки: {err}",
    currentStatus: "Текущий статус",
    statusDesc: "Тема для следующего запуска: {theme}{datePart}",
    lastChangePart: " (последняя смена: {date})",
    rollNowLabel: "Выбрать новую тему сейчас",
    rollNowDesc: "Сразу выбирает случайную тему из включённых (применится при следующем перезапуске Steam).",
    rollNowBtn: "Выбрать",
    rollingBtn: "Выбор...",
    rolledMsg: "Выбрана тема для следующего запуска Steam: {theme}",
    rollErrMsg: "Не удалось выбрать тему ({err}).",
    everyStartLabel: "Менять при каждом запуске Steam",
    everyStartDesc: "Выкл.: раз в день при первом запуске. Вкл.: новая тема при каждом запуске.",
    savedEveryStart: "Режим сохранён: смена при каждом запуске Steam.",
    savedDaily: "Режим сохранён: смена раз в день.",
    themesTitle: "Темы в ротации ({active}/{total})",
    themesDesc: "Включите или исключите темы из автоматического выбора.",
  },
  ja: {
    loading: "設定を読み込み中...",
    loadErr: "読み込みエラー: {err}",
    currentStatus: "現在の状態",
    statusDesc: "次回起動時のテーマ: {theme}{datePart}",
    lastChangePart: " (最終変更: {date})",
    rollNowLabel: "今すぐ新しいテーマを選ぶ",
    rollNowDesc: "有効なテーマからランダムに1つ選びます（次回のSteam再起動時に適用）。",
    rollNowBtn: "今すぐ選ぶ",
    rollingBtn: "選択中...",
    rolledMsg: "次回起動用のテーマを選択しました: {theme}",
    rollErrMsg: "テーマを選択できませんでした ({err})。",
    everyStartLabel: "Steam起動ごとに変更する",
    everyStartDesc: "オフ: 1日1回初回起動時に変更。オン: Steamを起動するたびに変更。",
    savedEveryStart: "設定を保存しました: 起動ごとに変更。",
    savedDaily: "設定を保存しました: 1日1回変更。",
    themesTitle: "ローテーション対象テーマ ({active}/{total})",
    themesDesc: "自動選択に含めるテーマを切り替えます。",
  },
  ko: {
    loading: "설정 불러오는 중...",
    loadErr: "상태 불러오기 오류: {err}",
    currentStatus: "현재 상태",
    statusDesc: "다음 실행 시 적용될 테마: {theme}{datePart}",
    lastChangePart: " (마지막 변경: {date})",
    rollNowLabel: "지금 새 테마 뽑기",
    rollNowDesc: "활성화된 테마 중 무작위로 하나를 선택합니다 (다음 Steam 재시작 시 적용).",
    rollNowBtn: "지금 뽑기",
    rollingBtn: "선택 중...",
    rolledMsg: "다음 Steam 재시작을 위해 선택된 테마: {theme}",
    rollErrMsg: "테마를 선택할 수 없습니다 ({err}).",
    everyStartLabel: "Steam 실행마다 테마 변경",
    everyStartDesc: "끄기: 하루에 한 번 첫 실행 시 변경. 켜기: 실행할 때마다 새 테마 선택.",
    savedEveryStart: "모드 저장됨: Steam 실행마다 변경.",
    savedDaily: "모드 저장됨: 하루에 한 번 변경.",
    themesTitle: "로테이션에 포함된 테마 ({active}/{total})",
    themesDesc: "자동 선택에서 테마를 활성화하거나 제외합니다.",
  },
  "zh-CN": {
    loading: "正在加载设置...",
    loadErr: "加载状态出错: {err}",
    currentStatus: "当前状态",
    statusDesc: "下次启动将使用的主题: {theme}{datePart}",
    lastChangePart: " (上次更换: {date})",
    rollNowLabel: "立即随机选择新主题",
    rollNowDesc: "立即从已启用的主题中随机选择一个（将在下次重启 Steam 时生效）。",
    rollNowBtn: "立即选择",
    rollingBtn: "正在选择...",
    rolledMsg: "已为下次重启 Steam 选择主题: {theme}",
    rollErrMsg: "无法选择主题 ({err})。",
    everyStartLabel: "每次启动 Steam 时更换",
    everyStartDesc: "关闭：每天首次启动时更换一次。开启：每次启动 Steam 都会更换。",
    savedEveryStart: "已保存：每次启动 Steam 时更换。",
    savedDaily: "已保存：每天更换一次。",
    themesTitle: "参与轮换的主题 ({active}/{total})",
    themesDesc: "启用或排除自动随机选择的主题。",
  },
  "zh-TW": {
    loading: "正在載入設定...",
    loadErr: "載入狀態錯誤: {err}",
    currentStatus: "目前狀態",
    statusDesc: "下次啟動將套用的主題: {theme}{datePart}",
    lastChangePart: " (上次更換: {date})",
    rollNowLabel: "立即隨機選擇新主題",
    rollNowDesc: "立即從已啟用的主題中隨機挑選一個（將於下次重啟 Steam 時套用）。",
    rollNowBtn: "立即挑選",
    rollingBtn: "挑選中...",
    rolledMsg: "已為下次重啟 Steam 挑選主題: {theme}",
    rollErrMsg: "無法挑選主題 ({err})。",
    everyStartLabel: "每次啟動 Steam 時更換",
    everyStartDesc: "關閉：每天首次啟動更換一次。開啟：每次啟動 Steam 都會更換。",
    savedEveryStart: "已儲存：每次啟動 Steam 時更換。",
    savedDaily: "已儲存：每天更換一次。",
    themesTitle: "輪替中的主題 ({active}/{total})",
    themesDesc: "啟用或排除自動隨機挑選的主題。",
  },
  pl: {
    loading: "Ładowanie ustawień...",
    loadErr: "Błąd wczytywania: {err}",
    currentStatus: "Aktualny stan",
    statusDesc: "Motyw ustawiony na następne uruchomienie: {theme}{datePart}",
    lastChangePart: " (ostatnia zmiana: {date})",
    rollNowLabel: "Wylosuj nowy motyw teraz",
    rollNowDesc: "Natychmiast losuje motyw spośród aktywnych (zostanie użyty po restarcie Steam).",
    rollNowBtn: "Losuj teraz",
    rollingBtn: "Losowanie...",
    rolledMsg: "Wylosowano motyw na następny restart Steam: {theme}",
    rollErrMsg: "Nie udało się wylosować motywu ({err}).",
    everyStartLabel: "Zmieniaj przy każdym uruchomieniu Steam",
    everyStartDesc: "Wyłączone: raz dziennie. Włączone: nowy motyw przy każdym starcie Steam.",
    savedEveryStart: "Zapisano: zmiana przy każdym uruchomieniu Steam.",
    savedDaily: "Zapisano: zmiana raz dziennie.",
    themesTitle: "Motywy w rotacji ({active}/{total})",
    themesDesc: "Włącz lub wyklucz motywy z automatycznego losowania.",
  },
  tr: {
    loading: "Ayarlar yükleniyor...",
    loadErr: "Durum yükleme hatası: {err}",
    currentStatus: "Mevcut durum",
    statusDesc: "Sonraki başlatma için seçili tema: {theme}{datePart}",
    lastChangePart: " (son değişiklik: {date})",
    rollNowLabel: "Şimdi yeni tema seç",
    rollNowDesc: "Etkin temalar arasından hemen rastgele bir tema seçer (sonraki Steam yeniden başlatmasında uygulanır).",
    rollNowBtn: "Şimdi seç",
    rollingBtn: "Seçiliyor...",
    rolledMsg: "Sonraki Steam yeniden başlatması için seçilen tema: {theme}",
    rollErrMsg: "Tema seçilemedi ({err}).",
    everyStartLabel: "Her Steam başlatışında değiştir",
    everyStartDesc: "Kapalıysa günde bir kez değiştirir. Açıksa her başlatmada yeni tema seçer.",
    savedEveryStart: "Mod kaydedildi: her Steam başlatışında değişir.",
    savedDaily: "Mod kaydedildi: günde bir kez değişir.",
    themesTitle: "Döngüdeki temalar ({active}/{total})",
    themesDesc: "Otomatik seçime dahil edilecek temaları açın veya kapatın.",
  },
  uk: {
    loading: "Завантаження налаштувань...",
    loadErr: "Помилка завантаження: {err}",
    currentStatus: "Поточний стан",
    statusDesc: "Тема для наступного запуску: {theme}{datePart}",
    lastChangePart: " (остання зміна: {date})",
    rollNowLabel: "Обрати нову тему зараз",
    rollNowDesc: "Одразу обирає випадкову тему з увімкнених (застосується після перезапуску Steam).",
    rollNowBtn: "Обрати",
    rollingBtn: "Вибір...",
    rolledMsg: "Тему обрано для наступного перезапуску Steam: {theme}",
    rollErrMsg: "Не вдалося обрати тему ({err}).",
    everyStartLabel: "Змінювати під час кожного запуску Steam",
    everyStartDesc: "Вимк.: раз на день. Увімк.: нова тема при кожному запуску Steam.",
    savedEveryStart: "Режим збережено: зміна при кожному запуску.",
    savedDaily: "Режим збережено: зміна раз на день.",
    themesTitle: "Теми в ротації ({active}/{total})",
    themesDesc: "Увімкніть або виключіть теми з автоматичного вибору.",
  },
  nl: {
    loading: "Instellingen laden...",
    loadErr: "Fout bij laden: {err}",
    currentStatus: "Huidige status",
    statusDesc: "Thema voor volgende start: {theme}{datePart}",
    lastChangePart: " (laatste wijziging: {date})",
    rollNowLabel: "Kies nu een nieuw thema",
    rollNowDesc: "Kiest direct een willekeurig thema uit actieve thema's (actief bij volgende Steam-herstart).",
    rollNowBtn: "Nu kiezen",
    rollingBtn: "Kiezen...",
    rolledMsg: "Thema gekozen voor volgende Steam-herstart: {theme}",
    rollErrMsg: "Kon geen thema kiezen ({err}).",
    everyStartLabel: "Wijzigen bij elke Steam-start",
    everyStartDesc: "Uit: één keer per dag. Aan: bij elke start van Steam een nieuw thema.",
    savedEveryStart: "Modus opgeslagen: wijzigt bij elke Steam-start.",
    savedDaily: "Modus opgeslagen: wijzigt één keer per dag.",
    themesTitle: "Thema's in rotatie ({active}/{total})",
    themesDesc: "Schakel thema's in of uit voor automatische selectie.",
  },
  sv: {
    loading: "Laddar inställningar...",
    loadErr: "Fel vid laddning: {err}",
    currentStatus: "Aktuell status",
    statusDesc: "Tema för nästa start: {theme}{datePart}",
    lastChangePart: " (senast ändrad: {date})",
    rollNowLabel: "Välj ett nytt tema nu",
    rollNowDesc: "Väljer genast ett slumpmässigt aktivt tema (tillämpas vid nästa omstart av Steam).",
    rollNowBtn: "Välj nu",
    rollingBtn: "Väljer...",
    rolledMsg: "Tema valt för nästa omstart av Steam: {theme}",
    rollErrMsg: "Kunde inte välja tema ({err}).",
    everyStartLabel: "Byt vid varje start av Steam",
    everyStartDesc: "Av: byter en gång per dag. På: väljer ett nytt tema varje gång Steam startar.",
    savedEveryStart: "Läge sparat: byter vid varje Steam-start.",
    savedDaily: "Läge sparat: byter en gång per dag.",
    themesTitle: "Teman i rotation ({active}/{total})",
    themesDesc: "Aktivera eller exkludera teman från automatiskt val.",
  },
  da: {
    loading: "Indlæser indstillinger...",
    loadErr: "Fejl ved indlæsning: {err}",
    currentStatus: "Aktuel status",
    statusDesc: "Tema sat til næste start: {theme}{datePart}",
    lastChangePart: " (sidst ændret: {date})",
    rollNowLabel: "Vælg et nyt tema nu",
    rollNowDesc: "Vælger straks et tilfældigt aktivt tema (anvendes ved næste genstart af Steam).",
    rollNowBtn: "Vælg nu",
    rollingBtn: "Vælger...",
    rolledMsg: "Tema valgt til næste genstart af Steam: {theme}",
    rollErrMsg: "Kunne ikke vælge tema ({err}).",
    everyStartLabel: "Skift ved hver start af Steam",
    everyStartDesc: "Fra: skifter én gang om dagen. Til: vælger et nyt tema hver gang Steam starter.",
    savedEveryStart: "Tilstand gemt: skifter ved hver Steam-start.",
    savedDaily: "Tilstand gemt: skifter én gang om dagen.",
    themesTitle: "Temaer i rotation ({active}/{total})",
    themesDesc: "Aktivér eller udeluk temaer fra automatisk valg.",
  },
  fi: {
    loading: "Ladataan asetuksia...",
    loadErr: "Virhe ladattaessa: {err}",
    currentStatus: "Nykyinen tila",
    statusDesc: "Seuraavassa käynnistyksessä käytettävä teema: {theme}{datePart}",
    lastChangePart: " (viimeksi vaihdettu: {date})",
    rollNowLabel: "Valitse uusi teema nyt",
    rollNowDesc: "Valitsee heti satunnaisen aktiivisen teeman (otetaan käyttöön seuraavassa Steam-käynnistyksessä).",
    rollNowBtn: "Valitse nyt",
    rollingBtn: "Valitaan...",
    rolledMsg: "Teema valittu seuraavaan Steam-käynnistykseen: {theme}",
    rollErrMsg: "Teemaa ei voitu valita ({err}).",
    everyStartLabel: "Vaihda jokaisella Steam-käynnistyksellä",
    everyStartDesc: "Pois: vaihtaa kerran päivässä. Päällä: uusi teema jokaisella käynnistyksellä.",
    savedEveryStart: "Tila tallennettu: vaihtaa joka käynnistyksellä.",
    savedDaily: "Tila tallennettu: vaihtaa kerran päivässä.",
    themesTitle: "Kierrossa olevat teemat ({active}/{total})",
    themesDesc: "Ota teemoja käyttöön tai sulje niitä pois automaattisesta valinnasta.",
  },
  no: {
    loading: "Laster innstillinger...",
    loadErr: "Feil ved lasting: {err}",
    currentStatus: "Nåværende status",
    statusDesc: "Tema valgt for neste oppstart: {theme}{datePart}",
    lastChangePart: " (sist endret: {date})",
    rollNowLabel: "Velg et nytt tema nå",
    rollNowDesc: "Velger umiddelbart et tilfeldig aktivt tema (brukes ved neste omstart av Steam).",
    rollNowBtn: "Velg nå",
    rollingBtn: "Velger...",
    rolledMsg: "Tema valgt for neste omstart av Steam: {theme}",
    rollErrMsg: "Kunne ikke velge tema ({err}).",
    everyStartLabel: "Bytt ved hver oppstart av Steam",
    everyStartDesc: "Av: bytter én gang om dagen. På: velger nytt tema hver gang Steam starter.",
    savedEveryStart: "Modus lagret: bytter ved hver oppstart.",
    savedDaily: "Modus lagret: bytter én gang om dagen.",
    themesTitle: "Temaer i rotasjon ({active}/{total})",
    themesDesc: "Aktiver eller ekskluder temaer fra automatisk valg.",
  },
  hu: {
    loading: "Beállítások betöltése...",
    loadErr: "Betöltési hiba: {err}",
    currentStatus: "Jelenlegi állapot",
    statusDesc: "Következő indítás témája: {theme}{datePart}",
    lastChangePart: " (utolsó váltás: {date})",
    rollNowLabel: "Új téma választása most",
    rollNowDesc: "Azonnal választ egy véletlenszerű témát az aktívak közül (a Steam következő újraindításakor lép életbe).",
    rollNowBtn: "Választás most",
    rollingBtn: "Választás...",
    rolledMsg: "Kiválasztott téma a következő indításhoz: {theme}",
    rollErrMsg: "Nem sikerült témát választani ({err}).",
    everyStartLabel: "Váltás minden Steam-indításkor",
    everyStartDesc: "Kikapcsolva: naponta egyszer vált. Bekapcsolva: minden indításkor új témát választ.",
    savedEveryStart: "Mód mentve: váltás minden indításkor.",
    savedDaily: "Mód mentve: váltás naponta egyszer.",
    themesTitle: "Témák a körforgásban ({active}/{total})",
    themesDesc: "Engedélyezd vagy zárd ki a témákat az automatikus választásból.",
  },
  cs: {
    loading: "Načítání nastavení...",
    loadErr: "Chyba načítání: {err}",
    currentStatus: "Aktuální stav",
    statusDesc: "Motiv pro příští spuštění: {theme}{datePart}",
    lastChangePart: " (poslední změna: {date})",
    rollNowLabel: "Vybrat nový motiv hned",
    rollNowDesc: "Okamžitě vybere náhodný motiv z aktivních (použije se při příštím restartu Steamu).",
    rollNowBtn: "Vybrat teď",
    rollingBtn: "Vybírání...",
    rolledMsg: "Vybraný motiv pro příští restart Steamu: {theme}",
    rollErrMsg: "Nepodařilo se vybrat motiv ({err}).",
    everyStartLabel: "Měnit při každém spuštění Steamu",
    everyStartDesc: "Vypnuto: mění jednou denně. Zapnuto: vybere nový motiv při každém spuštění.",
    savedEveryStart: "Režim uložen: mění při každém spuštění.",
    savedDaily: "Režim uložen: mění jednou denně.",
    themesTitle: "Motivy v rotaci ({active}/{total})",
    themesDesc: "Povolte nebo vylučte motivy z automatického výběru.",
  },
  ro: {
    loading: "Se încarcă setările...",
    loadErr: "Eroare la încărcare: {err}",
    currentStatus: "Stare curentă",
    statusDesc: "Temă setată pentru următoarea pornire: {theme}{datePart}",
    lastChangePart: " (ultima schimbare: {date})",
    rollNowLabel: "Alege o temă nouă acum",
    rollNowDesc: "Alege imediat o temă aleatorie dintre cele active (se aplică la următoarea repornire Steam).",
    rollNowBtn: "Alege acum",
    rollingBtn: "Se alege...",
    rolledMsg: "Temă aleasă pentru următoarea repornire Steam: {theme}",
    rollErrMsg: "Nu s-a putut alege o temă ({err}).",
    everyStartLabel: "Schimbă la fiecare pornire Steam",
    everyStartDesc: "Oprit: schimbă o dată pe zi. Pornit: alege o temă nouă la fiecare pornire.",
    savedEveryStart: "Mod salvat: schimbă la fiecare pornire Steam.",
    savedDaily: "Mod salvat: schimbă o dată pe zi.",
    themesTitle: "Teme în rotație ({active}/{total})",
    themesDesc: "Activează sau exclude teme din selecția automată.",
  },
  el: {
    loading: "Φόρτωση ρυθμίσεων...",
    loadErr: "Σφάλμα φόρτωσης: {err}",
    currentStatus: "Τρέχουσα κατάσταση",
    statusDesc: "Θέμα για την επόμενη εκκίνηση: {theme}{datePart}",
    lastChangePart: " (τελευταία αλλαγή: {date})",
    rollNowLabel: "Επιλογή νέου θέματος τώρα",
    rollNowDesc: "Επιλέγει αμέσως ένα τυχαίο ενεργό θέμα (εφαρμόζεται στην επόμενη επανεκκίνηση του Steam).",
    rollNowBtn: "Επιλογή τώρα",
    rollingBtn: "Επιλογή...",
    rolledMsg: "Επιλέχθηκε θέμα για την επόμενη επανεκκίνηση: {theme}",
    rollErrMsg: "Αδυναμία επιλογής θέματος ({err}).",
    everyStartLabel: "Αλλαγή σε κάθε εκκίνηση του Steam",
    everyStartDesc: "Ανενεργό: αλλάζει μία φορά την ημέρα. Ενεργό: νέο θέμα σε κάθε εκκίνηση.",
    savedEveryStart: "Αποθηκεύτηκε: αλλαγή σε κάθε εκκίνηση.",
    savedDaily: "Αποθηκεύτηκε: αλλαγή μία φορά την ημέρα.",
    themesTitle: "Θέματα στην εναλλαγή ({active}/{total})",
    themesDesc: "Ενεργοποιήστε ή εξαιρέστε θέματα από την αυτόματη επιλογή.",
  },
  bg: {
    loading: "Зареждане на настройките...",
    loadErr: "Грешка при зареждане: {err}",
    currentStatus: "Текущо състояние",
    statusDesc: "Тема за следващото стартиране: {theme}{datePart}",
    lastChangePart: " (последна промяна: {date})",
    rollNowLabel: "Избери нова тема сега",
    rollNowDesc: "Веднага избира случайна тема от активните (прилага се при следващо рестартиране на Steam).",
    rollNowBtn: "Избери сега",
    rollingBtn: "Избиране...",
    rolledMsg: "Избрана тема за следващия рестарт на Steam: {theme}",
    rollErrMsg: "Неуспешен избор на тема ({err}).",
    everyStartLabel: "Сменяй при всяко стартиране на Steam",
    everyStartDesc: "Изкл.: веднъж на ден. Вкл.: нова тема при всяко стартиране.",
    savedEveryStart: "Режимът е запазен: смяна при всяко стартиране.",
    savedDaily: "Режимът е запазен: смяна веднъж на ден.",
    themesTitle: "Теми в ротацията ({active}/{total})",
    themesDesc: "Включете или изключете теми от автоматичния избор.",
  },
  th: {
    loading: "กำลังโหลดการตั้งค่า...",
    loadErr: "เกิดข้อผิดพลาดในการโหลด: {err}",
    currentStatus: "สถานะปัจจุบัน",
    statusDesc: "ธีมสำหรับเปิดครั้งถัดไป: {theme}{datePart}",
    lastChangePart: " (เปลี่ยนล่าสุด: {date})",
    rollNowLabel: "สุ่มธีมใหม่ตอนนี้",
    rollNowDesc: "สุ่มเลือกธีมใหม่จากธีมที่เปิดใช้งานทันที (จะมีผลเมื่อรีสตาร์ท Steam ครั้งถัดไป)",
    rollNowBtn: "สุ่มเลย",
    rollingBtn: "กำลังสุ่ม...",
    rolledMsg: "สุ่มธีมสำหรับรีสตาร์ท Steam ครั้งถัดไปแล้ว: {theme}",
    rollErrMsg: "ไม่สามารถสุ่มธีมได้ ({err})",
    everyStartLabel: "เปลี่ยนทุกครั้งที่เปิด Steam",
    everyStartDesc: "ปิด: เปลี่ยนวันละครั้งเมื่อเปิดครั้งแรก เปิด: สุ่มธีมใหม่ทุกครั้งที่เปิด Steam",
    savedEveryStart: "บันทึกแล้ว: เปลี่ยนทุกครั้งที่เปิด Steam",
    savedDaily: "บันทึกแล้ว: เปลี่ยนวันละครั้ง",
    themesTitle: "ธีมที่ร่วมสุ่ม ({active}/{total})",
    themesDesc: "เปิดหรือปิดธีมจากการสุ่มอัตโนมัติ",
  },
  vi: {
    loading: "Đang tải cài đặt...",
    loadErr: "Lỗi tải trạng thái: {err}",
    currentStatus: "Trạng thái hiện tại",
    statusDesc: "Giao diện cho lần mở tiếp theo: {theme}{datePart}",
    lastChangePart: " (lần đổi cuối: {date})",
    rollNowLabel: "Chọn giao diện mới ngay",
    rollNowDesc: "Chọn ngay một giao diện ngẫu nhiên từ danh sách bật (áp dụng khi khởi động lại Steam).",
    rollNowBtn: "Chọn ngay",
    rollingBtn: "Đang chọn...",
    rolledMsg: "Đã chọn giao diện cho lần khởi động lại Steam tới: {theme}",
    rollErrMsg: "Không thể chọn giao diện ({err}).",
    everyStartLabel: "Đổi mỗi lần mở Steam",
    everyStartDesc: "Tắt: đổi mỗi ngày một lần. Bật: chọn giao diện mới mỗi lần mở Steam.",
    savedEveryStart: "Đã lưu: đổi mỗi lần mở Steam.",
    savedDaily: "Đã lưu: đổi mỗi ngày một lần.",
    themesTitle: "Giao diện trong vòng quay ({active}/{total})",
    themesDesc: "Bật hoặc loại trừ giao diện khỏi chế độ chọn tự động.",
  },
  id: {
    loading: "Memuat pengaturan...",
    loadErr: "Gagal memuat status: {err}",
    currentStatus: "Status saat ini",
    statusDesc: "Tema untuk peluncuran berikutnya: {theme}{datePart}",
    lastChangePart: " (perubahan terakhir: {date})",
    rollNowLabel: "Pilih tema baru sekarang",
    rollNowDesc: "Langsung memilih tema acak dari tema yang aktif (diterapkan saat Steam dimulai ulang).",
    rollNowBtn: "Pilih sekarang",
    rollingBtn: "Memilih...",
    rolledMsg: "Tema dipilih untuk mulai ulang Steam berikutnya: {theme}",
    rollErrMsg: "Tidak dapat memilih tema ({err}).",
    everyStartLabel: "Ganti setiap Steam dibuka",
    everyStartDesc: "Mati: ganti sekali sehari. Nyala: pilih tema baru setiap kali Steam dibuka.",
    savedEveryStart: "Mode disimpan: ganti setiap Steam dibuka.",
    savedDaily: "Mode disimpan: ganti sekali sehari.",
    themesTitle: "Tema dalam rotasi ({active}/{total})",
    themesDesc: "Aktifkan atau kecualikan tema dari pemilihan otomatis.",
  },
};

function detectLang() {
  const candidates = [];
  try {
    const lm = window.LocalizationManager;
    if (lm?.GetPreferredLocales) {
      candidates.push(...(lm.GetPreferredLocales() || []));
    }
    if (lm?.m_rgLocalesToUse) {
      candidates.push(...lm.m_rgLocalesToUse);
    }
  } catch (_) {}
  if (navigator.language) {
    candidates.push(navigator.language);
  }
  for (const raw of candidates) {
    const norm = String(raw || "").trim().toLowerCase();
    if (STEAM_LOCALE_MAP[norm]) return STEAM_LOCALE_MAP[norm];
    const shortCode = norm.split(/[-_]/)[0];
    if (STEAM_LOCALE_MAP[shortCode]) return STEAM_LOCALE_MAP[shortCode];
  }
  return "en";
}

function makeTranslator() {
  const lang = detectLang();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return (key, vars) => {
    let text = dict[key] || TRANSLATIONS.en[key] || key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        text = text.split(`{${k}}`).join(String(v ?? ""));
      }
    }
    return text;
  };
}

const callBackend = async (methodName, payloadObj) => {
  const raw = await Millennium.callServerMethod(pluginName, methodName, {
    payload: JSON.stringify(payloadObj || {}),
  });
  return typeof raw === "string" ? JSON.parse(raw) : raw;
};

let PluginEntryPointMain = function () {
  return (function (exports, api) {
    "use strict";
    const React = window.SP_REACT;
    const h = React.createElement;

    const SettingsPanel = () => {
      const t = React.useMemo(() => makeTranslator(), []);
      const [status, setStatus] = React.useState(null);
      const [busy, setBusy] = React.useState(false);
      const [message, setMessage] = React.useState("");

      const refresh = React.useCallback(async () => {
        try {
          const data = await callBackend("GetStatus", {});
          setStatus(data);
        } catch (err) {
          setMessage(t("loadErr", { err: String(err) }));
        }
      }, [t]);

      React.useEffect(() => {
        refresh();
      }, [refresh]);

      if (!status) {
        return h(api.Field, {
          label: "Daily Random Theme",
          description: message || t("loading"),
          bottomSeparator: "none",
          focusable: false,
        });
      }

      const excludedSet = new Set(status.excluded || []);
      const themes = status.themes || [];
      const activeCount = themes.filter((name) => !excludedSet.has(name)).length;

      const handleModeToggle = async (everyStart) => {
        const nextMode = everyStart ? "every_start" : "daily";
        setStatus((prev) => ({ ...prev, mode: nextMode }));
        await callBackend("SaveSettings", { mode: nextMode });
        setMessage(t(everyStart ? "savedEveryStart" : "savedDaily"));
      };

      const handleThemeToggle = async (themeName, enabled) => {
        const nextExcluded = new Set(status.excluded || []);
        if (enabled) {
          nextExcluded.delete(themeName);
        } else {
          nextExcluded.add(themeName);
        }
        const excludedArray = Array.from(nextExcluded);
        setStatus((prev) => ({ ...prev, excluded: excludedArray }));
        await callBackend("SaveSettings", { excluded: excludedArray });
      };

      const handleRollNow = async () => {
        setBusy(true);
        setMessage("");
        try {
          const res = await callBackend("RollNow", {});
          if (res && res.ok) {
            setStatus((prev) => ({
              ...prev,
              activeTheme: res.activeTheme,
              lastDate: res.lastDate,
              lastTheme: res.chosen,
            }));
            setMessage(t("rolledMsg", { theme: res.chosen }));
          } else {
            setMessage(t("rollErrMsg", { err: res?.reason || "error" }));
          }
        } catch (err) {
          setMessage(t("rollErrMsg", { err: String(err) }));
        } finally {
          setBusy(false);
        }
      };

      const datePart = status.lastDate
        ? t("lastChangePart", { date: status.lastDate })
        : "";

      return h(
        React.Fragment,
        null,
        h(api.Field, {
          label: t("currentStatus"),
          description: t("statusDesc", {
            theme: status.activeTheme || "-",
            datePart,
          }),
          icon: h(api.IconsModule.Settings, null),
          bottomSeparator: "standard",
          focusable: false,
        }),
        h(
          api.Field,
          {
            label: t("rollNowLabel"),
            description: message || t("rollNowDesc"),
            bottomSeparator: "standard",
          },
          h(
            api.DialogButton,
            {
              disabled: busy || activeCount === 0,
              onClick: handleRollNow,
            },
            busy ? t("rollingBtn") : t("rollNowBtn")
          )
        ),
        h(
          api.Field,
          {
            label: t("everyStartLabel"),
            description: t("everyStartDesc"),
            bottomSeparator: "standard",
          },
          h(api.Toggle, {
            value: status.mode === "every_start",
            onChange: handleModeToggle,
          })
        ),
        h(api.Field, {
          label: t("themesTitle", { active: activeCount, total: themes.length }),
          description: t("themesDesc"),
          bottomSeparator: "standard",
          focusable: false,
        }),
        ...themes.map((themeName, idx) =>
          h(
            api.Field,
            {
              key: themeName,
              label: themeName,
              bottomSeparator: idx === themes.length - 1 ? "none" : "standard",
            },
            h(api.Toggle, {
              value: !excludedSet.has(themeName),
              onChange: (val) => handleThemeToggle(themeName, val),
            })
          )
        )
      );
    };

    const defined = api.definePlugin(() => ({
      title: "Daily Random Theme",
      icon: h(api.IconsModule.Settings, null),
      content: h(SettingsPanel, null),
    }));

    exports.default = defined;
    Object.defineProperty(exports, "__esModule", { value: true });
    return exports;
  })({}, window.MILLENNIUM_API);
};

(async () => {
  const mod = PluginEntryPointMain();
  Object.assign(window.PLUGIN_LIST[pluginName], {
    ...mod,
    __millennium_internal_plugin_name_do_not_use_or_change__: pluginName,
  });
  const panel = await mod.default();
  if (panel && panel.title !== undefined && panel.icon !== undefined && panel.content !== undefined) {
    window.MILLENNIUM_SIDEBAR_NAVIGATION_PANELS[pluginName] = panel;
    MILLENNIUM_BACKEND_IPC.postMessage(1, { pluginName: pluginName });
  } else {
    console.warn(`Plugin ${pluginName} missing SidebarNavigation props.`);
  }
})();
