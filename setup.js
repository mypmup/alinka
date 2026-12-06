(() => {
  'use strict';
  const field = document.getElementById('config-text');
  const status = document.getElementById('config-status');
  document.getElementById('download-config').addEventListener('click', () => {
    const config = {};
    for (const key of ['apiKey','authDomain','projectId','appId','messagingSenderId','storageBucket']) {
      const match = field.value.match(new RegExp('(?:^|[\\s,{])["\']?' + key + '["\']?\\s*:\\s*(["\'])([^"\'\\s]+)\\1'));
      if (match) config[key] = match[2];
    }
    const missing = ['apiKey','authDomain','projectId','appId'].filter(k => !config[k]);
    if (missing.length) { status.textContent = 'В блоке не хватает полей ' + missing.join(', ') + '. Скопируй весь объект из Firebase.'; field.focus(); return; }
    const js = 'window.POSTCARD_FIREBASE = ' + JSON.stringify(config,null,2) + ';\n';
    const url = URL.createObjectURL(new Blob([js], {type:'text/javascript;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url; a.download='firebase-config.js';
    document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    status.textContent='Файл готов. Сохрани его под именем firebase-config.js в папке сайта.';
  });
  document.getElementById('copy-rules').addEventListener('click', async () => {
    const pre = document.getElementById('rules');
    const status = document.getElementById('rules-status');
    try { await navigator.clipboard.writeText(pre.textContent); status.textContent=' Правила скопированы.'; }
    catch {
      pre.parentElement.open=true;
      const r=document.createRange(); r.selectNodeContents(pre);
      const selection=getSelection(); selection.removeAllRanges(); selection.addRange(r);
      status.textContent=' Текст выделен. Выбери «Копировать».';
    }
  });
})();
