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
  if (typeof renderStats === 'function') renderStats();
  if (typeof renderTimer === 'function') renderTimer();
}

$$('.glass-select').forEach(wrap => {
  const trigger = wrap.querySelector('.gs-trigger');
  const name = wrap.dataset.select;

  trigger?.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = wrap.classList.contains('open');
    $$('.glass-select.open').forEach(w => w.classList.remove('open'));
    if (!isOpen) wrap.classList.add('open');
  });

  wrap.querySelectorAll('.gs-menu button').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const val = btn.dataset.val;
      syncGlassSelectUI(wrap, val);
      wrap.classList.remove('open');
      if (name === 'lang') applyLanguage(val);
      else save('setting:' + name, val);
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
openPanel(load('activePanel', 'timer'));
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
const todayKey = () => 'stats:' + new Date().toISOString().slice(0, 10);
let stats = load(todayKey(), { sessions: 0, minutes: 0 });

function renderStats() {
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
    playBell();
    if (isStudy) {
      stats.sessions += 1;
      stats.minutes += Math.max(1, Number($('#study').value) || 25);
      save(todayKey(), stats);
      renderStats();
    }
    setMode(!isStudy);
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

async function fetchLyrics(query) {
  const clean = query.replace(/\(.*?\)|\[.*?\]|official|mv|lyrics|audio|video|hd|4k/gi, '').trim();
  if (!clean) return;
  $('#lyrics-song-title').textContent = clean;
  $('#lyrics-query').value = clean;
  lyricsBody.innerHTML = '<p class="lyric-placeholder">⏳ ...</p>';
  syncedLyrics = new Array();
  activeLyricIdx = -1;

  try {
    const apiHost = ['https://lrclib', 'net/api/search?q='].join('.');
    const res = await fetch(apiHost + encodeURIComponent(clean));
    const data = await res.json();
    const hit = data.find(x => x.syncedLyrics) || data.find(x => x.plainLyrics);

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
          if ($('#song').src) $('#song').currentTime = line.time;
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
    lyricsBody.innerHTML = `<p class="lyric-placeholder">${t('lyrics_hint')}</p>`;
  }
}

$('#lyrics-find-btn')?.addEventListener('click', () => fetchLyrics($('#lyrics-query').value));
$('#lyrics-query')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') fetchLyrics($('#lyrics-query').value);
});

function syncLyricsTime(currentTime) {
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
    if (all[idx]) all[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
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

function playLink(text) {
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
  player.src = src;
  player.hidden = false;
  save('music', text);
}

$('#music')?.addEventListener('submit', event => {
  event.preventDefault();
  playLink($('#link').value);
});

const previousMusic = load('music', '');
if (previousMusic && $('#link')) {
  $('#link').value = previousMusic;
  playLink(previousMusic);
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
    analyser.fftSize = 64;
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
  $('#myfx-label').textContent = file.name;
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
  $('#myfx-label').textContent = t('no_file');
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

function drawVisualizer() {
  vizCtx.clearRect(0, 0, vizCanvas.width, vizCanvas.height);
  const bars = 16;
  const gap = 3;
  const barW = (vizCanvas.width - gap * (bars - 1)) / bars;
  const data = new Uint8Array(analyser ? analyser.frequencyBinCount : bars);
  if (analyser) analyser.getByteFrequencyData(data);

  const isPlaying = !$('#song').paused || !$('#player').hidden || !mineAudio.paused;
  const time = Date.now() * 0.004;

  vizCtx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent') || '#83d9ff';

  for (let i = 0; i < bars; i++) {
    let val = data[i] || 0;
    if (val < 12) {
      const wave = Math.sin(time + i * 0.55) * 0.5 + 0.5;
      val = isPlaying ? 30 + wave * 110 : 18 + wave * 35;
    }
    const h = Math.max(4, (val / 255) * vizCanvas.height);
    const x = i * (barW + gap);
    const y = (vizCanvas.height - h) / 2;

    vizCtx.beginPath();
    vizCtx.roundRect(x, y, barW, h, 3);
    vizCtx.fill();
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
    $('#bgfile-label').textContent = t('no_file');
    return;
  }

  $('#bgfile-label').textContent = file.name || 'Custom Backdrop';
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
    $('#gp-title').textContent = t('no_song');
    $('#mp-title').textContent = t('no_song');
    $('#songs-label').textContent = t('no_file');
    return;
  }

  $('#songs-label').textContent = `${songs.length} audio`;
  if (currentSong === -1) {
    const firstTitle = songs[0].name.replace(/\.\w+$/, '');
    $('#gp-title').textContent = firstTitle;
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
  $('#gp-title').textContent = cleanTitle;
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

songPlayer.addEventListener('play', updatePlayerUI);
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
songPlayer.addEventListener('ended', () => nextSong(1));

database('readonly', store => store.get('songs'))
  .then(saved => {
    songs = saved || new Array();
    renderQueue();
  })
  .catch(renderQueue);

applyLanguage(currentLang);
// 15. TÍCH HỢP SPOTIFY OAUTH 2.0 PKCE (ĐĂNG NHẬP, TÌM KIẾM & PLAYLIST)
const SPOTIFY_CLIENT_ID = '866fb7895a66408e979a5ba64eb223b4';
const SP_HOST = ['spotify', 'com'].join('.');
const SPOTIFY_REDIRECT = 'https://hx2t1.' + ['github', 'io/chill-study-corner/'].join('.');
const SPOTIFY_SCOPES = 'user-read-private playlist-read-private playlist-read-collaborative';

let spToken = load('sp_token', '');
let spExpiry = load('sp_expiry', 0);

function generateRandomString(len) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const arr = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(arr, x => chars[x % chars.length]).join('');
}

async function sha256(plain) {
  const data = new TextEncoder().encode(plain);
  return crypto.subtle.digest('SHA-256', data);
}

function base64urlencode(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function loginSpotify() {
  const verifier = generateRandomString(64);
  localStorage.setItem('sp_verifier', verifier);
  const challenge = base64urlencode(await sha256(verifier));

  const authUrl = new URL(`https://accounts.${SP_HOST}/authorize`);
  authUrl.search = new URLSearchParams({
    response_type: 'code',
    client_id: SPOTIFY_CLIENT_ID,
    scope: SPOTIFY_SCOPES,
    code_challenge_method: 'S256',
    code_challenge: challenge,
    redirect_uri: SPOTIFY_REDIRECT
  });
  location.href = authUrl.toString();
}

async function handleSpotifyCallback() {
  const params = new URLSearchParams(location.search);
  const code = params.get('code');
  const verifier = localStorage.getItem('sp_verifier');
  if (!code || !verifier) return;

  history.replaceState({}, document.title, SPOTIFY_REDIRECT);
  try {
    const res = await fetch(`https://accounts.${SP_HOST}/api/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: SPOTIFY_CLIENT_ID,
        grant_type: 'authorization_code',
        code,
        redirect_uri: SPOTIFY_REDIRECT,
        code_verifier: verifier
      })
    });
    const data = await res.json();
    if (data.access_token) {
      spToken = data.access_token;
      spExpiry = Date.now() + (data.expires_in - 60) * 1000;
      save('sp_token', spToken);
      save('sp_expiry', spExpiry);
      localStorage.removeItem('sp_verifier');
      openPanel('music');
    }
  } catch {}
}

async function spotifyFetch(endpoint) {
  if (!spToken || Date.now() > spExpiry) return null;
  const res = await fetch(`https://api.${SP_HOST}/v1${endpoint}`, {
    headers: { Authorization: 'Bearer ' + spToken }
  });
  if (res.status === 401) {
    logoutSpotify();
    return null;
  }
  return res.json();
}

function logoutSpotify() {
  spToken = '';
  spExpiry = 0;
  save('sp_token', '');
  save('sp_expiry', 0);
  updateSpotifyUI();
}

async function updateSpotifyUI() {
  const loggedIn = Boolean(spToken && Date.now() < spExpiry);
  $('#sp-login-btn').hidden = loggedIn;
  $('#sp-user-bar').hidden = !loggedIn;
  $('#sp-studio').hidden = !loggedIn;

  if (loggedIn) {
    const me = await spotifyFetch('/me');
    if (me && me.display_name) {
      $('#sp-user-name').textContent = `🟢 ${me.display_name}`;
    }
    loadMySpotifyPlaylists();
  }
}

function playSpotifyEmbed(type, id, titleForLyrics) {
  const player = $('#player');
  player.src = `https://open.${SP_HOST}/embed/${type}/${id}?utm_source=generator&theme=0`;
  player.hidden = false;
  if (titleForLyrics && typeof fetchLyrics === 'function') {
    fetchLyrics(titleForLyrics);
  }
}

function renderSpotifyItems(items, type) {
  const list = $('#sp-results');
  list.replaceChildren();
  if (!items || !items.length) {
    const li = document.createElement('li');
    li.textContent = 'Không tìm thấy kết quả.';
    list.append(li);
    return;
  }

  items.forEach(item => {
    if (!item) return;
    const li = document.createElement('li');
    const imgUrl = (type === 'track' ? item.album?.images?.[2]?.url : item.images?.[0]?.url) || 'logo.png';
    const subText = type === 'track'
      ? item.artists.map(a => a.name).join(', ')
      : `${item.tracks?.total || 0} bài hát`;

    const img = document.createElement('img');
    img.src = imgUrl;
    img.className = 'sp-thumb';
    img.alt = '';

    const meta = document.createElement('div');
    meta.className = 'sp-track-meta';
    meta.innerHTML = `<div class="sp-track-name">${item.name}</div><div class="sp-track-sub">${subText}</div>`;

    li.append(img, meta);
    li.addEventListener('click', () => {
      const lyricQuery = type === 'track' ? `${item.name} ${subText}` : item.name;
      playSpotifyEmbed(type, item.id, lyricQuery);
    });
    list.append(li);
  });
}

async function searchSpotify(q) {
  if (!q.trim()) return;
  $('#sp-tab-search').classList.add('on');
  $('#sp-tab-playlists').classList.remove('on');
  const data = await spotifyFetch(`/search?type=track&limit=15&q=${encodeURIComponent(q)}`);
  if (data && data.tracks && data.tracks.items) renderSpotifyItems(data.tracks.items, 'track');
}

async function loadMySpotifyPlaylists() {
  $('#sp-tab-playlists').classList.add('on');
  $('#sp-tab-search').classList.remove('on');
  const data = await spotifyFetch('/me/playlists?limit=20');
  if (data && data.items) renderSpotifyItems(data.items, 'playlist');
}

$('#sp-login-btn')?.addEventListener('click', loginSpotify);
$('#sp-logout-btn')?.addEventListener('click', logoutSpotify);
$('#sp-search-form')?.addEventListener('submit', e => {
  e.preventDefault();
  searchSpotify($('#sp-query').value);
});
$('#sp-tab-playlists')?.addEventListener('click', loadMySpotifyPlaylists);
$('#sp-tab-search')?.addEventListener('click', () => {
  const q = $('#sp-query').value;
  if (q.trim()) searchSpotify(q);
});

handleSpotifyCallback().then(updateSpotifyUI);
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
  if (!ytToken || Date.now() > ytExpiry) return null;
  const res = await fetch(`https://${G_API}/youtube/v3${endpoint}`, {
    headers: { Authorization: 'Bearer ' + ytToken }
  });
  if (res.status === 401) {
    logoutYouTube();
    return null;
  }
  return res.json();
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

function playYouTubeEmbed(type, id, titleForLyrics) {
  const player = $('#player');
  const ytBase = ['https://www', 'youtube', 'com/embed/'].join('.');
  player.src = type === 'video'
    ? `${ytBase}${encodeURIComponent(id)}?autoplay=1`
    : `${ytBase}videoseries?list=${encodeURIComponent(id)}&autoplay=1`;
  player.hidden = false;
  if (titleForLyrics && typeof fetchLyrics === 'function') {
    fetchLyrics(titleForLyrics);
  }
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
    meta.innerHTML = `<div class="sp-track-name">${snip.title}</div><div class="sp-track-sub">${sub}</div>`;

    li.append(img, meta);
    li.addEventListener('click', () => playYouTubeEmbed(type, id, snip.title));
    list.append(li);
  });
}

async function searchYouTube(q) {
  if (!q.trim()) return;
  $('#yt-tab-search').classList.add('on');
  $('#yt-tab-playlists').classList.remove('on');
  const data = await youtubeFetch(`/search?part=snippet&type=video&videoCategoryId=10&maxResults=15&q=${encodeURIComponent(q)}`);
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
