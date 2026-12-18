// Minimal zh/en i18n for the poster studio UI.
// Language choice persists in localStorage; first visit follows the browser
// language (non-Chinese browsers start in English). ?lang=en|zh overrides,
// which also makes both languages easy to test.
const STRINGS = {
  zh: {
    docTitle: '齐行 Typepress · 等宽海报工坊',
    metaDescription: '齐行等宽海报工坊。输入多行文字，自选字体、版式和色彩，实时排印并导出高清海报。',
    h1: '等宽海报工坊',
    intro: '写下几行字，让每一行恰好等宽。',
    copyLayout: '复制排版',
    exportPoster: '导出海报',
    canvasPreview: '画布预览',
    enlargePreview: '放大预览',
    enlargePoster: '放大海报',
    posterPreviewAlt: '等宽海报预览',
    emptyTitle: '画布等着你的第一行字',
    emptyAction: '输入文字',
    layoutSettings: '排版设置',
    editPoster: '编辑海报',
    tabText: '文字',
    tabStyle: '样式',
    textContent: '文字内容',
    anotherExample: '换个示例',
    textPlaceholder: '输入或粘贴文字，每行一句',
    posterLayout: '海报版式',
    posterFont: '海报字体',
    inkPaper: '印刷配色',
    aspectRatio: '画幅比例',
    posterPreview: '海报预览',
    close: '关闭',
    resultAlt: '当前排版的完整海报',
    copyImage: '复制图片',
    savePng: '保存 PNG',
    longPressSave: '手机也可以长按上方图片保存。',
    counter: (lines, chars) => lines + ' 行 · ' + chars + ' 字',
    posterAria: (layout, lines) => layout + '海报：' + lines.join('，'),
    fontLoadFailed: '字体加载失败，已使用设备字体排版。',
    moonLoadFailed: '月面图像加载失败，可刷新重试。',
    copyBlocked: '浏览器限制了复制，已选中文字，可手动复制。',
    layoutCopied: '已复制排版，可粘贴到富文本编辑器。',
    imageFailed: '图片生成失败，请重试。',
    imageCopied: '海报图片已复制。',
    imageCopyBlocked: '浏览器限制了图片复制，可使用「保存 PNG」。',
    enlargedPreview: '放大预览',
    filePrefix: '齐行',
    fileFallbackTitle: '海报',
    toggleLabel: 'EN',
    toggleAria: 'Switch to English',
  },
  en: {
    docTitle: 'Typepress · Equal-Width Poster Studio',
    metaDescription: 'Typepress, an equal-width poster studio. Type a few lines, pick a font, layout and palette, and export a high-resolution poster.',
    h1: 'Equal-Width Poster Studio',
    intro: 'Write a few lines, and make every line exactly the same width.',
    copyLayout: 'Copy layout',
    exportPoster: 'Export poster',
    canvasPreview: 'Canvas preview',
    enlargePreview: 'Enlarge preview',
    enlargePoster: 'Enlarge poster',
    posterPreviewAlt: 'Equal-width poster preview',
    emptyTitle: 'Your first line goes here',
    emptyAction: 'Write something',
    layoutSettings: 'Layout settings',
    editPoster: 'Edit poster',
    tabText: 'Text',
    tabStyle: 'Style',
    textContent: 'Text',
    anotherExample: 'Another example',
    textPlaceholder: 'Type or paste text, one line per row',
    posterLayout: 'Poster layout',
    posterFont: 'Poster font',
    inkPaper: 'Ink & paper',
    aspectRatio: 'Aspect ratio',
    posterPreview: 'Poster preview',
    close: 'Close',
    resultAlt: 'Full poster of the current layout',
    copyImage: 'Copy image',
    savePng: 'Save PNG',
    longPressSave: 'On mobile, you can also long-press the image to save it.',
    counter: (lines, chars) => lines + (lines === 1 ? ' line' : ' lines') + ' · ' + chars + (chars === 1 ? ' character' : ' characters'),
    posterAria: (layout, lines) => layout + ' poster: ' + lines.join(', '),
    fontLoadFailed: 'The font failed to load, so a device font was used instead.',
    moonLoadFailed: 'The moon image failed to load. Refresh to retry.',
    copyBlocked: 'Copying is blocked by the browser. The text is selected — copy it manually.',
    layoutCopied: 'Layout copied. Paste it into any rich-text editor.',
    imageFailed: 'Image generation failed. Please try again.',
    imageCopied: 'Poster image copied.',
    imageCopyBlocked: 'Image copying is blocked by the browser. Use “Save PNG” instead.',
    enlargedPreview: 'Enlarged preview',
    filePrefix: 'typepress',
    fileFallbackTitle: 'poster',
    toggleLabel: '中文',
    toggleAria: '切换到中文',
  },
};

const langKey = 'equal-width-press.lang';
let lang = 'zh';
try {
  const param = new URLSearchParams(location.search).get('lang');
  const saved = localStorage.getItem(langKey);
  if (param === 'en' || param === 'zh') lang = param;
  else if (saved === 'en' || saved === 'zh') lang = saved;
  else if (!navigator.language?.toLowerCase().startsWith('zh')) lang = 'en';
} catch { /* Storage may be unavailable; Chinese remains the default. */ }

export const getLang = () => lang;
export function setLang(next) {
  lang = next;
  try { localStorage.setItem(langKey, next); } catch { /* optional storage */ }
}
export const t = key => STRINGS[lang][key];
export const nameOf = option => (lang === 'en' ? option.nameEn : option.name);

// Fill every static string declared in index.html via data-i18n attributes.
export function applyStatic() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = t('docTitle');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('metaDescription'));
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', t(el.dataset.i18nAria));
  for (const el of document.querySelectorAll('[data-i18n-title]')) el.title = t(el.dataset.i18nTitle);
  for (const el of document.querySelectorAll('[data-i18n-placeholder]')) el.placeholder = t(el.dataset.i18nPlaceholder);
  for (const el of document.querySelectorAll('[data-i18n-alt]')) el.alt = t(el.dataset.i18nAlt);
  const toggle = document.querySelector('#lang-toggle');
  if (toggle) {
    toggle.textContent = t('toggleLabel');
    toggle.setAttribute('aria-label', t('toggleAria'));
  }
}
