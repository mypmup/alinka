(() => {
  'use strict';
  const content = window.PostcardContent;
  const config = window.POSTCARD_FIREBASE;
  const configured = Boolean(config?.apiKey && config.authDomain && config.projectId && config.appId);
  const prefix = 'postcard-alina:v1:';
  const groups = ['grammar', 'skipped', 'tests', 'vocab', 'verbs', 'days'];
  const itemIds = {
    grammar: new Set(content.grammar.map(item => item.id)),
    skipped: new Set(content.grammar.map(item => item.id)),
    tests: new Set(content.grammar.flatMap(g => [0,1,2,3,4,5].map(n => g.level+'-'+n))),
    vocab: new Set(content.words.map(item => item[0])),
    verbs: new Set(content.verbs.map(item => item[0]))
  };
  const empty = () => ({grammar: {}, skipped: {}, tests: {}, vocab: {}, verbs: {}, days: {}});
  let storageAvailable = true;
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback; }
    catch { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(prefix + key, JSON.stringify(value)); return true; }
    catch { storageAvailable = false; return false; }
  }
  function union(...sources) {
    const result = empty();
    for (const source of sources) {
      for (const group of groups) {
        for (const [id, value] of Object.entries(source?.[group] ?? {})) {
          const valid = group === 'days' ? /^\d{4}-\d{2}-\d{2}$/.test(id) : itemIds[group].has(id);
          if (value === true && valid) result[group][id] = true;
        }
      }
    }
    return result;
  }
  const dateKey = (date = new Date()) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  const accountKey = configured ? 'account:' + config.projectId : '';
  const localId = uid => uid ? config.projectId + ':' + uid : 'guest';
  let uid = configured ? read(accountKey, null) : null;
  let account = null;
  let state = union(read('data:' + localId(uid), null));
  let status = configured ? 'loading' : 'guest';
  let sdk, auth, db, docRef, unsubscribe, loading;
  let revision = 0;
  let errorMessage = '';
  const emit = () => window.dispatchEvent(new Event('postcard:progress'));

  function setStatus(next, message = '') {
    status = next;
    errorMessage = message;
    emit();
  }
  function persist() {
    const key = 'data:' + localId(uid);
    state = union(read(key, null), state);
    return write(key, state);
  }
  function send() {
    if (!docRef || !account) return;
    const session = revision;
    setStatus('saving');
    // All leaves are monotonic completion marks. A merged write preserves
    // marks added on another device even when both devices were offline.
    const payload = Object.fromEntries(groups.filter(group => Object.keys(state[group]).length).map(group => [group, {...state[group]}]));
    if (!Object.keys(payload).length) return;
    sdk.store.setDoc(docRef, payload, {merge: true}).catch(() => {
      if (session === revision) setStatus('error', 'Облако недоступно. Проверь интернет и правила базы.');
    });
  }
  function mark(group, id) {
    if (id && !itemIds[group]?.has(id)) return;
    if (id) state[group][id] = true;
    state.days[dateKey()] = true;
    persist();
    if (docRef) send();
    else emit();
  }
  function subscribe(user) {
    const session = ++revision;
    unsubscribe?.();
    docRef = null;
    account = user;
    const nextUid = user?.uid ?? null;
    const wasGuest = !uid;
    const guest = wasGuest ? union(read('data:guest', null), state) : empty();
    uid = nextUid;
    write(accountKey, uid);
    state = union(read('data:' + localId(uid), null));
    if (!user) { setStatus('guest'); return; }
    if (wasGuest) {
      state = union(state, guest);
      if (persist()) write('data:guest', empty());
    }
    setStatus('loading');
    docRef = sdk.store.doc(db, 'postcardProgress', user.uid);
    unsubscribe = sdk.store.onSnapshot(docRef, {includeMetadataChanges: true}, snap => {
      if (session !== revision) return;
      const cloud = union(snap.data());
      state = union(state, cloud);
      persist();
      if (snap.metadata.hasPendingWrites) { setStatus('saving'); return; }
      const missing = groups.some(group => Object.keys(state[group]).some(id => !cloud[group][id]));
      if (missing) send();
      else setStatus(snap.metadata.fromCache ? 'offline' : 'synced');
    }, () => {
      if (session === revision) setStatus('error', 'Синхронизация недоступна. Проверь подключение и правила Firestore.');
    });
  }
  async function connect() {
    if (!configured) return;
    if (loading) return loading;
    loading = (async () => {
      const base = 'https://www.gstatic.com/firebasejs/12.6.0/';
      const [appSdk, authSdk, storeSdk] = await Promise.all(['app', 'auth', 'firestore'].map(name => import(base + 'firebase-' + name + '.js')));
      sdk = {auth: authSdk, store: storeSdk};
      const app = appSdk.initializeApp(config);
      auth = authSdk.getAuth(app);
      db = storeSdk.getFirestore(app);
      authSdk.onAuthStateChanged(auth, subscribe, () => setStatus('error', 'Не удалось открыть профиль Google.'));
    })().catch(() => {
      loading = null;
      setStatus('error', 'Не удалось подключиться к Google. Проверь интернет.');
    });
    return loading;
  }
  function login() {
    if (!auth) throw new Error('Служба входа ещё недоступна. Проверь интернет и попробуй снова.');
    const provider = new sdk.auth.GoogleAuthProvider();
    provider.setCustomParameters({prompt: 'select_account'});
    return sdk.auth.signInWithPopup(auth, provider);
  }
  function retry() {
    if (account) subscribe(account);
    else return connect();
  }
  window.addEventListener('online', () => { if (configured && status === 'error') retry(); });
  window.addEventListener('storage', e => {
    if (e.key === prefix + 'data:' + localId(uid)) {
      state = union(state, read('data:' + localId(uid), null));
      emit();
    }
  });
  window.PostcardProgress = {
    get state() { return state; }, get user() { return account; }, get status() { return status; },
    get error() { return errorMessage; }, get owner() { return localId(uid); }, get storageAvailable() { return storageAvailable; },
    configured, dateKey, mark, connect, login, retry, logout: () => sdk.auth.signOut(auth)
  };
})();
