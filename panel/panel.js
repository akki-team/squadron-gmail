const fr = (navigator.language || '').toLowerCase().startsWith('fr')
const lang = fr ? 'fr' : 'en'

const T = fr
  ? {
      othersUnread: 'Non-lus dans tes autres comptes',
      addAccount: '+ Ajouter un compte…',
      boxes: { inbox: 'Boîte de réception', important: 'Importants', starred: 'Suivis', sent: 'Envoyés' },
      labels: 'Libellés',
      search: 'Chercher dans Gmail',
      searchFor: (v) => `Chercher « ${v} » dans Gmail`,
      ops: { 'is:unread': 'non lus', 'has:attachment': 'avec pièce jointe', 'from:': 'de…', 'to:': 'à…', 'subject:': 'objet…', 'newer_than:7d': '7 derniers jours', 'is:starred': 'suivis' },
      noMail: 'Aucun mail ici.',
      loading: 'Chargement…',
      more: 'Plus de mails',
      pick: 'Choisissez un mail.',
      archive: 'Archiver',
      markUnread: 'Marquer comme non lu',
      openGmail: 'Ouvrir dans Gmail',
      actions: 'Actions',
      agent: 'Agent',
      thisThread: (n) => `Ce fil · ${n} mail${n > 1 ? 's' : ''}`,
      launch: 'Lancer un agent',
      launchHint: 'Nouvel agent, le fil part avec le premier message',
      link: 'Lier à un agent',
      linkHint: 'Une puce sur sa ligne ; il lit le fil avec gmail_linked',
      put: 'Mettre dans mon message',
      putHint: 'Le fil entier dans le message que vous écrivez',
      linkedAgents: 'Agents liés',
      launchIn: 'Lancer un agent dans',
      findProject: 'Chercher un projet…',
      suggested: 'Suggérés',
      pinnedProjects: 'Épinglés',
      allProjects: 'Tous les projets',
      noProject: 'Aucun projet ne correspond.',
      why: { linked: 'déjà lié à ce fil', name: (w) => `« ${w} » dans le mail`, domain: (w) => `« ${w} » dans l'adresse de l'expéditeur`, subject: (w) => `« ${w} » dans le sujet`, near: 'même projet qu\'un agent lié' },
      findAgent: 'Chercher une conversation ou un projet…',
      projects: 'Projets',
      noAgent: 'Aucune conversation ne correspond.',
      linkTo: 'Lier à',
      putIn: 'Mettre dans le message de',
      linked: 'lié',
      noAgents: 'Aucun agent ouvert.',
      agentsIn: (n) => `${n} agent${n > 1 ? 's' : ''}`,
      linkedTo: 'Lié à',
      unlink: 'Délier',
      states: { working: 'En cours', waiting: 'Vous attend', done: 'Terminé', interrupted: 'Interrompu', error: 'En erreur' },
      you: 'Vous',
      youCc: 'vous en cc',
      cc: (s) => `cc ${s}`,
      answers: (who, at) => `↪ répond à ${who}, ${at}`,
      you2: 'vous',
      quoted: 'Afficher le texte cité',
      ctx: { open: 'Ouvrir', read: 'Marquer comme lu', unread: 'Marquer comme non lu', star: 'Suivre', unstar: 'Ne plus suivre', archive: 'Archiver', move: 'Déplacer vers', trash: 'Supprimer', noLabels: 'Aucun libellé dans ce compte.', findLabel: 'Rechercher un libellé', noMatch: (q) => `Aucun libellé ne correspond à «\u202f${q}\u202f».` },
      did: { archive: 'Fil archivé.', trash: 'Fil placé dans la corbeille.', move: (l) => `Fil déplacé vers ${l}.` },
      didN: { archive: (n) => `${n} fils archivés.`, trash: (n) => `${n} fils placés dans la corbeille.`, move: (l, n) => `${n} fils déplacés vers ${l}.` },
      picked: (n) => `${n} sélectionné${n > 1 ? 's' : ''}`,
      pickAll: 'Tout sélectionner',
      unpick: 'Désélectionner',
      inGmail: 'Ouvrir dans Gmail pour le télécharger',
      onlyYou: (who) => `${who} et vous seulement`,
      andYou: (who) => `${who} et vous`,
      onlyMe: 'Vous seul',
      joins: (who, n) => ` · ${who} ${n > 1 ? 'arrivent' : 'arrive'}`,
      back: ' · retour avec tout le monde',
      reply: 'Répondre',
      forward: 'Transférer',
      fwdMail: (who, at) => `· transfère le mail de ${who} de ${at}`,
      fwdPh: 'Destinataires, séparés par des virgules',
      draft: 'Brouillon',
      writeFwd: 'Ajouter un message (facultatif)…',
      replyAll: 'Répondre à tous',
      to: 'À',
      from: 'De',
      answersMail: (who, at) => `· répond au mail de ${who} de ${at}`,
      yourMail: (at) => `· répond à votre mail de ${at}`,
      write: 'Écrire une réponse…',
      send: 'Envoyer',
      sending: 'Envoi…',
      sent: (from) => `Envoyé depuis ${from}.`,
      missing: (names, n) => `${names} n'${n > 1 ? 'ont' : 'a'} pas reçu ce mail : votre réponse ne leur parviendra pas non plus.`,
      unreadDone: 'Marqué comme non lu.',
      archived: 'Fil archivé.',
      linkDone: (who) => `Lié à ${who} : la puce est sur sa ligne.`,
      unlinkDone: (who) => `Délié de ${who}.`,
      setup: 'Configurer Gmail',
      needsSignIn: (who) => `${who} n'est pas connecté.`,
      signIn: 'Se connecter',
      revoked: (who) => `Google a retiré l'accès à ${who}.`,
      signInAgain: 'Se reconnecter',
      photosAgain: `<b>Photos de profil</b> : activez l'<a href="https://console.cloud.google.com/apis/library/people.googleapis.com" target="_blank">API People</a>, ajoutez les autorisations dans <a href="https://console.cloud.google.com/auth/scopes" target="_blank">Data Access</a>, puis reconnectez-vous.`,
      copyScopes: 'Copier les autorisations',
      earlier: (n) => `${n} mail${n > 1 ? 's' : ''} précédent${n > 1 ? 's' : ''}`,
      unreadIn: 'non lus dans la boîte de réception',
      allRead: 'Tout est lu',
      latest: 'Derniers mails',
      nothing: 'Aucun mail ici',
      less: 'Réduire',
      image: 'image',
      imagesHidden: (n) => `${n} image${n > 1 ? 's' : ''} masquée${n > 1 ? 's' : ''}`,
      preview: 'Aperçu',
      download: 'Télécharger',
      pending: (who) => `Connexion de ${who} en attente dans votre navigateur…`,
      settings: 'Réglages',
      failed: (who, e) => `${who} : ${e}`,
      newMail: 'Nouveau message',
      subject: 'Objet',
      writeNew: 'Écrire votre message…',
      discard: 'Supprimer le brouillon',
      signature: 'Signature',
      sigPh: 'Votre signature…',
      save: 'Enregistrer',
      cancel: 'Annuler',
      close: 'Fermer',
      attach: 'Joindre des fichiers',
      unattach: 'Retirer',
      dropHere: 'Déposer pour joindre',
      tooBig: 'Les pièces jointes dépassent 25 Mo.',
      noTo: 'Ajoutez au moins un destinataire.',
      badAddr: (s) => `Adresse invalide : ${s}`,
      noText: 'Le message est vide.',
      inv: {
        yes: 'Oui', maybe: 'Peut-être', no: 'Non', allDay: 'Toute la journée', series: 'Toute la série', guests: (n) => `${n} invités`,
        done: { accepted: 'Vous participez', tentative: 'Vous participez peut-être', declined: 'Vous ne participez pas' }, cheer: 'Vous participez\u202f!', told: (who) => `${who} a votre réponse`,
        sending: 'Envoi de votre réponse', failed: 'Réponse non envoyée.', retry: 'Réessayer',
        scope: 'Autorisez Google Agenda pour répondre d’ici : reconnectez-vous à ce compte.', api: 'L’API Google Calendar est désactivée dans votre projet Google Cloud.', turnOn: 'Activer l’API', again: 'Vérifier à nouveau'
      },
      linkPh: 'Adresse du lien, puis Entrée',
      fmt: { bold: 'Gras', italic: 'Italique', underline: 'Souligné', insertUnorderedList: 'Liste à puces', insertOrderedList: 'Liste numérotée', createLink: 'Lien', removeFormat: 'Effacer la mise en forme' }
    }
  : {
      othersUnread: 'Unread in your other accounts',
      addAccount: '+ Add an account…',
      boxes: { inbox: 'Inbox', important: 'Important', starred: 'Starred', sent: 'Sent' },
      labels: 'Labels',
      search: 'Search Gmail',
      searchFor: (v) => `Search Gmail for “${v}”`,
      ops: { 'is:unread': 'unread', 'has:attachment': 'with attachment', 'from:': 'from…', 'to:': 'to…', 'subject:': 'subject…', 'newer_than:7d': 'last 7 days', 'is:starred': 'starred' },
      noMail: 'No mail here.',
      loading: 'Loading…',
      more: 'More mails',
      pick: 'Choose a mail.',
      archive: 'Archive',
      markUnread: 'Mark unread',
      openGmail: 'Open in Gmail',
      actions: 'Actions',
      agent: 'Agent',
      thisThread: (n) => `This thread · ${n} mail${n > 1 ? 's' : ''}`,
      launch: 'Launch an agent',
      launchHint: 'New agent, the thread goes with the first message',
      link: 'Link to an agent',
      linkHint: 'A chip on its row; it reads the thread with gmail_linked',
      put: 'Put in my message',
      putHint: 'The whole thread in the message you are writing',
      linkedAgents: 'Linked agents',
      launchIn: 'Launch an agent in',
      findProject: 'Find a project…',
      suggested: 'Suggested',
      pinnedProjects: 'Pinned',
      allProjects: 'All projects',
      noProject: 'No project matches.',
      why: { linked: 'already linked to this thread', name: (w) => `“${w}” in the mail`, domain: (w) => `“${w}” in the sender's address`, subject: (w) => `“${w}” in the subject`, near: 'same project as a linked agent' },
      findAgent: 'Find a conversation or project…',
      projects: 'Projects',
      noAgent: 'No conversation matches.',
      linkTo: 'Link to',
      putIn: 'Put in the message of',
      linked: 'linked',
      noAgents: 'No agent is open.',
      agentsIn: (n) => `${n} agent${n > 1 ? 's' : ''}`,
      linkedTo: 'Linked to',
      unlink: 'Unlink',
      states: { working: 'Working', waiting: 'Waiting for you', done: 'Done', interrupted: 'Interrupted', error: 'Error' },
      you: 'You',
      youCc: 'you in cc',
      cc: (s) => `cc ${s}`,
      answers: (who, at) => `↪ answers ${who}, ${at}`,
      you2: 'you',
      quoted: 'Show quoted text',
      ctx: { open: 'Open', read: 'Mark as read', unread: 'Mark as unread', star: 'Star', unstar: 'Remove star', archive: 'Archive', move: 'Move to', trash: 'Delete', noLabels: 'No label in this account.', findLabel: 'Search labels', noMatch: (q) => `No label matches “${q}”.` },
      did: { archive: 'Thread archived.', trash: 'Thread moved to the bin.', move: (l) => `Thread moved to ${l}.` },
      didN: { archive: (n) => `${n} threads archived.`, trash: (n) => `${n} threads moved to the bin.`, move: (l, n) => `${n} threads moved to ${l}.` },
      picked: (n) => `${n} selected`,
      pickAll: 'Select all',
      unpick: 'Clear selection',
      inGmail: 'Open in Gmail to download it',
      onlyYou: (who) => `${who} and you only`,
      andYou: (who) => `${who} and you`,
      onlyMe: 'Only you',
      joins: (who, n) => ` · ${who} join${n > 1 ? '' : 's'}`,
      back: ' · back with everyone',
      reply: 'Reply',
      forward: 'Forward',
      fwdMail: (who, at) => `· forwards ${who}'s mail of ${at}`,
      fwdPh: 'Recipients, separated by commas',
      draft: 'Draft',
      writeFwd: 'Add a message (optional)…',
      replyAll: 'Reply all',
      to: 'To',
      from: 'From',
      answersMail: (who, at) => `· answers ${who}'s mail of ${at}`,
      yourMail: (at) => `· answers your mail of ${at}`,
      write: 'Write a reply…',
      send: 'Send',
      sending: 'Sending…',
      sent: (from) => `Sent from ${from}.`,
      missing: (names) => `${names} didn't get this mail: your reply won't reach them either.`,
      unreadDone: 'Marked unread.',
      archived: 'Thread archived.',
      linkDone: (who) => `Linked to ${who}: the chip is on its row.`,
      unlinkDone: (who) => `Unlinked from ${who}.`,
      setup: 'Set up Gmail',
      needsSignIn: (who) => `${who} is not signed in.`,
      signIn: 'Sign in',
      revoked: (who) => `Google revoked the access to ${who}.`,
      signInAgain: 'Sign in again',
      photosAgain: `<b>Profile photos</b>: turn on the <a href="https://console.cloud.google.com/apis/library/people.googleapis.com" target="_blank">People API</a>, add the scopes in <a href="https://console.cloud.google.com/auth/scopes" target="_blank">Data Access</a>, then sign in again.`,
      copyScopes: 'Copy the scopes',
      earlier: (n) => `${n} earlier mail${n > 1 ? 's' : ''}`,
      unreadIn: 'unread in Inbox',
      allRead: 'All read',
      latest: 'Latest mails',
      nothing: 'No mail here',
      less: 'Show less',
      image: 'image',
      imagesHidden: (n) => `${n} image${n > 1 ? 's' : ''} hidden`,
      preview: 'Preview',
      download: 'Download',
      pending: (who) => `Waiting for the sign-in of ${who} in your browser…`,
      settings: 'Settings',
      failed: (who, e) => `${who}: ${e}`,
      newMail: 'New mail',
      subject: 'Subject',
      writeNew: 'Write your mail…',
      discard: 'Discard draft',
      signature: 'Signature',
      sigPh: 'Your signature…',
      save: 'Save',
      cancel: 'Cancel',
      close: 'Close',
      attach: 'Attach files',
      unattach: 'Remove',
      dropHere: 'Drop to attach',
      tooBig: 'The attachments go over 25 MB.',
      noTo: 'Add at least one recipient.',
      badAddr: (s) => `Invalid address: ${s}`,
      noText: 'The mail is empty.',
      inv: {
        yes: 'Yes', maybe: 'Maybe', no: 'No', allDay: 'All day', series: 'Whole series', guests: (n) => `${n} guests`,
        done: { accepted: 'You’re going', tentative: 'You might go', declined: 'You’re not going' }, cheer: 'You’re going!', told: (who) => `${who} has your answer`,
        sending: 'Sending your answer', failed: 'Answer not sent.', retry: 'Try again',
        scope: 'Allow Google Calendar to answer from here: sign in to this account again.', api: 'The Google Calendar API is off in your Google Cloud project.', turnOn: 'Turn on the API', again: 'Check again'
      },
      linkPh: 'Link address, then Enter',
      fmt: { bold: 'Bold', italic: 'Italic', underline: 'Underline', insertUnorderedList: 'Bulleted list', insertOrderedList: 'Numbered list', createLink: 'Link', removeFormat: 'Clear formatting' }
    }

const LOGO = '<svg viewBox="52 42 88 66"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>'
const svg = (d, w = 1.5) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${w}">${d}</svg>`
const GMAIL = '<svg viewBox="52 42 88 66"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>'
const IC = {
  down: svg('<path d="m4 6 4 4 4-4"/>'),
  search: svg('<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/>'),
  back: svg('<path d="M10 3 5 8l5 5"/>'),
  agent: svg('<rect x="3" y="4.5" width="10" height="8" rx="2"/><path d="M8 4.5V2.5M6 8.5h.01M10 8.5h.01"/>'),
  launch: svg('<path d="M8 3v10M3 8h10"/>'),
  link: svg('<path d="M7 9a3 3 0 0 0 4.2 0l2-2a3 3 0 0 0-4.2-4.2l-.8.8"/><path d="M9 7a3 3 0 0 0-4.2 0l-2 2a3 3 0 0 0 4.2 4.2l.8-.8"/>'),
  put: svg('<path d="M3 4h10M3 7h6M3 10h4"/><path d="M12 9v5M9.5 11.5h5"/>'),
  arch: svg('<rect x="2" y="3" width="12" height="3" rx="1"/><path d="M3 6v6.5h10V6M6.5 9h3"/>'),
  unread: svg('<rect x="2" y="3.5" width="12" height="9" rx="1.5"/><circle cx="12.5" cy="4" r="2" fill="currentColor"/>'),
  inbox: svg('<path d="M2 9.5 4 3.5h8l2 6V13H2z"/><path d="M2 9.5h3.5l1 1.5h3l1-1.5H14"/>'),
  important: svg('<path d="M2.5 4h8l3 4-3 4h-8l3-4z"/>'),
  starred: svg('<path d="m8 2.2 1.8 3.7 4 .6-2.9 2.8.7 4L8 11.4l-3.6 1.9.7-4-2.9-2.8 4-.6z"/>', 1.4),
  sent: svg('<path d="M2 8 14 2.5 10.5 14 8 9z"/><path d="m8 9 6-6.5"/>'),
  send: svg('<path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/>', 1.6),
  reply: svg('<path d="M6.5 3.5 2.5 7.5 6.5 11.5"/><path d="M2.5 7.5H9a4 4 0 0 1 4 4v1"/>'),
  x: svg('<path d="m4 4 8 8M12 4l-8 8"/>', 1.6),
  fwd: svg('<path d="M9.5 3.5 13.5 7.5 9.5 11.5"/><path d="M13.5 7.5H7a4 4 0 0 0-4 4v1"/>'),
  dl: svg('<path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13h10"/>'),
  ext: svg('<path d="M9 3h4v4M13 3 7.5 8.5"/><path d="M11 9.5V13H3V5h3.5"/>'),
  label: svg('<path d="M2.5 3.5h7l4 4.5-4 4.5h-7z"/>'),
  folder: svg('<path d="M2 4.5h4l1.5 1.5H14v6.5H2z"/>', 1.4),
  next: svg('<path d="m6 3 5 5-5 5"/>'),
  trash: svg('<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5"/>'),
  pen: svg('<path d="M10.5 2.5 13.5 5.5 6 13H3v-3z"/>'),
  ul: svg('<path d="M6.5 4H14M6.5 8H14M6.5 12H14"/><circle cx="3" cy="4" r=".9" fill="currentColor"/><circle cx="3" cy="8" r=".9" fill="currentColor"/><circle cx="3" cy="12" r=".9" fill="currentColor"/>'),
  ol: svg('<path d="M6.5 4H14M6.5 8H14M6.5 12H14"/><path d="M2.3 2.8h1v3M2 8.2c.3-.6 1.6-.6 1.6.2 0 .7-1.6 1.2-1.6 2h1.7" stroke-width="1"/>'),
  clear: svg('<path d="M4 3h8M8 3 6 13M3 3l10 10"/>'),
  sig: svg('<path d="M2 12c2-4 3-8 5-8s-1 7 1 7 2-3 3-3 1 2 3 2"/>'),
  clip: svg('<path d="M10.5 5 6 9.5a1.5 1.5 0 0 0 2 2L13 6.5a3 3 0 0 0-4-4L4 7.5a4.5 4.5 0 0 0 6.5 6.5L14 10.5"/>')
}
const PALETTE = ['#F472B6', '#60A5FA', '#A3E635', '#FACC15', '#2DD4BF', '#A78BFA']

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const tint = (s) => PALETTE[[...String(s)].reduce((h, c) => h + c.charCodeAt(0), 0) % PALETTE.length]
const initials = (name) => (name || '?').replace(/[<>"]/g, '').split(/[\s.@_-]+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
const av = (who, small) => {
  const pic = S.photos[(who.email || '').toLowerCase()]
  if (pic) return `<img class="av ${small ? 's' : ''}" src="${pic}" alt="">`
  const c = tint(who.email); return `<span class="av ${small ? 's' : ''}" style="background:${c}26;color:${c}">${esc(initials(who.name || who.email))}</span>` }
const label = (who) => who.name || who.email
const plural = (list) => list.length <= 1 ? list.join('') : `${list.slice(0, -1).join(', ')}${fr ? ' et ' : ' and '}${list[list.length - 1]}`

const sameDay = (a, b) => a.toDateString() === b.toDateString()
function when(ms, long) {
  const d = new Date(ms), now = new Date()
  const time = d.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })
  if (sameDay(d, now)) return time
  const date = d.toLocaleDateString(lang, d.getFullYear() === now.getFullYear() ? { day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' })
  return long ? `${date}, ${time}` : date
}

const OPENS = new Set('avif bmp csv doc docx gif heic jpeg jpg json key log m4a md mov mp3 mp4 numbers odg odp ods odt ogg pages pdf png ppt pptx rtf tif tiff tsv txt wav webm webp xls xlsx'.split(' '))

let seq = 0
const pending = new Map()
function ask(type, payload = {}, wait = 170000) {
  const rid = ++seq
  squadron.send({ type, rid, ...payload })
  return new Promise((resolve, reject) => {
    pending.set(rid, { resolve, reject })
    setTimeout(() => { if (pending.delete(rid)) reject(new Error('Squadron did not answer.')) }, wait)
  })
}

const S = {
  accounts: [], acc: '', box: 'inbox', label: '', q: '', threads: [], more: {}, errors: [], loading: false,
  labels: {}, lsub: new Set(), unread: {}, sel: null, thread: null, opening: false, target: null, mode: 'all', fwdTo: '', picked: new Set(), anchor: null,
  photos: {}, thumbs: {}, reconnect: false, note: '', noteErr: false, menu: null, mopen: new Set(), accMenu: false, agents: [], quotes: {}, sending: false, ready: false,
  compose: null, sigEdit: false, sigOpen: false, linkAt: null, gsig: {}, w: {}, lclosed: false
}
const UI = {}
const SAVING = new Map()
function labelTree(labels) {
  const at = new Map()
  return labels.map((l) => {
    const up = labels.filter((p) => l.name.startsWith(p.name + '/')).reduce((a, p) => !a || p.name.length > a.name.length ? p : a, null)
    const u = up && at.get(up.name)
    const node = { ...l, short: up ? l.name.slice(up.name.length + 1) : l.name, depth: u ? u.depth + 1 : 0, hidden: !!u && (u.hidden || S.lsub.has(up.name)), kids: labels.some((c) => c.name.startsWith(l.name + '/')) }
    at.set(l.name, node)
    return node
  })
}
function stored(k) { return UI[k] ?? null }
function flush(k) {
  clearTimeout(SAVING.get(k))
  SAVING.delete(k)
  ask('ui', { key: k, value: UI[k] ?? null }).catch(() => {})
}
function store(k, v) {
  if (v == null) delete UI[k]; else UI[k] = v
  clearTimeout(SAVING.get(k))
  SAVING.set(k, setTimeout(() => flush(k), 300))
}
addEventListener('dragover', (e) => e.preventDefault())
addEventListener('drop', (e) => e.preventDefault())
addEventListener('pagehide', () => [...SAVING.keys()].forEach(flush))
const drafts = () => stored('drafts') || {}
const saveDraft = (k, text) => {
  const d = drafts()
  const had = !!d[k]
  if (text.trim()) d[k] = text; else delete d[k]
  store('drafts', d)
  if (had !== !!d[k] && k !== 'new') render()
}
const hasDraft = (t) => { const d = drafts(); return !!(d[key(t)] || d[key(t) + ':fwd']) }
const live = () => S.accounts.filter((a) => a.status === 'ok')

squadron.on((msg) => {
  if (msg.type === 'answer') {
    const p = pending.get(msg.rid)
    if (!p) return
    pending.delete(msg.rid)
    if (/quota|slow down/i.test(msg.error || JSON.stringify(msg.data?.errors || ''))) PAUSE = Date.now() + 60000
    if (msg.error) p.reject(new Error(msg.error))
    else p.resolve(msg.data)
    return
  }
  if (msg.type === 'accounts') {
    const before = live().map((a) => a.id).join()
    S.accounts = msg.accounts
    S.known = true
    if (G.start) runChecks()
    const was = S.acc
    if (!live().some((a) => a.id === S.acc)) S.acc = live()[0]?.id || ''
    render()
    if (live().map((a) => a.id).join() !== before) refresh(S.restored)
    else if (S.acc !== was) loadList()
  }
  if (msg.type === 'open') {
    squadron.send({ type: 'opened' })
    if (S.acc !== msg.account && live().some((a) => a.id === msg.account)) { S.acc = msg.account; loadList() }
    open({ account: msg.account, id: msg.thread })
  }
  if (msg.type === 'changed') {
    refresh(true)
    if (S.thread?.mails.some((m) => INVITES.get(m.id)?.blocked)) loadInvites(S.thread)
  }
  if (msg.type === 'rows' && msg.rid === S.listRid && S.loading) {
    S.newRows = new Map(msg.rows.map((t, i) => [key(t), i]))
    S.threads = S.threads.concat(msg.rows)
    render()
  }
})

function refresh(quiet) {
  if (!live().length) { S.threads = []; render(); return }
  loadList(false, quiet)
  ask('labels').then((d) => { S.labels = d.labels; S.unread = d.unread }).catch(() => {}).finally(() => { S.labelsDone = true; render() })
  const th = S.restored && S.thread
  if (th) ask('thread', { account: th.account, thread: th.id }).then((d) => { if (S.thread && S.thread.id === d.id) { S.thread = d; render() } }).catch(() => {})
  else if (S.restored && S.sel) { const t = S.threads.find((x) => key(x) === S.sel); if (t) open(t) }
  S.restored = false
}

const LANE = []
let laneBusy = 0

function start(j) {
  laneBusy++
  j.run().then(j.ok, j.ko).finally(() => { laneBusy--; pump() })
}

let PAUSE = 0
function pump() {
  if (Date.now() < PAUSE) { setTimeout(pump, PAUSE - Date.now()); return }
  while (laneBusy < 1 && LANE.length) start(LANE.shift())
}

function later(run, tag, first) {
  let go
  const p = new Promise((ok, ko) => {
    const j = { run, ok, ko, tag }
    go = () => { const i = LANE.indexOf(j); if (i >= 0) { LANE.splice(i, 1); start(j) } }
    LANE[first ? 'unshift' : 'push'](j)
  })
  p.go = go
  pump()
  return p
}

function drop(tag) {
  for (let i = LANE.length - 1; i >= 0; i--) if (LANE[i].tag === tag) LANE.splice(i, 1)[0].ko(new Error('dropped'))
}

const prefetch = () => S.threads.slice(0, 3).forEach((t) => peek(t))

let NEXT = null
function nextPage(now) {
  const payload = { account: S.acc, box: S.box, label: S.label, q: S.q, more: S.more }
  const sig = JSON.stringify(payload)
  if (!NEXT || NEXT.sig !== sig) {
    const p = now ? ask('list', payload) : later(() => ask('list', payload, 30000))
    p.catch(() => { if (NEXT && NEXT.p === p) NEXT = null })
    NEXT = { sig, p }
  }
  if (now) NEXT.p.go?.()
  return NEXT.p
}

function loadList(more, quiet) {
  if (!more && !quiet) { S.loading = true; S.threads = []; S.picked = new Set(); NEXT = null; render() }
  if (more) { S.moreBusy = true; render() }
  S.listRid = more || quiet ? 0 : seq + 1
  const keep = { acc: S.acc, box: S.box, label: S.label, q: S.q }
  const same = () => S.acc === keep.acc && S.box === keep.box && S.label === keep.label && S.q === keep.q
  const p = more ? nextPage(true) : ask('list', { ...keep, stream: !quiet })
  p.then((d) => {
      if (!same()) return
      const seen = new Set(S.threads.map(key))
      const fresh = new Set(d.threads.map(key))
      const last = Math.max(...S.threads.map((t, i) => fresh.has(key(t)) ? i : -1))
      const tail = quiet && last >= 0 && Object.keys(S.more).length ? S.threads.slice(last + 1).filter((t) => !fresh.has(key(t))) : []
      S.threads = more ? S.threads.concat(d.threads.filter((t) => !seen.has(key(t)))) : d.threads.concat(tail)
      if (!tail.length) S.more = d.more || {}
      S.errors = d.errors || []
      S.loading = false
      render()
      if (!more) prefetch()
      if (Object.keys(S.more).length) nextPage().catch(() => {})
    })
    .catch((e) => { if (!same()) return; S.loading = false; S.errors = [{ account: '', error: e.message }]; render() })
    .finally(() => { if (more) { S.moreBusy = false; render() } })
}

const key = (t) => `${t.account}:${t.id}`

const PRE = new Map()
const PEEKS = new Map()

function peek(t, first) {
  const k = key(t)
  if (PRE.has(k)) return Promise.resolve()
  if (!PEEKS.has(k)) {
    if (PEEKS.size >= 4) return Promise.resolve()
    const run = later(() => ask('thread', { account: t.account, thread: t.id, history: t.history, peek: true }, 20000), 'peek:' + k, first)
    const p = run      .then((d) => { PRE.set(k, d); if (PRE.size > 40) PRE.delete(PRE.keys().next().value); return d })
    p.run = run
    p.catch(() => {}).finally(() => PEEKS.delete(k))
    PEEKS.set(k, p)
  }
  return PEEKS.get(k).catch(() => {})
}

function open(t) {
  const k = key(t)
  const hit = PRE.get(k)
  S.sel = k
  S.opening = !hit
  S.thread = null
  S.menu = null
  S.note = ''
  S.compose = null
  S.sigEdit = false
  S.linkAt = null
  S.quotes = {}
  S.toAll = false
  S.fwdTo = ''
  S.fwdOpen = false
  S.ac = null
  if (S.mode === 'fwd') S.mode = 'all'
  S.replying = hasDraft(t)
  if (CLEAN.size > 300) { CLEAN.clear(); PAPER.clear() }
  const show = (d, first) => {
    if (S.sel !== k) return
    PRE.set(k, d)
    S.thread = d
    S.opening = false
    if (first) {
      S.target = d.mails.length ? d.mails[d.mails.length - 1].id : null
      loadThumbs()
      loadInvites(d)
      loadPhotos(d)
      if (d.linked.length && !S.agents.length) loadAgents()
    }
    render(first)
  }
  if (t.unread) {
    t.unread = false
    if (S.unread[t.account]) S.unread[t.account] -= 1
    later(() => ask('read', { account: t.account, thread: t.id }, 30000), 'read', true).catch(() => {})
  }
  const shown = () => S.sel === k && S.thread && key(S.thread) === k
  const flying = PEEKS.has(k) && !LANE.some((j) => j.tag === 'peek:' + k)
  drop('peek:' + k)
  drop('thumb')
  drop('photos')
  drop('invite')
  if (hit) show(hit, true)
  else {
    render()
    if (flying) PEEKS.get(k).then((d) => { if (!shown()) { S.fresh = true; show(d, true) } }).catch(() => {})
  }
  const full = () => ask('thread', { account: t.account, thread: t.id, history: t.history }, 10000)
  full().catch((e) => e.message === 'Squadron did not answer.' ? full() : Promise.reject(e))
    .then((d) => {
      const cur = shown() ? S.thread : null
      const same = cur && cur.mails.length === d.mails.length
      if (same) { Object.assign(cur, { labels: d.labels, linked: d.linked }); PRE.set(k, cur); render(); return }
      if (!cur) S.fresh = true
      show(d, !same)
    })
    .catch((e) => { S.opening = false; if (!shown()) note(e.message, true) })
}

const INVITES = new Map()
const ANSWERS = [['accepted', 'yes'], ['tentative', 'maybe'], ['declined', 'no']]
const RST = { 1: 'accepted', 2: 'declined', 3: 'tentative' }

function loadInvites(th) {
  th.mails.filter((m) => m.invite).forEach((m) => {
    later(() => ask('invite', { account: th.account, message: m.id, part: m.invite }, 30000), 'invite', true)
      .then((d) => { INVITES.set(m.id, d); if (S.thread && S.thread.id === th.id) render() })
      .catch(() => {})
  })
}

function respond(id, answer) {
  const v = INVITES.get(id)
  if (v.busy) return
  const th = S.thread
  Object.assign(v, { busy: answer, sent: false, failed: null })
  paintInvite(id)
  ask('respond', { account: th.account, event: v.event.id, answer }, 60000)
    .then((d) => {
      INVITES.forEach((x) => { if (x.event?.id === v.event.id) x.event.answer = d.answer })
      v.sent = true
    })
    .catch((e) => { v.failed = { answer, why: e.message } })
    .finally(() => {
      v.busy = null
      if (S.thread?.id !== th.id) return
      S.thread.mails.forEach((m) => { if (INVITES.get(m.id)?.event?.id === v.event.id) paintInvite(m.id) })
      if (v.sent) wave(id)
    })
}

const inviteCard = (id) => document.querySelector(`[data-invite="${id}"]`)

function paintInvite(id) {
  const old = inviteCard(id)
  if (!old) return
  const focused = old.contains(document.activeElement) && document.activeElement.dataset.answer
  const holder = document.createElement('template')
  holder.innerHTML = inviteView(S.thread.mails.find((m) => m.id === id))
  old.replaceWith(holder.content)
  const card = inviteCard(id)
  wireInvites(card)
  if (focused) card.querySelector(`.iacts [data-answer="${focused}"]`)?.focus()
}

function wave(id) {
  const card = inviteCard(id)
  if (!card || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { answer, organizer } = INVITES.get(id).event
  const box = card.getBoundingClientRect()
  if (box.width < 260) return
  const from = card.querySelector('.iacts .on').getBoundingClientRect()
  const x = from.left + from.width / 2 - box.left
  const y = from.top + from.height / 2 - box.top
  const size = 2 * Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))
  const yes = answer === 'accepted'
  const bits = yes ? Array.from({ length: 22 }, (_, i) => {
    const turn = (i / 22) * Math.PI * 2
    return `<i style="--dx:${Math.round(Math.cos(turn) * (150 + (i % 5) * 34))}px;--dy:${Math.round(Math.sin(turn) * (34 + (i % 3) * 14))}px;--r:${180 + i * 40}deg"></i>`
  }).join('') : ''
  const el = document.createElement('div')
  el.className = `iwave ${ANSWERS.find(([a]) => a === answer)[1]}`
  el.ariaHidden = 'true'
  el.innerHTML = `<div class="tide" style="width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px"></div>${bits}<span class="imark">${CHECK}</span><span class="isay"><b>${yes ? T.inv.cheer : T.inv.done[answer]}</b>${esc(T.inv.told(organizer))}</span>`
  el.onclick = (e) => { e.stopPropagation(); el.remove() }
  el.onanimationend = (e) => { if (e.target === el) el.remove() }
  card.append(el)
}

function wireInvites(root) {
  root.querySelectorAll('[data-rsvp]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); respond(b.dataset.rsvp, b.dataset.answer) })
}

function inviteTime({ start, end }) {
  const day = (d) => d.toLocaleDateString(lang, { weekday: 'short', day: 'numeric', month: 'short', ...(d.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }) })
  const hour = (d) => d.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })
  if (start.date) {
    const a = new Date(`${start.date}T00:00`), z = new Date(`${end.date}T00:00`)
    z.setDate(z.getDate() - 1)
    return [a, `${day(a)}${z > a ? ` – ${day(z)}` : ''} · ${T.inv.allDay}`]
  }
  const a = new Date(start.dateTime), z = new Date(end.dateTime)
  return [a, sameDay(a, z) ? `${day(a)} · ${hour(a)} – ${hour(z)}` : `${day(a)}, ${hour(a)} – ${day(z)}, ${hour(z)}`]
}

function inviteView(m) {
  const v = INVITES.get(m.id)
  if (!v || !(v.event || v.blocked)) return ''
  const box = (tile, title, about, acts, foot = '') => `<div class="inv" data-invite="${m.id}"><div class="ibar"><i></i><i></i><i></i><i></i></div><div class="iin">${tile}<div class="info"><b>${esc(title)}</b><small>${about}</small></div><div class="iacts">${acts}</div></div>${foot}</div>`
  if (v.blocked === 'scope') return box('', v.title, T.inv.scope, `<button data-signin="${esc(S.thread.account)}">${T.signInAgain}</button>`)
  if (v.blocked) return box('', v.title, T.inv.api, `<a class="ibtn" href="https://console.cloud.google.com/apis/library/calendar-json.googleapis.com" target="_blank">${IC.ext}${T.inv.turnOn}</a><button data-recheck>${T.inv.again}</button>`)
  const e = v.event
  const [from, time] = inviteTime(e)
  const about = [time, e.recurring && T.inv.series, e.place, e.meeting, e.guests > 1 && T.inv.guests(e.guests)].filter(Boolean).map(esc).join(' · ')
  const tile = `<div class="itile"><small>${esc(from.toLocaleDateString(lang, { month: 'short' }))}</small><b>${from.getDate()}</b></div>`
  const chosen = v.busy || e.answer
  const acts = ANSWERS.map(([a, k]) => `<button class="${k} ${chosen === a ? 'on' : ''}" data-rsvp="${m.id}" data-answer="${a}" aria-pressed="${chosen === a}" aria-disabled="${!!v.busy}"><i class="${v.busy === a ? 'ring' : ''}"></i>${T.inv[k]}</button>`).join('')
  const strip = (tone, mark, title, text, more = '') => `<div class="istrip ${tone}"><span class="imark">${mark}</span><span class="isay" role="status"><b>${title}</b> ${esc(text)}</span>${more}</div>`
  const foot = v.busy ? `<span class="ihear" role="status">${T.inv.sending}</span>`
    : v.failed ? strip('ko', '!', T.inv.failed, v.failed.why, `<button data-rsvp="${m.id}" data-answer="${v.failed.answer}">${T.inv.retry}</button>`)
    : v.sent ? strip(ANSWERS.find(([a]) => a === e.answer)[1], CHECK, `${T.inv.done[e.answer]}.`, `${T.inv.told(e.organizer)}.`) : ''
  return box(tile, e.title || m.subject, about, acts, foot)
}

function loadPhotos(th) {
  wantPhotos(th.mails.flatMap((m) => [m.from, ...m.to, ...m.cc]).map((a) => a.email))
}

function wantPhotos(list) {
  const emails = [...new Set(list.map((e) => e.toLowerCase()))].filter((e) => !(e in S.photos))
  if (!emails.length) return
  emails.forEach((e) => { S.photos[e] = '' })
  for (let i = 0; i < emails.length; i += 3) {
    const part = emails.slice(i, i + 3)
    later(() => ask('photos', { emails: part }, 30000), 'photos').then((d) => {
      Object.assign(S.photos, d.photos)
      S.reconnect = d.reconnect
      if (Object.keys(d.photos).length || d.reconnect) render()
    }).catch(() => part.forEach((e) => { if (S.photos[e] === '') delete S.photos[e] }))
  }
}

function loadAgents() {
  return ask('agents').then((d) => { S.agents = d.agents; render() })
}

function note(text, err) {
  S.note = text
  S.noteErr = !!err
  render()
}

function audience(m) {
  const set = new Set([m.from.email, ...m.to.map((a) => a.email), ...m.cc.map((a) => a.email)].map((e) => e.toLowerCase()))
  return [...set].sort()
}

function bands(mails) {
  const out = []
  let main = []
  mails.forEach((m, i) => {
    const ps = audience(m)
    const k = ps.join(',')
    const last = out[out.length - 1]
    if (last && last.k === k) { last.items.push([m, i]); return }
    const joins = main.length ? ps.filter((p) => !main.includes(p)) : []
    const side = main.length > 0 && !joins.length && ps.length < main.length
    if (!side) main = ps
    out.push({ k, ps, items: [[m, i]], side, joins, back: !side && !joins.length && !!last && last.side })
  })
  return out
}

function bodyOf(m, url) {
  const h = (m.html || '').trim() ? cleaned(m.id, m.html, m.attachments) : (m.html_quote || '').trim() && !m.text ? cleaned(m.id, m.html_quote, m.attachments) : null
  const shown = h && !h.empty
  if (shown && h.rich) PAPER.set(m.id, h)
  const imgs = shown && h.hidden ? `<div class="ximgs">${T.imagesHidden(h.hidden)} · <a href="${esc(url)}" target="_blank">${T.openGmail}</a></div>` : ''
  const body = !shown ? `<div class="tx">${linkText(m.text || m.quote)}</div>` : h.rich ? `<div class="paper" data-paper="${m.id}"></div>${imgs}` : `<div class="tx html">${h.html}</div>${imgs}`
  return { body, rich: shown && h.rich }
}

function fwdPreview(m, url) {
  const full = (a) => esc(a.name ? `${a.name} <${a.email}>` : a.email)
  const n = m.attachments.length
  const row = `<button class="fwr ${S.fwdOpen ? '' : 'closed'}" data-act="fwdx">${IC.down}${IC.fwd}<span class="fws"><b>${esc(label(m.from))}</b> · ${esc(m.subject)} · ${when(m.date)}</span><span class="grow"></span>${n ? `${IC.clip}${n}` : ''}</button>`
  if (!S.fwdOpen) return row
  const rows = [[T.from, full(m.from)], ['Date', esc(m.date_text)], [T.to, m.to.map(full).join(', ')]]
  if (m.cc.length) rows.push(['Cc', m.cc.map(full).join(', ')])
  const atts = m.attachments.map((a) => `<span class="chip">${IC.clip}${esc(a.name)} · ${size(a.size)}</span>`).join('')
  return `${row}<div class="fwdp"><div class="fwm">${rows.map(([k, v]) => `<span>${k}</span><span>${v}</span>`).join('')}</div>${bodyOf(m, url).body}${m.text && m.quote ? `<div class="qtx">${linkText(m.quote)}</div>` : ''}${atts ? `<div class="atts">${atts}</div>` : ''}</div>`
}

function threadView() {
  const th = S.thread
  const me = th.email.toLowerCase()
  const names = {}
  th.mails.forEach((m) => [m.from, ...m.to, ...m.cc].forEach((a) => { if (a.name && !names[a.email]) names[a.email] = a.name }))
  const nameOf = (email) => names[email] || email
  const parentOf = (m) => m.in_reply_to && th.mails.find((x) => x.message_id && x.message_id.trim() === m.in_reply_to.trim())
  const bubble = (m, i) => {
    const mine = m.from.email.toLowerCase() === me
    const prev = th.mails[i - 1]
    const parent = parentOf(m)
    const bits = []
    if (m.cc.some((a) => a.email.toLowerCase() === me)) bits.push(T.youCc)
    else if (m.cc.length) bits.push(T.cc(esc(m.cc.map(label).join(', '))))
    if (parent && (!prev || parent.id !== prev.id)) {
      const who = parent.from.email.toLowerCase() === me ? T.you2 : esc(label(parent.from))
      bits.push(`<span class="rref" data-ref="${parent.id}" title="${esc(parent.text.slice(0, 120))}">${T.answers(who, when(parent.date))}</span>`)
    }
    const atts = m.attachments.map((a) => {
      const img = a.mime.startsWith('image/')
      const ext = (a.name.includes('.') ? a.name.split('.').pop() : a.mime.split('/').pop()).slice(0, 4).toUpperCase()
      const thumb = img && S.thumbs[a.id]
      const open = img ? `data-att="${m.id}" data-aid="${esc(a.id)}"` : ''
      const gmail = `href="${esc(th.url)}" target="_blank" title="${T.inGmail}"`
      return `<div class="fa ${img ? 'img' : ''}"><div class="fth ${kind(ext)} ${img && !thumb ? 'sk' : ''}" ${open}>${thumb ? `<img src="${thumb}" alt="">` : img ? '' : `<span>${esc(ext)}</span>`}</div>
        <div class="fm"><b title="${esc(a.name)}">${esc(a.name)}</b><small>${esc(ext)} · ${size(a.size)}</small></div>
        <div class="fb">${OPENS.has((a.name.split('.').pop() || '').toLowerCase()) ? `<button data-file="${m.id}" data-fid="${esc(a.id)}" data-fname="${esc(a.name)}">${IC.ext}${T.ctx.open}</button>` : `<a ${gmail}>${IC.ext}${T.ctx.open}</a>`}<a ${gmail}>${IC.dl}${T.download}</a></div></div>`
    }).join('')
    const q = S.quotes[m.id] && m.html_quote ? cleaned(m.id + ':q', m.html_quote, m.attachments) : null
    if (q && q.rich) PAPER.set(m.id + ':q', q)
    const qbody = !q || q.empty ? `<div class="qtx">${linkText(m.quote)}</div>` : q.rich ? `<div class="qtx"><div class="paper" data-paper="${m.id}:q"></div></div>` : `<div class="qtx html">${q.html}</div>`
    const quote = m.quote ? `<button class="qb ${S.quotes[m.id] ? 'on' : ''}" data-q="${m.id}" title="${T.quoted}">•••</button>${S.quotes[m.id] ? qbody : ''}` : ''
    const { body, rich } = bodyOf(m, th.url)
    return `<div class="m ${mine ? 'me' : ''} ${S.target === m.id ? 'sel' : ''}" data-id="${m.id}">${av(m.from)}<div class="mc"><div class="mh"><b>${mine ? T.you : esc(label(m.from))}</b><span class="tm">${when(m.date, true)}</span>${bits.length ? `<span class="meta">${bits.join(' · ')}</span>` : ''}<button class="mfwd" data-fwd="${m.id}" title="${T.forward}" aria-label="${T.forward}">${IC.fwd}</button></div>${inviteView(m)}<div class="bx ${rich ? 'rich' : ''}">${body}${atts ? `<div class="atts">${atts}</div>` : ''}${m.text ? quote : ''}</div></div></div>`
  }
  const groups = bands(th.mails)
  const bandLabel = (b) => {
    const others = b.ps.filter((p) => p !== me)
    const who = others.length === 1 ? (b.side ? T.onlyYou(esc(nameOf(others[0]))) : T.andYou(esc(nameOf(others[0])))) : others.length ? T.andYou(esc(others.slice(0, 4).map(nameOf).join(', ') + (others.length > 4 ? ` +${others.length - 4}` : ''))) : T.onlyMe
    return `<b>${who}</b>${b.joins.length ? esc(T.joins(b.joins.map(nameOf).join(', '), b.joins.length)) : b.back ? T.back : ''}`
  }
  const disc = groups.length < 2
    ? th.mails.map(bubble).join('')
    : groups.map((b) => {
        const others = b.ps.filter((p) => p !== me)
        const rail = b.side && others.length ? tint(others[0]) : 'transparent'
        return `<div class="dv">${b.ps.slice(0, 5).map((p) => av({ email: p, name: nameOf(p) }, true)).join('')}${b.ps.length > 5 ? `<span class="dvn">+${b.ps.length - 5}</span>` : ''}<span class="dl" title="${esc(b.ps.map(nameOf).join(', '))}">${bandLabel(b)}</span></div><div class="lane" style="border-left-color:${rail}">${b.items.map(([m, i]) => bubble(m, i)).join('')}</div>`
      }).join('')
  const linked = th.linked.map((id) => {
    const a = S.agents.find((x) => x.id === id)
    return `<span class="lk" data-show="${id}">${esc(a ? a.name : '…')}<b data-unlink="${id}" title="${T.unlink}">✕</b></span>`
  }).join('')
  return `<div class="th"><div class="tt"><h2>${esc(th.subject)}</h2><div class="labels">${th.labels.map((l) => `<span>${esc(l)}</span>`).join('')}<span>${esc(th.email)}</span></div>
      ${th.linked.length ? `<div class="linked">${T.linkedTo} ${linked}</div>` : ''}</div>
      <button data-act="menu">${IC.agent}${T.agent}${IC.down}</button>
      <button class="acts" data-act="acts">${T.actions}${IC.down}</button>
      ${S.menu ? menuView() : ''}</div>
    <div class="disc ${S.fresh ? 'in' : ''}">${disc}</div>
    ${S.note ? `<p class="note ${S.noteErr ? 'err' : ''}">${esc(S.note)}</p>` : ''}
    ${S.replying ? `<div class="rz rzh" data-rz="ed"></div>${composeView(me, nameOf)}` : `<div class="rbar"><button class="primary" data-act="reply">${IC.reply}${T.reply}</button></div>`}`
}

function size(bytes) {
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`
  return `${bytes} B`
}

function recipients(me) {
  const t = S.thread.mails.find((m) => m.id === S.target) || S.thread.mails[S.thread.mails.length - 1]
  const mine = t.from.email.toLowerCase() === me
  const not = (list, ...out) => { const seen = new Set(out.flat().map((a) => a.email.toLowerCase())); return list.filter((a) => { const e = a.email.toLowerCase(); if (e === me || seen.has(e)) return false; seen.add(e); return true }) }
  if (S.mode === 'reply') return { t, to: mine ? not(t.to) : [t.from], cc: [] }
  const to = mine ? not(t.to) : not([t.from, ...t.to])
  return { t, to, cc: not(t.cc, to) }
}

function composeView(me, nameOf) {
  const { t, to, cc } = recipients(me)
  const everyone = new Set(S.thread.mails.flatMap(audience))
  const got = new Set(audience(t))
  const sending = new Set([...to, ...cc].map((a) => a.email.toLowerCase()))
  const missing = [...everyone].filter((e) => e !== me && !got.has(e) && !sending.has(e)).map(nameOf)
  const mine = t.from.email.toLowerCase() === me
  const edh = S.w.ed ? ` style="--edh:${S.w.ed}px"` : ''
  const shut = `<span class="grow"></span><button class="flat x" data-act="shut" title="${T.close}" aria-label="${T.close}">${IC.x}</button>`
  const modes = `<span class="rtg">${[['reply', T.reply], ['all', T.replyAll], ['fwd', T.forward]].map(([m, l]) => `<button class="${S.mode === m ? 'on' : ''}" data-mode="${m}">${l}</button>`).join('')}</span>`
  if (S.mode === 'fwd') {
    return `<div class="compose"${edh}><div class="to">${modes}${T.to} <span class="acw"><input class="fto" data-fto value="${esc(S.fwdTo)}" placeholder="${T.fwdPh}" autocomplete="off">${acHtml('fto')}</span> <span class="ans">${T.fwdMail(mine ? T.you2 : esc(label(t.from)), when(t.date))}</span>${shut}</div>
    ${editorBox(key(S.thread) + ':fwd', 'reply', S.thread.account, T.writeFwd, `<button class="primary" data-act="send" ${S.sending || !S.fwdTo.trim() ? 'disabled' : ''}>${IC.send}${S.sending ? T.sending : T.send}</button>`)}${fwdPreview(t, S.thread.url)}</div>`
  }
  return `<div class="compose"${edh}><div class="to">${modes}${T.to} ${to.length ? chips(to, 3) : '—'}${cc.length ? `<span class="ccl">cc</span>${chips(cc, 2)}` : ''}${S.toAll && to.length + cc.length > 5 ? `<button class="chip more" data-act="toall">${T.less}</button>` : ''} <span class="ans">${mine ? T.yourMail(when(t.date)) : T.answersMail(esc(label(t.from)), when(t.date))}</span>${shut}</div>
    ${editorBox(key(S.thread), 'reply', S.thread.account, T.write, `<button class="primary" data-act="send" ${S.sending || !to.length ? 'disabled' : ''}>${IC.send}${S.sending ? T.sending : T.send}</button>`)}
    ${missing.length ? `<p class="warn">${T.missing(`<b>${esc(plural(missing))}</b>`, missing.length)}</p>` : ''}</div>`
}

const ED = {}
const FILES = {}
const sent = (name) => (FILES[name] || []).map(({ name, mime, data }) => ({ name, mime, data }))
function attach(name, list) {
  const add = [...list]
  if (!add.length) return
  const total = [...(FILES[name] || []), ...add].reduce((n, f) => n + f.size, 0)
  if (total > 25 * 1048576) return note(T.tooBig, true)
  Promise.all(add.map((f) => new Promise((ok, ko) => {
    const r = new FileReader()
    r.onload = () => ok({ name: f.name || 'image.png', mime: f.type, size: f.size, data: String(r.result).split(',')[1] || '' })
    r.onerror = () => ko(r.error)
    r.readAsDataURL(f)
  }))).then((got) => { FILES[name] = [...(FILES[name] || []), ...got]; render() }).catch((e) => note(e.message, true))
}
function image(name, url) {
  if (document.activeElement !== ED[name]) ED[name].focus()
  document.execCommand('insertImage', false, url)
}
function put(name, list) {
  const all = [...list]
  const imgs = all.filter((f) => f.type.startsWith('image/'))
  attach(name, all.filter((f) => !imgs.includes(f)))
  imgs.forEach((f) => {
    const r = new FileReader()
    r.onload = () => image(name, r.result)
    r.readAsDataURL(f)
  })
}
const filled = (el) => el && (el.textContent.trim() || el.querySelector('img'))
let LASTED = null
const asHtml = (h) => !h ? '' : /<[a-z][\s\S]*>/i.test(h) ? h : esc(h).replace(/\n/g, '<br>')

function edPh(name, role, ph, init) {
  if (!ED[name]) {
    const el = document.createElement('div')
    el.className = 'ed'
    el.contentEditable = 'true'
    Object.assign(el.dataset, { ph, role, name })
    el.innerHTML = asHtml(init)
    el.onfocus = () => { LASTED = el }
    el.oninput = () => { if (el.innerHTML === '<br>') el.innerHTML = ''; if (role !== 'sig') saveDraft(name, el.innerHTML) }
    el.onpaste = (e) => {
      e.preventDefault()
      const d = e.clipboardData
      if (d.files.length) return put(name, d.files)
      const text = d.getData('text/plain')
      if (text || typeof squadron.clipboard !== 'function') return document.execCommand('insertText', false, text)
      squadron.clipboard().then((c) => c && image(name, `data:${c.mime};base64,${c.data}`)).catch(() => {})
    }
    el.onkeydown = (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (role === 'reply') sendReply(); if (role === 'new') sendNew() } }
    ED[name] = el
  }
  return `<div data-ed="${esc(name)}"></div>`
}

const FMT = [['bold', '<b>B</b>'], ['italic', '<i>I</i>'], ['underline', '<u>U</u>'], ['insertUnorderedList', IC.ul], ['insertOrderedList', IC.ol], ['createLink', IC.link], ['removeFormat', IC.clear]]
const sigs = () => stored('sigs') || {}

function sigShow(acc) {
  const own = sigs()[acc]
  if (own != null) return own
  if (S.gsig[acc] === undefined) {
    S.gsig[acc] = ''
    ask('signature', { account: acc }).then((d) => { S.gsig[acc] = d.html || ''; if (S.gsig[acc]) render() }).catch(() => {})
  }
  return S.gsig[acc] ? cleaned('sig:' + acc, S.gsig[acc], []).html : ''
}

function sigText(html) {
  const doc = new DOMParser().parseFromString(html.replace(/<br\s*\/?>|<\/(p|div|li|tr|h\d)>/gi, '$&\n'), 'text/html')
  return doc.body.textContent.replace(/\n{3,}/g, '\n\n').trim()
}

function mailBody(el, acc) {
  const box = el.cloneNode(true)
  const inline = []
  box.querySelectorAll('img[src^="data:"]').forEach((img) => {
    const [, mime, data] = img.getAttribute('src').match(/^data:([^;,]+);base64,(.*)$/) || []
    if (!data) return img.remove()
    const cid = `img${inline.length}.${Date.now()}@squadron`
    inline.push({ cid, mime, data, name: `image${inline.length + 1}.${mime.split('/')[1]}` })
    img.setAttribute('src', 'cid:' + cid)
    img.style.maxWidth = '100%'
  })
  const own = sigs()[acc]
  const sig = own != null ? own : S.gsig[acc] || ''
  const st = sig && sigText(sig)
  return {
    text: el.innerText.trim() + (st ? `\n\n-- \n${st}` : ''),
    inline,
    html: `<div dir="auto">${box.innerHTML}</div>${st ? `<br><div class="gmail_signature">-- <br>${sig}</div>` : ''}`
  }
}

function editorBox(name, role, acc, ph, send) {
  const sig = sigShow(acc)
  const sigPart = S.sigEdit
    ? `<div class="sige"><div class="sigh">${IC.sig}${T.signature} · ${esc((S.accounts.find((a) => a.id === acc) || {}).email)}</div>${edPh('sig:' + acc, 'sig', T.sigPh, sig)}<div class="sigb"><button class="flat" data-act="sigoff">${T.cancel}</button><button data-act="sigsave" data-acc-sig="${esc(acc)}">${T.save}</button></div></div>`
    : sig ? `<button class="sigt ${S.sigOpen ? '' : 'closed'}" data-act="sigx" title="${T.signature}">${IC.down}<span>-- ${S.sigOpen ? '' : esc(sigText(sig).split('\n').map((l) => l.trim()).filter(Boolean).join(' · '))}</span></button>${S.sigOpen ? `<div class="sigv" data-act="sig" title="${T.signature}">${sig}</div>` : ''}` : ''
  const fmt = FMT.map(([c, i]) => `<button class="flat" data-fmt="${c}" title="${T.fmt[c]}">${i}</button>`).join('')
  const link = S.linkAt ? `<input class="lku" data-linkurl placeholder="${T.linkPh}">` : ''
  const files = (FILES[name] || []).map((f, i) => `<span class="file">${IC.clip}<span>${esc(f.name)}</span><small>${size(f.size)}</small><button class="flat" data-unattach="${esc(name)}" data-i="${i}" title="${T.unattach}" aria-label="${T.unattach}">${IC.x}</button></span>`).join('')
  return `<div class="cb" data-drop="${esc(name)}" data-dl="${T.dropHere}">${edPh(name, role, ph, drafts()[name])}${sigPart}${files ? `<div class="files">${files}</div>` : ''}<div class="fmt">${fmt}<button class="flat" data-attach="${esc(name)}" title="${T.attach}" aria-label="${T.attach}">${IC.clip}</button>${link}<span class="grow"></span><button class="flat ${S.sigEdit ? 'on' : ''}" data-act="sig" title="${T.signature}">${IC.sig}${T.signature}</button>${send}</div></div>`
}

const NF = { nto: 'to', ncc: 'cc', nsub: 'subject' }
let PEOPLE = null
function loadPeople() {
  if (PEOPLE) return
  PEOPLE = []
  ask('contacts', {}, 170000).then((d) => {
    const seen = new Set()
    PEOPLE = d.contacts.filter((c) => !seen.has(c.email) && seen.add(c.email))
    if (S.ac) acInput(S.ac.f, acGet(S.ac.f))
  }).catch(() => { PEOPLE = null })
}
const fold = (s) => String(s || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
function people(v) {
  const parts = v.split(/[,;]/)
  const q = fold(parts.pop().trim())
  if (!q || !PEOPLE) return []
  const taken = new Set(parseAddrs(parts.join(',')).map((a) => a.email.toLowerCase()))
  return PEOPLE.filter((c) => !taken.has(c.email) && (fold(c.email).startsWith(q) || fold(c.name).startsWith(q) || fold(c.name).split(/[\s.'-]+/).some((w) => w.startsWith(q)))).slice(0, 6)
}
const acGet = (f) => f === 'fto' ? S.fwdTo : S.compose[NF[f]]
function acSet(f, v) {
  if (f === 'fto') S.fwdTo = v
  else { S.compose[NF[f]] = v; store('compose', S.compose) }
  const b = f === 'fto' && document.querySelector('[data-act="send"]')
  if (b) b.disabled = S.sending || !v.trim()
}
const acHtml = (f) => S.ac?.f !== f || !S.ac.list.length ? '' : `<div class="sug ac">${S.ac.list.map((c, i) => `<div class="si ${i === S.ac.i ? 'on' : ''}" data-ac="${i}">${av(c, true)}<span>${esc(c.name || c.email)}</span>${c.name ? `<small>${esc(c.email)}</small>` : ''}</div>`).join('')}</div>`
function acShow(f) {
  const old = document.querySelector(`[data-${f}]`)?.parentNode.querySelector('.sug.ac')
  if (old) old.remove()
  document.querySelector(`[data-${f}]`)?.insertAdjacentHTML('afterend', acHtml(f))
  document.querySelectorAll('[data-ac]').forEach((el) => el.onmousedown = (e) => { e.preventDefault(); acPick(+el.dataset.ac) })
}
function acInput(f, v) {
  acSet(f, v)
  loadPeople()
  S.ac = { f, list: people(v), i: 0 }
  wantPhotos(S.ac.list.map((c) => c.email))
  acShow(f)
}
function acPick(i) {
  const f = S.ac?.f
  const c = S.ac?.list[i]
  if (!c) return
  const parts = acGet(f).split(/[,;]/).slice(0, -1).map((p) => p.trim()).filter(Boolean)
  const name = c.name.replace(/[,;"<>]/g, '').trim()
  acSet(f, [...parts, name ? `${name} <${c.email}>` : c.email].join(', ') + ', ')
  S.ac = null
  const el = document.querySelector(`[data-${f}]`)
  el.value = acGet(f)
  el.focus()
  el.setSelectionRange(el.value.length, el.value.length)
  acShow(f)
}
function acKey(f, e) {
  const n = S.ac?.f === f ? S.ac.list.length : 0
  if (!n) return
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); S.ac.i = (S.ac.i + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; acShow(f) }
  else if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); acPick(S.ac.i) }
  else if (e.key === 'Escape') { e.stopPropagation(); S.ac = null; acShow(f) }
}

const parseAddrs = (s) => s.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean).map((x) => {
  const m = x.match(/^(.*?)\s*<([^>]+)>$/)
  return m ? { name: m[1].replace(/^"|"$/g, '').trim(), email: m[2].trim() } : { name: '', email: x }
})

function newView() {
  const c = S.compose
  const acc = live().find((a) => a.id === S.acc)
  const field = (k, lbl, v) => `<label class="nf"><span>${lbl}</span><input data-${k} value="${esc(v)}" autocomplete="off">${acHtml(k)}</label>`
  return `<div class="th"><div class="tt"><h2>${T.newMail}</h2><div class="labels"><span>${esc(acc ? acc.email : '')}</span></div></div><button class="flat" data-act="discard">${IC.trash}${T.discard}</button></div>
    <div class="nform">${field('nto', T.to, c.to)}${field('ncc', 'Cc', c.cc)}${field('nsub', T.subject, c.subject)}</div>
    ${S.note ? `<p class="note ${S.noteErr ? 'err' : ''}">${esc(S.note)}</p>` : ''}
    <div class="compose grow">${editorBox('new', 'new', S.acc, T.writeNew, `<button class="primary" data-act="sendnew" ${S.sending ? 'disabled' : ''}>${IC.send}${S.sending ? T.sending : T.send}</button>`)}</div>`
}

function sendNew() {
  const c = S.compose
  const el = ED.new
  if (S.sending || !c) return
  const to = parseAddrs(c.to)
  const cc = parseAddrs(c.cc)
  const bad = [...to, ...cc].filter((a) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a.email))
  if (bad.length) return note(T.badAddr(bad.map((a) => a.email).join(', ')), true)
  if (!to.length) return note(T.noTo, true)
  if (!filled(el)) return note(T.noText, true)
  const from = (live().find((a) => a.id === S.acc) || {}).email || ''
  S.sending = true
  S.note = ''
  render()
  ask('send', { account: S.acc, thread: '', reply: '', to, cc, subject: c.subject.trim(), ...mailBody(el, S.acc), files: sent('new') })
    .then(() => { S.sending = false; discardNew(); note(T.sent(from)); loadList(false, true) })
    .catch((e) => { S.sending = false; note(e.message, true) })
}

function discardNew() {
  S.compose = null
  S.sigEdit = false
  S.linkAt = null
  store('compose', null)
  delete ED.new
  delete FILES.new
  saveDraft('new', '')
}

const KEEP = new Set('P DIV SPAN BR B STRONG I EM U S STRIKE A UL OL LI TABLE THEAD TBODY TFOOT TR TD TH H1 H2 H3 H4 H5 H6 BLOCKQUOTE PRE CODE HR FONT CENTER SUP SUB SMALL BIG CAPTION DL DT DD'.split(' '))
const DROP = new Set('SCRIPT STYLE HEAD TITLE META LINK IFRAME FRAME OBJECT EMBED FORM INPUT BUTTON SELECT TEXTAREA SVG MATH NOSCRIPT TEMPLATE BASE VIDEO AUDIO'.split(' '))
const STYLE_OK = /^(font-weight|font-style|text-decoration|text-align)$/
const CLEAN = new Map()

const inline = (src, atts) => {
  if (!/^cid:/i.test(src || '')) return null
  const want = src.slice(4).toLowerCase()
  const a = (atts || []).find((x) => x.cid && x.cid.toLowerCase() === want)
  return a ? { data: S.thumbs[a.id] || '', id: a.id } : null
}

function cleaned(id, html, atts) {
  if (CLEAN.has(id)) return CLEAN.get(id)
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html')
  let hidden = 0
  const walk = (node) => {
    for (const el of [...node.children]) {
      const tag = el.tagName
      if (DROP.has(tag)) { el.remove(); continue }
      if (tag === 'IMG') {
        const own = inline(el.getAttribute('src'), atts)
        if (own) {
          const im = doc.createElement(own.data ? 'img' : 'span')
          if (own.data) { im.src = own.data; im.className = 'inl' } else { im.className = 'ximg'; im.dataset.cid = own.id }
          el.replaceWith(im)
          continue
        }
        const tiny = +el.getAttribute('width') <= 2 && el.hasAttribute('width') || +el.getAttribute('height') <= 2 && el.hasAttribute('height')
        if (!tiny) hidden++
        el.remove()
        continue
      }
      walk(el)
      if (!KEEP.has(tag) && !(tag === 'IMG' && el.className === 'inl')) { el.replaceWith(...el.childNodes); continue }
      for (const a of [...el.attributes]) {
        const n = a.name.toLowerCase()
        if (n === 'href' && tag === 'A' && /^(https?:|mailto:)/i.test(a.value.trim())) continue
        if (tag === 'IMG' && (n === 'class' || (n === 'src' && a.value.startsWith('data:image/')))) continue
        if ((n === 'colspan' || n === 'rowspan') && /^\d+$/.test(a.value)) continue
        if (n === 'style') {
          const kept = a.value.split(';').filter((d) => STYLE_OK.test(d.split(':')[0].trim().toLowerCase()) && !/url\(|expression/i.test(d)).join(';')
          if (kept) { el.setAttribute('style', kept); continue }
        }
        el.removeAttribute(a.name)
      }
      if (tag === 'A') { el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener noreferrer') }
    }
  }
  walk(doc.body)
  linkNodes(doc.body)
  const out = { html: doc.body.innerHTML.trim(), hidden, empty: !doc.body.textContent.trim() && !hidden }
  if (/<table|<style|bgcolor|background/i.test(html)) Object.assign(out, rich(html, atts))
  CLEAN.set(id, out)
  return out
}

const PAPER = new Map()
const SAFE_CSS = (css) => css.replace(/@import[^;]*;?/gi, '').replace(/url\([^)]*\)/gi, 'none').replace(/expression\s*\(/gi, 'x(').replace(/position\s*:\s*(fixed|sticky)/gi, 'position:static')

function rich(html, atts) {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const css = [...doc.querySelectorAll('style')].map((x) => SAFE_CSS(x.textContent)).join('\n')
  let hidden = 0
  doc.querySelectorAll('script, style, link, meta, base, title, iframe, frame, object, embed, form, input, button, select, textarea, video, audio, svg, math, template, noscript').forEach((x) => x.remove())
  doc.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src') || ''
    if (src.startsWith('data:image/')) return
    const own = inline(src, atts)
    if (own && own.data) { img.setAttribute('src', own.data); return }
    const w = +img.getAttribute('width') || 0
    const h = +img.getAttribute('height') || 0
    if ((img.hasAttribute('width') && w <= 2) || (img.hasAttribute('height') && h <= 2)) { img.remove(); return }
    if (!own) { hidden++; img.remove(); return }
    const ph = doc.createElement('span')
    ph.className = 'sq-img'
    ph.dataset.cid = own.id
    if (w) ph.dataset.w = w
    if (w > 40) ph.style.width = `${Math.min(w, 600)}px`
    if (h > 20) ph.style.height = `${Math.min(h, 400)}px`
    img.replaceWith(ph)
  })
  doc.querySelectorAll('*').forEach((el) => {
    for (const a of [...el.attributes]) {
      const n = a.name.toLowerCase()
      const v = a.value.trim()
      if (n.startsWith('on') || n === 'srcset' || n === 'background' || ((n === 'href' || n === 'src' || n === 'action' || n === 'formaction') && /^(javascript|vbscript|data:text)/i.test(v))) el.removeAttribute(a.name)
      else if (n === 'style') el.setAttribute('style', SAFE_CSS(v))
    }
  })
  const body = doc.body
  linkNodes(body)
  const wrap = `<div class="sq-body"${body.getAttribute('bgcolor') ? ` bgcolor="${esc(body.getAttribute('bgcolor'))}"` : ''}${body.getAttribute('style') ? ` style="${esc(SAFE_CSS(body.getAttribute('style')))}"` : ''}>${body.innerHTML}</div>`
  return { rich: true, css, page: wrap, hidden }
}

const PAPER_CSS = `:host { display: block; border-radius: 8px; overflow: hidden; background: var(--surface-1); color: var(--text); box-shadow: inset 0 0 0 1px var(--border); }
.sq-body { padding: 16px 18px; overflow-x: auto; font: 14px/1.5 Arial, Helvetica, sans-serif; color: var(--text); }
a { color: var(--accent-link, var(--accent)); }
img { max-width: 100%; height: auto; }
table { max-width: 100%; }
.sq-img { display: inline-flex; align-items: center; justify-content: center; min-height: 22px; max-width: 100%; padding: 2px 8px; box-sizing: border-box; border-radius: 4px; background: var(--surface-3); color: var(--text-dim); font: 12px Arial, sans-serif; vertical-align: middle; }
`

const rgbOf = (v) => { const m = String(v).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/); return m ? { c: [+m[1], +m[2], +m[3]], a: m[4] == null ? 1 : +m[4] } : null }
const lightness = ([r, g, b]) => (Math.max(r, g, b) + Math.min(r, g, b)) / 510

function hsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, s, l]
}

const css = (h, s, l) => `hsl(${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%)`

function themeIsDark() {
  const probe = document.createElement('span')
  probe.style.color = 'var(--bg-main)'
  document.body.appendChild(probe)
  const c = rgbOf(getComputedStyle(probe).color)
  probe.remove()
  return !c || lightness(c.c) < 0.5
}

function adapt(root) {
  const all = [...root.querySelectorAll('.sq-body, .sq-body *')].map((el) => {
    const cs = getComputedStyle(el)
    return [el, { backgroundColor: cs.backgroundColor, color: cs.color, borderTopColor: cs.borderTopColor, borderTopStyle: cs.borderTopStyle, borderTopWidth: cs.borderTopWidth }]
  })
  all.forEach(([el, cs]) => {
    const bg = rgbOf(cs.backgroundColor)
    if (bg && bg.a > 0.1) {
      const [h, s, l] = hsl(bg.c)
      if (l > 0.55) el.style.setProperty('background-color', css(h, s * 0.55, 0.1 + (1 - l) * 0.45), 'important')
    }
    const fg = rgbOf(cs.color)
    if (fg) {
      const [h, s, l] = hsl(fg.c)
      if (l < 0.45) el.style.setProperty('color', css(h, s * 0.7, Math.min(0.9, 1 - l * 0.7)), 'important')
      else if (s > 0.35 && l < 0.6 && el.tagName === 'A' && !(bg && bg.a > 0.1)) el.style.setProperty('color', css(h, s, 0.72), 'important')
    }
    const bc = rgbOf(cs.borderTopColor)
    if (bc && cs.borderTopStyle !== 'none' && parseFloat(cs.borderTopWidth) > 0 && lightness(bc.c) > 0.6) el.style.setProperty('border-color', 'var(--border)', 'important')
  })
}

function fillCids(root) {
  root.querySelectorAll('[data-cid]').forEach((el) => {
    const data = S.thumbs[el.dataset.cid]
    if (!data) return
    const im = document.createElement('img')
    im.src = data
    im.className = 'inl'
    if (el.dataset.w) im.width = +el.dataset.w
    el.replaceWith(im)
  })
}

function mountPapers(app) {
  app.querySelectorAll('[data-paper]').forEach((el) => {
    const p = PAPER.get(el.dataset.paper)
    if (!p || el.shadowRoot) return
    el.paper = p
    const root = el.attachShadow({ mode: 'open' })
    const mode = themeIsDark() ? 'dark' : 'light'
    p.done = p.done || {}
    if (p.done[mode]) root.innerHTML = p.done[mode]
    else {
      root.innerHTML = `<style>${PAPER_CSS}</style><style>${p.css}</style>${p.page}`
      if (mode === 'dark') adapt(root)
      p.done[mode] = root.innerHTML
    }
    root.addEventListener('click', (e) => {
      const a = e.composedPath().find((n) => n.tagName === 'A' && n.getAttribute && n.getAttribute('href'))
      if (!a) return
      e.preventDefault()
      const link = new URL(a.href)
      const answer = link.hostname === 'calendar.google.com' && link.searchParams.get('action') === 'RESPOND' && RST[link.searchParams.get('rst')]
      if (answer && INVITES.get(el.dataset.paper)?.event) return respond(el.dataset.paper, answer)
      if (a.protocol === 'https:') parent.postMessage({ squadron: 'open', url: a.href }, '*')
    })
  })
}

function chips(list, n) {
  const shown = S.toAll ? list : list.slice(0, n)
  const rest = list.length - shown.length
  return shown.map((a) => `<span class="chip" title="${esc(a.email)}">${av(a, true)}${esc(label(a))}</span>`).join('') + (rest > 0 ? `<button class="chip more" data-act="toall">+${rest}</button>` : '')
}

function menuView() {
  const th = S.thread
  const agentRow = (a, extra) => `<div class="o" data-pick="${a.id}"><span class="pjd">${IC.agent}</span><span>${esc(a.name)}<small>${T.states[a.status] || a.status} · ${esc(a.project)}</small></span>${extra || ''}</div>`
  if (S.menu === 'acts') return `<div class="menu acts">
      <div class="o" data-act="archive">${IC.arch}<span>${T.archive}</span></div>
      <div class="o" data-act="unread">${IC.unread}<span>${T.markUnread}</span></div>
      <a class="o" href="${esc(th.url)}" target="_blank">${GMAIL}<span>${T.openGmail}</span></a></div>`
  if (S.menu === 'root') {
    const linked = th.linked.map((id) => S.agents.find((a) => a.id === id)).filter(Boolean)
    return `<div class="menu"><div class="pt">${T.thisThread(th.mails.length)}</div>
      <div class="o" data-menu="launch">${IC.launch}<span>${T.launch}<small>${T.launchHint}</small></span></div>
      <div class="o" data-menu="link">${IC.link}<span>${T.link}<small>${T.linkHint}</small></span></div>
      <div class="o" data-menu="put">${IC.put}<span>${T.put}<small>${T.putHint}</small></span></div>
      ${linked.length ? `<hr><div class="pt">${T.linkedAgents}</div>${linked.map((a) => agentRow(a).replace('data-pick', 'data-show')).join('')}` : ''}</div>`
  }
  const title = { launch: T.launchIn, link: T.linkTo, put: T.putIn }[S.menu]
  let rows
  if (!S.agents.length) rows = `<div class="note">${T.noAgents}</div>`
  else if (S.menu === 'launch') return launchView(th)
  else return agentsView(th, title)
  return `<div class="menu"><div class="pt"><span data-menu="root">${IC.back}</span>${title}</div>${rows}</div>`
}

function suggestAgents(th) {
  const codes = (th.subject.match(/\b[A-Z][A-Z0-9]+-\d+\b/g) || []).map((c) => c.toLowerCase())
  const projects = new Map(suggest(th, projectsOf()).map((x) => [x.p.dir, x]))
  return S.agents.map((a, i) => {
    const code = codes.find((c) => a.name.toLowerCase().includes(c))
    const pj = projects.get(a.dir)
    if (th.linked.includes(a.id)) return { a, i, score: 9, why: T.why.linked }
    if (code) return { a, i, score: 8, why: T.why.subject(code.toUpperCase()) }
    if (pj) return { a, i, score: pj.score === 9 ? 4 : pj.score, why: pj.score === 9 ? T.why.near : pj.why }
    return { a, i, score: 0 }
  }).filter((x) => x.score).sort((x, y) => y.score - x.score || x.i - y.i).slice(0, 5)
}

function agentsView(th, title) {
  const q = (S.mq || '').trim().toLowerCase()
  const row = (a, sub) => `<div class="o pj" data-pick="${a.id}"><span class="pjd">${IC.agent}</span><span>${esc(a.name)}<small>${esc(sub)}</small></span>${S.menu === 'link' && th.linked.includes(a.id) ? `<em>${T.linked}</em>` : ''}</div>`
  const state = (a) => T.states[a.status] || a.status
  const blocks = (list, all) => {
    const by = new Map()
    list.forEach((a) => by.set(a.dir, [...(by.get(a.dir) || []), a]))
    return [...by.values()].sort((x, y) => y.some((a) => a.pinned) - x.some((a) => a.pinned) || x[0].project.localeCompare(y[0].project))
      .map((g) => {
        const open = all || S.mopen.has(g[0].dir)
        return `<div class="blk${open ? ' open' : ''}"><button data-fold="${esc(g[0].dir)}"><span class="ch">${IC.next}</span>${esc(g[0].project)}<span class="n">${g.length}</span></button>${open ? `<div class="rows">${g.map((a) => row(a, state(a))).join('')}</div>` : ''}</div>`
      }).join('')
  }
  let body
  if (q) {
    const found = S.agents.filter((a) => `${a.name} ${a.project}`.toLowerCase().includes(q))
    body = found.length ? blocks(found, true) : `<div class="note">${T.noAgent}</div>`
  } else {
    const sug = suggestAgents(th)
    body = (sug.length ? `<div class="ms">${T.suggested}</div>${sug.map((x) => row(x.a, `${x.a.project} · ${x.why}`)).join('')}` : '')
      + `<div class="ms">${T.projects}</div>${blocks(S.agents)}`
  }
  return `<div class="menu launch ag"><div class="pt"><span data-menu="root">${IC.back}</span>${title}</div><div class="msearch">${IC.search}<input data-msearch placeholder="${T.findAgent}" value="${esc(S.mq || '')}"></div><div class="mlist">${body}</div></div>`
}

function projectsOf() {
  const projects = new Map()
  S.agents.forEach((a) => {
    const p = projects.get(a.dir) || { ...a, n: 0, pinned: false }
    p.n += 1
    p.pinned = p.pinned || a.pinned
    if (a.shown) p.id = a.id
    projects.set(a.dir, p)
  })
  return [...projects.values()]
}

function suggest(th, projects) {
  const text = `${th.subject} ${th.mails.map((m) => `${m.text.slice(0, 1500)} ${label(m.from)}`).join(' ')}`.toLowerCase()
  const domains = th.mails.flatMap((m) => [m.from, ...m.to, ...m.cc]).map((a) => a.email.split('@')[1] || '').filter((d) => d && !d.includes('gmail.')).join(' ').toLowerCase()
  const linked = new Set(th.linked.map((id) => S.agents.find((a) => a.id === id)?.dir).filter(Boolean))
  return projects.map((p) => {
    const name = p.project.toLowerCase()
    const words = name.split(/[-_. ]+/).filter((w) => w.length >= 4 && !/^(app|site|front|back|api|web|shop|shopify|test|demo|squadron)$/.test(w))
    if (linked.has(p.dir)) return { p, score: 9, why: T.why.linked }
    if (name.length >= 4 && text.includes(name)) return { p, score: 6, why: T.why.name(p.project) }
    const dom = words.find((w) => domains.includes(w))
    if (dom) return { p, score: 5, why: T.why.domain(dom) }
    const hit = words.find((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text))
    return { p, score: hit ? 3 : 0, why: hit ? T.why.name(hit) : '' }
  }).filter((x) => x.score).sort((a, b) => b.score - a.score || b.p.n - a.p.n).slice(0, 3)
}

function launchView(th) {
  const projects = projectsOf().sort((a, b) => a.project.localeCompare(b.project))
  const q = (S.mq || '').trim().toLowerCase()
  const row = (p, why) => `<div class="o pj" data-pick="${p.id}"><span class="pjd"${p.color ? ` style="color:${p.color}"` : ''}>${IC.folder}</span><span>${esc(p.project)}${why ? `<small>${esc(why)}</small>` : ''}</span><em>${T.agentsIn(p.n)}</em></div>`
  const head = `<div class="pt"><span data-menu="root">${IC.back}</span>${T.launchIn}</div><div class="msearch">${IC.search}<input data-msearch placeholder="${T.findProject}" value="${esc(S.mq || '')}"></div>`
  let body
  if (q) {
    const found = projects.filter((p) => p.project.toLowerCase().includes(q))
    body = found.length ? found.slice(0, 30).map((p) => row(p)).join('') : `<div class="note">${T.noProject}</div>`
  } else {
    const sug = suggest(th, projects)
    const pinned = projects.filter((p) => p.pinned && !sug.some((x) => x.p.dir === p.dir))
    const rest = pinned.length ? [] : projects.filter((p) => !sug.some((x) => x.p.dir === p.dir)).sort((a, b) => b.n - a.n).slice(0, 6)
    body = (sug.length ? `<div class="ms">${T.suggested}</div>${sug.map((x) => row(x.p, x.why)).join('')}` : '')
      + (pinned.length ? `<div class="ms">${T.pinnedProjects}</div>${pinned.map((p) => row(p)).join('')}` : '')
      + (rest.length ? `<div class="ms">${T.allProjects}</div>${rest.map((p) => row(p)).join('')}` : '')
  }
  return `<div class="menu launch">${head}<div class="mlist">${body}</div></div>`
}

function navView() {
  const accounts = live()
  const cur = accounts.find((a) => a.id === S.acc)
  const total = (ids) => ids.reduce((n, id) => n + (S.unread[id] || 0), 0)
  const inbox = S.unread[S.acc] || 0
  const others = total(accounts.filter((a) => a.id !== S.acc).map((a) => a.id))
  const labels = S.labels[S.acc] || []
  const wd = (k) => S.w[k] ? ` style="width:${S.w[k]}px"` : ''
  const lbl = labels.length ? `<div class="lh ${S.lclosed ? 'closed' : ''}" data-act="lfold">${IC.down}${T.labels}</div>${S.lclosed ? '' : labelTree(labels).filter((l) => !l.hidden).map((l) => `<div class="l ${!S.q && S.box === 'label' && S.label === l.name ? 'on' : ''}" data-label="${esc(l.name)}" style="padding-left:${10 + l.depth * 16}px"><span class="dot" style="background:${l.color || tint(l.name)}"></span><span class="name" title="${esc(l.name)}">${esc(l.short)}</span>${l.kids ? `<i class="sub ${S.lsub.has(l.name) ? 'closed' : ''}" data-sub="${esc(l.name)}">${IC.down}</i>` : ''}</div>`).join('')}`
    : S.labelsDone ? '' : `<div class="lh">${T.labels}</div>${[70, 55, 80, 60].map((w) => `<div class="l"><i class="bar" style="width:${w}%"></i></div>`).join('')}`
  return `<div class="nav"${wd('nav')}><span class="acct" data-act="accmenu"><span>${esc(cur ? cur.email : '')}</span>${others ? `<b class="oth" title="${T.othersUnread}">+${others}</b>` : ''}${IC.down}</span>
    ${S.accMenu ? `<div class="menu">${accounts.map((a) => `<div class="o ${S.acc === a.id ? 'on' : ''}" data-acc="${a.id}">${esc(a.email)}<span class="n">${S.unread[a.id] || ''}</span></div>`).join('')}<hr><div class="o" data-act="add">${T.addAccount}</div></div>` : ''}
    <button class="primary newm" data-act="new">${IC.pen}${T.newMail}</button>
    ${['inbox', 'important', 'starred', 'sent'].map((b) => `<div class="l ${!S.q && S.box === b ? 'on' : ''}" data-box="${b}">${IC[b]}<span class="name">${T.boxes[b]}</span>${b === 'inbox' && inbox ? `<small>${inbox}</small>` : ''}</div>`).join('')}
    ${lbl}</div><div class="rz" data-rz="nav"></div>`
}

const skelRows = (n) => Array.from({ length: n }, (_, i) => `<div class="row sk"><span class="who"><i class="bar" style="width:${35 + (i * 17) % 30}%"></i></span><span class="when"><i class="bar" style="width:34px"></i></span><span class="sub"><i class="bar" style="width:${60 + (i * 23) % 35}%"></i></span></div>`).join('')

function listView() {
  const words = S.typed && S.typed !== S.q ? S.typed.toLowerCase().split(/\s+/).filter((w) => w && !w.includes(':')) : []
  const shown = words.length ? S.threads.filter((t) => words.every((w) => `${t.from} ${t.subject} ${t.snippet}`.toLowerCase().includes(w))) : S.threads
  const rows = shown.map((t) => `<div class="row ${t.unread ? 'unread' : ''} ${S.sel === key(t) ? 'sel' : ''} ${S.picked.has(key(t)) ? 'pk' : ''} ${S.newRows?.has(key(t)) ? 'in' : ''}" ${S.newRows?.has(key(t)) ? `style="animation-delay:${S.newRows.get(key(t)) * 35}ms"` : ''} data-key="${key(t)}">
      <span class="ck" data-pick="${key(t)}"></span>
      <span class="who"><span class="nm">${esc(t.from)}</span>${t.count > 1 ? `<span class="c">${t.count}</span>` : ''}${t.important ? `<span class="imp" title="${T.boxes.important}"><svg viewBox="0 0 12 10"><path d="M0 0h8l4 5-4 5H0l3-5z"/></svg></span>` : ''}</span>
      <span class="when">${when(t.date)}</span>
      <span class="sub">${hasDraft(t) ? `<b class="drf">${T.draft}</b> ` : ''}${esc(t.subject)} <em>— ${esc(t.snippet)}</em></span></div>`).join('')
  const errors = S.errors.map((e) => `<div class="empty" style="color:var(--err-text)">${esc(e.account ? T.failed(e.account, e.error) : e.error)}</div>`).join('')
  const more = S.moreBusy ? skelRows(3) : Object.keys(S.more).length ? `<div class="more-row"><button data-act="more">${T.more}</button></div>` : ''
  const skel = S.loading ? skelRows(Math.max(2, 10 - shown.length)) : ''
  return `<div class="mid"${S.w.mid ? ` style="width:${S.w.mid}px"` : ''}><div class="search"><input placeholder="${T.search}" value="${esc(S.typed ?? S.q)}" data-search>${S.sOpen ? sugView() : ''}</div>${bulkView(shown)}<div class="list ${S.picked.size ? 'picking' : ''}">${errors}${rows}${skel}${rows || S.loading || errors ? '' : `<div class="empty">${T.noMail}</div>`}${more}</div></div><div class="rz" data-rz="mid"></div>`
}

function picked() {
  return S.threads.filter((t) => S.picked.has(key(t)))
}

function bulkView(shown) {
  const list = picked()
  if (!list.length) return ''
  const all = shown.length && shown.every((t) => S.picked.has(key(t)))
  const b = (how, icon, title, cls = '') => `<button class="flat ${cls}" data-bulk="${how}" title="${title}">${icon}</button>`
  const unread = list.some((t) => t.unread)
  const starred = list.every((t) => t.starred)
  return `<div class="bulk"><span class="ck ${all ? 'on' : 'some'}" data-bulk="${all ? 'none' : 'all'}" title="${all ? T.unpick : T.pickAll}"></span><b>${T.picked(list.length)}</b><span class="grow"></span>
    ${b(unread ? 'read' : 'unread', IC.unread, unread ? T.ctx.read : T.ctx.unread)}${b(starred ? 'unstar' : 'star', IC.starred, starred ? T.ctx.unstar : T.ctx.star)}${b('archive', IC.arch, T.ctx.archive)}${b('move', IC.label, T.ctx.move)}${b('trash', IC.trash, T.ctx.trash, 'danger')}${b('none', '✕', T.unpick)}</div>`
}

function banners() {
  const photos = S.reconnect && live().length ? `<div class="banner"><span class="grow">${T.photosAgain}</span><button class="flat" data-copy="${SCOPES.join(',')}">${T.copyScopes}</button><button data-signin="${live()[0].id}">${T.signInAgain}</button></div>` : ''
  return photos + S.accounts.filter((a) => a.status !== 'ok').map((a) => {
    if (a.status === 'pending') return `<div class="banner"><span class="ring"></span><span class="grow">${T.pending(`<b>${esc(a.email)}</b>`)}</span><button data-signin="${a.id}">${T.signInAgain}</button></div>`
    if (a.status === 'revoked') return `<div class="banner err"><span class="grow">${T.revoked(`<b>${esc(a.email)}</b>`)}</span><button data-signin="${a.id}">${T.signInAgain}</button></div>`
    return `<div class="banner"><span class="grow">${T.needsSignIn(`<b>${esc(a.email)}</b>`)}</span><button class="primary" data-signin="${a.id}">${T.signIn}</button><button class="flat" data-settings="${a.id}">${T.settings}</button></div>`
  }).join('')
}

let lastRead = ''

function render(toBottom) {
  const app = document.getElementById('app')
  const focus = document.activeElement
  const focused = focus && ['search', 'msearch', 'lq', 'nto', 'ncc', 'nsub', 'linkurl', 'fto'].find((k) => focus.dataset?.[k] !== undefined)
  const edf = focus && focus.classList?.contains('ed') ? focus : null
  const sel = getSelection()
  const rg = edf && sel.rangeCount ? (({ startContainer: a, startOffset: b, endContainer: c, endOffset: d }) => [a, b, c, d])(sel.getRangeAt(0)) : null
  const caret = focused ? [focus.selectionStart, focus.selectionEnd] : null
  let discTop = app.querySelector('.disc')?.scrollTop
  let listTop = app.querySelector('.list')?.scrollTop
  const mvTop = app.querySelector('.menu.mv .mlist')?.scrollTop
  const agTop = app.querySelector('.menu.ag .mlist')?.scrollTop
  if (S.scroll) { ({ disc: discTop, list: listTop } = S.scroll); S.scroll = null }
  if (!S.ready || !S.known) { app.innerHTML = ''; return }
  if (!live().length || G.start) {
    app.innerHTML = `${G.start ? '' : banners()}<div class="guide">${guideView()}</div>`
    wire(app)
    wireGuide(app)
    return
  }
  const read = S.compose ? newView() : S.thread ? threadView() : S.opening ? skelThread() : emptyView()
  const oldRead = read === lastRead && app.querySelector('.read')
  const papers = new Map([...app.querySelectorAll('[data-paper]')].filter((el) => el.shadowRoot).map((el) => [el.dataset.paper, el]))
  lastRead = read
  app.innerHTML = `${banners()}<div class="cols">${navView()}${listView()}<div class="read">${read}</div></div>${S.ctx ? ctxView() : ''}${S.preview ? previewView() : ''}`
  S.fresh = false
  S.newRows = null
  if (oldRead) app.querySelector('.read').replaceWith(oldRead)
  else app.querySelectorAll('[data-paper]').forEach((el) => { const old = papers.get(el.dataset.paper); if (old && old.paper === PAPER.get(el.dataset.paper)) el.replaceWith(old) })
  app.querySelectorAll('[data-ed]').forEach((ph) => { if (ED[ph.dataset.ed]) ph.replaceWith(ED[ph.dataset.ed]) })
  if (edf && edf.isConnected) { edf.focus(); if (rg) setRange(rg) }
  mountPapers(app)
  fillCids(app)
  app.querySelectorAll('[data-paper]').forEach((el) => el.shadowRoot && fillCids(el.shadowRoot))
  const disc = app.querySelector('.disc')
  const top = toBottom && disc?.querySelector('.m.sel')
  if (top) disc.scrollTop += top.getBoundingClientRect().top - disc.getBoundingClientRect().top - parseFloat(getComputedStyle(disc).paddingTop)
  else if (disc) disc.scrollTop = toBottom || discTop == null ? disc.scrollHeight : discTop
  const list = app.querySelector('.list')
  if (list && listTop != null) list.scrollTop = listTop
  const ag = app.querySelector('.menu.ag .mlist')
  if (ag) ag.scrollTop = agTop || 0
  const mv = app.querySelector('.menu.mv .mlist')
  if (mv) { mv.scrollTop = mvTop || 0; mv.querySelector('.k')?.scrollIntoView({ block: 'nearest' }) }
  if (focused) {
    const el = app.querySelector(`[data-${focused}]`)
    if (el) { el.focus(); el.setSelectionRange(caret[0], caret[1]) }
  }
  if (disc) disc.onscroll = keepView
  if (list) list.onscroll = keepView
  wire(app)
  keepView()
}

function setRange([a, b, c, d]) {
  try {
    const r = document.createRange()
    r.setStart(a, b)
    r.setEnd(c, d)
    const sel = getSelection()
    sel.removeAllRanges()
    sel.addRange(r)
  } catch {}
}

const OPS = ['is:unread', 'has:attachment', 'from:', 'to:', 'subject:', 'newer_than:7d', 'is:starred']

function suggestions() {
  const v = (S.typed ?? S.q ?? '').trim()
  const words = v ? v.split(/\s+/) : []
  const last = (words[words.length - 1] || '').toLowerCase()
  const head = words.slice(0, -1).join(' ')
  const lead = head ? `${head} ` : ''
  const out = v ? [{ q: v, t: T.searchFor(v), go: true }] : []
  if (last.length > 1 && !last.includes(':')) {
    const names = [...new Set(S.threads.map((t) => t.from).filter((n) => n && n.toLowerCase().includes(last)))].slice(0, 4)
    names.forEach((n) => out.push({ q: `${lead}from:"${n}"`, t: n, h: 'from:' }))
  }
  OPS.filter((o) => o.startsWith(last) && o !== last).slice(0, v ? 3 : 5)
    .forEach((o) => out.push(o.endsWith(':') ? { fill: `${lead}${o}`, t: o, h: T.ops[o] } : { q: `${lead}${o}`, t: o, h: T.ops[o] }))
  return out
}

function sugView() {
  const list = suggestions()
  if (!list.length) return ''
  return `<div class="sug">${list.map((x, i) => `<div class="si ${i === S.sug ? 'on' : ''} ${x.go ? 'go' : ''}" data-sug="${i}">${x.go ? IC.search : ''}<span>${esc(x.t)}</span>${x.h ? `<small>${esc(x.h)}</small>` : ''}</div>`).join('')}</div>`
}

function pick(x) {
  if (!x) return
  if (x.fill) { S.typed = x.fill; S.sug = 0; render(); return }
  S.typed = null
  S.q = x.q.trim()
  S.sel = null
  S.thread = null
  S.sOpen = false
  document.activeElement?.blur()
  loadList()
}

function skelThread() {
  const t = S.threads.find((x) => key(x) === S.sel)
  if (!t) return ''
  const earlier = t.count - 1
  const mine = live().some((a) => a.email.toLowerCase() === t.last_email)
  return `<div class="th"><div class="tt"><h2>${esc(t.subject)}</h2><div class="labels"><span>${esc(t.email)}</span></div></div></div>
    <div class="disc">${earlier > 0 ? `<div class="earlier"><span class="dots"><i></i><i></i><i></i></span>${T.earlier(earlier)}</div>` : ''}
      <div class="m ${mine ? 'me' : ''}">${av({ name: t.last_name, email: t.last_email })}<div class="mc"><div class="mh"><b>${mine ? T.you : esc(t.last_name)}</b><span class="tm">${when(t.date, true)}</span></div><div class="bx skb"><i class="bar" style="width:90%"></i><i class="bar" style="width:75%"></i><i class="bar" style="width:82%"></i><i class="bar" style="width:40%"></i></div></div></div></div>`
}

function emptyView() {
  const note = S.note ? `<small class="nt ${S.noteErr ? 'err' : ''}">${esc(S.note)}</small>` : ''
  if (!S.threads.length) return `<div class="idle">${S.loading ? '' : `<span class="okc">${CHECK}</span><b>${T.nothing}</b>`}${note}</div>`
  const n = S.unread[S.acc] || 0
  const unread = S.threads.filter((t) => t.unread).slice(0, 3)
  const list = unread.length ? unread : S.threads.slice(0, 3)
  const head = n ? `<span class="big">${n}</span><small>${T.unreadIn}</small>` : `<span class="okc">${CHECK}</span><b>${T.allRead}</b>`
  return `<div class="idle">${head}<div class="cards">${unread.length ? '' : `<div class="ch">${T.latest}</div>`}${list.map((t) => `<div class="card" data-key="${key(t)}">${av({ name: t.last_name, email: t.last_email })}<span><b>${esc(t.from)}</b><em>${esc(t.subject)}</em></span><time>${when(t.date)}</time></div>`).join('')}</div>${note}</div>`
}

function ctxView() {
  const list = S.threads.filter((x) => S.ctx.keys.includes(key(x)))
  const t = list[0]
  if (!t) return ''
  const x = Math.max(8, Math.min(S.ctx.x, innerWidth - 248))
  const y = Math.max(8, Math.min(S.ctx.y, innerHeight - 300))
  const o = (how, icon, label, cls = '') => `<div class="o ${cls}" data-ctx="${how}">${icon}<span>${label}</span></div>`
  if (S.ctx.sub) {
    const c = S.ctx
    c.open ||= new Set()
    const q = fold(c.q || '').trim()
    const labels = (S.labels[t.account] || []).filter((l) => list.every((x) => (S.labels[x.account] || []).some((m) => m.name === l.name)))
    const mark = (s) => { const i = q ? fold(s).indexOf(q) : -1; return i < 0 ? esc(s) : `${esc(s.slice(0, i))}<mark>${esc(s.slice(i, i + q.length))}</mark>${esc(s.slice(i + q.length))}` }
    const dot = (l) => `<span class="dot" style="background:${l.color || tint(l.name)}"></span>`
    const rows = q
      ? labels.filter((l) => fold(l.name).includes(q)).map((l) => { const i = l.name.lastIndexOf('/') + 1; return `<div class="o" data-ctx="move" data-label="${esc(l.name)}">${dot(l)}<span class="nm" title="${esc(l.name)}"><span class="pa">${mark(l.name.slice(0, i))}</span>${mark(l.name.slice(i))}</span></div>` })
      : labelTree(labels).filter((l) => labels.every((p) => !l.name.startsWith(p.name + '/') || c.open.has(p.name))).map((l) => {
        const n = labels.filter((x) => x.name.startsWith(l.name + '/')).length
        return `<div class="o" data-ctx="move" data-label="${esc(l.name)}" style="padding-left:${8 + l.depth * 18}px"><span class="tw ${n ? '' : 'no'} ${c.open.has(l.name) ? 'op' : ''}"${n ? ` data-twist="${esc(l.name)}"` : ''}>${IC.next}</span>${dot(l)}<span class="nm" title="${esc(l.name)}">${esc(l.short)}</span>${n ? `<span class="c">${n}</span>` : ''}</div>`
      })
    c.k = Math.min(c.k || 0, Math.max(0, rows.length - 1))
    const body = !labels.length ? `<div class="note">${T.ctx.noLabels}</div>` : rows.length ? rows.map((r, i) => i === c.k ? r.replace('class="o"', 'class="o k"') : r).join('') : `<div class="note">${T.ctx.noMatch(esc(c.q.trim()))}</div>`
    return `<div class="menu ctx mv" style="left:${Math.max(8, Math.min(S.ctx.x, innerWidth - 268))}px;top:${Math.max(8, Math.min(S.ctx.y, innerHeight - 430))}px"><div class="pt"><span data-ctx="sub">${IC.back}</span>${T.ctx.move}</div>
      ${labels.length ? `<label class="msearch">${IC.search}<input data-lq placeholder="${T.ctx.findLabel}" value="${esc(c.q || '')}"></label>` : ''}<div class="mlist">${body}</div></div>`
  }
  const unread = list.some((x) => x.unread)
  const starred = list.every((x) => x.starred)
  return `<div class="menu ctx" style="left:${x}px;top:${y}px">
    ${list.length > 1 ? `<div class="pt">${T.picked(list.length)}</div>` : o('open', IC.ext, T.ctx.open)}
    ${o(unread ? 'read' : 'unread', IC.unread, unread ? T.ctx.read : T.ctx.unread)}
    ${o(starred ? 'unstar' : 'star', IC.starred, starred ? T.ctx.unstar : T.ctx.star)}
    <hr>
    ${o('archive', IC.arch, T.ctx.archive)}
    <div class="o" data-ctx="sub">${IC.label}<span>${T.ctx.move}</span>${IC.next}</div>
    <hr>
    ${o('trash', IC.trash, T.ctx.trash, 'danger')}</div>`
}

const kind = (ext) => /^(PDF)$/.test(ext) ? 'pdf' : /^(DOC|DOCX|ODT|RTF|TXT)$/.test(ext) ? 'doc' : /^(XLS|XLSX|CSV|ODS)$/.test(ext) ? 'xls' : /^(PPT|PPTX|KEY|ODP)$/.test(ext) ? 'ppt' : /^(ZIP|RAR|7Z|GZ|TAR)$/.test(ext) ? 'zip' : 'oth'

function images() {
  return S.thread ? S.thread.mails.flatMap((m) => m.attachments.filter((a) => a.mime.startsWith('image/')).map((a) => ({ m: m.id, a }))) : []
}

function dataUrl(mime, data) {
  const b64 = String(data).replace(/-/g, '+').replace(/_/g, '/')
  return `data:${mime};base64,${b64}${'='.repeat((4 - b64.length % 4) % 4)}`
}

function loadImage(x, wait) {
  if (!x || S.thumbs[x.a.id]) return Promise.resolve()
  return ask('attachment', { account: S.thread.account, message: x.m, id: x.a.id }, wait)
    .then((d) => {
      S.thumbs[x.a.id] = dataUrl(x.a.mime, d.data)
      render()
    })
    .catch((err) => { if (S.preview) { S.preview = null; note(err.message, true) } })
}

function loadThumbs() {
  images().filter((x) => x.a.size < 1e6).slice(0, 8).forEach((x) => later(() => loadImage(x, 30000), 'thumb').catch(() => {}))
}

function step(d) {
  const list = images()
  if (!S.preview || list.length < 2) return
  S.preview.i = (S.preview.i + d + list.length) % list.length
  render()
  loadImage(list[S.preview.i])
}

function previewView() {
  const list = images()
  const x = list[S.preview.i]
  if (!x) return ''
  const src = S.thumbs[x.a.id]
  const nav = list.length > 1
  return `<div class="pv" data-pvclose><div class="pvh pvb"><b>${esc(x.a.name)}</b>${nav ? `<small>${S.preview.i + 1} / ${list.length}</small>` : ''}<span class="grow"></span><a class="chip more" href="${esc(S.thread.url)}" target="_blank" title="${T.inGmail}">${IC.dl}${T.download}</a><button class="chip more" data-pvclose>✕</button></div>
    ${nav ? `<button class="pvn l" data-pvgo="-1">${IC.back}</button><button class="pvn r" data-pvgo="1">${IC.next}</button>` : ''}
    <div class="pvi pvb">${src ? `<img src="${src}" alt="${esc(x.a.name)}">` : '<span class="ring"></span>'}</div></div>`
}

function threadDo(list, how, label) {
  const gone = how === 'archive' || how === 'trash' || how === 'move'
  const keys = new Set(list.map(key))
  const todo = list.filter((t) => !((how === 'read' && !t.unread) || (how === 'unread' && t.unread)))
  todo.forEach((t) => {
    if (how === 'read' || how === 'unread') {
      t.unread = how === 'unread'
      S.unread[t.account] = Math.max(0, (S.unread[t.account] || 0) + (t.unread ? 1 : -1))
    }
    if (how === 'star' || how === 'unstar') t.starred = how === 'star'
  })
  if (gone) {
    S.threads = S.threads.filter((x) => !keys.has(key(x)))
    S.picked = new Set([...S.picked].filter((k) => !keys.has(k)))
    if (keys.has(S.sel)) { S.sel = null; S.thread = null }
  }
  render()
  const n = todo.length
  Promise.all(todo.map((t) => ask('do', { account: t.account, thread: t.id, how, label })))
    .then(() => { if (gone && n) note(n > 1 ? (how === 'move' ? T.didN.move(label, n) : T.didN[how](n)) : how === 'move' ? T.did.move(label) : T.did[how]) })
    .catch((err) => { note(err.message, true); loadList(false, true) })
}

function pick(k, e) {
  const keys = S.threads.map(key)
  if (e.shiftKey && S.anchor && keys.includes(S.anchor)) {
    const [a, b] = [keys.indexOf(S.anchor), keys.indexOf(k)].sort((x, y) => x - y)
    keys.slice(a, b + 1).forEach((x) => S.picked.add(x))
  } else if (S.picked.has(k)) S.picked.delete(k)
  else S.picked.add(k)
  S.anchor = k
  render()
}

let viewTimer
function keepView() {
  clearTimeout(viewTimer)
  viewTimer = setTimeout(() => {
    const app = document.getElementById('app')
    const scroll = { disc: app.querySelector('.disc')?.scrollTop, list: app.querySelector('.list')?.scrollTop }
    const { acc, box, label, q, threads, more, labels, unread, sel, thread, target } = S
    ask('view', { save: { acc, box, label, q, threads, more, labels, unread, sel, thread, target, scroll } }).catch(() => {})
  }, 400)
}

function linkPayload() {
  const th = S.thread
  const first = th.mails[0]
  const me = th.email.toLowerCase()
  const other = [...th.mails].reverse().find((m) => m.from.email.toLowerCase() !== me) || first
  return { account: th.account, thread: th.id, subject: th.subject, from: label(other.from), count: th.mails.length }
}

function agentName(id) {
  const a = S.agents.find((x) => x.id === id)
  return a ? a.name : ''
}

function wire(app) {
  app.querySelectorAll('[data-key]').forEach((r) => {
    r.onclick = (e) => {
      if (e.target.closest('[data-pick]') || e.ctrlKey || e.metaKey || e.shiftKey) { e.preventDefault(); return pick(r.dataset.key, e) }
      S.anchor = r.dataset.key
      const t = S.threads.find((x) => key(x) === r.dataset.key)
      if (t) open(t)
    }
    r.onmouseenter = () => { clearTimeout(r.peekTimer); r.peekTimer = setTimeout(() => { const t = S.threads.find((x) => key(x) === r.dataset.key); if (t) peek(t, true) }, 120) }
    r.onmouseleave = () => clearTimeout(r.peekTimer)
    r.oncontextmenu = (e) => { e.preventDefault(); e.stopPropagation(); S.ctx = { keys: S.picked.has(r.dataset.key) ? [...S.picked] : [r.dataset.key], x: e.clientX, y: e.clientY, sub: null }; S.menu = null; render() }
  })
  app.querySelectorAll('[data-ctx]').forEach((o) => o.onclick = (e) => {
    e.stopPropagation()
    const list = S.threads.filter((x) => S.ctx.keys.includes(key(x)))
    const how = o.dataset.ctx
    if (how === 'sub') { S.ctx = { ...S.ctx, sub: S.ctx.sub ? null : 'move', q: '', k: 0, open: new Set() }; render(); return }
    S.ctx = null
    if (!list.length) { render(); return }
    if (how === 'open') open(list[0])
    else threadDo(list, how, o.dataset.label)
  })
  app.querySelectorAll('[data-twist]').forEach((o) => o.onclick = (e) => { e.stopPropagation(); const n = o.dataset.twist; S.ctx.open.has(n) ? S.ctx.open.delete(n) : S.ctx.open.add(n); render() })
  const lq = app.querySelector('[data-lq]')
  if (lq) {
    lq.closest('.msearch').onclick = (e) => e.stopPropagation()
    if (document.activeElement !== lq) lq.focus()
    app.querySelectorAll('.menu.mv [data-ctx="move"]').forEach((r, i, all) => r.onmouseenter = () => { S.ctx.k = i; all.forEach((x, j) => x.classList.toggle('k', j === i)) })
    lq.oninput = () => { S.ctx.q = lq.value; S.ctx.k = 0; render() }
    lq.onkeydown = (e) => {
      const rows = [...app.querySelectorAll('.menu.mv [data-ctx="move"]')]
      const cur = rows[S.ctx.k]
      const twist = cur?.querySelector('[data-twist]')
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        S.ctx.k = Math.max(0, Math.min(rows.length - 1, S.ctx.k + (e.key === 'ArrowDown' ? 1 : -1)))
        rows.forEach((r, i) => r.classList.toggle('k', i === S.ctx.k))
        rows[S.ctx.k]?.scrollIntoView({ block: 'nearest' })
      } else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && twist && (e.key === 'ArrowRight') !== S.ctx.open.has(twist.dataset.twist)) { e.preventDefault(); twist.click() }
      else if (e.key === 'Enter') cur?.click()
      else if (e.key === 'Escape' && lq.value) { e.stopPropagation(); S.ctx.q = ''; S.ctx.k = 0; render() }
    }
  }
  app.querySelectorAll('[data-bulk]').forEach((b) => b.onclick = (e) => {
    e.stopPropagation()
    const how = b.dataset.bulk
    if (how === 'none') { S.picked = new Set(); render(); return }
    if (how === 'all') { app.querySelectorAll('.list [data-key]').forEach((r) => S.picked.add(r.dataset.key)); render(); return }
    if (how === 'move') { const r = b.getBoundingClientRect(); S.ctx = { keys: [...S.picked], x: r.left, y: r.bottom + 4, sub: 'move' }; render(); return }
    threadDo(picked(), how)
  })
  app.querySelectorAll('[data-file]').forEach((b) => b.onclick = (e) => {
    e.stopPropagation()
    b.disabled = true
    ask('file', { account: S.thread.account, message: b.dataset.file, id: b.dataset.fid, name: b.dataset.fname }).catch((x) => note(x.message, true)).finally(() => { b.disabled = false })
  })
  wireInvites(app)
  app.querySelectorAll('[data-recheck]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); loadInvites(S.thread) })
  app.querySelectorAll('[data-att]').forEach((b) => b.onclick = (e) => {
    e.stopPropagation()
    const list = images()
    S.preview = { i: Math.max(0, list.findIndex((x) => x.a.id === b.dataset.aid)) }
    render()
    loadImage(list[S.preview.i])
  })
  app.querySelectorAll('[data-pvclose]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); if (b.classList.contains('pv') && e.target.closest('.pvi img, .pvh, .pvn')) return; S.preview = null; render() })
  app.querySelectorAll('[data-pvgo]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); step(+b.dataset.pvgo) })
  app.querySelectorAll('[data-copy]').forEach((el) => el.onclick = (e) => { e.stopPropagation(); copy(el.dataset.copy).then(() => { el.textContent = L('Copied', 'Copié') }) })
  app.querySelectorAll('[data-box]').forEach((b) => b.onclick = () => { S.box = b.dataset.box; S.label = ''; S.q = ''; loadList() })
  app.querySelectorAll('.nav [data-label]').forEach((b) => b.onclick = () => { S.box = 'label'; S.label = b.dataset.label; S.q = ''; loadList() })
  app.querySelectorAll('[data-sub]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); const n = b.dataset.sub; S.lsub.has(n) ? S.lsub.delete(n) : S.lsub.add(n); store('labelsFolded', S.lsub.size ? [...S.lsub] : null); render() })
  app.querySelectorAll('[data-acc]').forEach((o) => o.onclick = (e) => { e.stopPropagation(); S.accMenu = false; S.acc = o.dataset.acc; loadList() })
  app.querySelectorAll('[data-signin]').forEach((b) => b.onclick = () => ask('signin', { account: b.dataset.signin }).catch((e) => note(e.message, true)))
  app.querySelectorAll('[data-settings]').forEach((b) => b.onclick = () => ask('settings', { account: b.dataset.settings }).catch(() => {}))
  app.querySelectorAll('[data-q]').forEach((q) => q.onclick = (e) => { e.stopPropagation(); S.quotes[q.dataset.q] = !S.quotes[q.dataset.q]; render() })
  app.querySelectorAll('[data-fwd]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); S.target = b.dataset.fwd; S.mode = 'fwd'; S.replying = true; render(); app.querySelector('[data-fto]')?.focus() })
  app.querySelectorAll('.disc [data-id]').forEach((m) => m.onclick = () => { S.target = m.dataset.id; render() })
  app.querySelectorAll('[data-ref]').forEach((r) => r.onclick = (e) => {
    e.stopPropagation()
    const t = app.querySelector(`.disc [data-id="${r.dataset.ref}"]`)
    if (!t) return
    t.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash')
  })
  app.querySelectorAll('[data-attach]').forEach((b) => b.onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.multiple = true; i.onchange = () => attach(b.dataset.attach, i.files); i.click() })
  app.querySelectorAll('[data-unattach]').forEach((b) => b.onclick = () => { FILES[b.dataset.unattach].splice(+b.dataset.i, 1); render() })
  app.querySelectorAll('[data-drop]').forEach((cb) => {
    cb.ondragover = (e) => { if (![...e.dataTransfer.types].includes('Files')) return; e.preventDefault(); cb.classList.add('drag') }
    cb.ondragleave = (e) => { if (!cb.contains(e.relatedTarget)) cb.classList.remove('drag') }
    cb.ondrop = (e) => {
      if (!e.dataTransfer.files.length) return
      e.preventDefault()
      cb.classList.remove('drag')
      const el = ED[cb.dataset.drop]
      const at = document.caretRangeFromPoint(e.clientX, e.clientY)
      el.focus()
      if (at && el.contains(at.startContainer)) getSelection().setBaseAndExtent(at.startContainer, at.startOffset, at.startContainer, at.startOffset)
      put(cb.dataset.drop, e.dataTransfer.files)
    }
  })
  app.querySelectorAll('[data-mode]').forEach((b) => b.onclick = () => { S.mode = b.dataset.mode; render(); if (S.mode === 'fwd') app.querySelector('[data-fto]')?.focus() })
  app.querySelectorAll('[data-menu]').forEach((o) => o.onclick = (e) => { e.stopPropagation(); S.menu = o.dataset.menu; S.mq = ''; S.mopen = new Set(); render(); app.querySelector('[data-msearch]')?.focus() })
  const ms = app.querySelector('[data-msearch]')
  if (ms) {
    ms.onclick = (e) => e.stopPropagation()
    ms.oninput = () => { S.mq = ms.value; render() }
    ms.onkeydown = (e) => { if (e.key === 'Enter') { const first = app.querySelector('.menu.launch [data-pick]'); if (first) first.click() } else if (e.key === 'Escape') { S.menu = null; render() } }
  }
  app.querySelectorAll('[data-fold]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); const d = b.dataset.fold; if (!S.mopen.delete(d)) S.mopen.add(d); render() })
  app.querySelectorAll('[data-pick]').forEach((o) => o.onclick = (e) => { e.stopPropagation(); act(S.menu, o.dataset.pick) })
  app.querySelectorAll('[data-show]').forEach((o) => o.onclick = (e) => { e.stopPropagation(); S.menu = null; ask('agent', { how: 'show', agent: o.dataset.show }).catch((err) => note(err.message, true)) })
  app.querySelectorAll('[data-unlink]').forEach((o) => o.onclick = (e) => { e.stopPropagation(); act('unlink', o.dataset.unlink) })
  const search = app.querySelector('[data-search]')
  if (search) {
    search.onfocus = () => { if (!S.sOpen) { S.sOpen = true; S.sug = 0; render() } }
    search.onblur = () => setTimeout(() => { if (S.sOpen && !document.activeElement?.matches('[data-search]')) { S.sOpen = false; render() } }, 150)
    search.oninput = () => { S.typed = search.value; S.sug = 0; render() }
    search.onkeydown = (e) => {
      const list = suggestions()
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && list.length) { e.preventDefault(); S.sug = (S.sug + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length; render() }
      else if (e.key === 'Enter') pick(S.sOpen && list[S.sug] ? list[S.sug] : { q: search.value })
      else if (e.key === 'Escape') {
        if (S.typed || S.q) { S.typed = ''; if (S.q) { S.q = ''; loadList() } else render() } else search.blur()
      }
    }
  }
  app.querySelectorAll('[data-sug]').forEach((el) => el.onmousedown = (e) => { e.preventDefault(); pick(suggestions()[+el.dataset.sug]) })
  app.querySelectorAll('[data-fmt]').forEach((b) => {
    b.onmousedown = (e) => e.preventDefault()
    b.onclick = (e) => {
      e.stopPropagation()
      const box = b.closest('.cb')
      const el = LASTED && box.contains(LASTED) ? LASTED : box.querySelector('.ed')
      if (document.activeElement !== el) el.focus()
      if (b.dataset.fmt !== 'createLink') { document.execCommand(b.dataset.fmt); return }
      const sel = getSelection()
      const r = sel.rangeCount && el.contains(sel.anchorNode) ? sel.getRangeAt(0) : null
      S.linkAt = { name: el.dataset.name, r: r && [r.startContainer, r.startOffset, r.endContainer, r.endOffset] }
      render()
      app.querySelector('[data-linkurl]')?.focus()
    }
  })
  const lu = app.querySelector('[data-linkurl]')
  if (lu) {
    lu.onclick = (e) => e.stopPropagation()
    lu.onkeydown = (e) => {
      if (e.key === 'Escape') { S.linkAt = null; render(); return }
      if (e.key !== 'Enter') return
      e.preventDefault()
      const { name, r } = S.linkAt
      const el = ED[name]
      S.linkAt = null
      let url = lu.value.trim()
      if (url && !/^(https?:|mailto:)/i.test(url)) url = (url.includes('@') ? 'mailto:' : 'https://') + url
      if (el && url) {
        el.focus()
        if (r) setRange(r)
        if (getSelection().isCollapsed) document.execCommand('insertHTML', false, `<a href="${esc(url)}">${esc(url)}</a>`)
        else document.execCommand('createLink', false, url)
      }
      render()
    }
  }
  ;['nto', 'ncc', 'fto'].forEach((f) => {
    const i = app.querySelector(`[data-${f}]`)
    if (!i) return
    i.onfocus = () => loadPeople()
    i.oninput = () => acInput(f, i.value)
    i.onkeydown = (e) => acKey(f, e)
    i.onblur = () => setTimeout(() => { if (S.ac?.f === f && !document.activeElement?.matches(`[data-${f}]`)) { S.ac = null; acShow(f) } }, 150)
  })
  app.querySelectorAll('[data-ac]').forEach((el) => el.onmousedown = (e) => { e.preventDefault(); acPick(+el.dataset.ac) })
  const nsub = app.querySelector('[data-nsub]')
  if (nsub) nsub.oninput = () => { S.compose.subject = nsub.value; store('compose', S.compose) }
  app.querySelectorAll('[data-rz]').forEach((h) => h.onpointerdown = (e) => {
    e.preventDefault()
    const k = h.dataset.rz
    h.setPointerCapture(e.pointerId)
    h.classList.add('on')
    if (k === 'ed') {
      const box = h.nextElementSibling
      const y0 = e.clientY
      const h0 = parseFloat(getComputedStyle(box.querySelector('.cb > .ed')).height)
      h.onpointermove = (ev) => { S.w.ed = Math.round(Math.max(40, Math.min(innerHeight * 0.75, h0 + y0 - ev.clientY))); box.style.setProperty('--edh', S.w.ed + 'px') }
    } else {
      const col = h.previousElementSibling
      const x0 = e.clientX
      const w0 = col.offsetWidth
      const [min, max] = k === 'nav' ? [150, 400] : [240, 760]
      h.onpointermove = (ev) => { S.w[k] = Math.max(min, Math.min(max, w0 + ev.clientX - x0)); col.style.width = S.w[k] + 'px' }
    }
    h.onpointerup = () => { h.onpointermove = null; h.classList.remove('on'); store('cols', S.w) }
  })
  app.querySelectorAll('[data-act]').forEach((b) => b.onclick = (e) => {
    e.stopPropagation()
    const a = b.dataset.act
    if (a === 'accmenu') { S.accMenu = !S.accMenu; render() }
    if (a === 'add') { S.accMenu = false; G.err = ''; render(); ask('signin', {}).catch((err) => { G.err = err.message; render(); if (live().length) note(err.message, true) }) }
    if (a === 'more') loadList(true)
    if (a === 'toall') { S.toAll = !S.toAll; render() }
    if (a === 'menu') { S.menu = S.menu ? null : 'root'; render(); loadAgents().catch(() => {}) }
    if (a === 'acts') { S.menu = S.menu === 'acts' ? null : 'acts'; render() }
    if (a === 'archive') {
      const th = S.thread
      ask('archive', { account: th.account, thread: th.id }).then(() => {
        S.threads = S.threads.filter((t) => key(t) !== `${th.account}:${th.id}`)
        S.thread = null; S.sel = null; note(T.archived)
      }).catch((err) => note(err.message, true))
    }
    if (a === 'unread') {
      const th = S.thread
      const last = th.mails[th.mails.length - 1]
      ask('unread', { account: th.account, message: last.id }).then(() => {
        const t = S.threads.find((x) => key(x) === `${th.account}:${th.id}`)
        if (t) t.unread = true
        S.unread[th.account] = (S.unread[th.account] || 0) + 1
        S.thread = null; S.sel = null; note(T.unreadDone)
      }).catch((err) => note(err.message, true))
    }
    if (a === 'send') sendReply()
    if (a === 'reply') { S.replying = true; render(); app.querySelector('.compose .ed')?.focus() }
    if (a === 'shut') { S.replying = false; if (S.mode === 'fwd') S.mode = 'all'; S.ac = null; render() }
    if (a === 'sendnew') sendNew()
    if (a === 'new') { S.compose = stored('compose') || { to: '', cc: '', subject: '' }; S.note = ''; S.sigEdit = false; S.linkAt = null; render(); app.querySelector(S.compose.to ? '.compose .ed' : '[data-nto]')?.focus() }
    if (a === 'discard') { discardNew(); render() }
    if (a === 'lfold') { S.lclosed = !S.lclosed; store('labelsClosed', S.lclosed || null); render() }
    if (a === 'sigx') { S.sigOpen = !S.sigOpen; render() }
    if (a === 'fwdx') { S.fwdOpen = !S.fwdOpen; render() }
    if (a === 'sig') { S.sigEdit = !S.sigEdit; render(); if (S.sigEdit) app.querySelector('.sige .ed')?.focus() }
    if (a === 'sigoff' || a === 'sigsave') {
      const acc = b.dataset.accSig || (S.compose ? S.acc : S.thread?.account)
      if (a === 'sigsave' && ED['sig:' + acc]) { const all = sigs(); all[acc] = ED['sig:' + acc].innerHTML; store('sigs', all) }
      delete ED['sig:' + acc]
      S.sigEdit = false
      render()
    }
  })
}

function sendForward() {
  const th = S.thread
  const name = key(th) + ':fwd'
  const el = ED[name]
  if (S.sending) return
  const to = parseAddrs(S.fwdTo)
  const bad = to.filter((a) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a.email))
  if (bad.length) return note(T.badAddr(bad.map((a) => a.email).join(', ')), true)
  if (!to.length) return note(T.noTo, true)
  const { t } = recipients(th.email.toLowerCase())
  const body = filled(el) ? mailBody(el, th.account) : mailBody(document.createElement('div'), th.account)
  S.sending = true
  S.note = ''
  render()
  ask('send', { account: th.account, thread: '', reply: '', forward: t.id, to, cc: [], ...body, files: sent(name) })
    .then(() => {
      S.sending = false
      delete ED[name]
      delete FILES[name]
      saveDraft(name, '')
      S.replying = false
      S.fwdTo = ''
      S.fwdOpen = false
      S.mode = 'all'
      note(T.sent(th.email))
      loadList(false, true)
    })
    .catch((e) => { S.sending = false; note(e.message, true) })
}

function sendReply() {
  const th = S.thread
  if (th && S.mode === 'fwd') return sendForward()
  const el = th && ED[key(th)]
  if (!th || S.sending || !filled(el)) return
  const { t, to, cc } = recipients(th.email.toLowerCase())
  if (!to.length) return
  S.sending = true
  render()
  ask('send', { account: th.account, thread: th.id, reply: t.id, to, cc, ...mailBody(el, th.account), files: sent(key(th)) })
    .then(() => {
      S.sending = false
      delete ED[key(th)]
      delete FILES[key(th)]
      saveDraft(key(th), '')
      S.replying = false
      S.note = T.sent(th.email)
      S.noteErr = false
      return ask('thread', { account: th.account, thread: th.id }).then((d) => {
        if (S.thread && S.thread.id === d.id) { S.thread = d; S.target = d.mails[d.mails.length - 1].id }
        render(true)
        loadList(false, true)
      })
    })
    .catch((e) => { S.sending = false; note(e.message, true) })
}

function act(how, agent) {
  const th = S.thread
  if (!th) return
  S.menu = null
  render()
  ask('agent', { how, agent, ...linkPayload() })
    .then((d) => {
      if (S.thread && S.thread.id === th.id) S.thread.linked = d.linked
      if (how === 'link') note(T.linkDone(agentName(agent)))
      else if (how === 'unlink') note(T.unlinkDone(agentName(agent)))
      else render()
    })
    .catch((e) => note(e.message, true))
}

document.addEventListener('click', () => { if (S.menu || S.accMenu || S.ctx) { S.menu = null; S.accMenu = false; S.ctx = null; render() } })
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && (S.ctx || S.preview)) { S.ctx = null; S.preview = null; render() }
  else if (e.key === 'Escape' && S.picked.size) { S.picked = new Set(); render() }
  if (S.preview && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) step(e.key === 'ArrowRight' ? 1 : -1)
})
document.addEventListener('contextmenu', (e) => { if (S.ctx) { e.preventDefault(); S.ctx = null; render() } })

const SCOPES = ['https://www.googleapis.com/auth/gmail.modify', 'https://www.googleapis.com/auth/calendar.events', 'https://www.googleapis.com/auth/directory.readonly', 'https://www.googleapis.com/auth/userinfo.profile']
const L = (en, frText) => (fr ? frText : en)
const txt = (v) => (v && typeof v === 'object' ? v[lang] || v.en || '' : v || '')
const G = { start: null, kind: 'work', step: 0, done: new Set(), checks: null, checking: false }
const gval = (v) => `<span class="val">${esc(v)}<button class="cp" data-copy="${esc(v)}">${L('Copy', 'Copier')}</button></span>`
const b = (s) => `<b>${s}</b>`
const colon = fr ? ' : ' : ': '

function steps() {
  const work = G.kind === 'work'
  return [
    { t: L('Create a Google Cloud project', 'Créer un projet Google Cloud'), s: '1 min', why: L('A project holds your client. Nothing to pay: the Gmail API is free.', "Un projet contient votre client. Rien à payer : l'API Gmail est gratuite."),
      url: 'https://console.cloud.google.com/projectcreate',
      do: [`${b('Project name')}${colon}${gval('Squadron Gmail')}`,
        work ? L(`${b('Organization')}: keep your company, not “No organization”: step 3 needs it.`, `${b('Organization')} : gardez votre entreprise, pas « No organization » : l'étape 3 en a besoin.`)
          : L(`${b('Location')}: leave ${b('No organization')}.`, `${b('Location')} : laissez ${b('No organization')}.`),
        L(`Click ${b('Create')}, then in the bell, ${b('Select project')}.`, `Cliquez ${b('Create')}, puis dans la cloche, ${b('Select project')}.`)],
      tip: L('Check the project name at the top left of Google Cloud before each step: Squadron Gmail.', 'Vérifiez le nom du projet en haut à gauche de Google Cloud avant chaque étape : Squadron Gmail.') },
    { t: L('Turn on the Gmail, People and Calendar APIs', 'Activer les API Gmail, People et Calendar'), s: '30 s', why: L('Without it, Google answers “Gmail API has not been used in this project”.', 'Sans elle, Google répond « Gmail API has not been used in this project ».'),
      url: 'https://console.cloud.google.com/apis/library/gmail.googleapis.com',
      do: [L(`Click ${b('Enable')}. The page then shows ${b('API Enabled')}.`, `Cliquez ${b('Enable')}. La page affiche alors ${b('API Enabled')}.`),
        L(`Same for the <a href="https://console.cloud.google.com/apis/library/people.googleapis.com" target="_blank">People API</a>: it shows the profile photos of your colleagues.`, `Pareil pour l'<a href="https://console.cloud.google.com/apis/library/people.googleapis.com" target="_blank">API People</a> : elle affiche les photos de profil de vos collègues.`),
        L(`And for the <a href="https://console.cloud.google.com/apis/library/calendar-json.googleapis.com" target="_blank">Google Calendar API</a>: it answers invitations from the mail.`, `Et pour l'<a href="https://console.cloud.google.com/apis/library/calendar-json.googleapis.com" target="_blank">API Google Calendar</a> : elle répond aux invitations depuis le mail.`)] },
    { t: L('Describe the app to Google', "Décrire l'app à Google"), s: '2 min', why: L('The screen Google shows when you sign in.', 'L’écran que Google montre à la connexion.'),
      url: 'https://console.cloud.google.com/auth/overview',
      do: [L(`Click ${b('Get started')}.`, `Cliquez ${b('Get started')}.`), `${b('App name')}${colon}${gval('Squadron Gmail')}`,
        L(`${b('User support email')}: your address, then ${b('Next')}.`, `${b('User support email')} : votre adresse, puis ${b('Next')}.`),
        L(`${b('Audience')}: ${b(work ? 'Internal' : 'External')}, then ${b('Next')}.`, `${b('Audience')} : ${b(work ? 'Internal' : 'External')}, puis ${b('Next')}.`),
        L(`${b('Contact information')}: your address, then ${b('Next')}.`, `${b('Contact information')} : votre adresse, puis ${b('Next')}.`),
        L(`Tick ${b('I agree…')}, then ${b('Continue')} and ${b('Create')}.`, `Cochez ${b('I agree…')}, puis ${b('Continue')} et ${b('Create')}.`)],
      tip: work ? L(`${b('Internal')} is greyed out? The project has no organization: redo step 1 with your company.`, `${b('Internal')} est grisé ? Le projet n'a pas d'organisation : refaites l'étape 1 avec votre entreprise.`) : null },
    ...(work ? [] : [{ t: L('Publish the app', "Publier l'app"), s: '30 s', why: L('In “Testing”, Google signs you out every 7 days.', 'En « Testing », Google vous déconnecte tous les 7 jours.'),
      url: 'https://console.cloud.google.com/auth/audience',
      do: [L(`Click ${b('Publish app')}, then ${b('Confirm')}.`, `Cliquez ${b('Publish app')}, puis ${b('Confirm')}.`), L(`The page shows ${b('In production')}: done.`, `La page affiche ${b('In production')} : c'est fait.`)] }]),
    { t: L('Allow access to Gmail and Calendar', "Autoriser l'accès à Gmail et à Calendar"), s: '1 min', why: L('What the extension asks: read, send, mark read, archive, show profile photos and answer invitations.', "Ce que demande l'extension : lire, envoyer, marquer lu, archiver, afficher les photos de profil et répondre aux invitations."),
      url: 'https://console.cloud.google.com/auth/scopes',
      do: [L(`Click ${b('Add or remove scopes')}.`, `Cliquez ${b('Add or remove scopes')}.`), L(`At the bottom, in ${b('Manually add scopes')}, paste ${gval(SCOPES.join(','))}`, `En bas, dans ${b('Manually add scopes')}, collez ${gval(SCOPES.join(','))}`),
        L(`Click ${b('Add to table')}, then ${b('Update')}.`, `Cliquez ${b('Add to table')}, puis ${b('Update')}.`), L(`Back on the page, click ${b('Save')}.`, `De retour sur la page, cliquez ${b('Save')}.`)] },
    { t: L('Create the client', 'Créer le client'), s: '1 min', why: L('Its ID and secret are what you give Squadron, and your colleagues.', 'Son ID et son secret sont ce que vous donnez à Squadron, et à vos collègues.'),
      url: 'https://console.cloud.google.com/auth/clients/create',
      do: [L(`${b('Application type')}: ${b('Desktop app')}.`, `${b('Application type')} : ${b('Desktop app')}.`), `${b('Name')}${colon}${gval('Squadron')}`, L(`Click ${b('Create')}.`, `Cliquez ${b('Create')}.`),
        L(`A window shows the ${b('Client ID')} and the ${b('Client secret')}: click ${b('Download JSON')}, or copy both now.`, `Une fenêtre affiche le ${b('Client ID')} et le ${b('Client secret')} : cliquez ${b('Download JSON')}, ou copiez les deux maintenant.`)],
      tip: L(`${b('Google shows the secret only in this window.')} Lost it? Open the client and click Add secret.`, `${b('Google ne montre le secret que dans cette fenêtre.')} Perdu ? Ouvrez le client et cliquez Add secret.`), warn: true },
    { t: L('Add your account', 'Ajouter votre compte'), s: '1 min', why: L('Squadron asks for the ID and the secret in its own form, and keeps the secret in the system keyring.', "Squadron demande l'ID et le secret dans son propre formulaire, et garde le secret dans le trousseau du système."), add: true }
  ]
}

const CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="m3.5 8.3 3 3 6-6.3"/></svg>'

function current() {
  const order = { ok: 0, pending: 1, signin: 2, revoked: 3 }
  const a = [...S.accounts].sort((x, y) => (order[x.status] ?? 4) - (order[y.status] ?? 4))[0]
  const c = a && (G.checks || []).find((x) => x.id === a.id)
  return { a, c, r: c && c.result }
}

function winView() {
  const { a, c, r } = current()
  if (!a || a.status !== 'ok' || !c || !c.signed || !c.ok) return ''
  return `<div class="win">${CHECK}</div><h5>${L('Gmail is ready', 'Gmail est prêt')}</h5>
    <p class="why">${esc(txt(r.text))} · ${esc(txt(r.detail))}</p>
    <button class="primary" data-gdone>${L('Open my inbox', 'Ouvrir ma boîte')}</button>
    ${G.start === 'make' ? `<div class="tip">${L(`${b('Colleagues')}: give them the client ID and secret, through a password manager.`, `${b('Vos collègues')} : donnez-leur l'ID et le secret du client, par un gestionnaire de mots de passe.`)}</div>` : ''}`
}

function addView() {
  const { a, c, r } = current()
  const clientBad = a && c && !c.signed && !c.ok
  const live = a && a.status === 'ok'
  const apiOff = live && c && c.signed && !c.ok && /Gmail API/.test(txt(r.title))
  const btn = (cls, attr, label) => `<button class="${cls}" ${attr}>${label}</button>`
  const rows = [
    !a ? { st: 'now', t: L('Your address, client ID and secret', 'Votre adresse, ID et secret du client'),
      d: L(`Squadron's form asks for them: fill in, ${b('Test the connection')}, then ${b('Save')}.`, `Le formulaire de Squadron les demande : remplissez, ${b('Test the connection')}, puis ${b('Save')}.`),
      acts: btn('primary', 'data-act="add"', L('Add my account', 'Ajouter mon compte')) + (G.err ? `<span class="gerr">${esc(G.err)}</span>` : '') }
    : clientBad ? { st: 'bad', t: L('Your address, client ID and secret', 'Votre adresse, ID et secret du client'),
      d: esc([txt(r.title || r), txt(r.detail)].filter(Boolean).join(' · ')),
      acts: btn('primary', `data-settings="${a.id}"`, L('Fix the form', 'Corriger le formulaire')) + (G.start === 'make' && r.field !== 'email' ? btn('', `data-gstep="${steps().length - 2}"`, L('See step', "Voir l'étape") + ` ${steps().length - 1}`) : '') }
    : { st: 'done', t: L('Your address, client ID and secret', 'Votre adresse, ID et secret du client'),
      d: esc(a.email) + (c && !live ? ` · ${L('Google knows this client', 'Google connaît ce client')}` : '') },
    !a || clientBad ? { st: '', t: L('Allow in your browser', 'Autoriser dans le navigateur'), d: L('Google opens after Save.', 'Google s’ouvre après Save.') }
    : live ? { st: 'done', t: L('Allow in your browser', 'Autoriser dans le navigateur'), d: L(`Connected as ${esc(a.email)}`, `Connecté en tant que ${esc(a.email)}`) }
    : a.status === 'pending' ? { st: 'now', t: L('Allow in your browser', 'Autoriser dans le navigateur'),
      d: L(`Google is open in your browser: pick your address, then ${b('Allow')}.`, `Google est ouvert dans votre navigateur : choisissez votre adresse, puis ${b('Allow')}.`)
        + (G.kind === 'work' ? '' : L(` Google warns that it has not verified the app: ${b('Advanced')} › ${b('Go to Squadron Gmail')}. It is yours.`, ` Google prévient que l'app n'est pas validée : ${b('Advanced')} › ${b('Go to Squadron Gmail')}. C'est la vôtre.`)),
      acts: btn('', `data-signin="${a.id}"`, L('Open Google again', 'Rouvrir Google')) }
    : { st: 'now', t: L('Allow in your browser', 'Autoriser dans le navigateur'), d: L('Sign in to give Squadron access to this mailbox.', 'Connectez-vous pour donner à Squadron l’accès à cette boîte.'),
      acts: btn('primary', `data-signin="${a.id}"`, T.signIn) },
    !live ? { st: '', t: L('Your inbox', 'Votre boîte'), d: L('Gmail is checked right after.', 'Gmail est vérifié juste après.') }
    : c && c.signed && !c.ok ? { st: 'bad', t: L('Your inbox', 'Votre boîte'), d: esc(txt(r.title || r)),
      acts: (apiOff ? btn('primary', 'data-gstep="1"', L('See step 2', "Voir l'étape 2")) : '') + btn('', 'data-gcheck', G.checking ? T.loading : L('Check again', 'Vérifier à nouveau')) }
    : { st: 'now', t: L('Your inbox', 'Votre boîte'), d: T.loading }
  ]
  return `<ol class="tl">${rows.map((x, i) => `<li class="${x.st}"><span class="dot">${x.st === 'done' ? CHECK : x.st === 'bad' ? '!' : i + 1}</span><div><span class="t">${x.t}</span><small>${x.d}</small>${x.acts ? `<div class="acts">${x.acts}</div>` : ''}</div></li>`).join('')}</ol>`
}

function guideView() {
  const all = steps()
  if (G.step >= all.length) G.step = all.length - 1
  const st = all[G.step]
  const win = G.start && winView()
  const top = `<div class="gtop">${LOGO}<h4>${T.setup}</h4><small>${G.start === 'make' ? L(`Step ${G.step + 1} of ${all.length}`, `Étape ${G.step + 1} sur ${all.length}`) : G.start === 'have' ? L('With an existing client', 'Avec un client existant') : ''}</small><span class="grow"></span>
    ${G.start === 'make' ? `<div class="seg"><button class="${G.kind === 'work' ? 'on' : ''}" data-gkind="work">${L('Work address', 'Adresse pro')}</button><button class="${G.kind === 'perso' ? 'on' : ''}" data-gkind="perso">${L('Personal Gmail', 'Gmail perso')}</button></div>` : ''}
    ${G.start && !win ? `<button data-gback>${IC.back}${L('Back', 'Retour')}</button>` : ''}</div>`
  if (win) return `${top}<div class="gb"><div class="gmain center"><div class="gin">${win}</div></div></div>`
  if (!G.start) {
    return `${top}<div class="gb"><div class="gmain center"><div class="gin">${LOGO}<h5>${L('Your mailbox next to your agents', 'Votre boîte mail à côté de vos agents')}</h5>
      <p class="why">${L('Gmail signs Squadron in with a Google client of your own. Your mails go from Google to this computer only.', 'Gmail connecte Squadron avec un client Google à vous. Vos mails vont de Google à cet ordinateur, et nulle part ailleurs.')}</p>
      <div class="pick"><div class="card" data-gstart="have"><h6>${L('Someone gave me a client ID and secret', "On m'a donné un ID et un secret de client")}</h6><p>${L("A colleague already made your company's client.", 'Un collègue a déjà créé le client de votre entreprise.')}</p><em>${L('1 minute · one step', '1 minute · une étape')}</em></div>
      <div class="card" data-gstart="make"><h6>${L('Make the Google client', 'Créer le client Google')}</h6><p>${L('The first person of the company, or a personal Gmail.', "La première personne de l'entreprise, ou un Gmail perso.")}</p><em>${L('About 10 minutes', 'Environ 10 minutes')}</em></div></div></div></div></div>`
  }
  if (G.start === 'have') {
    return `${top}<div class="gb"><div class="gmain"><div class="gin"><div class="kick">${L('About 1 minute', 'Environ 1 minute')}</div><h5>${all[all.length - 1].t}</h5><p class="why">${L('Ask the colleague who made the client for its ID and secret, through your password manager rather than by mail.', "Demandez l'ID et le secret au collègue qui a créé le client, par votre gestionnaire de mots de passe plutôt que par mail.")}</p>${addView()}</div></div></div>`
  }
  const rail = all.map((x, i) => `<div class="rs ${i === G.step ? 'on' : ''} ${G.done.has(x.t) ? 'done' : ''}" data-gstep="${i}"><span class="n">${G.done.has(x.t) ? '✓' : i + 1}</span><span>${esc(x.t)}<small>${x.s}</small></span></div>`).join('')
    + `<div class="share">${L(`${b('Colleagues')} skip to the last step: give them the client ID and secret, through a password manager.`, `${b('Vos collègues')} passent directement à la dernière étape : donnez-leur l'ID et le secret du client, par un gestionnaire de mots de passe.`)}</div>`
  const body = st.add ? addView() : `<a class="gopen" href="${esc(st.url)}" target="_blank">${IC.ext}${L('Open in Google Cloud', 'Ouvrir dans Google Cloud')}</a>
    <ol class="do">${st.do.map((d) => `<li>${d}</li>`).join('')}</ol>${st.tip ? `<div class="tip ${st.warn ? 'hot' : ''}">${st.tip}</div>` : ''}`
  const foot = st.add ? '' : `<div class="foot">${G.step ? `<button class="flat" data-gprev>${L('Previous', 'Précédent')}</button>` : ''}<span class="grow"></span><button class="primary" data-gnext>${L('Done, next step', 'Fait, étape suivante')}</button></div>`
  return `${top}<div class="gb"><div class="rail">${rail}</div><div class="gmain"><div class="gin"><div class="kick">${L('Step', 'Étape')} ${G.step + 1} · ${st.s}</div><h5>${esc(st.t)}</h5><p class="why">${st.why}</p>${body}${foot}</div></div></div>`
}

function copy(text) {
  const done = () => true
  if (navigator.clipboard) return navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text))
  return Promise.resolve(fallbackCopy(text))
}

function fallbackCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  area.remove()
  return ok
}

function runChecks() {
  G.checking = true
  ask('checks').then((d) => { G.checks = d.checks }).catch(() => {}).finally(() => { G.checking = false; render() })
}

function wireGuide(app) {
  const flash = (el, label) => { const before = el.innerHTML; el.textContent = label; setTimeout(() => { el.innerHTML = before }, 1500) }
  app.querySelectorAll('[data-copy]').forEach((el) => el.onclick = () => copy(el.dataset.copy).then(() => flash(el, L('Copied', 'Copié'))))
  app.querySelectorAll('[data-gstart]').forEach((el) => el.onclick = () => { G.start = el.dataset.gstart; G.step = 0; render(); if (G.start === 'have') runChecks() })
  app.querySelectorAll('[data-gkind]').forEach((el) => el.onclick = () => { G.kind = el.dataset.gkind; render() })
  app.querySelectorAll('[data-gstep]').forEach((el) => el.onclick = () => { G.start = 'make'; G.step = +el.dataset.gstep; render(); if (steps()[G.step].add) runChecks() })
  app.querySelectorAll('[data-gback]').forEach((el) => el.onclick = () => { G.start = null; render() })
  app.querySelectorAll('[data-gprev]').forEach((el) => el.onclick = () => { G.step--; render() })
  app.querySelectorAll('[data-gnext]').forEach((el) => el.onclick = () => { G.done.add(steps()[G.step].t); G.step++; render(); if (steps()[G.step].add) runChecks() })
  app.querySelectorAll('[data-gdone]').forEach((el) => el.onclick = () => { G.start = null; G.checks = null; render() })
  app.querySelectorAll('[data-gcheck]').forEach((el) => el.onclick = () => runChecks())
  app.querySelectorAll('[data-gstart],[data-gkind],[data-gstep],[data-gback],[data-gprev],[data-gnext],[data-gdone]').forEach((el) => el.addEventListener('click', keep))
}

function keep() {
  ask('guide', { save: { start: G.start, kind: G.kind, step: G.step, done: [...G.done] } }).catch(() => {})
}

ask('ui').then((u) => Object.assign(UI, u)).catch(() => {}).finally(() => {
  S.w = stored('cols') || {}
  S.lclosed = !!stored('labelsClosed')
  S.lsub = new Set(stored('labelsFolded') || [])
  if (stored('compose') || drafts().new) S.compose = stored('compose') || { to: '', cc: '', subject: '' }
  S.ready = true
  render()
  ask('view').then((v) => {
    if (!v || !v.threads) return
    Object.assign(S, v, { scroll: v.scroll, restored: true })
  }).catch(() => {}).finally(() => squadron.send({ type: 'ready' }))
})
ask('guide').then((g) => {
  if (!g || !g.start) return
  Object.assign(G, { start: g.start, kind: g.kind || 'work', step: g.step || 0, done: new Set(g.done || []) })
  render()
  if (G.start === 'have' || steps()[G.step]?.add) runChecks()
}).catch(() => {})
