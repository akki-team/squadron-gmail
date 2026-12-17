const STR = {
  fr: {
    you: 'Vous', toMe: 'à moi', to: (n) => `à ${n}`, open: 'Ouvrir', download: 'Télécharger', inGmail: 'Ouvrir dans Gmail pour le télécharger',
    link: 'Ce lien n’est pas un fil Gmail.', account: (e) => `Aucun compte Gmail ${e} dans Squadron.`, signin: (e) => `Reconnectez-vous à ${e} pour voir ce fil.`,
    fetch: 'Impossible de charger ce fil.', empty: 'Ce fil est vide.', signInAgain: 'Se reconnecter', signing: 'Terminez la connexion dans votre navigateur, puis rouvrez ce fil.'
  },
  en: {
    you: 'You', toMe: 'to me', to: (n) => `to ${n}`, open: 'Open', download: 'Download', inGmail: 'Open in Gmail to download it',
    link: 'This link is not a Gmail thread.', account: (e) => `No Gmail account ${e} in Squadron.`, signin: (e) => `Sign in again to ${e} to see this thread.`,
    fetch: 'Could not load this thread.', empty: 'This thread is empty.', signInAgain: 'Sign in again', signing: 'Finish signing in in your browser, then open this thread again.'
  }
}
let lang = (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'
let T = STR[lang]

const svg = (d, w = 1.5) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${w}">${d}</svg>`
const IC = {
  dl: svg('<path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13h10"/>'),
  ext: svg('<path d="M9 3h4v4M13 3 7.5 8.5"/><path d="M11 9.5V13H3V5h3.5"/>'),
  alert: svg('<circle cx="8" cy="8" r="6"/><path d="M8 5v3.4M8 11h.01" stroke-linecap="round"/>', 1.2)
}
const OPENS = new Set('avif bmp csv doc docx gif heic jpeg jpg json key log m4a md mov mp3 mp4 numbers odg odp ods odt ogg pages pdf png ppt pptx rtf tif tiff tsv txt wav webm webp xls xlsx'.split(' '))
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const initials = (name) => (name || '?').replace(/[<>"]/g, '').split(/[\s.@_-]+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
const label = (who) => who.name || who.email
const kind = (ext) => /^(PDF)$/.test(ext) ? 'pdf' : /^(DOC|DOCX|ODT|RTF|TXT)$/.test(ext) ? 'doc' : /^(XLS|XLSX|CSV|ODS)$/.test(ext) ? 'xls' : /^(PPT|PPTX|KEY|ODP)$/.test(ext) ? 'ppt' : /^(ZIP|RAR|7Z|GZ|TAR)$/.test(ext) ? 'zip' : 'oth'
const size = (b) => b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : b >= 1024 ? `${Math.round(b / 1024)} KB` : `${b} B`
function when(ms) {
  const d = new Date(ms), now = new Date()
  const time = d.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })
  if (d.toDateString() === now.toDateString()) return time
  const date = d.toLocaleDateString(lang, d.getFullYear() === now.getFullYear() ? { day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' })
  return `${date}, ${time}`
}
const dataUrl = (mime, data) => {
  const b64 = String(data).replace(/-/g, '+').replace(/_/g, '/')
  return `data:${mime};base64,${b64}${'='.repeat((4 - b64.length % 4) % 4)}`
}

let seq = 0
const pending = new Map()
function ask(type, payload = {}) {
  const rid = ++seq
  squadron.send({ type, rid, ...payload })
  return new Promise((resolve, reject) => {
    pending.set(rid, { resolve, reject })
    setTimeout(() => { if (pending.delete(rid)) reject(new Error('Squadron did not answer.')) }, 60000)
  })
}

const S = { th: null, err: null, open: new Set(), thumbs: {}, signing: false }
const app = document.getElementById('app')

squadron.on((msg) => {
  if (msg.type === 'answer') {
    const p = pending.get(msg.rid)
    if (!p) return
    pending.delete(msg.rid)
    if (msg.error) p.reject(new Error(msg.error))
    else p.resolve(msg.data)
    return
  }
  if (!msg.thread && !msg.error) return
  S.th = msg.thread || null
  S.err = msg.error ? msg : null
  S.thumbs = {}
  S.signing = false
  S.open = new Set(S.th && S.th.mails.length ? [S.th.mails[S.th.mails.length - 1].id] : [])
  render()
  S.th?.mails.filter((m) => S.open.has(m.id)).forEach(thumbs)
})

function thumbs(m) {
  m.attachments.filter((a) => a.mime.startsWith('image/') && a.size < 1e6 && !(a.id in S.thumbs)).slice(0, 8).forEach((a) => {
    const th = S.th
    S.thumbs[a.id] = ''
    ask('attachment', { account: th.account, message: m.id, id: a.id })
      .then((d) => { if (S.th === th) { S.thumbs[a.id] = dataUrl(a.mime, d.data); render() } })
      .catch(() => {})
  })
}

const skeleton = () => [70, 55, 85].map((w, i) => `<div class="tr tsk"><div class="trh"><span class="tav"></span><div class="tw"><span class="bar" style="width:${w * 0.4}%"></span>${i === 2 ? '<span class="bar" style="width:90%"></span><span class="bar" style="width:75%"></span>' : ''}</div></div></div>`).join('')

function errorView(e) {
  const text = e.error === 'link' ? T.link : e.error === 'account' ? T.account(esc(e.email)) : e.error === 'signin' ? T.signin(esc(e.email)) : T.fetch
  const again = e.account && (e.error === 'signin' || e.signin)
  return `<div class="terr">${IC.alert}<span>${S.signing ? T.signing : text}</span>${e.error === 'fetch' && e.detail ? `<small>${esc(e.detail)}</small>` : ''}${again && !S.signing ? `<button data-signin="${esc(e.account)}">${T.signInAgain}</button>` : ''}</div>`
}

function attachments(th, m) {
  return m.attachments.map((a) => {
    const img = a.mime.startsWith('image/')
    const ext = (a.name.includes('.') ? a.name.split('.').pop() : a.mime.split('/').pop()).slice(0, 4).toUpperCase()
    const thumb = img && S.thumbs[a.id]
    const gmail = `href="${esc(th.url)}" target="_blank" title="${T.inGmail}"`
    const opens = OPENS.has((a.name.split('.').pop() || '').toLowerCase())
    return `<div class="fa ${img ? 'img' : ''}"><div class="fth ${kind(ext)} ${img && !thumb ? 'sk' : ''}">${thumb ? `<img src="${thumb}" alt="">` : img ? '' : `<span>${esc(ext)}</span>`}</div>
      <div class="fm"><b title="${esc(a.name)}">${esc(a.name)}</b><small>${esc(ext)} · ${size(a.size)}</small></div>
      <div class="fb">${opens ? `<button data-file="${m.id}" data-fid="${esc(a.id)}" data-fname="${esc(a.name)}">${IC.ext}${T.open}</button>` : `<a ${gmail}>${IC.ext}${T.open}</a>`}<a ${gmail}>${IC.dl}${T.download}</a></div></div>`
  }).join('')
}

function threadView(th) {
  if (!th.mails.length) return `<div class="terr"><span>${T.empty}</span></div>`
  const me = th.email.toLowerCase()
  return th.mails.map((m) => {
    const mine = m.from.email.toLowerCase() === me
    const name = mine ? T.you : label(m.from)
    const text = (m.text || m.quote || '').trim()
    const head = `<div class="trh" data-m="${m.id}"><span class="tav">${esc(initials(m.from.name || m.from.email))}</span><div class="tw"><b>${esc(name)}</b>${S.open.has(m.id) ? '' : `<span class="tsn">${esc(text.replace(/\s+/g, ' ').slice(0, 200))}</span>`}</div><span class="td">${when(m.date)}</span></div>`
    if (!S.open.has(m.id)) return `<div class="tr">${head}</div>`
    const to = m.to.some((a) => a.email.toLowerCase() === me) ? T.toMe : T.to(m.to.map(label).join(', '))
    const atts = attachments(th, m)
    return `<div class="tr">${head}<div class="tto">${esc(m.from.email)} · ${esc(to)}</div><div class="tb">${linkText(text)}</div>${atts ? `<div class="atts">${atts}</div>` : ''}</div>`
  }).join('')
}

function render() {
  app.innerHTML = S.err ? errorView(S.err) : S.th ? threadView(S.th) : skeleton()
  app.querySelectorAll('[data-m]').forEach((h) => h.onclick = () => {
    const id = h.dataset.m
    if (S.open.has(id)) S.open.delete(id)
    else S.open.add(id)
    render()
    if (S.open.has(id)) thumbs(S.th.mails.find((m) => m.id === id))
  })
  app.querySelectorAll('[data-file]').forEach((b) => b.onclick = () => {
    b.disabled = true
    ask('file', { account: S.th.account, message: b.dataset.file, id: b.dataset.fid, name: b.dataset.fname }).catch(() => {}).finally(() => { b.disabled = false })
  })
  app.querySelectorAll('[data-signin]').forEach((b) => b.onclick = () => {
    S.signing = true
    render()
    ask('signin', { account: b.dataset.signin }).catch(() => { S.signing = false; render() })
  })
}

render()
squadron.language?.((l) => { lang = l === 'fr' ? 'fr' : 'en'; T = STR[lang]; render() })
