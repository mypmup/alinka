'use strict';
window.createPostcardVocabulary = function ({progress, esc, icon, speakButton, crumbs, countText, shuffled}) {
  const {words, wordSets, conversationSets} = window.PostcardContent;
  const byWord = new Map(words.map(row => [row[0], row]));
  const dailyPool = conversationSets.flatMap(set => set[2]);
  const personal = {learning:'На заучивание', favorites:'Избранное'};
  const forms = ['слово', 'слова', 'слов'];
  const has = (list, word) => progress.state.library[list][word]?.value === true;
  const total = n => countText(n, forms);
  function deck(id) {
    if (Object.hasOwn(personal, id)) return [id, personal[id], words.filter(([word]) => has(id, word))];
    return wordSets.find(set => set[0] === id);
  }
  function toolsFor(word) {
    return '<div class="word-tools">' + ['favorites','learning'].map(list => {
      const selected = has(list, word);
      const label = list === 'favorites' ? (selected ? 'В избранном' : 'В избранное') : (selected ? 'В списке заучивания' : 'На заучивание');
      return `<button type="button" class="word-toggle" data-list="${list}" data-word="${esc(word)}" aria-pressed="${selected}" title="${selected ? 'Убрать' : 'Добавить'}: ${esc(word)}">${icon(selected ? 'check' : list === 'favorites' ? 'bookmark' : 'cards', 15)} ${label}</button>`;
    }).join('') + '</div>';
  }
  function dailyWord() {
    const day = progress.dateKey();
    const fresh = dailyPool.filter(([word]) => !progress.state.vocab[word]);
    const pool = fresh.length ? fresh : dailyPool;
    const choice = progress.state.library.daily.pick?.value || '';
    const pinned = choice.startsWith(day + '|') && pool.find(([word]) => word === choice.slice(11));
    const dayNumber = Math.floor(Date.parse(day + 'T12:00:00Z') / 86400000);
    return {row:pinned || pool[dayNumber % pool.length], pool};
  }
  function replaceDaily() {
    const {row, pool} = dailyWord();
    const next = pool[(pool.indexOf(row) + 1) % pool.length];
    progress.changeLibrary('daily', 'pick', progress.dateKey() + '|' + next[0]);
  }
  function dailyCard() {
    const {row:[word, meaning, example], pool} = dailyWord();
    return `<article class="daily note"><div class="eyebrow">${icon('bookmark',15)} СЛОВО ДНЯ</div>
      <div class="word-head"><h3 lang="en">${esc(word)}</h3>${speakButton(word)}</div><div>${esc(meaning)}</div>
      <p lang="en">${esc(example)}</p>${toolsFor(word)}
      <div class="daily-links">${pool.length > 1 ? '<button type="button" class="text-btn" data-replace-day>' + icon('cycle',15) + ' Заменить слово</button>' : ''}
      <a class="quiet-link" href="#deck/learning">Мой список ${icon('chevron',13)}</a></div></article>`;
  }
  function catalog() {
    const personalLinks = Object.entries(personal).map(([id, title]) => `<a class="personal-deck" href="#deck/${id}"><span>${icon(id === 'learning' ? 'cards' : 'bookmark',22)} ${title}</span><small>${total(deck(id)[2].length)} ${icon('chevron',13)}</small></a>`).join('');
    function grid(sets) {
      return '<div class="set-grid">' + sets.map(([id,title,rows]) => {
        const known = rows.filter(row => progress.state.vocab[row[0]]).length;
        return `<article class="set-card vocab"><div class="card-top"><span class="tile">${icon('cards',24)}</span><span class="small-count">${known} / ${rows.length}</span></div>
          <h3><a href="#deck/${id}">${esc(title)}</a></h3><p lang="en">${rows.slice(0,3).map(row => esc(row[0])).join(' · ')}</p>
          <div class="deck-actions"><button class="btn secondary" data-train="${id}">Заучивать</button><button class="text-btn" data-start="vocab" data-id="${id}">Карточки</button></div></article>`;
      }).join('') + '</div>';
    }
    return `<div class="personal-decks">${personalLinks}</div><section class="block"><div class="section-head"><h2>Разговорные наборы</h2></div>${grid(conversationSets)}</section>
      <section class="block"><div class="section-head"><h2>Базовые наборы</h2></div>${grid(wordSets.filter(set => !conversationSets.includes(set)))}</section>`;
  }
  function deckPage(id) {
    const set = deck(id);
    if (!set) return crumbs('vocab','Словарь');
    const [, title, rows] = set;
    const empty = id === 'favorites' ? 'Нажми «В избранное» у слова, которое хочешь здесь сохранить.' : 'Нажми «На заучивание» у слова дня или в любом тематическом наборе.';
    return `${crumbs('vocab','Словарь')}<header class="page-heading"><h1>${esc(title)}</h1><p>${rows.length ? total(rows.length) : empty}</p>
      ${rows.length ? `<div class="controls"><button class="btn primary" data-train="${id}">${icon('play',15)} Заучивать</button><button class="btn secondary" data-start="vocab" data-id="${id}">Карточки</button></div>` : '<a class="quiet-link" href="#vocab">Выбрать тематический набор</a>'}</header>
      <div class="word-rows">${rows.map(([word,meaning,example]) => `<article class="word-row"><div><div class="word-head"><h3 lang="en">${esc(word)}</h3>${speakButton(word)}</div><div>${esc(meaning)}</div><p lang="en">${esc(example)}</p></div>${toolsFor(word)}</article>`).join('')}</div>`;
  }
  function newRound(id) {
    const set = deck(id);
    if (!set?.[2].length) return null;
    const rows = set[2].map(row => row[0]);
    const fresh = rows.filter(word => !progress.state.vocab[word]);
    const batch = shuffled(fresh.length ? fresh : rows).slice(0,6);
    return {type:'learn', id, batch, phase:'preview', index:0, queue:[], mastered:[], missed:[], reply:null, options:[]};
  }
  function prepareQuestion(s) {
    s.reply = null;
    s.options = [];
    const item = s.queue[0];
    if (!item) { s.phase = 'done'; return; }
    if (item.kind === 'choice') {
      const meaning = byWord.get(item.word)[1];
      const nearby = (deck(s.id)?.[2] || []).map(row => row[1]);
      const others = new Set([...shuffled(nearby), ...shuffled(words.map(row => row[1]))]);
      others.delete(meaning);
      s.options = shuffled([meaning, ...[...others].slice(0,3)]);
    }
  }
  function begin(s) {
    s.phase = 'quiz';
    s.queue = s.batch.map(word => ({word,kind:'choice'}));
    prepareQuestion(s);
  }
  function normalize(text) {
    return text.normalize('NFKC').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[-‐‑–—]/g,' ').replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
  }
  function answer(s, text) {
    if (s.phase !== 'quiz' || s.reply !== null) return;
    const item = s.queue[0], row = byWord.get(item.word);
    const correct = item.kind === 'choice' ? text === row[1] : normalize(text) === normalize(row[0]);
    s.reply = {text, correct};
    if (!correct && !s.missed.includes(item.word)) s.missed.push(item.word);
  }
  function advance(s) {
    if (!s.reply) return;
    const item = s.queue.shift();
    if (!s.reply.correct) s.queue.push(item);
    else if (item.kind === 'choice') s.queue.push({word:item.word,kind:'write'});
    else {
      s.mastered.push(item.word);
      progress.mark('vocab',item.word);
    }
    prepareQuestion(s);
  }
  function page(s) {
    const set = deck(s.id);
    const top = crumbs('deck/' + s.id, set[1]);
    const step = s.phase === 'preview' ? 'Карточки' : 'Заучивание';
    if (s.phase === 'done') {
      const next = set[2].some(([word]) => !progress.state.vocab[word]);
      return `<div class="reading">${top}<article class="lesson-sheet finished"><span class="finish-icon">${icon('check',30)}</span><h1>Раунд завершён</h1>
        <p>Вспомнила по памяти: ${total(s.mastered.length)}.</p>
        ${s.missed.length ? '<p>Потребовали повторения: <span lang="en">' + s.missed.map(esc).join(', ') + '.</span></p>' : ''}
        <div class="controls">${set[2].length ? '<button class="btn primary" data-train="' + s.id + '">' + (next ? 'Следующий раунд' : 'Повторить набор') + '</button>' : ''}<a class="btn secondary" href="#vocab">К наборам</a></div></article></div>`;
    }
    const preview = s.phase === 'preview';
    const item = preview ? {word:s.batch[s.index]} : s.queue[0];
    const [word,meaning,example] = byWord.get(item.word);
    let body;
    if (preview) {
      body = `<div class="word-head big-word"><h1 lang="en">${esc(word)}</h1>${speakButton(word)}</div><div class="translation">${esc(meaning)}</div>
        <p class="example-sentence" lang="en">${esc(example)}</p>${toolsFor(word)}<div class="controls">
        <button class="btn primary" data-learn="forward">${s.index+1 === s.batch.length ? 'К заданиям' : 'Следующее слово'}</button>
        ${s.index+1 < s.batch.length ? '<button class="text-btn" data-learn="begin">Сразу к заданиям</button>' : ''}</div>`;
    } else {
      const choice = item.kind === 'choice', reply = s.reply;
      const prompt = choice ? 'Выбери перевод.' : 'Напиши слово или выражение из набора по-английски.';
      body = `<p class="prompt">${prompt}</p><div class="word-head big-word"><h1 class="quiz-title" lang="${choice?'en':'ru'}">${esc(choice?word:meaning)}</h1>${choice?speakButton(word):''}</div>`;
      if (choice) {
        body += '<div class="options">' + s.options.map(value => `<button class="option ${reply && value===meaning ? 'correct' : reply && value===reply.text ? 'wrong' : ''}" data-word-answer="${esc(value)}" ${reply ? 'disabled' : ''}>${esc(value)}</button>`).join('') + '</div>';
      } else {
        body += `<form id="word-answer" autocomplete="off"><label class="write-label">Твой ответ<input name="word" lang="en" required spellcheck="false" autocorrect="off" autocapitalize="none" value="${esc(reply?.text || '')}" ${reply?'disabled':''}></label>`;
        if (!reply) body += `<div class="controls"><button class="btn primary">Проверить</button><button class="text-btn" type="button" data-learn="reveal">Не помню</button></div>`;
        body += '</form>';
      }
      if (reply) body += `<div class="feedback ${reply.correct?'yes':'no'}" role="status"><strong>${reply.correct?'Верно!':'Это слово вернётся в раунд.'}</strong>
        <span lang="en">${esc(word)}</span> — ${esc(meaning)}.<br><i lang="en">${esc(example)}</i></div><button class="btn primary" data-learn="next">Дальше</button>`;
    }
    const counter = preview ? `${s.index+1} / ${s.batch.length}` : `Выучено ${s.mastered.length} / ${s.batch.length}`;
    return `<div class="reading">${top}<article class="lesson-sheet exercise"><div class="exercise-top"><span class="eyebrow">${step}</span><span>${counter}</span></div>
      <div class="meter session-meter"><i style="--fraction:${(preview?s.index:s.mastered.length)/s.batch.length}"></i></div><div class="unit-name">${esc(set[1])}</div>${body}</article></div>`;
  }
  return {dailyCard, replaceDaily, catalog, deck, deckPage, toolsFor, has, newRound, page, begin, answer, advance};
};
