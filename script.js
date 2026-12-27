const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const load = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

// 0. TỪ ĐIỂN 7 NGÔN NGỮ (VI, EN, ZH, RU, FR, ES, PT)
const I18N = {
  vi: {
    locale: 'vi-VN', intro_sub: 'KHÔNG GIAN TĨNH LẶNG · CHILL MODE', intro_btn: 'Bắt đầu học ✨',
    study_mode: 'Giờ học', rest_mode: 'Giờ nghỉ', start: 'Bắt đầu', pause: 'Tạm dừng',
    reset: 'Đặt lại', swap: 'Học / nghỉ', study_lbl: 'Học', rest_lbl: 'Nghỉ', min: 'phút',
    todo_title: 'Việc cần học', todo_ph: 'Hôm nay bạn muốn hoàn thành gì?', add_btn: 'Thêm',
    todo_hint: 'Hoàn thành từng việc nhỏ cũng là tiến bộ rồi.',
    music_title: 'Nhạc', music_ph: 'Dán link YouTube hoặc Spotify...', open_btn: 'Mở',
    show_lyrics: 'Hiện lời bài hát (Spotify Style)',
    playlist_title: 'Danh sách nhạc', pick_songs: 'Chọn file nhạc từ máy (.mp3, .wav, .ogg...)',
    no_song: 'Chưa chọn bài hát', shuffle: '🔀 Ngẫu nhiên',
    choose_file: 'Chọn tệp', no_file: 'Chưa chọn tệp nào',
    theme_title: 'Giao diện', th_default: 'Mặc định', th_light: 'Sáng', th_dark: 'Tối',
    th_forest: 'Rừng', th_ocean: 'Đại dương', th_noel: 'Giáng sinh',
    rain_fx: 'Hiệu ứng mưa rơi', tap_sound: 'Tiếng chạm nút',
    tap_drop: 'Giọt nước', tap_bubble: 'Bong bóng', tap_wood: 'Gõ gỗ', tap_soft: 'Tick nhẹ',
    sound_title: 'Âm thanh', master_vol: 'Tổng âm lượng',
    fx_rain: 'Mưa rơi', fx_wave: 'Sóng biển', fx_fire: 'Lửa trại', fx_wind: 'Gió thổi',
    fx_stream: 'Suối chảy', fx_cricket: 'Dế đêm', fx_chime: 'Chuông gió', fx_bird: 'Chim hót', fx_purr: 'Mèo gừ',
    my_audio: 'Thêm file âm thanh nền của riêng bạn',
    btn_click: 'Bật tiếng bấm nút', end_bell: 'Chuông hết giờ',
    bell_warm: 'Ấm (528Hz)', bell_clear: 'Trong (660Hz)', bell_deep: 'Trầm (396Hz)', test_btn: 'Nghe thử',
    bg_title: 'Hình nền', pick_bg: 'Chọn hình nền (Video .mp4/.webm hoặc Ảnh)',
    vid_sound: 'Bật tiếng video nền', glass_tint: 'Độ đặc của kính', glass_blur: 'Độ mờ kính (Blur)',
    bg_dim: 'Làm tối nền', bg_blur: 'Làm mờ nền', vid_speed: 'Tốc độ video (%)', reset_bg: 'Dùng nền mặc định',
    lyrics_title: 'Lời bài hát', lyrics_ph: 'Tìm tên bài hát để lấy lời...', find_btn: 'Tìm',
    lyrics_hint: 'Bật nhạc hoặc nhập tên bài hát để xem lời chạy theo nhạc ✨',
    nav_timer: 'Giờ học', nav_todo: 'Việc', nav_music: 'Nhạc', nav_playlist: 'Playlist',
    nav_theme: 'Theme', nav_sound: 'Âm thanh', nav_bg: 'Nền',
    sessions: 'phiên', minutes: 'phút'
  },
  en: {
    locale: 'en-US', intro_sub: 'YOUR QUIET SPACE · TAKE IT SLOW', intro_btn: 'Start Studying ✨',
    study_mode: 'Focus Time', rest_mode: 'Break Time', start: 'Start', pause: 'Pause',
    reset: 'Reset', swap: 'Study / Break', study_lbl: 'Focus', rest_lbl: 'Break', min: 'min',
    todo_title: 'To-Do List', todo_ph: 'What do you want to accomplish today?', add_btn: 'Add',
    todo_hint: 'Small steps every day lead to big progress.',
    music_title: 'Music', music_ph: 'Paste YouTube or Spotify link...', open_btn: 'Open',
    show_lyrics: 'Show Lyrics (Spotify Style)',
    playlist_title: 'My Playlist', pick_songs: 'Pick audio files from device (.mp3, .wav...)',
    no_song: 'No track selected', shuffle: '🔀 Shuffle',
    choose_file: 'Choose File', no_file: 'No file chosen',
    theme_title: 'Themes', th_default: 'Default', th_light: 'Light', th_dark: 'Dark',
    th_forest: 'Forest', th_ocean: 'Ocean', th_noel: 'Christmas',
    rain_fx: 'Rain Effect', tap_sound: 'Button Tap Sound',
    tap_drop: 'Water Drop', tap_bubble: 'Bubble', tap_wood: 'Wood Tap', tap_soft: 'Soft Tick',
    sound_title: 'Ambience', master_vol: 'Master Volume',
    fx_rain: 'Rain', fx_wave: 'Ocean Waves', fx_fire: 'Campfire', fx_wind: 'Wind',
    fx_stream: 'Stream', fx_cricket: 'Crickets', fx_chime: 'Wind Chimes', fx_bird: 'Birds', fx_purr: 'Cat Purr',
    my_audio: 'Add your own ambient audio file',
    btn_click: 'Button Click Sound', end_bell: 'Timer End Bell',
    bell_warm: 'Warm (528Hz)', bell_clear: 'Clear (660Hz)', bell_deep: 'Deep (396Hz)', test_btn: 'Test',
    bg_title: 'Backdrop', pick_bg: 'Choose Video (.mp4/.webm) or Image',
    vid_sound: 'Unmute Background Video', glass_tint: 'Glass Opacity', glass_blur: 'Glass Blur',
    bg_dim: 'Dim Backdrop', bg_blur: 'Blur Backdrop', vid_speed: 'Video Speed (%)', reset_bg: 'Default Backdrop',
    lyrics_title: 'Lyrics', lyrics_ph: 'Search song title for lyrics...', find_btn: 'Find',
    lyrics_hint: 'Play a song or search title to view live synced lyrics ✨',
    nav_timer: 'Timer', nav_todo: 'Tasks', nav_music: 'Music', nav_playlist: 'Playlist',
    nav_theme: 'Theme', nav_sound: 'Sound', nav_bg: 'Backdrop',
    sessions: 'sessions', minutes: 'min'
  },
  zh: {
    locale: 'zh-CN', intro_sub: '你的静谧学习空间 · 慢慢来', intro_btn: '开始学习 ✨',
    study_mode: '专注时间', rest_mode: '休息时间', start: '开始', pause: '暂停',
    reset: '重置', swap: '学习 / 休息', study_lbl: '专注', rest_lbl: '休息', min: '分钟',
    todo_title: '学习清单', todo_ph: '今天想完成什么目标？', add_btn: '添加',
    todo_hint: '每天完成一点点就是进步。',
    music_title: '音乐', music_ph: '粘贴 YouTube 或 Spotify 链接...', open_btn: '打开',
    show_lyrics: '显示歌词 (Spotify 风格)',
    playlist_title: '本地歌单', pick_songs: '选择本地音频文件 (.mp3, .wav...)',
    no_song: '未选择歌曲', shuffle: '🔀 随机播放',
    choose_file: '选择文件', no_file: '未选择任何文件',
    theme_title: '主题外观', th_default: '默认', th_light: '浅色', th_dark: '深色',
    th_forest: '森林', th_ocean: '海洋', th_noel: '圣诞节',
    rain_fx: '雨滴特效', tap_sound: '按键音效',
    tap_drop: '水滴声', tap_bubble: '气泡声', tap_wood: '木鱼声', tap_soft: '轻触声',
    sound_title: '环境白噪音', master_vol: '总音量',
    fx_rain: '雨声', fx_wave: '海浪声', fx_fire: '篝火声', fx_wind: '风声',
    fx_stream: '溪流声', fx_cricket: '夏夜虫鸣', fx_chime: '风铃声', fx_bird: '鸟鸣声', fx_purr: '猫咪呼噜',
    my_audio: '添加自定义背景音频',
    btn_click: '开启按键音', end_bell: '结束提示音',
    bell_warm: '温暖 (528Hz)', bell_clear: '清脆 (660Hz)', bell_deep: '低沉 (396Hz)', test_btn: '试听',
    bg_title: '背景设置', pick_bg: '选择视频 (.mp4/.webm) 或图片',
    vid_sound: '开启背景视频声音', glass_tint: '毛玻璃浓度', glass_blur: '毛玻璃模糊度',
    bg_dim: '背景暗度', bg_blur: '背景模糊', vid_speed: '视频速度 (%)', reset_bg: '恢复默认背景',
    lyrics_title: '实时歌词', lyrics_ph: '输入歌名搜索歌词...', find_btn: '搜索',
    lyrics_hint: '播放音乐或输入歌名查看动态歌词 ✨',
    nav_timer: '计时', nav_todo: '待办', nav_music: '音乐', nav_playlist: '歌单',
    nav_theme: '主题', nav_sound: '音效', nav_bg: '背景',
    sessions: '次专注', minutes: '分钟'
  },
  ru: {
    locale: 'ru-RU', intro_sub: 'ТВОЁ ТИХОЕ ПРОСТРАНСТВО · НЕ СПЕШИ', intro_btn: 'Начать учёбу ✨',
    study_mode: 'Время учёбы', rest_mode: 'Перерыв', start: 'Старт', pause: 'Пауза',
    reset: 'Сброс', swap: 'Учёба / Отдых', study_lbl: 'Учёба', rest_lbl: 'Отдых', min: 'мин',
    todo_title: 'Задачи', todo_ph: 'Что планируешь сделать сегодня?', add_btn: 'Добавить',
    todo_hint: 'Маленькие шаги ведут к большому результату.',
    music_title: 'Музыка', music_ph: 'Вставьте ссылку YouTube или Spotify...', open_btn: 'Открыть',
    show_lyrics: 'Показать текст песни',
    playlist_title: 'Плейлист', pick_songs: 'Выберите аудиофайлы (.mp3, .wav...)',
    no_song: 'Трек не выбран', shuffle: '🔀 Перемешать',
    choose_file: 'Выбрать файл', no_file: 'Файл не выбран',
    theme_title: 'Темы', th_default: 'По умолчанию', th_light: 'Светлая', th_dark: 'Тёмная',
    th_forest: 'Лес', th_ocean: 'Океан', th_noel: 'Рождество',
    rain_fx: 'Эффект дождя', tap_sound: 'Звук нажатия',
    tap_drop: 'Капля воды', tap_bubble: 'Пузырёк', tap_wood: 'Стук дерева', tap_soft: 'Тихий клик',
    sound_title: 'Атмосфера', master_vol: 'Общая громкость',
    fx_rain: 'Дождь', fx_wave: 'Океан', fx_fire: 'Костёр', fx_wind: 'Ветер',
    fx_stream: 'Ручей', fx_cricket: 'Сверчки', fx_chime: 'Колокольчики', fx_bird: 'Птицы', fx_purr: 'Мурчание',
    my_audio: 'Добавить свой фоновый звук',
    btn_click: 'Звук кнопок', end_bell: 'Сигнал таймера',
    bell_warm: 'Тёплый (528Hz)', bell_clear: 'Звонкий (660Hz)', bell_deep: 'Глубокий (396Hz)', test_btn: 'Тест',
    bg_title: 'Фон', pick_bg: 'Выберите видео (.mp4) или фото',
    vid_sound: 'Звук фонового видео', glass_tint: 'Плотность стекла', glass_blur: 'Размытие стекла',
    bg_dim: 'Затемнение фона', bg_blur: 'Размытие фона', vid_speed: 'Скорость видео (%)', reset_bg: 'Фон по умолчанию',
    lyrics_title: 'Текст песни', lyrics_ph: 'Введите название песни...', find_btn: 'Найти',
    lyrics_hint: 'Включите трек или введите название для текста ✨',
    nav_timer: 'Таймер', nav_todo: 'Задачи', nav_music: 'Музыка', nav_playlist: 'Плейлист',
    nav_theme: 'Тема', nav_sound: 'Звуки', nav_bg: 'Фон',
    sessions: 'сессий', minutes: 'мин'
  }
};
Object.assign(I18N, {
  fr: {
    locale: 'fr-FR', intro_sub: 'TON ESPACE CALME · PRENDS TON TEMPS', intro_btn: 'Commencer ✨',
    study_mode: 'Session d’étude', rest_mode: 'Pause', start: 'Démarrer', pause: 'Pause',
    reset: 'Réinitialiser', swap: 'Étude / Pause', study_lbl: 'Étude', rest_lbl: 'Pause', min: 'min',
    todo_title: 'Tâches', todo_ph: 'Que veux-tu accomplir aujourd’hui ?', add_btn: 'Ajouter',
    todo_hint: 'Chaque petit pas compte.',
    music_title: 'Musique', music_ph: 'Coller un lien YouTube ou Spotify...', open_btn: 'Ouvrir',
    show_lyrics: 'Afficher les paroles',
    playlist_title: 'Playlist', pick_songs: 'Choisir des fichiers audio (.mp3, .wav...)',
    no_song: 'Aucune piste', shuffle: '🔀 Aléatoire',
    choose_file: 'Choisir', no_file: 'Aucun fichier',
    theme_title: 'Thèmes', th_default: 'Défaut', th_light: 'Clair', th_dark: 'Sombre',
    th_forest: 'Forêt', th_ocean: 'Océan', th_noel: 'Noël',
    rain_fx: 'Effet de pluie', tap_sound: 'Son des touches',
    tap_drop: 'Goutte d’eau', tap_bubble: 'Bulle', tap_wood: 'Bois', tap_soft: 'Tic léger',
    sound_title: 'Ambiance', master_vol: 'Volume général',
    fx_rain: 'Pluie', fx_wave: 'Vagues', fx_fire: 'Feu de camp', fx_wind: 'Vent',
    fx_stream: 'Ruisseau', fx_cricket: 'Grillons', fx_chime: 'Carillon', fx_bird: 'Oiseaux', fx_purr: 'Ronronnement',
    my_audio: 'Ajouter votre propre son d’ambiance',
    btn_click: 'Son au clic', end_bell: 'Cloche de fin',
    bell_warm: 'Doux (528Hz)', bell_clear: 'Clair (660Hz)', bell_deep: 'Profond (396Hz)', test_btn: 'Tester',
    bg_title: 'Arrière-plan', pick_bg: 'Choisir une vidéo (.mp4) ou une image',
    vid_sound: 'Son de la vidéo', glass_tint: 'Opacité du verre', glass_blur: 'Flou du verre',
    bg_dim: 'Assombrir le fond', bg_blur: 'Flouter le fond', vid_speed: 'Vitesse vidéo (%)', reset_bg: 'Fond par défaut',
    lyrics_title: 'Paroles', lyrics_ph: 'Rechercher un titre...', find_btn: 'Chercher',
    lyrics_hint: 'Lancez une musique ou cherchez un titre ✨',
    nav_timer: 'Minuteur', nav_todo: 'Tâches', nav_music: 'Musique', nav_playlist: 'Playlist',
    nav_theme: 'Thème', nav_sound: 'Sons', nav_bg: 'Fond',
    sessions: 'sessions', minutes: 'min'
  },
  es: {
    locale: 'es-ES', intro_sub: 'TU ESPACIO TRANQUILO · TÓMALO CON CALMA', intro_btn: 'Empezar a estudiar ✨',
    study_mode: 'Tiempo de estudio', rest_mode: 'Descanso', start: 'Iniciar', pause: 'Pausar',
    reset: 'Reiniciar', swap: 'Estudio / Pausa', study_lbl: 'Estudio', rest_lbl: 'Descanso', min: 'min',
    todo_title: 'Tareas', todo_ph: '¿Qué quieres lograr hoy?', add_btn: 'Añadir',
    todo_hint: 'Paso a paso se llega lejos.',
    music_title: 'Música', music_ph: 'Pega un enlace de YouTube o Spotify...', open_btn: 'Abrir',
    show_lyrics: 'Mostrar letra (Estilo Spotify)',
    playlist_title: 'Lista local', pick_songs: 'Elige archivos de audio (.mp3, .wav...)',
    no_song: 'Sin canción', shuffle: '🔀 Aleatorio',
    choose_file: 'Elegir archivo', no_file: 'Ningún archivo',
    theme_title: 'Temas', th_default: 'Predeterminado', th_light: 'Claro', th_dark: 'Oscuro',
    th_forest: 'Bosque', th_ocean: 'Océano', th_noel: 'Navidad',
    rain_fx: 'Efecto de lluvia', tap_sound: 'Sonido al tocar',
    tap_drop: 'Gota de agua', tap_bubble: 'Burbuja', tap_wood: 'Madera', tap_soft: 'Toque suave',
    sound_title: 'Ambiente', master_vol: 'Volumen general',
    fx_rain: 'Lluvia', fx_wave: 'Olas', fx_fire: 'Fogata', fx_wind: 'Viento',
    fx_stream: 'Arroyo', fx_cricket: 'Grillos', fx_chime: 'Campanas', fx_bird: 'Pájaros', fx_purr: 'Ronroneo',
    my_audio: 'Añade tu propio audio ambiental',
    btn_click: 'Sonido de clic', end_bell: 'Campana final',
    bell_warm: 'Cálida (528Hz)', bell_clear: 'Clara (660Hz)', bell_deep: 'Grave (396Hz)', test_btn: 'Probar',
    bg_title: 'Fondo', pick_bg: 'Elige video (.mp4) o imagen',
    vid_sound: 'Activar sonido del video', glass_tint: 'Opacidad del cristal', glass_blur: 'Desenfoque cristal',
    bg_dim: 'Oscurecer fondo', bg_blur: 'Desenfocar fondo', vid_speed: 'Velocidad video (%)', reset_bg: 'Fondo predeterminado',
    lyrics_title: 'Letra', lyrics_ph: 'Buscar canción para ver letra...', find_btn: 'Buscar',
    lyrics_hint: 'Reproduce música o busca una canción ✨',
    nav_timer: 'Reloj', nav_todo: 'Tareas', nav_music: 'Música', nav_playlist: 'Playlist',
    nav_theme: 'Tema', nav_sound: 'Sonido', nav_bg: 'Fondo',
    sessions: 'sesiones', minutes: 'min'
  }
});
Object.assign(I18N, {
  pt: {
    locale: 'pt-PT', intro_sub: 'O TEU ESPAÇO CALMO · VAI COM CALMA', intro_btn: 'Começar a estudar ✨',
    study_mode: 'Hora de estudo', rest_mode: 'Pausa', start: 'Iniciar', pause: 'Pausar',
    reset: 'Reiniciar', swap: 'Estudo / Pausa', study_lbl: 'Estudo', rest_lbl: 'Pausa', min: 'min',
    todo_title: 'Tarefas', todo_ph: 'O que queres concluir hoje?', add_btn: 'Adicionar',
    todo_hint: 'Pequenos passos trazem grandes resultados.',
    music_title: 'Música', music_ph: 'Cola um link do YouTube ou Spotify...', open_btn: 'Abrir',
    show_lyrics: 'Mostrar letra (Estilo Spotify)',
    playlist_title: 'Playlist', pick_songs: 'Escolhe ficheiros de áudio (.mp3, .wav...)',
    no_song: 'Nenhuma música', shuffle: '🔀 Aleatório',
    choose_file: 'Escolher ficheiro', no_file: 'Nenhum ficheiro',
    theme_title: 'Temas', th_default: 'Padrão', th_light: 'Claro', th_dark: 'Escuro',
    th_forest: 'Floresta', th_ocean: 'Oceano', th_noel: 'Natal',
    rain_fx: 'Efeito de chuva', tap_sound: 'Som de toque',
    tap_drop: 'Gota de água', tap_bubble: 'Bolha', tap_wood: 'Madeira', tap_soft: 'Toque leve',
    sound_title: 'Ambiente', master_vol: 'Volume geral',
    fx_rain: 'Chuva', fx_wave: 'Ondas', fx_fire: 'Fogueira', fx_wind: 'Vento',
    fx_stream: 'Riacho', fx_cricket: 'Grilos', fx_chime: 'Sinos', fx_bird: 'Pássaros', fx_purr: 'Ronronar',
    my_audio: 'Adiciona o teu próprio som ambiente',
    btn_click: 'Som ao clicar', end_bell: 'Sino final',
    bell_warm: 'Suave (528Hz)', bell_clear: 'Claro (660Hz)', bell_deep: 'Grave (396Hz)', test_btn: 'Ouvir',
    bg_title: 'Fundo', pick_bg: 'Escolhe vídeo (.mp4) ou imagem',
    vid_sound: 'Ativar som do vídeo', glass_tint: 'Opacidade do vidro', glass_blur: 'Desfoque do vidro',
    bg_dim: 'Escurecer fundo', bg_blur: 'Desfocar fundo', vid_speed: 'Velocidade vídeo (%)', reset_bg: 'Fundo padrão',
    lyrics_title: 'Letra', lyrics_ph: 'Pesquisar música para ver letra...', find_btn: 'Procurar',
    lyrics_hint: 'Toca uma música ou pesquisa o nome ✨',
    nav_timer: 'Foco', nav_todo: 'Tarefas', nav_music: 'Música', nav_playlist: 'Playlist',
    nav_theme: 'Tema', nav_sound: 'Sons', nav_bg: 'Fundo',
    sessions: 'sessões', minutes: 'min'
  }
});

let currentLang = 'vi';
const t = key => (I18N[currentLang] && I18N[currentLang][key]) || I18N.vi[key] || key;

function syncGlassSelectUI(selectWrap, val) {
  const input = selectWrap.querySelector('input[type="hidden"]');
  const label = selectWrap.querySelector('.gs-label');
  const buttons = Array.from(selectWrap.querySelectorAll('.gs-menu button'));
  if (input) input.value = val;
  buttons.forEach(btn => {
    const active = btn.dataset.val === String(val);
    btn.classList.toggle('on', active);
    if (active && label) {
      label.textContent = btn.textContent;
      if (btn.dataset.i18n) label.dataset.i18n = btn.dataset.i18n;
    }
  });
}

// Đổi ngôn ngữ xong thì trả lại tên file / tên bài đang hiển thị
function setName(el, name) {
  if (!el.dataset.key) el.dataset.key = el.dataset.i18n || '';
  if (name) {
    delete el.dataset.i18n;
    el.textContent = name;
  } else {
    el.dataset.i18n = el.dataset.key;
    el.textContent = t(el.dataset.key);
  }
}
const names = {};
function showName(id, name) {
  names[id] = name;
  setName($('#' + id), name);
}
function refreshNames() {
  Object.entries(names).forEach(([id, name]) => setName($('#' + id), name));
}

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : 'vi';
  save('lang', currentLang);
  document.documentElement.lang = currentLang;

  const langWrap = $('.glass-select[data-select="lang"]');
  if (langWrap) syncGlassSelectUI(langWrap, currentLang);

  $$('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (I18N[currentLang][k]) el.textContent = I18N[currentLang][k];
  });
  $$('[data-i18n-ph]').forEach(el => {
    const k = el.dataset.i18nPh;
    if (I18N[currentLang][k]) el.placeholder = I18N[currentLang][k];
  });

  updateClock();
  refreshNames();
  if (typeof renderStats === 'function') renderStats();
  if (typeof renderTimer === 'function') renderTimer();
}

// Menu tự mở lên hoặc xuống để không bị dock che
function placeMenu(wrap) {
  const menu = wrap.querySelector('.gs-menu');
  const box = wrap.getBoundingClientRect();
  const dock = $('.dock').getBoundingClientRect();
  const floor = dock.top > innerHeight / 2 ? dock.top : innerHeight; // dock đứng bên trái thì tính tới đáy
  const below = floor - box.bottom - 12;
  const above = box.top - 12;
  const up = below < menu.scrollHeight && above > below;
  wrap.classList.toggle('up', up);
  menu.style.maxHeight = `${Math.max(120, up ? above : below)}px`;
}

$$('.glass-select').forEach(wrap => {
  const trigger = wrap.querySelector('.gs-trigger');
  const name = wrap.dataset.select;

  trigger?.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = wrap.classList.contains('open');
    $$('.glass-select.open').forEach(w => w.classList.remove('open'));
    if (!isOpen) {
      placeMenu(wrap);
      wrap.classList.add('open');
    }
  });

  wrap.querySelectorAll('.gs-menu button').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const val = btn.dataset.val;
      syncGlassSelectUI(wrap, val);
      wrap.classList.remove('open');
      if (name === 'lang') applyLanguage(val);
      else save('setting:' + name, val);
      if (name === 'alarm') $('#alarm').dispatchEvent(new Event('change'));
    });
  });
});

document.addEventListener('click', () => {
  $$('.glass-select.open').forEach(w => w.classList.remove('open'));
});

// 1. MÀN HÌNH MỞ ĐẦU (INTRO SCREEN)
const introScreen = $('#intro');
const enterBtn = $('#enter-btn');
if (enterBtn && introScreen) {
  enterBtn.addEventListener('click', () => {
    introScreen.classList.add('leaving');
    document.body.classList.remove('in-intro');
    setTimeout(() => { introScreen.hidden = true; }, 900);
  });
}

// 2. ĐỒNG HỒ & ĐIỀU HƯỚNG DOCK
function updateClock() {
  const now = new Date();
  const loc = t('locale');
  $('#clock').textContent = now.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', hour12: false });
  $('#date').textContent = now.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' });
}
updateClock();
setInterval(updateClock, 1000);

const panels = $$('main > section[id^="p-"]');
function openPanel(name) {
  panels.forEach(panel => { panel.hidden = panel.id !== `p-${name}`; });
  $$('nav [data-p]').forEach(button => { button.classList.toggle('on', button.dataset.p === name); });
  save('activePanel', name);
}
$$('nav [data-p]').forEach(button => {
  button.addEventListener('click', () => openPanel(button.dataset.p));
});
openPanel(panels.some(p => p.id === 'p-' + load('activePanel', 'timer')) ? load('activePanel', 'timer') : 'timer');
// 3. KHÔI PHỤC CÀI ĐẶT & HIỆU ỨNG KÍNH
const persisted = [
  'study', 'rest', 'master', 'tint', 'gblur', 'dim',
  'bell', 'click', 'rain', 'bblur', 'speed', 'tapkind', 'vsound'
];

persisted.forEach(id => {
  const el = $('#' + id);
  if (!el) return;
  const key = el.type === 'checkbox' ? 'checked' : 'value';
  const stored = load('setting:' + id, el[key]);
  el[key] = stored;

  const glassWrap = $(`.glass-select[data-select="${id}"]`);
  if (glassWrap) syncGlassSelectUI(glassWrap, stored);

  el.addEventListener('change', () => save('setting:' + id, el[key]));
});

function updateGlass() {
  document.documentElement.style.setProperty('--tint', Number($('#tint').value) / 100);
  document.documentElement.style.setProperty('--glass-blur', Number($('#gblur').value) + 'px');
  document.documentElement.style.setProperty('--dim', Number($('#dim').value) / 100);
}

$('#tint').addEventListener('input', updateGlass);
$('#gblur').addEventListener('input', updateGlass);
$('#dim').addEventListener('input', updateGlass);
updateGlass();

// 4. THỐNG KÊ PHIÊN HỌC TRONG NGÀY
const todayKey = () => 'stats:' + new Date().toLocaleDateString('sv-SE');
let stats;
let statsDay = '';
function loadStats() {
  statsDay = todayKey();
  stats = load(statsDay, { sessions: 0, minutes: 0 });
}
loadStats();

function renderStats() {
  if (statsDay !== todayKey()) loadStats();
  $('#stats').textContent = `${stats.sessions} ${t('sessions')} · ${stats.minutes} ${t('minutes')}`;
}
renderStats();

// 5. ĐỒNG HỒ POMODORO + CON LĂN CUỘN SỐ MƯỢT
let isStudy = true, remaining = 25 * 60, deadline = 0, interval = null;

const duration = () => Math.max(1, Number($(isStudy ? '#study' : '#rest').value) || 1) * 60;
const formatTime = seconds => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

function drawRing() {
  const total = duration();
  const circumference = 2 * Math.PI * 44;
  $('#ring').style.strokeDasharray = circumference;
  $('#ring').style.strokeDashoffset = circumference * (1 - Math.max(0, Math.min(1, remaining / total)));
}

function renderTimer() {
  $('#time').textContent = formatTime(remaining);
  $('#mode').textContent = isStudy ? t('study_mode') : t('rest_mode');
  $('#go').textContent = interval ? t('pause') : t('start');
  $('#go').classList.toggle('running', Boolean(interval));
  document.title = interval ? `${formatTime(remaining)} — ${isStudy ? t('study_lbl') : t('rest_lbl')}` : 'Chill Study Corner — Liquid Glass';
  drawRing();
}

function stopTimer() {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
}

function setMode(studyMode) {
  stopTimer();
  isStudy = studyMode;
  remaining = duration();
  renderTimer();
}

function timerTick() {
  remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  if (remaining === 0) {
    stopTimer();
    renderTimer();
    playAlarm();
    if (isStudy) {
      if (statsDay !== todayKey()) loadStats();
      stats.sessions += 1;
      stats.minutes += Math.max(1, Number($('#study').value) || 25);
      save(todayKey(), stats);
      renderStats();
    }
    setMode(!isStudy);
    toggleTimer(); // tự chạy phiên kế tiếp
    return;
  }
  renderTimer();
}

function toggleTimer() {
  if (interval) {
    stopTimer();
    renderTimer();
    return;
  }
  if (remaining <= 0) remaining = duration();
  deadline = Date.now() + remaining * 1000;
  interval = setInterval(timerTick, 250);
  renderTimer();
}

$('#go').addEventListener('click', toggleTimer);
$('#reset').addEventListener('click', () => setMode(isStudy));
$('#swap').addEventListener('click', () => setMode(!isStudy));

function updateWheelValue(id, delta) {
  const input = $('#' + id);
  const display = $('#' + id + '-val');
  if (!input || !display) return;
  const maxVal = id === 'study' ? 180 : 60;
  const oldVal = Number(input.value) || 1;
  const newVal = Math.max(1, Math.min(maxVal, oldVal + delta));
  if (newVal === oldVal) return;

  input.value = newVal;
  save('setting:' + id, newVal);

  display.classList.remove('roll-up', 'roll-down');
  void display.offsetWidth;
  display.textContent = newVal;
  display.classList.add(delta > 0 ? 'roll-up' : 'roll-down');

  if ((id === 'study' && isStudy) || (id === 'rest' && !isStudy)) {
    setMode(isStudy);
  }
}

$$('.wheel-card').forEach(card => {
  const id = card.dataset.wheel;
  const input = $('#' + id);
  const display = $('#' + id + '-val');
  if (input && display) display.textContent = input.value;

  card.addEventListener('wheel', e => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 1 : -1;
    updateWheelValue(id, delta);
  }, { passive: false });

  card.querySelectorAll('.wheel-step').forEach(btn => {
    btn.addEventListener('click', () => {
      updateWheelValue(id, Number(btn.dataset.dir));
    });
  });
});

document.addEventListener('keydown', e => {
  if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    toggleTimer();
  }
});

setMode(true);

// 6. DANH SÁCH VIỆC CẦN HỌC (TO-DO)
let tasks = load('tasks', new Array());

function drawTasks() {
  save('tasks', tasks);
  const list = $('#list');
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = Boolean(task.done);
    check.addEventListener('change', () => {
      task.done = check.checked;
      drawTasks();
    });

    const text = document.createElement('span');
    text.textContent = task.text;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'Xoá việc');
    remove.addEventListener('click', () => {
      tasks.splice(index, 1);
      drawTasks();
    });

    if (task.done) li.classList.add('done');
    li.append(check, text, remove);
    list.append(li);
  });
}

$('#add').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#task');
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ text: value, done: false });
  input.value = '';
  drawTasks();
  input.focus();
});
drawTasks();
// 7. SPOTIFY-STYLE LYRICS (TÌM LỜI & CHẠY THEO NHẠC)
let syncedLyrics = new Array();
let activeLyricIdx = -1;
const lyricsPanel = $('#lyrics-panel');
const lyricsBody = $('#lyrics-body');

function setLyricsVisible(show) {
  lyricsPanel.hidden = !show;
  $$('.lyrics-toggle').forEach(cb => cb.checked = show);
  save('showLyrics', show);
}

$$('.lyrics-toggle').forEach(cb => {
  cb.addEventListener('change', e => setLyricsVisible(e.target.checked));
});
$('#close-lyrics')?.addEventListener('click', () => setLyricsVisible(false));
setLyricsVisible(load('showLyrics', false));

function parseLRC(lrcText) {
  const lines = new Array();
  const regex = /\[(\d{2}):(\d{2})(?:\.(\d{2,3}))?\](.*)/;
  lrcText.split('\n').forEach(raw => {
    const m = raw.match(regex);
    if (m) {
      const min = Number(m[1]);
      const sec = Number(m[2]);
      const ms = m[3] ? Number(m[3].padEnd(3, '0')) / 1000 : 0;
      const text = m[4].trim();
      if (text) lines.push({ time: min * 60 + sec + ms, text });
    }
  });
  return lines;
}

let lyricsRequest = 0;
async function fetchLyrics(query, duration = 0) {
  const clean = query.split('|')[0].replace(/\(.*?\)|\[.*?\]|\b(official|mv|lyrics|audio|video|hd|4k)\b/gi, '').trim();
  if (!clean) return;
  showName('lyrics-song-title', clean);
  $('#lyrics-query').value = clean;
  lyricsBody.innerHTML = '<p class="lyric-placeholder">⏳ ...</p>';
  syncedLyrics = new Array();
  activeLyricIdx = -1;
  const request = ++lyricsRequest;

  try {
    const apiHost = ['https://lrclib', 'net/api/search?q='].join('.');
    const res = await fetch(apiHost + encodeURIComponent(clean));
    const data = await res.json();
    if (request !== lyricsRequest) return;
    // ưu tiên bản lời có độ dài gần với bài đang phát nhất
    const gap = x => duration ? Math.abs((x.duration || 0) - duration) : 0;
    const versions = data.filter(x => x.syncedLyrics).sort((a, b) => gap(a) - gap(b));
    const saved = load('version:' + clean, 0);
    const hit = versions.find(x => x.id === saved) || versions[0] || data.find(x => x.plainLyrics);
    showVersions(versions, hit, duration, query, clean);
    setSyncing(false);
    setLyricOffset(load(offsetKey(), 0));

    if (!hit) {
      lyricsBody.innerHTML = `<p class="lyric-placeholder">${t('lyrics_hint')}</p>`;
      return;
    }

    lyricsBody.replaceChildren();
    if (hit.syncedLyrics) {
      syncedLyrics = parseLRC(hit.syncedLyrics);
      syncedLyrics.forEach((line, i) => {
        const p = document.createElement('p');
        p.className = 'lyric-line';
        p.textContent = line.text;
        p.dataset.idx = i;
        p.addEventListener('click', () => {
          const time = activeTime();
          if (syncing && time !== undefined) {
            setLyricOffset(line.time - time);
            save(offsetKey(), lyricOffset);
            setSyncing(false);
            syncLyricsTime(time);
          } else seekActive(line.time - lyricOffset);
        });
        lyricsBody.append(p);
      });
    } else {
      hit.plainLyrics.split('\n').forEach(txt => {
        if (!txt.trim()) return;
        const p = document.createElement('p');
        p.className = 'lyric-line plain';
        p.textContent = txt.trim();
        lyricsBody.append(p);
      });
    }
  } catch {
    if (request !== lyricsRequest) return;
    lyricsBody.innerHTML = `<p class="lyric-placeholder">${t('lyrics_hint')}</p>`;
  }
}

$('#lyrics-find-btn')?.addEventListener('click', () => fetchLyrics($('#lyrics-query').value));
$('#lyrics-query')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') fetchLyrics($('#lyrics-query').value);
});

let lyricOffset = 0;
// Độ lệch được nhớ riêng cho từng bài
const offsetKey = () => 'offset:' + (activeSource === 'yt' ? ytLastVideo : $('#lyrics-song-title').textContent);
let syncing = false;
function setSyncing(on) {
  syncing = on;
  $('#lyric-sync').classList.toggle('on', on);
  $('#lyric-sync').textContent = on ? 'Giờ bấm vào câu đang hát' : 'Khớp lời';
}
$('#lyric-sync').addEventListener('click', () => setSyncing(!syncing));
const activeTime = () => activeSource === 'yt' ? ytPlayer?.getCurrentTime?.() : activeSource === 'local' ? $('#song').currentTime : undefined;

function setLyricOffset(value) {
  lyricOffset = value;
  activeLyricIdx = -1;
  $('#lyric-offset').textContent = `${value > 0 ? '+' : ''}${value.toFixed(1)}s`;
}
$('#lyric-sooner').addEventListener('click', () => { setLyricOffset(lyricOffset + 0.5); save(offsetKey(), lyricOffset); });
$('#lyric-later').addEventListener('click', () => { setLyricOffset(lyricOffset - 0.5); save(offsetKey(), lyricOffset); });

function syncLyricsTime(time) {
  const currentTime = time + lyricOffset;
  if (!syncedLyrics.length || lyricsPanel.hidden) return;
  let idx = -1;
  for (let i = 0; i < syncedLyrics.length; i++) {
    if (currentTime >= syncedLyrics[i].time) idx = i;
    else break;
  }
  if (idx !== activeLyricIdx) {
    activeLyricIdx = idx;
    const all = $$('#lyrics-body .lyric-line');
    all.forEach((el, i) => el.classList.toggle('active', i === idx));
    if (all[idx]) {
      // chỉ cuộn khung lời, không kéo cả trang
      const box = lyricsBody.getBoundingClientRect();
      const line = all[idx].getBoundingClientRect();
      lyricsBody.scrollBy({ top: line.top - box.top - (box.height - line.height) / 2, behavior: 'smooth' });
    }
  }
}
// 7b. TRÌNH PHÁT YOUTUBE: đồng bộ lời, tự chuyển bài, lặp 1 bài
let activeSource = null; // 'yt' | 'local' | 'spotify'
let repeatOne = load('repeatOne', false);
let ytPlayer = null, ytReady = null, ytPending = null;
let ytQueue = [], ytLastVideo = '', ytErrors = 0;
const ytPlayed = new Set();

function renderRepeat() {
  $$('.repeat-toggle').forEach(b => {
    b.classList.toggle('on', repeatOne);
    b.setAttribute('aria-pressed', String(repeatOne));
    b.textContent = `🔁 Lặp 1 bài: ${repeatOne ? 'bật' : 'tắt'}`;
  });
  $('#yb-repeat').classList.toggle('on', repeatOne);
  $('#yb-repeat').setAttribute('aria-pressed', String(repeatOne));
}
$$('.repeat-toggle').forEach(b => b.addEventListener('click', () => {
  repeatOne = !repeatOne;
  save('repeatOne', repeatOne);
  renderRepeat();
}));
renderRepeat();

function loadYouTubeApi() {
  if (!ytReady) {
    ytReady = new Promise(resolve => {
      if (window.YT && window.YT.Player) return resolve();
      window.onYouTubeIframeAPIReady = resolve;
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.append(script);
    });
  }
  return ytReady;
}

function startYouTube() {
  const { video, list, autoplay } = ytPending;
  if (list) {
    const options = { list, listType: 'playlist' };
    autoplay ? ytPlayer.loadPlaylist(options) : ytPlayer.cuePlaylist(options);
  } else {
    autoplay ? ytPlayer.loadVideoById(video) : ytPlayer.cueVideoById(video);
  }
}

async function playYouTube(request) {
  ytPending = request;
  $('#yt-frame').hidden = false;
  $('#player').hidden = true;
  $('#player').removeAttribute('src');
  if (request.autoplay) activeSource = 'yt';
  await loadYouTubeApi();
  if (ytPlayer) {
    if (ytPlayer.loadVideoById) startYouTube();
    return;
  }
  ytPlayer = new YT.Player('yt-holder', {
    width: '100%',
    height: '352',
    playerVars: { playsinline: 1 },
    events: { onReady: startYouTube, onStateChange: onYouTubeState, onError: onYouTubeError }
  });
}

function stopYouTube() {
  ytPlayer?.pauseVideo?.();
  $('#yt-frame').hidden = true;
}

function seekActive(time) {
  if (activeSource === 'yt') ytPlayer?.seekTo?.(Math.max(0, time), true);
  else if (activeSource === 'local') $('#song').currentTime = Math.max(0, time);
}

function onYouTubeState(event) {
  if (event.data === 1) { // đang phát
    activeSource = 'yt';
    ytErrors = 0;
    $('#song').pause();
    const info = ytPlayer.getVideoData();
    if (info.video_id && info.video_id !== ytLastVideo) {
      ytLastVideo = info.video_id;
      ytPlayed.add(info.video_id);
      if (ytHistory[ytHistory.length - 1] !== info.video_id) ytHistory.push(info.video_id);
      // kênh "Ca sĩ - Topic" chỉ ghi tên bài, nên thêm tên ca sĩ để tìm đúng lời
      const topic = / - Topic$/.test(info.author || '');
      const query = topic ? `${info.author.replace(/ - Topic$/, '')} ${info.title}` : info.title;
      fetchLyrics(query, ytPlayer.getDuration());
    }
  }
  if (event.data === 0) { // hết bài
    if (repeatOne) {
      ytPlayer.seekTo(0, true);
      ytPlayer.playVideo();
      return;
    }
    const list = ytPlayer.getPlaylist?.();
    if (list && ytPlayer.getPlaylistIndex() < list.length - 1) return; // playlist tự qua bài
    playSimilar();
  }
}

function onYouTubeError() {
  ytErrors += 1;
  $('#msg').textContent = 'Video này không phát được ở web ngoài, chuyển bài khác nha.';
  if (ytErrors <= 4) playSimilar();
}

// So tên để không phát lại bản khác (lyrics, karaoke...) của bài vừa nghe
const titleWords = s => new Set((s || '').toLowerCase()
  .replace(/\(.*?\)|\[.*?\]|official|music video|lyrics?|karaoke|audio|\bmv\b/g, ' ')
  .split(/[^\p{L}\p{N}]+/u).filter(Boolean));
function sameSong(a, b) {
  const x = titleWords(a), y = titleWords(b);
  const common = [...x].filter(w => y.has(w)).length;
  return common / Math.max(1, Math.min(x.size, y.size)) > 0.65;
}

async function playSimilar() {
  const now = ytPlayer.getVideoData();
  const pick = () => {
    const fresh = ytQueue.filter(v => !ytPlayed.has(v.id) && !sameSong(v.title, now.title));
    return fresh[shuffleOn ? Math.floor(Math.random() * fresh.length) : 0];
  };
  let next = pick();
  if (!next) {
    const artist = (now.author || '').replace(/ - Topic$|official|vevo/gi, '').trim();
    const data = await youtubeFetch(`/search?part=snippet&type=video&videoCategoryId=10&videoEmbeddable=true&maxResults=25&q=${encodeURIComponent(artist || now.title)}`);
    if (data?.items) ytQueue = data.items.map(toTrack);
    next = pick();
  }
  if (!next) {
    $('#msg').textContent = 'Chưa tìm được bài tiếp theo. Hãy liên kết YouTube để tự chuyển bài.';
    return;
  }
  ytPlayed.add(next.id);
  playYouTube({ video: next.id, autoplay: true });
}

// Thanh phát nhạc trên dock
let shuffleOn = false;
let seeking = false;
const ytHistory = [];
const clockText = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

$('#yb-play').addEventListener('click', () => {
  ytPlayer.getPlayerState() === 1 ? ytPlayer.pauseVideo() : ytPlayer.playVideo();
});
$('#yb-next').addEventListener('click', () => {
  const list = ytPlayer.getPlaylist?.();
  if (list && (shuffleOn || ytPlayer.getPlaylistIndex() < list.length - 1)) ytPlayer.nextVideo();
  else playSimilar();
});
$('#yb-prev').addEventListener('click', () => {
  if (ytPlayer.getCurrentTime() > 3) return ytPlayer.seekTo(0, true);
  if (ytPlayer.getPlaylist?.()) return ytPlayer.previousVideo();
  if (ytHistory.length < 2) return ytPlayer.seekTo(0, true);
  ytHistory.pop();
  playYouTube({ video: ytHistory[ytHistory.length - 1], autoplay: true });
});
$('#yb-shuffle').addEventListener('click', () => {
  shuffleOn = !shuffleOn;
  $('#yb-shuffle').classList.toggle('on', shuffleOn);
  $('#yb-shuffle').setAttribute('aria-pressed', String(shuffleOn));
  if (ytPlayer.getPlaylist?.()) ytPlayer.setShuffle(shuffleOn);
});
$('#yb-repeat').addEventListener('click', () => $('.repeat-toggle').click());
$('#yb-seek').addEventListener('input', () => {
  seeking = true;
  $('#yb-now').textContent = clockText($('#yb-seek').value / 1000 * ytPlayer.getDuration());
});
$('#yb-seek').addEventListener('change', () => {
  ytPlayer.seekTo($('#yb-seek').value / 1000 * ytPlayer.getDuration(), true);
  seeking = false;
});

function updateYouTubeBar() {
  const show = activeSource === 'yt' && Boolean(ytPlayer?.getPlayerState);
  $('#yt-bar').hidden = !show;
  document.body.classList.toggle('has-yt-bar', show);
  if (!show) return;
  $('#yb-play').textContent = ytPlayer.getPlayerState() === 1 ? '⏸' : '▶';
  const total = ytPlayer.getDuration() || 0;
  const time = ytPlayer.getCurrentTime() || 0;
  $('#yb-total').textContent = clockText(total);
  if (seeking) return;
  $('#yb-now').textContent = clockText(time);
  $('#yb-seek').value = total ? time / total * 1000 : 0;
}
setInterval(updateYouTubeBar, 250);

// Các kiểu thanh tua có hiệu ứng
let seekStyle = load('seekStyle', 'wave');
let seekPhase = 0, seekLast = 0;
function renderSeekStyle() {
  $$('[data-seek]').forEach(b => {
    b.classList.toggle('on', b.dataset.seek === seekStyle);
    b.setAttribute('aria-pressed', String(b.dataset.seek === seekStyle));
  });
}
$$('[data-seek]').forEach(b => b.addEventListener('click', () => {
  seekStyle = b.dataset.seek;
  save('seekStyle', seekStyle);
  renderSeekStyle();
}));
renderSeekStyle();

function drawSeek(now) {
  requestAnimationFrame(drawSeek);
  const canvas = $('#yb-wave');
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const playing = activeSource === 'yt' && ytPlayer?.getPlayerState?.() === 1;
  if (playing) seekPhase += Math.min(now - seekLast, 50) / 1000; // tạm dừng thì hiệu ứng đứng yên
  seekLast = now;
  if (!w) return;

  const ratio = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(w * ratio)) {
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const mid = h / 2;
  const x = 5 + ($('#yb-seek').value / 1000) * (w - 10);
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#83d9ff';
  const line = (from, to, color, y = () => mid, width = 3) => {
    ctx.beginPath();
    for (let i = from; i < to; i += 1) ctx.lineTo(i, y(i));
    ctx.lineTo(to, y(to));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.stroke();
  };
  const dot = (cx, cy, r, color) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  line(x, w - 2, '#ffffff40'); // phần chưa phát

  if (seekStyle === 'wave') {
    line(2, x, accent, i => mid + Math.sin(i / 4 - seekPhase * 6) * 4);
  } else if (seekStyle === 'zigzag') {
    line(2, x, accent, i => mid + (Math.abs(((i - seekPhase * 25) % 12 + 12) % 12 - 6) - 3) * 1.4, 2.5);
  } else if (seekStyle === 'bars') {
    ctx.fillStyle = accent;
    for (let i = 2; i < x; i += 5) {
      const size = 4 + Math.abs(Math.sin(i * 0.9 + seekPhase * 7)) * (h - 6);
      ctx.fillRect(i, mid - size / 2, 3, size);
    }
  } else if (seekStyle === 'dots') {
    for (let i = 4; i < x; i += 8) dot(i, mid + Math.sin(i / 10 - seekPhase * 8) * 4, 2.3, accent);
  } else if (seekStyle === 'rainbow') {
    for (let i = 2; i < x; i += 3) line(i, Math.min(i + 3, x), `hsl(${(i * 2 - seekPhase * 120) % 360} 95% 68%)`, () => mid, 5);
  } else if (seekStyle === 'comet') {
    const tail = ctx.createLinearGradient(Math.max(0, x - 90), 0, x, 0);
    tail.addColorStop(0, 'transparent');
    tail.addColorStop(1, accent);
    line(2, x, '#ffffff70', () => mid, 2);
    line(Math.max(2, x - 90), x, tail, () => mid, 6);
    for (let i = 0; i < 6; i++) {
      const age = (seekPhase * 1.6 + i / 6) % 1;
      if (x - age * 60 > 2) dot(x - age * 60, mid + Math.sin(i * 9) * age * 8, 2 * (1 - age), '#fff');
    }
  } else {
    line(2, x, '#fff');
  }
  dot(x, mid, 5, '#fff');
}
requestAnimationFrame(drawSeek);

// Cập nhật lời theo thời gian bài đang phát
setInterval(() => {
  if (activeSource !== 'yt' || !ytPlayer?.getPlayerState || ytPlayer.getPlayerState() !== 1) return;
  const time = ytPlayer.getCurrentTime();
  const total = ytPlayer.getDuration();
  if (repeatOne && total > 5 && total - time < 1) ytPlayer.seekTo(0, true); // giữ nguyên bài kể cả trong playlist
  syncLyricsTime(time);
}, 200);

// 8. NHẠC SPOTIFY / YOUTUBE EMBED THỦ CÔNG
function embedLink(text) {
  let url;
  try {
    url = new URL(text.trim());
  } catch {
    return null;
  }

  const spHost = ['open', 'spotify', 'com'].join('.');
  if (url.hostname === spHost) {
    const match = url.pathname.match(/\/(track|playlist|album|artist|episode|show)\/([\w-]+)/);
    return match ? `https://${spHost}/embed/${match[1]}/${match[2]}` : null;
  }

  if (!/(^|\.)(youtube\.com|youtu\.be)$/.test(url.hostname)) return null;

  const ytEmbed = ['https://www', 'youtube', 'com/embed/'].join('.');
  const list = url.searchParams.get('list');
  const video = url.hostname === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v');
  if (video) {
    return `${ytEmbed}${encodeURIComponent(video)}${list ? `?list=${encodeURIComponent(list)}` : ''}`;
  }
  return list ? `${ytEmbed}videoseries?list=${encodeURIComponent(list)}` : null;
}

function playLink(text, autoplay = true) {
  const src = embedLink(text);
  const player = $('#player');
  if (!src) {
    $('#msg').textContent = 'Invalid YouTube / Spotify URL.';
    player.hidden = true;
    return;
  }
  if (location.protocol === 'file:' && src.includes('youtube')) {
    $('#msg').textContent = 'YouTube blocks file:// playback.';
    player.hidden = true;
    return;
  }
  $('#msg').textContent = '';
  save('music', text);
  if (src.includes('youtube')) {
    const url = new URL(src);
    const video = url.pathname.split('/').pop();
    const list = url.searchParams.get('list');
    ytQueue = [];
    playYouTube(list ? { list, autoplay } : { video, autoplay });
    return;
  }
  stopYouTube();
  activeSource = 'spotify';
  player.src = src;
  player.hidden = false;
}

$('#music')?.addEventListener('submit', event => {
  event.preventDefault();
  playLink($('#link').value);
});

const previousMusic = load('music', '');
if (previousMusic && $('#link')) {
  $('#link').value = previousMusic;
  playLink(previousMusic, false);
}

// 9. ÂM THANH MÔI TRƯỜNG (AMBIENT AUDIO)
let audioContext = null, masterGain = null, analyser = null;
const effects = {};

function ensureAudio() {
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return false;
    audioContext = new AudioCtor();
    masterGain = audioContext.createGain();
    masterGain.gain.value = Number($('#master').value);

    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    masterGain.connect(analyser);
    analyser.connect(audioContext.destination);
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return true;
}

function makeNoise(kind) {
  const length = audioContext.sampleRate * 4;
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, smooth = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.0990460;
    b1 = 0.96300 * b1 + white * 0.2965164;
    b2 = 0.57000 * b2 + white * 1.0526913;
    const pink = (b0 + b1 + b2 + white * 0.1848) * 0.18;
    smooth = (smooth + 0.02 * white) / 1.02;

    data[i] = kind === 'rain'
      ? pink * 1.15
      : kind === 'fire'
        ? smooth * 1.8 + (Math.random() < 0.0004 ? white * 0.55 : 0)
        : smooth * 2.8;
  }

  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();

  source.buffer = buffer;
  source.loop = true;
  filter.type = kind === 'wind' ? 'bandpass' : 'lowpass';
  filter.frequency.value = { rain: 1900, wave: 480, fire: 2800, wind: 380 }[kind] || 1100;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  source.start();

  if (kind === 'wave' || kind === 'wind') {
    const lfo = audioContext.createOscillator();
    const depth = audioContext.createGain();
    lfo.frequency.value = kind === 'wave' ? 0.11 : 0.16;
    depth.gain.value = 0.35;
    lfo.connect(depth);
    depth.connect(gain.gain);
    lfo.start();
  }
  return gain;
}
function playTone(startFreq, endFreq, duration, volume, destination = masterGain) {
  if (!ensureAudio() || !destination) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;

  oscillator.frequency.setValueAtTime(startFreq, now);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), now + duration);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  oscillator.connect(gain);
  gain.connect(destination);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

const rand = (min, max) => min + Math.random() * (max - min);

function every(ms, callback) {
  const gain = audioContext.createGain();
  gain.connect(masterGain);
  setInterval(() => {
    if (gain.gain.value > 0 && audioContext.state === 'running') callback(gain);
  }, ms);
  return gain;
}

const softEffects = {
  stream: () => every(85, g => { const f = rand(420, 1050); playTone(f, f * rand(1.15, 1.7), 0.1, 0.045, g); }),
  cricket: () => every(1100, g => [0, 90, 180].forEach(delay => setTimeout(() => playTone(4200, 4200, 0.055, 0.04, g), delay))),
  chime: () => every(1700, g => {
    if (Math.random() < 0.65) {
      const f = [523, 587, 659, 784, 880, 1047][Math.floor(rand(0, 6))];
      playTone(f, f, 2.2, 0.08, g);
    }
  }),
  bird: () => every(2400, g => {
    const f = rand(1900, 3000);
    [0, 140, 280].forEach(delay => setTimeout(() => playTone(f, f * 1.35, 0.12, 0.05, g), delay));
  }),
  purr: () => every(55, g => playTone(58, 48, 0.045, 0.15, g))
};

function setEffect(slider) {
  if (!ensureAudio()) return;
  const key = slider.dataset.fx;
  if (!effects[key]) {
    effects[key] = softEffects[key] ? softEffects[key]() : makeNoise(key);
  }
  effects[key].gain.value = Number(slider.value);
}

$$('[data-fx]').forEach(slider => slider.addEventListener('input', () => setEffect(slider)));

$('#master').addEventListener('input', () => {
  if (masterGain) masterGain.gain.value = Number($('#master').value);
  $('#mine').volume = Number($('#master').value);
});

function playBell() {
  if (!ensureAudio()) return;
  const frequency = Number($('#bell').value);
  [0, 380, 760].forEach((delay, index) => {
    const f = frequency * [1, 1.25, 1.5][index];
    setTimeout(() => playTone(f, f, 1.1, 0.22), delay);
  });
}
$('#test').addEventListener('click', playBell);

function tapSound() {
  if (!ensureAudio()) return;
  const presets = { drop: [500, 1300, 0.12], bubble: [250, 700, 0.18], wood: [320, 180, 0.07], soft: [1500, 1400, 0.04] };
  const [a, b, d] = presets[$('#tapkind').value] || presets.drop;
  playTone(a, b, d, 0.08);
}

document.addEventListener('click', event => {
  if (event.target.closest('button') && $('#click').checked) tapSound();
});
// Custom Mini Audio cho file âm thanh nền tự chọn
const mineAudio = $('#mine');
const mineBox = $('#mine-player');
const minePlay = $('#mine-play');
const mineSeek = $('#mine-seek');

$('#myfx').addEventListener('change', event => {
  const file = event.target.files ? event.target.files[0] : null;
  if (!file) return;
  showName('myfx-label', file.name);
  $('#mine-title').textContent = file.name.replace(/\.\w+$/, '');
  if (mineAudio.dataset.objectUrl) URL.revokeObjectURL(mineAudio.dataset.objectUrl);
  const objectUrl = URL.createObjectURL(file);
  mineAudio.dataset.objectUrl = objectUrl;
  mineAudio.src = objectUrl;
  mineAudio.volume = Number($('#master').value);
  mineBox.hidden = false;
  mineAudio.play().then(() => { minePlay.textContent = '⏸'; }).catch(() => { minePlay.textContent = '▶'; });
});

minePlay?.addEventListener('click', () => {
  if (mineAudio.paused) {
    mineAudio.play().then(() => { minePlay.textContent = '⏸'; }).catch(() => {});
  } else {
    mineAudio.pause();
    minePlay.textContent = '▶';
  }
});

mineAudio.addEventListener('timeupdate', () => {
  if (!mineAudio.duration) return;
  $('#mine-cur').textContent = formatTime(Math.floor(mineAudio.currentTime));
  $('#mine-dur').textContent = formatTime(Math.floor(mineAudio.duration));
  mineSeek.value = (mineAudio.currentTime / mineAudio.duration) * 100;
});

mineSeek?.addEventListener('input', () => {
  if (!mineAudio.duration) return;
  mineAudio.currentTime = (Number(mineSeek.value) / 100) * mineAudio.duration;
});

$('#mine-clear')?.addEventListener('click', () => {
  mineAudio.pause();
  mineAudio.removeAttribute('src');
  mineBox.hidden = true;
  $('#myfx').value = '';
  showName('myfx-label', '');
});

// 10. VISUALIZER SÓNG NHẠC BÊN TRÁI
const vizCanvas = $('#viz-canvas');
const vizCtx = vizCanvas.getContext('2d');
let songSourceConnected = false;

function connectSongToVisualizer() {
  if (songSourceConnected || !ensureAudio()) return;
  try {
    const src = audioContext.createMediaElementSource($('#song'));
    src.connect(analyser);
    songSourceConnected = true;
  } catch {}
}

const BARS = 64;
const levels = new Array(BARS).fill(0);
const peaks = new Array(BARS).fill(0);
let spectrum = null;

function drawVisualizer() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const w = vizCanvas.clientWidth, h = vizCanvas.clientHeight;
  if (vizCanvas.width !== Math.round(w * ratio) || vizCanvas.height !== Math.round(h * ratio)) {
    vizCanvas.width = Math.round(w * ratio);
    vizCanvas.height = Math.round(h * ratio);
  }
  vizCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
  vizCtx.clearRect(0, 0, w, h);

  let real = false;
  if (analyser) {
    if (!spectrum) spectrum = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(spectrum);
    real = spectrum.some(v => v > 12);
  }
  // YouTube không cho đọc âm thanh trong khung phát, nên cột được mô phỏng theo nhịp
  const simulated = !real && activeSource === 'yt' && ytPlayer?.getPlayerState?.() === 1;
  const time = simulated ? ytPlayer.getCurrentTime() : 0;
  const beat = Math.pow(1 - (performance.now() / 500) % 1, 3);

  const gap = w < 500 ? 2 : 4;
  const barW = (w - gap * (BARS - 1)) / BARS;
  vizCtx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#83d9ff';

  for (let i = 0; i < BARS; i++) {
    let target = 0;
    if (real) target = spectrum[Math.floor(i * spectrum.length * 0.75 / BARS)] / 255;
    else if (simulated) {
      const bass = Math.max(0, 1 - i / 18) * beat * 0.55;
      const mid = Math.abs(Math.sin(time * 7 + i * 1.7) * Math.sin(time * 3.1 + i * 0.6));
      target = Math.min(1, bass + mid * (0.75 - i / BARS * 0.4) + Math.random() * 0.15);
    }
    levels[i] += (target - levels[i]) * (target > levels[i] ? 0.55 : 0.14);
    peaks[i] = Math.max(levels[i], peaks[i] - 0.012);

    const x = i * (barW + gap);
    const barH = Math.max(3, levels[i] * (h - 6));
    vizCtx.beginPath();
    vizCtx.roundRect(x, h - barH, barW, barH, Math.min(3, barW / 2));
    vizCtx.fill();
    vizCtx.fillRect(x, h - Math.max(3, peaks[i] * (h - 6)) - 4, barW, 2);
  }
  requestAnimationFrame(drawVisualizer);
}
drawVisualizer();

// 11. LƯU TRỮ HÌNH NỀN & PLAYLIST BẰNG INDEXEDDB
function database(mode, operation) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('gochoc', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('bg')) db.createObjectStore('bg');
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction('bg', mode);
      const store = transaction.objectStore('bg');
      let req;
      try {
        req = operation(store);
      } catch (error) {
        db.close();
        reject(error);
        return;
      }
      req.onsuccess = () => {
        const result = req.result;
        db.close();
        resolve(result);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    };
  });
}

let backgroundUrl = '';
function applyBackground(file) {
  const video = $('#bgv');
  if (backgroundUrl) URL.revokeObjectURL(backgroundUrl);
  backgroundUrl = '';

  if (!file) {
    video.pause();
    video.removeAttribute('src');
    video.hidden = true;
    document.body.style.backgroundImage = '';
    showName('bgfile-label', '');
    return;
  }

  showName('bgfile-label', file.name || 'Custom Backdrop');
  backgroundUrl = URL.createObjectURL(file);
  if (file.type.startsWith('video/')) {
    document.body.style.backgroundImage = '';
    video.src = backgroundUrl;
    video.hidden = false;
    video.muted = !$('#vsound').checked;
    video.play().catch(() => {
      $('#bgmsg').textContent = 'Click anywhere on the page to start video playback.';
    });
  } else {
    video.pause();
    video.removeAttribute('src');
    video.hidden = true;
    document.body.style.backgroundImage = `url("${backgroundUrl}")`;
  }
  $('#bgmsg').textContent = '';
}

$('#bgfile').addEventListener('change', async event => {
  const file = event.target.files ? event.target.files[0] : null;
  if (!file) return;
  applyBackground(file);
  try {
    await database('readwrite', store => store.put(file, 'file'));
  } catch {}
});

$('#nobg').addEventListener('click', async () => {
  applyBackground(null);
  $('#bgfile').value = '';
  try {
    await database('readwrite', store => store.delete('file'));
  } catch {}
});

$('#vsound').addEventListener('change', () => { $('#bgv').muted = !$('#vsound').checked; });

// Trình duyệt chặn tự phát video có tiếng, nên phát lại ở lần chạm đầu
document.addEventListener('click', () => {
  const video = $('#bgv');
  if (!video.hidden && video.paused) {
    video.play().then(() => { $('#bgmsg').textContent = ''; }).catch(() => {});
  }
});

function updateVideoLook() {
  $('#bgv').style.filter = `blur(${Number($('#bblur').value)}px)`;
  $('#bgv').playbackRate = Number($('#speed').value) / 100;
}

$('#bblur').addEventListener('input', updateVideoLook);
$('#speed').addEventListener('input', updateVideoLook);
$('#bgv').addEventListener('loadeddata', updateVideoLook);

database('readonly', store => store.get('file'))
  .then(file => { if (file) applyBackground(file); })
  .catch(() => {});

// 12. HIỆU ỨNG GỢN NƯỚC & MƯA RƠI TRÊN CANVAS
document.addEventListener('pointerdown', event => {
  if (event.target.closest('input,select,textarea,audio,button,.glass-select,.wheel-card')) return;
  const ripple = document.createElement('i');
  ripple.className = 'drop';
  ripple.style.left = event.clientX + 'px';
  ripple.style.top = event.clientY + 'px';
  document.body.append(ripple);
  setTimeout(() => ripple.remove(), 700);
});

const canvas = $('#sky');
const context = canvas.getContext('2d');
const rainDrops = Array.from({ length: 260 }, () => ({
  x: Math.random(),
  y: Math.random(),
  speed: rand(0.006, 0.018)
}));

function resizeCanvas() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}
addEventListener('resize', resizeCanvas);
resizeCanvas();

function animateRain() {
  context.clearRect(0, 0, innerWidth, innerHeight);
  const amount = Math.round(Number($('#rain').value) * 2.6);
  const light = document.documentElement.dataset.theme === 'light';
  context.strokeStyle = light ? '#47608a66' : '#dbeaff66';
  context.lineWidth = 1;
  context.beginPath();

  rainDrops.slice(0, amount).forEach(drop => {
    drop.y = (drop.y + drop.speed) % 1;
    const x = drop.x * innerWidth;
    const y = drop.y * innerHeight;
    context.moveTo(x, y);
    context.lineTo(x - 2, y + drop.speed * 900);
  });

  context.stroke();
  requestAnimationFrame(animateRain);
}
animateRain();

// 13. CHỌN GIAO DIỆN (THEMES)
function setTheme(theme) {
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  save('theme', theme);
  $$('[data-th]').forEach(button => button.classList.toggle('on', button.dataset.th === theme));
}

$$('[data-th]').forEach(button => button.addEventListener('click', () => setTheme(button.dataset.th)));
setTheme(load('theme', ''));
// 14. PLAYLIST + MINI PLAYER GÓC PHẢI ĐỒNG BỘ 2 CHIỀU
let songs = new Array(), currentSong = -1, shuffle = false, currentSongUrl = '';
const songPlayer = $('#song');
const gpPlay = $('#gp-play');
const gpSeek = $('#gp-seek');
const gpVol = $('#gp-vol');
const gpDisc = $('#gp-disc');

const miniPlayer = $('#mini-player');
const mpPlay = $('#mp-play');
const mpDisc = $('#mp-disc');

function saveSongs() {
  return database('readwrite', store => store.put(songs, 'songs')).catch(() => {});
}

function updatePlayerUI() {
  const playing = !songPlayer.paused && Boolean(songPlayer.src);
  const icon = playing ? '⏸' : '▶';
  gpPlay.textContent = icon;
  mpPlay.textContent = icon;
  gpDisc.classList.toggle('spinning', playing);
  mpDisc.classList.toggle('spinning', playing);
}

function renderQueue() {
  const queue = $('#queue');
  queue.replaceChildren();
  miniPlayer.hidden = songs.length === 0;

  if (!songs.length) {
    const empty = document.createElement('li');
    empty.textContent = t('no_song');
    queue.append(empty);
    showName('gp-title', '');
    $('#mp-title').textContent = t('no_song');
    showName('songs-label', '');
    return;
  }

  showName('songs-label', `${songs.length} audio`);
  if (currentSong === -1) {
    const firstTitle = songs[0].name.replace(/\.\w+$/, '');
    showName('gp-title', firstTitle);
    $('#mp-title').textContent = firstTitle;
  }

  songs.forEach((file, index) => {
    const li = document.createElement('li');
    const name = document.createElement('span');
    const remove = document.createElement('button');

    name.textContent = (index === currentSong ? '▶ ' : '') + file.name.replace(/\.\w+$/, '');
    name.addEventListener('click', () => playSong(index));
    name.style.cursor = 'pointer';

    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'Remove');
    remove.addEventListener('click', () => {
      songs.splice(index, 1);
      if (index === currentSong) {
        songPlayer.pause();
        songPlayer.removeAttribute('src');
        currentSong = -1;
        $('#gp-cur').textContent = '00:00';
        $('#gp-dur').textContent = '00:00';
        $('#mp-time').textContent = '00:00';
        gpSeek.value = 0;
        updatePlayerUI();
      } else if (index < currentSong) {
        currentSong--;
      }
      saveSongs();
      renderQueue();
    });

    li.append(name, remove);
    queue.append(li);
  });
}

function playSong(index) {
  if (!songs.length) return;
  connectSongToVisualizer();
  currentSong = (index + songs.length) % songs.length;
  if (currentSongUrl) URL.revokeObjectURL(currentSongUrl);
  currentSongUrl = URL.createObjectURL(songs[currentSong]);
  songPlayer.src = currentSongUrl;
  songPlayer.volume = Number(gpVol.value);

  const cleanTitle = songs[currentSong].name.replace(/\.\w+$/, '');
  showName('gp-title', cleanTitle);
  $('#mp-title').textContent = cleanTitle;
  fetchLyrics(cleanTitle);

  songPlayer.play().then(updatePlayerUI).catch(updatePlayerUI);
  renderQueue();
}

function nextSong(direction = 1) {
  if (!songs.length) return;
  const index = shuffle ? Math.floor(Math.random() * songs.length) : currentSong + direction;
  playSong(index < 0 ? songs.length - 1 : index);
}

function toggleMainSong() {
  if (!songs.length) return;
  if (currentSong === -1) {
    playSong(0);
    return;
  }
  connectSongToVisualizer();
  if (songPlayer.paused) {
    songPlayer.play().then(updatePlayerUI).catch(() => {});
  } else {
    songPlayer.pause();
    updatePlayerUI();
  }
}

gpPlay.addEventListener('click', toggleMainSong);
mpPlay.addEventListener('click', toggleMainSong);
$('#mp-prev').addEventListener('click', () => nextSong(-1));
$('#mp-next').addEventListener('click', () => nextSong(1));

songPlayer.addEventListener('play', () => {
  activeSource = 'local';
  ytPlayer?.pauseVideo?.();
  updatePlayerUI();
});
songPlayer.addEventListener('pause', updatePlayerUI);

songPlayer.addEventListener('timeupdate', () => {
  if (!songPlayer.duration) return;
  const curStr = formatTime(Math.floor(songPlayer.currentTime));
  const durStr = formatTime(Math.floor(songPlayer.duration));
  $('#gp-cur').textContent = curStr;
  $('#gp-dur').textContent = durStr;
  $('#mp-time').textContent = `${curStr} / ${durStr}`;
  gpSeek.value = (songPlayer.currentTime / songPlayer.duration) * 100;
  syncLyricsTime(songPlayer.currentTime);
});

gpSeek.addEventListener('input', () => {
  if (!songPlayer.duration) return;
  songPlayer.currentTime = (Number(gpSeek.value) / 100) * songPlayer.duration;
});

gpVol.addEventListener('input', () => {
  songPlayer.volume = Number(gpVol.value);
});

$('#songs').addEventListener('change', event => {
  const files = event.target.files ? Array.from(event.target.files) : new Array();
  if (!files.length) return;
  songs.push(...files);
  event.target.value = '';
  saveSongs();
  renderQueue();
});

$('#prev').addEventListener('click', () => nextSong(-1));
$('#next').addEventListener('click', () => nextSong(1));
$('#shuffle').addEventListener('click', () => {
  shuffle = !shuffle;
  $('#shuffle').classList.toggle('on', shuffle);
});
songPlayer.addEventListener('ended', () => (repeatOne ? playSong(currentSong) : nextSong(1)));

database('readonly', store => store.get('songs'))
  .then(saved => {
    songs = saved || new Array();
    renderQueue();
  })
  .catch(renderQueue);

applyLanguage(load('lang', 'vi'));
// 15. TÍCH HỢP YOUTUBE & YOUTUBE MUSIC (OAUTH 2.0)
const YT_CLIENT_ID = '621846175697-34j5jlq39jlotv3pgm4t3bhg507abdjr.' + ['apps', 'googleusercontent', 'com'].join('.');
const YT_REDIRECT = 'https://hx2t1.' + ['github', 'io/chill-study-corner/'].join('.');
const G_API = ['www', 'googleapis', 'com'].join('.');
const G_AUTH = ['accounts', 'google', 'com'].join('.');
const YT_SCOPE = `https://${G_API}/auth/youtube.readonly`;

let ytToken = load('yt_token', '');
let ytExpiry = load('yt_expiry', 0);

function loginYouTube() {
  const authUrl = new URL(`https://${G_AUTH}/o/oauth2/v2/auth`);
  authUrl.search = new URLSearchParams({
    client_id: YT_CLIENT_ID,
    redirect_uri: YT_REDIRECT,
    response_type: 'token',
    scope: YT_SCOPE,
    include_granted_scopes: 'true',
    prompt: 'consent'
  });
  location.href = authUrl.toString();
}

function handleYouTubeCallback() {
  if (!location.hash.includes('access_token=')) return;
  const params = new URLSearchParams(location.hash.slice(1));
  const token = params.get('access_token');
  const expiresIn = Number(params.get('expires_in')) || 3500;
  if (token) {
    ytToken = token;
    ytExpiry = Date.now() + (expiresIn - 60) * 1000;
    save('yt_token', ytToken);
    save('yt_expiry', ytExpiry);
    history.replaceState({}, document.title, YT_REDIRECT);
    openPanel('music');
  }
}

async function youtubeFetch(endpoint) {
  if (!ytToken || Date.now() > ytExpiry) {
    logoutYouTube();
    return null;
  }
  try {
    const res = await fetch(`https://${G_API}/youtube/v3${endpoint}`, {
      headers: { Authorization: 'Bearer ' + ytToken }
    });
    if (res.status === 401) {
      logoutYouTube();
      return null;
    }
    const data = await res.json();
    if (!res.ok) {
      showYouTubeMessage(res.status === 403
        ? 'YouTube từ chối yêu cầu (có thể đã hết lượt trong ngày).'
        : 'YouTube đang báo lỗi, thử lại sau nha.');
      return null;
    }
    return data;
  } catch {
    showYouTubeMessage('Không kết nối được YouTube, kiểm tra mạng nha.');
    return null;
  }
}

function logoutYouTube() {
  ytToken = '';
  ytExpiry = 0;
  save('yt_token', '');
  save('yt_expiry', 0);
  updateYouTubeUI();
}

async function updateYouTubeUI() {
  const loggedIn = Boolean(ytToken && Date.now() < ytExpiry);
  $('#yt-login-btn').hidden = loggedIn;
  $('#yt-user-bar').hidden = !loggedIn;
  $('#yt-studio').hidden = !loggedIn;

  if (loggedIn) {
    const ch = await youtubeFetch('/channels?part=snippet&mine=true');
    const title = ch && ch.items && ch.items[0] && ch.items[0].snippet ? ch.items[0].snippet.title : '';
    $('#yt-user-name').textContent = title ? `🔴 ${title}` : '🔴 Đã kết nối YouTube';
    loadMyYouTubePlaylists();
  }
}

// YouTube trả tiêu đề dạng &amp; &#39; nên cần giải mã
const decodeText = s => new DOMParser().parseFromString(s || '', 'text/html').documentElement.textContent;

const toTrack = item => ({ id: item.id.videoId, title: decodeText(item.snippet.title) });

function showYouTubeMessage(text) {
  const li = document.createElement('li');
  li.textContent = text;
  $('#yt-results').replaceChildren(li);
}

function renderYouTubeItems(items, type) {
  const list = $('#yt-results');
  list.replaceChildren();
  if (!items || !items.length) {
    const li = document.createElement('li');
    li.textContent = 'Không tìm thấy kết quả.';
    list.append(li);
    return;
  }

  items.forEach(item => {
    const snip = item.snippet;
    if (!snip) return;
    const id = type === 'video' ? item.id.videoId : item.id;
    const thumb = (snip.thumbnails && snip.thumbnails.default && snip.thumbnails.default.url) || 'logo.png';
    const sub = type === 'video' ? snip.channelTitle : `${(item.contentDetails && item.contentDetails.itemCount) || 0} video`;

    const li = document.createElement('li');
    const img = document.createElement('img');
    img.src = thumb;
    img.className = 'sp-thumb';
    img.alt = '';

    const meta = document.createElement('div');
    meta.className = 'sp-track-meta';
    const title = decodeText(snip.title);
    [['sp-track-name', title], ['sp-track-sub', decodeText(sub)]].forEach(([cls, text]) => {
      const div = document.createElement('div');
      div.className = cls;
      div.textContent = text;
      meta.append(div);
    });

    li.append(img, meta);
    li.addEventListener('click', () => {
      ytQueue = type === 'video' ? items.map(toTrack) : [];
      ytPlayed.clear();
      playYouTube(type === 'video' ? { video: id, autoplay: true } : { list: id, autoplay: true });
    });
    list.append(li);
  });
}

async function searchYouTube(q) {
  if (!q.trim()) return;
  $('#yt-tab-search').classList.add('on');
  $('#yt-tab-playlists').classList.remove('on');
  const data = await youtubeFetch(`/search?part=snippet&type=video&videoCategoryId=10&videoEmbeddable=true&maxResults=25&q=${encodeURIComponent(q)}`);
  if (data && data.items) renderYouTubeItems(data.items, 'video');
}

async function loadMyYouTubePlaylists() {
  $('#yt-tab-playlists').classList.add('on');
  $('#yt-tab-search').classList.remove('on');
  const data = await youtubeFetch('/playlists?part=snippet,contentDetails&mine=true&maxResults=25');
  if (data && data.items) renderYouTubeItems(data.items, 'playlist');
}

$('#yt-login-btn')?.addEventListener('click', loginYouTube);
$('#yt-logout-btn')?.addEventListener('click', logoutYouTube);
$('#yt-search-form')?.addEventListener('submit', e => {
  e.preventDefault();
  searchYouTube($('#yt-query').value);
});
$('#yt-tab-playlists')?.addEventListener('click', loadMyYouTubePlaylists);
$('#yt-tab-search')?.addEventListener('click', () => {
  const q = $('#yt-query').value;
  if (q.trim()) searchYouTube(q);
});

handleYouTubeCallback();
updateYouTubeUI();

// 22. CHỌN BẢN LỜI KHÁC KHI BỊ LỆCH
function showVersions(versions, hit, duration, query, clean) {
  const select = $('#lyric-version');
  const length = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  select.replaceChildren(...versions.slice(0, 10).map((v, i) =>
    new Option(`Bản ${i + 1} · ${v.artistName || ''} · ${length(v.duration || 0)}`, v.id, false, v.id === hit?.id)));
  select.hidden = versions.length < 2;
  select.onchange = () => {
    save('version:' + clean, Number(select.value));
    fetchLyrics(query, duration);
  };
  const off = duration && hit?.duration ? Math.abs(hit.duration - duration) : 0;
  $('#lyric-warn').textContent = off > 4
    ? `Bản lời này dài lệch ${Math.round(off)} giây so với bài đang phát. Thử bản khác hoặc bấm "Khớp lời".` : '';
}

// 23. NHIỀU ÂM BÁO
const ALARMS = { // [tần số, bắt đầu lúc, kéo dài]
  bell: [[880, 0, 1.2], [660, .5, 1.4]],
  digital: [[1500, 0, .12], [1500, .2, .12], [1500, .4, .12], [1500, .9, .12], [1500, 1.1, .12]],
  chime: [[1047, 0, 1], [1319, .25, 1], [1568, .5, 1], [2093, .75, 1.6]],
  marimba: [[523, 0, .3], [659, .18, .3], [784, .36, .3], [659, .54, .5]],
  bird: [[2400, 0, .1], [3100, .12, .1], [2600, .3, .08], [3300, .42, .16]],
  arcade: [[440, 0, .1], [554, .1, .1], [659, .2, .1], [880, .3, .4]],
  gong: [[110, 0, 3], [165, 0, 2.5], [233, .02, 2]]
};
function playAlarm() {
  ensureAudio();
  const ctx = masterGain.context;
  (ALARMS[$('#alarm').value] || ALARMS.bell).forEach(([freq, at, length]) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), start = ctx.currentTime + at;
    osc.type = $('#alarm').value === 'arcade' ? 'square' : 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(osc.type === 'square' ? .12 : .35, start + .02);
    gain.gain.exponentialRampToValueAtTime(.0001, start + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length);
  });
}
syncGlassSelectUI($('.glass-select[data-select="alarm"]'), load('alarm', 'bell'));
$('#alarm').addEventListener('change', () => { save('alarm', $('#alarm').value); playAlarm(); });

// 24. TAB NHẠC ONLINE / PLAYLIST
$$('[data-tab]').forEach(b => b.addEventListener('click', () => {
  $('#p-music').classList.toggle('show-library', b.dataset.tab === 'library');
  $$('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
}));

// 25. PHẢN HỒI (soạn sẵn thư Gmail)
$('#fb-open').addEventListener('click', () => $('#fb').showModal());
$('#fb-close').addEventListener('click', () => $('#fb').close());
$('#fb').addEventListener('keydown', e => e.stopPropagation());
$('#fb-form').addEventListener('submit', e => {
  e.preventDefault();
  const to = 'goilahai2202@gmail.com';
  const subject = encodeURIComponent('Phản hồi Chill Study Corner');
  const body = encodeURIComponent($('#fb-text').value);
  const phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent));
  // máy tính mở Gmail web, điện thoại và máy tính bảng mở app email
  if (phone) location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  else window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`, '_blank', 'noopener');
  $('#fb-msg').textContent = 'Đã soạn sẵn thư, bạn bấm Gửi trong Gmail nha.';
});

// 26. DỊCH CÁC CHỮ CÒN LẠI SANG TIẾNG ANH
const EN = Object.fromEntries(`Liên kết YouTube / YouTube Music=Connect YouTube / YouTube Music
Hoặc dán link YouTube / Spotify thủ công=Or paste a YouTube / Spotify link
Kiểu thanh tua nhạc=Seek bar style
Sóng lượn=Wave
Đường thẳng=Line
Cột nhạc=Bars
Chấm nhảy=Dots
Cầu vồng=Rainbow
Sao chổi=Comet
Khớp lời=Sync lyrics
Giờ bấm vào câu đang hát=Now tap the line being sung
Lời chậm lại=Later
Lời nhanh lên=Earlier
Lịch=Plan
Lịch học=Study plan
Thêm vào lịch=Add to plan
Bắt đầu học lúc=Start at
Học xong lúc=Finish at
Đã học thật (7 ngày)=Actually studied (7 days)
Đếm ngược ngày thi=Exam countdown
Tên kỳ thi=Exam name
Lưu=Save
Môn học / việc cần làm=Subject / task
Phiên này học môn / việc gì?=What are you studying?
Chợt nhớ chuyện khác? Ghi vào đây=Distracted? Note it here
Cất=Keep
🎯 Chế độ tập trung=🎯 Focus mode
Thoát tập trung=Exit focus
🔔 Bật thông báo ngày thi=🔔 Exam notifications
🔔 Đã bật thông báo=🔔 Notifications on
Thêm vào lịch của máy=Add to device calendar
🔁 Lặp 1 bài: tắt=🔁 Repeat one: off
🔁 Lặp 1 bài: bật=🔁 Repeat one: on
Ngắt kết nối=Disconnect
Tìm=Search
Tìm bài hát, playlist trên YouTube Music...=Search songs and playlists...
Kết quả tìm kiếm=Results
Playlist của tôi=My playlists
Playlist của máy=Local playlist
Âm báo=Alarm
Chuông=Bell
Đồng hồ điện tử=Digital
Chuông gió=Chimes
Gõ gỗ=Marimba
Chim hót=Birds
Trò chơi=Arcade
Cồng=Gong
Phản hồi=Feedback
Góp ý cho web=Send feedback
Đây là web thử nghiệm nên còn trục trặc và sai sót trong quá trình phát triển. Mong bạn cho ý kiến để chúng tôi cải thiện thêm.=This is an experimental site, so expect some bugs. Please tell us how to improve it.
Gmail của bạn=Your Gmail
Viết phản hồi=Your feedback
Gửi bằng Gmail=Send with Gmail
Đã soạn sẵn thư, bạn bấm Gửi trong Gmail nha.=Your email is ready. Press Send in Gmail.
Góc học chill được tạo ra để giúp bạn ngồi vào bàn nhẹ nhàng hơn: hẹn giờ học và nghỉ, lên lịch trong tuần, ghi việc cần làm và nghe nhạc ngay trên một trang.=Chill Study Corner makes it easier to sit down and study: focus timer, weekly plan, to-do list and music on one page.
Thứ 2=Monday
Thứ 3=Tuesday
Thứ 4=Wednesday
Thứ 5=Thursday
Thứ 6=Friday
Thứ 7=Saturday
Chủ nhật=Sunday`.split('\n').map(line => line.split('=')));
const PATTERNS = [
  [/^🔥 (\d+) ngày liên tục · hôm nay (\d+) phút$/, '🔥 $1-day streak · $2 min today'],
  [/^→ Học (\d+) giờ (\d+) phút$/, '→ $1 h $2 min'],
  [/^Thêm lịch: ghi tên môn.*$/, 'Type a subject, pick a day, then the start and finish time.'],
  [/^(\d+) phiên · (\d+) phút$/, '$1 sessions · $2 min']
];
const originals = new WeakMap();
function swap(node, key, value, write) {
  const store = originals.get(node) || {};
  originals.set(node, store);
  const saved = store[key];
  const source = saved && value === saved.out ? saved.src : value;
  const text = source.trim().replace(/\s+/g, ' ');
  let out = source;
  if (currentLang === 'en') {
    const found = EN[text] || PATTERNS.reduce((r, [re, to]) => r || (re.test(text) && text.replace(re, to)), '');
    if (found) out = source.replace(source.trim(), () => found);
  }
  store[key] = { src: source, out };
  if (out !== value) write(out);
}
function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.parentElement.closest('script, #list, #notes, #day-list, #lyrics-body, #yt-results, .lang-pill, .glass-select[data-select="lang"]')) {
      swap(n, 'text', n.nodeValue, v => { n.nodeValue = v; });
    }
  }
  $$('[placeholder]').forEach(el => swap(el, 'ph', el.placeholder, v => { el.placeholder = v; }));
}
let translateQueued = false;
new MutationObserver(() => {
  if (translateQueued) return;
  translateQueued = true;
  requestAnimationFrame(() => { translateQueued = false; translatePage(); });
}).observe(document.body, { subtree: true, childList: true, characterData: true });
translatePage();
