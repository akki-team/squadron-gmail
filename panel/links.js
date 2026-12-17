const URLS = /(?:\bhttps?:\/\/|\bwww\.)[\p{L}\p{N}][^\s<>"]{0,2000}/giu

function trimUrl(u) {
  let unopened = u.split(')').length - u.split('(').length
  let end = u.length
  while (u[end - 1] === ')' ? unopened-- > 0 : '.,;:!?\'’»]}*'.includes(u[end - 1])) end--
  return u.slice(0, end)
}

function linkText(text) {
  const s = String(text ?? '')
  let out = ''
  let at = 0
  for (const m of s.matchAll(URLS)) {
    // Squadron only opens https links from a panel: an http one would be a dead link
    if (/^http:/i.test(m[0])) continue
    const u = trimUrl(m[0])
    out += `${esc(s.slice(at, m.index))}<a href="${esc(/^www/i.test(u) ? `https://${u}` : u)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a>`
    at = m.index + u.length
  }
  return out + esc(s.slice(at))
}

function linkNodes(root) {
  root.normalize()
  const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const texts = []
  while (walker.nextNode()) if (walker.currentNode.data.search(URLS) >= 0 && !walker.currentNode.parentElement.closest('a')) texts.push(walker.currentNode)
  texts.forEach((t) => {
    const box = root.ownerDocument.createElement('span')
    box.innerHTML = linkText(t.data)
    t.replaceWith(...box.childNodes)
  })
}
