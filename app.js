(() => {
  'use strict';
  const {grammar, verbSets, words, verbs} = window.PostcardContent;
  const progress = window.PostcardProgress;
  const main = document.getElementById('main');
  const dialog = document.getElementById('dialog');
  const toastBox = document.getElementById('toast');
  const types = {
    grammar: {title:'Грамматика', sub:'Правила от A1 до C2 с примерами и мини-тестами.', icon:'book', total:grammar.length, units:['урок','урока','уроков']},
    vocab: {title:'Словарь', sub:'Карточки с переводом, примерами и произношением.', icon:'cards', total:words.length, units:['слово','слова','слов']},
    verbs: {title:'Неправильные глаголы', sub:'Три формы глагола и практика на запоминание.', icon:'cycle', total:verbs.length, units:['глагол','глагола','глаголов']}
  };
  const shapes = {
    book:'<path d="M3 5.5c3.3-1.1 6-.6 9 1.4 3-2 5.7-2.5 9-1.4v13c-3.6-.9-6-.4-9 1.5-3-1.9-5.4-2.4-9-1.5zM12 7v13"/>',
    cards:'<path d="m6.2 6.2-.6-.1a2 2 0 0 0-2.2 1.6l-1.1 9a2 2 0 0 0 1.6 2.2l2.5.3"/><rect x="7.5" y="3.8" width="13" height="16.5" rx="2" transform="rotate(7 14 12)"/><path d="m10.8 15 3.9-7 2.1 7.6m-4.7-2.9 3.7.5"/>',
    cycle:'<path d="M3 10a8.5 8.5 0 0 1 14.6-5.3l2.4 2.5M20 2.5v5h-5M21 14a8.5 8.5 0 0 1-14.6 5.3L4 16.8M4 21.5v-5h5"/>',
    mail:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3.5 6 8.5 6 8.5-6"/>',
    play:'<path d="M7 4.5 19 12 7 19.5z" fill="currentColor" stroke="none"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>', back:'<path d="m15 5-7 7 7 7"/>',
    sound:'<path d="m11 4-5.2 4.5H2.5v7h3.3L11 20zM15 8a5.5 5.5 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    check:'<path d="m4.5 12 5 5L20 7"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    flip:'<path d="M3 12a9 6 0 1 1 4 5m-4-9v4h4"/><path d="M10 8h4v8h-4z"/>'
  };
  const icon = (name, size=20) => `<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  const count = type => Object.keys(progress.state[type]).length;
  const plural = (n, forms) => forms[n % 10 === 1 && n % 100 !== 11 ? 0 : (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 1 : 2)];
  const countText = (n, forms) => `${n} ${plural(n, forms)}`;
  const section = () => location.hash.slice(1).split('/')[0] || 'today';
  const levels = ['A1','A2','B1','B2','C1','C2'];
  const levelNames = {A1:'Первые шаги', A2:'Повседневное общение', B1:'Самостоятельная речь', B2:'Сложные конструкции', C1:'Точность и стиль', C2:'Оттенки смысла'};
  let selectedLevel = loadLevel();
  let session = null;
  let owner = progress.owner;
  let toastTimer;
  let dialogMode = '';
  const sessions = new Map();
  const vocabulary = window.createPostcardVocabulary({progress, esc, icon, speakButton, crumbs, countText, shuffled});
  function sessionKey() { return 'postcard-alina:practice:' + progress.owner; }
  function saveSession() {
    sessions.set(sessionKey(), session ? JSON.stringify(session) : null);
    try {
      if (session) sessionStorage.setItem(sessionKey(), JSON.stringify(session));
      else sessionStorage.removeItem(sessionKey());
    } catch {}
  }
  function readSession() {
    try { return JSON.parse(sessions.get(sessionKey()) || sessionStorage.getItem(sessionKey()) || 'null'); }
    catch { return null; }
  }
  function notify(message) {
    clearTimeout(toastTimer);
    toastBox.textContent = message;
    toastBox.classList.add('show');
    toastTimer = setTimeout(() => toastBox.classList.remove('show'), 3600);
  }
  function linkButton(url, label, cls='primary') {
    return `<a class="btn ${cls}" href="#${url}">${label}</a>`;
  }
  function speakButton(text, label='Послушать') {
    return `<button type="button" class="round" data-speak="${esc(text)}" aria-label="${esc(label)}" title="${esc(label)}">${icon('sound',18)}</button>`;
  }
  function speak(text) {
    if (!('speechSynthesis' in window)) { notify('В этом браузере озвучка недоступна.'); return; }
    speechSynthesis.cancel();
    const voice = new SpeechSynthesisUtterance(text);
    voice.lang = 'en-GB';
    const available = speechSynthesis.getVoices();
    const english = available.find(v => v.lang === 'en-GB') || available.find(v => /^en[-_]/i.test(v.lang));
    if (english) voice.voice = english;
    voice.rate = .86;
    voice.onerror = e => { if (!['interrupted','canceled'].includes(e.error)) notify('Не удалось воспроизвести слово. Проверь английский голос в настройках устройства.'); };
    speechSynthesis.speak(voice);
  }
  function practiceCards() {
    return `<div class="tracks">${Object.entries(types).map(([key, t]) => `<a class="track ${key}" href="#${key}">
      <div class="card-top"><span class="tile">${icon(t.icon,30)}</span><span class="small-count">${countText(t.total, t.units)}</span></div>
      <h3>${t.title}</h3><p>${t.sub}</p><div class="track-foot"><span class="meter"><i style="--fraction:${count(key)/t.total}"></i></span><span>${count(key)} / ${t.total}</span></div></a>`).join('')}</div>`;
  }
  function week() {
    const start = new Date();
    start.setHours(12,0,0,0);
    start.setDate(start.getDate() - (start.getDay()+6)%7);
    return `<div class="week">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map((name, i) => {
      const d = new Date(start); d.setDate(d.getDate()+i);
      const key = progress.dateKey(d), today = key === progress.dateKey(), done = progress.state.days[key];
      return `<div class="weekday ${today ? 'current' : ''} ${done ? 'done' : ''}" aria-label="${key}${today ? ', сегодня' : ''}, ${done ? 'было занятие' : 'без занятий'}"><span>${name}</span><b>${done ? icon('check',16) : d.getDate()}</b></div>`;
    }).join('')}</div>`;
  }
  function loadLevel() {
    try { const level=localStorage.getItem('postcard-alina:level:'+progress.owner); return levels.includes(level)?level:'A1'; }
    catch { return 'A1'; }
  }
  function selectLevel(level) {
    if (!levels.includes(level)) return;
    selectedLevel=level;
    try { localStorage.setItem('postcard-alina:level:'+progress.owner,level); } catch {}
  }
  function covered(id) { return progress.state.grammar[id] || progress.state.skipped[id]; }
  function nextLesson(after) {
    const pool=grammar.filter(g=>g.level===selectedLevel);
    const start=pool.findIndex(g=>g.id===after)+1;
    return [...pool.slice(start),...pool.slice(0,start)].find(g=>!covered(g.id));
  }
  function home() {
    const upcoming = nextLesson();
    const lesson = upcoming || grammar.find(g=>g.level===selectedLevel) || grammar[0];
    const active = session && session.phase!=='done' && unitData();
    return `<section class="postcard">
      <div class="postcopy"><div class="eyebrow">${icon('mail',17)} АНГЛИЙСКИЙ · УРОВЕНЬ ${selectedLevel}</div>
      <h1 lang="en">Hello, <em>Alina!</em></h1>
      <p>${active ? `Продолжим тренировку <strong>«${active.name}»</strong>.` : upcoming ? `Твой урок на сегодня — <strong>«${lesson.title}»</strong>.` : `Темы ${selectedLevel} закончились. Можно выбрать новый уровень.`}<br>${active ? 'Продолжи с последнего задания.' : upcoming ? lesson.hint+'.' : 'Или вернись к знакомым темам для повторения.'}</p>
      <div class="hero-actions">${linkButton(active ? 'session' : upcoming ? 'lesson/'+lesson.id : 'grammar', icon('play',16) + (active ? 'Продолжить' : upcoming ? 'Начать урок' : 'Выбрать уровень'))}${active||upcoming?'<a class="quiet-link" href="#grammar">Выбрать уровень</a>':''}</div></div>
      <div class="postart"><div class="address-lines"></div><img src="./assets/london.webp" width="880" height="660" alt="Алая почтовая марка с лондонским Биг-Беном и двухэтажным автобусом"></div>
    </section>
    <section class="block"><div class="section-head"><h2>Твоя практика</h2><a class="quiet-link" href="#practice">Все темы ${icon('chevron',13)}</a></div>${practiceCards()}</section>
    <section class="extras" aria-label="Слово дня и активность">${vocabulary.dailyCard()}<article class="note week-note"><div class="eyebrow">${icon('calendar',15)} НЕДЕЛЯ ЗАНЯТИЙ</div>${week()}<a class="quiet-link" href="#progress">Мой прогресс ${icon('chevron',13)}</a></article></section>`;
  }
  function crumbs(path='practice', label='Практика') { return `<a class="back" href="#${path}">${icon('back',14)} ${label}</a>`; }
  function practice() {
    return `<header class="page-heading"><div class="eyebrow">${icon('mail',16)} POSTCARD ENGLISH</div><h1>Практика</h1><p>Выбери, что хочется потренировать сегодня.</p></header>${practiceCards()}
    <section class="block"><div class="section-head"><h2>Уроки грамматики</h2></div>${lessonList()}</section>`;
  }
  function bestScore(level) {
    const scores=Object.keys(progress.state.tests).filter(key=>key.startsWith(level+'-')).map(key=>Number(key.split('-')[1]));
    return scores.length ? Math.max(...scores) : null;
  }
  function lessonList() {
    const list=grammar.filter(g=>g.level===selectedLevel);
    const score=bestScore(selectedLevel);
    return `<div class="level-choices" role="group" aria-label="Уровень английского">${levels.map(l=>`<button type="button" data-level="${l}" aria-pressed="${l===selectedLevel}">${l}</button>`).join('')}</div>
    <div class="level-intro"><div><h2>${levelNames[selectedLevel]}</h2><p>${selectedLevel} · ${countText(list.length,types.grammar.units)}${score===null?'':` · Лучший тест ${score}/5`}</p></div>
    <button class="btn secondary" data-test="${selectedLevel}">${icon('play',15)} Мини-тест · 5 вопросов</button></div>
    <div class="rows">${list.map((g,i)=>{
      const done=progress.state.grammar[g.id],skipped=progress.state.skipped[g.id] && !done;
      return `<a class="row" href="#lesson/${g.id}"><span class="row-icon">${done ? icon('check') : String(i+1).padStart(2,'0')}</span><span class="row-text"><b>${g.title}</b><small>${g.hint}</small></span><span class="row-end">${done?'Пройдено':skipped?'Уже знаю':'3 задания'}</span>${icon('chevron',16)}</a>`;
    }).join('')}</div>`;
  }
  function catalog(key) {
    const t = types[key];
    let body = '';
    if (key === 'grammar') body = lessonList();
    else if (key === 'vocab') body = vocabulary.catalog();
    else {
      const sets = verbSets;
      body = `<div class="set-grid">${sets.map(([id,title,rows]) => {
        const known = rows.filter(row => progress.state[key][row[0]]).length;
        const preview = rows.slice(0,3).map(x=>x[0]).join(' · ');
        return `<article class="set-card ${key}"><div class="card-top"><span class="tile">${icon(t.icon,25)}</span><span class="small-count">${known} / ${rows.length}</span></div><h3>${title}</h3><p lang="en">${preview}</p><button class="btn secondary" data-start="${key}" data-id="${id}">${known===rows.length?'Повторить':'Тренироваться'}</button></article>`;
      }).join('')}</div>`;
    }
    return `${crumbs()}<header class="page-heading"><h1>${t.title}</h1><p>${key === 'verbs' ? 'Сначала посмотри три формы, затем попробуй записать их по памяти.' : t.sub}</p></header>${body}`;
  }
  function lesson(id) {
    const g = grammar.find(g => g.id === id);
    if (!g) return catalog('grammar');
    selectLevel(g.level);
    const group=grammar.filter(x=>x.level===g.level);
    const skip = covered(id) ? '' : '<button type="button" class="text-btn" data-skip="'+id+'">Уже знаю · пропустить</button>';
    return `<div class="reading">${crumbs('grammar','Грамматика')}<div class="lesson-sheet"><div class="lesson-bar"><div class="eyebrow">${icon('book',17)} ${g.level} · УРОК ${group.indexOf(g)+1} ИЗ ${group.length}</div>${skip}</div>
    <h1>${g.title}</h1><p class="lead">${g.rule}</p><div class="pattern" lang="en">${g.pattern}</div><h2>Примеры</h2>
    <div class="examples">${g.examples.map(([en,ru])=>`<div><span><b lang="en">${en}</b><small>${ru}</small></span>${speakButton(en, 'Послушать пример')}</div>`).join('')}</div>
    <button class="btn primary" data-start="grammar" data-id="${id}">${icon('play',16)} Мини-тест · 3 вопроса</button></div></div>`;
  }
  function streak() {
    const d = new Date(); d.setHours(12,0,0,0);
    if (!progress.state.days[progress.dateKey(d)]) d.setDate(d.getDate()-1);
    let n = 0;
    while (progress.state.days[progress.dateKey(d)]) { n++; d.setDate(d.getDate()-1); }
    return n;
  }
  function progressPage() {
    const n = Object.keys(progress.state.days).length;
    return `<header class="page-heading"><div class="eyebrow">${icon('calendar',16)} ДНЕВНИК ЗАНЯТИЙ</div><h1>Мой прогресс</h1><p>${accountStatus()}</p></header>
    <div class="extras progress-top"><article class="note"><h2>Твоя неделя</h2>${week()}</article><article class="note statistics"><div><strong>${n}</strong><span>${plural(n,['день занятий','дня занятий','дней занятий'])}</span></div><div><strong>${streak()}</strong><span>${plural(streak(),['день подряд','дня подряд','дней подряд'])}</span></div></article></div>
    <section class="block"><div class="section-head"><h2>По направлениям</h2></div>${practiceCards()}</section>
    <section class="block"><div class="section-head"><h2>По уровням</h2></div><div class="rows">${levels.map(l=>{
      const group=grammar.filter(g=>g.level===l), done=group.filter(g=>progress.state.grammar[g.id]).length;
      const skipped=group.filter(g=>!progress.state.grammar[g.id] && progress.state.skipped[g.id]).length, score=bestScore(l);
      return `<a class="row" href="#grammar/${l}"><span class="row-icon">${l}</span><span class="row-text"><b>${levelNames[l]}</b><small>Пройдено ${done} из ${group.length} · Пропущено ${skipped}${score===null?'':` · Мини-тест ${score}/5`}</small></span>${icon('chevron',16)}</a>`;
    }).join('')}</div></section>`;
  }
  function accountStatus() {
    if (!progress.storageAvailable) return 'Браузер ограничил сохранение на устройстве.';
    if (!progress.user && progress.status==='guest') return 'Прогресс сохраняется на этом устройстве.';
    return ({loading:'Подключаемся к облаку…',saving:'Сохраняем изменения в облаке…',offline:'Пока без сети. Прогресс сохранён на устройстве.',synced:'Прогресс сохранён в твоём аккаунте Google.',error: progress.error})[progress.status] || 'Прогресс сохраняется на этом устройстве.';
  }
  function shuffled(items) {
    const result = [...items];
    for (let i=result.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [result[i],result[j]]=[result[j],result[i]]; }
    return result;
  }
  function start(type,id) {
    const unit = type==='grammar' ? grammar.find(x=>x.id===id) : type==='vocab' ? vocabulary.deck(id) : verbSets.find(x=>x[0]===id);
    if (!unit) return;
    const rows = type==='grammar' ? unit.quiz : unit[2];
    if (!rows.length) return;
    let indices = rows.map((_,i)=>i);
    if (type!=='grammar') {
      indices = shuffled(indices);
      const fresh = indices.filter(i=>!progress.state[type][rows[i][0]]);
      if (fresh.length) indices = fresh;
    }
    session = {type,id,queue:indices,total:indices.length,phase:type==='verbs'?'study':'question',studyIndex:0,studyRows:[...indices],right:0,errors:0,picked:null,values:['','']};
    if (type==='vocab' && ['favorites','learning'].includes(id)) session.wordKeys=rows.map(row=>row[0]);
    saveSession();
    if (section()==='session') render(); else location.hash='session';
  }
  function unitData() {
    if (session?.type==='learn') return {name:vocabulary.deck(session.id)[1]};
    if (session?.type==='test') {
      const rows=session.items.map(([id,q])=>grammar.find(g=>g.id===id)?.quiz[q]);
      return rows.every(Boolean) ? {name:'Мини-тест '+session.id,rows} : null;
    }
    if (!session || !types[session.type]) return null;
    const {type,id} = session;
    if (type==='grammar') { const unit=grammar.find(x=>x.id===id); return unit && {name:unit.title,rows:unit.quiz}; }
    const unit=type==='vocab' ? vocabulary.deck(id) : verbSets.find(x=>x[0]===id);
    if (session.wordKeys && unit) return {name:unit[1],rows:session.wordKeys.map(word=>words.find(row=>row[0]===word))};
    return unit && {name:unit[1],rows:unit[2]};
  }
  function startTest(level) {
    const pool=shuffled(grammar.filter(g=>g.level===level)).slice(0,5);
    if (pool.length!==5) return;
    const items=pool.map(g=>[g.id,Math.floor(Math.random()*g.quiz.length)]);
    session={type:'test',id:level,items,queue:[0,1,2,3,4],total:5,phase:'question',right:0,errors:0,missed:[],picked:null};
    saveSession();
    if(section()==='session') render(); else location.hash='session';
  }
  function testResult(s) {
    return `<div class="reading"><article class="lesson-sheet finished"><span class="finish-icon">${icon('check',30)}</span><div class="eyebrow">МИНИ-ТЕСТ ${s.id}</div><h1>${s.right} из ${s.total}</h1><p>${s.missed.length?'Эти уроки помогут разобраться в ошибках.':'Все ответы верны. Можно выбрать следующую тему.'}</p>
    ${s.missed.length?`<div class="review-links">${s.missed.map(id=>`<a href="#lesson/${id}">${grammar.find(g=>g.id===id).title}</a>`).join('')}</div>`:''}
    <div class="controls">${linkButton('grammar/'+s.id,'К урокам')}<button class="btn secondary" data-test="${s.id}">Новый тест</button></div></article></div>`;
  }
  function studyPage() {
    const unit = unitData();
    if (!unit) return `<div class="reading">${crumbs()}<article class="lesson-sheet"><h1>Выбери тренировку</h1>${linkButton('practice','Открыть практику')}</article></div>`;
    const s = session, type = s.type;
    if (type==='learn') return vocabulary.page(s);
    if (s.phase==='done') {
      if (type==='test') return testResult(s);
      const next = type==='grammar' ? nextLesson(s.id) : null;
      return `<div class="reading"><article class="lesson-sheet finished"><span class="finish-icon">${icon('check',34)}</span><div class="eyebrow">ТРЕНИРОВКА ЗАВЕРШЕНА</div><h1>Well done, Alina!</h1><p>«${unit.name}» пройдено. ${s.errors ? `Повторили трудные места ${countText(s.errors,['раз','раза','раз'])}.` : 'Всё получилось с первого раза.'}</p><div class="controls">${linkButton(next?'lesson/'+next.id:type,next?'Следующий урок':'К темам')}${linkButton('progress','Мой прогресс','secondary')}</div></article></div>`;
    }
    const learning = s.phase==='study';
    const idx = learning ? s.studyRows[s.studyIndex] : s.queue[0];
    const row = unit.rows[idx];
    const pos = learning ? s.studyIndex : type==='test' ? s.total-s.queue.length : s.right;
    const meta = learning ? 'ЗНАКОМСТВО С ФОРМАМИ' : (type==='test'?'МИНИ-ТЕСТ':type==='grammar'?'ПРОВЕРКА':type==='vocab'?'КАРТОЧКИ':'ПРОВЕРКА ФОРМ');
    let inner = '';
    if (learning) {
      inner = `<h1>${row[3]}</h1><div class="forms">${row.slice(0,3).map((v,i)=>`<div><small>${['Начальная','Past Simple','Причастие'][i]}</small><b lang="en">${v}</b></div>`).join('')}</div>
      <div class="controls"><button class="btn primary" data-action="study-next">${s.studyIndex+1===s.total?'Проверить себя':'Дальше'}</button>${speakButton(row.slice(0,3).join('. '),'Послушать три формы')}</div>`;
    } else if (type==='grammar' || type==='test') {
      inner = `<p class="prompt">Выбери подходящий вариант.</p><h1 class="quiz-title">${row[0]}</h1><div class="options">${row[1].map(value=>{
        const answered = s.picked!==null;
        const state = answered && value===row[2] ? 'correct' : answered && value===s.picked ? 'wrong' : '';
        return `<button class="option ${state}" data-answer="${esc(value)}" ${answered?'disabled':''}>${value}${state==='correct'?icon('check',17):state==='wrong'?icon('close',17):''}</button>`;
      }).join('')}</div>${s.picked!==null ? feedback(s.picked===row[2],row[3]) : ''}`;
    } else if (type==='vocab') {
      inner = `<p class="prompt">Вспомни перевод слова.</p><div class="word-head big-word"><h1 lang="en">${row[0]}</h1>${speakButton(row[0])}</div><p class="example-sentence" lang="en">${row[2]}</p>
      ${s.phase==='flipped'?`<div class="translation">${row[1]}</div><div class="controls"><button class="btn secondary" data-action="again">Ещё раз</button><button class="btn primary" data-action="known">${icon('check',17)} Знаю</button></div>`:`<button class="btn primary" data-action="flip">${icon('flip',17)} Показать перевод</button>`}${vocabulary.toolsFor(row[0])}`;
    } else {
      const answered = s.picked!==null;
      inner = `<p class="prompt">Запиши вторую и третью формы.</p><div class="word-head big-word"><h1 lang="en">${row[0]}</h1><span>${row[3]}</span></div><form id="verb-answer" autocomplete="off"><div class="verb-inputs">
      ${['Past Simple (V2)','Причастие (V3)'].map((label,i)=>`<label>${label}<input name="v${i+2}" lang="en" spellcheck="false" autocapitalize="none" required ${answered?'disabled':''} value="${esc(s.values[i])}"></label>`).join('')}</div>
      ${answered ? feedback(s.picked===true,`${row[0]} — ${row[1]} — ${row[2]}`) : '<div class="controls"><button class="btn primary" type="submit">Проверить</button><button class="text-btn" type="button" data-action="hint">Показать формы</button></div>'}</form>`;
    }
    return `<div class="reading">${type==='test' ? crumbs('grammar/'+s.id,'Грамматика') : crumbs(type,types[type].title)}<article class="lesson-sheet exercise"><div class="exercise-top"><span class="eyebrow">${meta}</span><span>${pos+1} / ${s.total}</span></div><div class="meter session-meter"><i style="--fraction:${pos/s.total}"></i></div><div class="unit-name">${unit.name}</div>${inner}</article></div>`;
  }
  function feedback(right, explanation) {
    return `<div class="feedback ${right?'yes':'no'}" role="status"><b>${right?'Верно!':session.type==='test'?'Разбор ответа.':'Вернёмся к этому ещё раз.'}</b> ${explanation}</div><button type="button" class="btn primary" data-action="next">Дальше</button>`;
  }
  function advance(right) {
    const s=session, unit=unitData(), idx=s.queue.shift();
    if (right) {
      s.right++;
      progress.mark(s.type,['grammar','test'].includes(s.type)?null:unit.rows[idx][0]);
    } else {
      s.errors++;
      if (s.type==='test') s.missed.push(s.items[idx][0]);
      else s.queue.push(idx);
      progress.mark(null,null);
    }
    s.phase = s.queue.length ? 'question' : 'done';
    if (s.phase==='done' && s.type==='test') progress.mark('tests',s.id+'-'+s.right);
    if (s.phase==='done' && s.type==='grammar') progress.mark('grammar',s.id);
    s.picked=null; s.values=['',''];
    updateExercise();
  }
  function updateExercise() { saveSession(); render(); }
  function render() {
    const [route, id] = location.hash.slice(1).split('/');
    let html;
    if (!route || route==='today' || route==='main') html=home();
    else if (route==='practice') html=practice();
    else if (route==='progress') html=progressPage();
    else if (Object.hasOwn(types,route)) { if(route==='grammar' && id) selectLevel(id); html=catalog(route); }
    else if (route==='lesson') html=lesson(id);
    else if (route==='deck') html=vocabulary.deckPage(id);
    else if (route==='session') html=studyPage();
    else html=home();
    main.innerHTML=html;
    const current = route==='progress'?'progress':!route || ['today','main'].includes(route)?'today':'practice';
    document.querySelectorAll('[data-nav]').forEach(a=>{
      if (a.dataset.nav===current) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    });
    const title = main.querySelector('h1')?.textContent || 'Практика';
    document.title=`${title} · Postcard English`;
  }
  function accountUI() {
    document.getElementById('account-label').textContent = progress.user ? (progress.user.displayName?.split(' ')[0] || 'Профиль') : 'Войти с Google';
    document.querySelector('#account > :first-child').innerHTML = progress.user ? icon('person',16) : '';
    document.querySelector('#account > :first-child').className = progress.user ? 'profile-icon' : 'google-g';
  }
  function accountDialog() {
    dialogMode='account';
    let body;
    if (progress.user) {
      body=`<h2 id="dialog-title">Твой профиль</h2><p>${esc(progress.user.email || progress.user.displayName || 'Аккаунт Google')}</p><p role="status">${esc(accountStatus())}</p><div class="controls">${progress.status==='error'?'<button class="btn secondary" data-action="retry">Повторить сохранение</button>':''}<button class="btn secondary" data-action="logout">Выйти из аккаунта</button></div>`;
    } else if (!progress.configured || location.protocol==='file:') {
      body=`<h2 id="dialog-title">Вход через Google</h2><p>${!progress.configured?'Для входа на этом сайте нужно подключить Firebase.':'Для входа открой опубликованный сайт или его локальный адрес в браузере.'} Сейчас можно заниматься и сохранять результат на этом устройстве.</p><div class="controls"><button class="btn primary" data-action="close">К занятиям</button><a href="./setup.html">Как подключить вход</a></div>`;
    } else {
      body=`<h2 id="dialog-title">Вход через Google</h2><p>После входа пройденные уроки и выученные слова будут доступны на других устройствах.</p><div class="controls"><button class="btn primary" data-action="login" ${progress.status==='loading'?'disabled':''}>${progress.status==='loading'?'Подключаемся…':'Выбрать аккаунт'}</button>${progress.status==='error'?'<button class="text-btn" data-action="retry">Повторить подключение</button>':''}</div>${progress.error?`<p role="status">${esc(progress.error)}</p>`:''}`;
    }
    document.getElementById('dialog-body').innerHTML=`<button class="round dialog-close" aria-label="Закрыть" data-action="close">${icon('close',18)}</button>${body}<p id="login-error" role="status"></p>`;
    if (!dialog.open) dialog.showModal();
  }
  function authError(e) {
    const messages={'auth/popup-closed-by-user':'Окно входа закрыто. Можно выбрать аккаунт снова.','auth/cancelled-popup-request':'Повтори выбор аккаунта.','auth/popup-blocked':'Разреши всплывающее окно для этого сайта и попробуй ещё раз.','auth/unauthorized-domain':'Для этого адреса ещё нужно разрешить вход в настройках Firebase.','auth/operation-not-allowed':'В Firebase нужно включить способ входа Google.'};
    return messages[e.code] || 'Не удалось войти. Проверь интернет и настройки Firebase.';
  }
  document.addEventListener('click',async event=>{
    const b=event.target.closest('button');
    if (!b || b.disabled) return;
    if (b.id==='account') { accountDialog(); return; }
    if (b.dataset.speak) { speak(b.dataset.speak); return; }
    if (b.hasAttribute('data-replace-day')) { vocabulary.replaceDaily(); render(); main.querySelector('[data-replace-day]')?.focus({preventScroll:true}); return; }
    if (b.dataset.list) {
      const {list,word}=b.dataset;
      progress.changeLibrary(list,word,!vocabulary.has(list,word));
      render();
      [...main.querySelectorAll('[data-list]')].find(el=>el.dataset.list===list && el.dataset.word===word)?.focus({preventScroll:true});
      return;
    }
    if (b.dataset.train) {
      const next=vocabulary.newRound(b.dataset.train);
      if (!next) return;
      session=next; saveSession();
      if (section()==='session') render(); else location.hash='session';
      return;
    }
    if (session?.type==='learn' && section()==='session' && (b.dataset.learn || b.dataset.wordAnswer)) {
      if (b.dataset.wordAnswer) vocabulary.answer(session,b.dataset.wordAnswer);
      else if (b.dataset.learn==='next') vocabulary.advance(session);
      else if (b.dataset.learn==='reveal') vocabulary.answer(session,'');
      else if (b.dataset.learn==='begin') vocabulary.begin(session);
      else if (b.dataset.learn==='forward') {
        session.index++;
        if (session.index>=session.batch.length) vocabulary.begin(session);
      }
      updateExercise();
      if (b.dataset.learn==='next') main.querySelector('#word-answer input')?.focus({preventScroll:true});
      return;
    }
    if (b.dataset.level) {
      selectLevel(b.dataset.level);
      if (section()==='grammar' && location.hash!=='#grammar/'+selectedLevel) {
        location.hash='grammar/'+selectedLevel;
      } else {
        render();
        main.querySelector('[data-level][aria-pressed=true]')?.focus({preventScroll:true});
      }
      return;
    }
    if (b.dataset.test) { startTest(b.dataset.test); return; }
    if (b.dataset.skip) {
      const id=b.dataset.skip;
      if (session?.type==='grammar' && session.id===id) { session=null; saveSession(); }
      progress.mark('skipped',id);
      const next=nextLesson(id);
      location.hash=next?'lesson/'+next.id:'grammar/'+selectedLevel;
      notify('Тема отмечена как знакомая.');
      return;
    }
    if (b.dataset.start) { start(b.dataset.start,b.dataset.id); return; }
    const action=b.dataset.action;
    if (action==='close') { dialog.close(); return; }
    if (action==='retry') { progress.retry(); return; }
    if (action==='login' || action==='logout') {
      b.disabled=true;
      try { await (action==='login'?progress.login():progress.logout()); dialog.close(); }
      catch(e) { document.getElementById('login-error').textContent=authError(e); b.disabled=false; }
      return;
    }
    if (section()!=='session' || !session || session.phase==='done') return;
    if (b.dataset.answer && ['grammar','test'].includes(session.type) && session.picked===null) { session.picked=b.dataset.answer; updateExercise(); }
    else if (action==='flip') { session.phase='flipped'; updateExercise(); }
    else if (action==='again' || action==='known') advance(action==='known');
    else if (action==='study-next') { if (++session.studyIndex===session.total) session.phase='question'; updateExercise(); }
    else if (action==='hint') { session.picked=false; updateExercise(); }
    else if (action==='next') {
      const row=unitData().rows[session.queue[0]];
      advance(['grammar','test'].includes(session.type)?session.picked===row[2]:session.picked===true);
    }
  });
  main.addEventListener('submit',e=>{
    if (e.target.id==='word-answer') {
      e.preventDefault();
      if (session?.type==='learn') { vocabulary.answer(session,new FormData(e.target).get('word')); updateExercise(); }
      return;
    }
    if (e.target.id!=='verb-answer') return;
    e.preventDefault();
    if (session.picked!==null) return;
    const form=new FormData(e.target), row=unitData().rows[session.queue[0]];
    session.values=[form.get('v2').trim(),form.get('v3').trim()];
    session.picked=session.values.every((v,i)=>v.toLowerCase()===row[i+1]);
    updateExercise();
  });
  dialog.addEventListener('click',e=>{ if(e.target===dialog) dialog.close(); });
  dialog.addEventListener('close',()=>{ dialogMode=''; });
  window.addEventListener('postcard:progress',()=>{
    if (owner!==progress.owner) { owner=progress.owner; selectedLevel=loadLevel(); session=readSession(); render(); }
    accountUI();
    if (dialog.open && dialogMode==='account') accountDialog();
    if (['today','main','progress','practice','grammar','vocab','deck','verbs'].includes(section())) render();
    if (section()==='session') {
      main.querySelectorAll('.word-tools').forEach(bar=>{
        const buttons=[...bar.querySelectorAll('[data-list]')];
        if (buttons.some(b=>(b.getAttribute('aria-pressed')==='true')!==vocabulary.has(b.dataset.list,b.dataset.word))) {
          bar.outerHTML=vocabulary.toolsFor(buttons[0].dataset.word);
        }
      });
    }
  });
  window.addEventListener('hashchange',()=>{
    window.speechSynthesis?.cancel();
    render(); window.scrollTo(0,0); main.focus({preventScroll:true});
  });
  session=readSession();
  accountUI(); render(); progress.connect();
})();
