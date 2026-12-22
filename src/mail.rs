use base64::Engine;
use base64::engine::general_purpose::{URL_SAFE, URL_SAFE_NO_PAD};
use serde::Serialize;
use serde_json::Value;

#[derive(Serialize, Clone, Debug, PartialEq, Default)]
pub struct Addr {
    pub name: String,
    pub email: String,
}

impl Addr {
    pub fn label(&self) -> String {
        if self.name.is_empty() {
            self.email.clone()
        } else {
            self.name.clone()
        }
    }

    pub fn full(&self) -> String {
        if self.name.is_empty() {
            self.email.clone()
        } else {
            format!("{} <{}>", self.name, self.email)
        }
    }
}

#[derive(Serialize, Clone, Debug, PartialEq, Default)]
pub struct Attachment {
    pub id: String,
    pub name: String,
    pub mime: String,
    pub size: u64,
    pub cid: String,
}

#[derive(Serialize, Clone, Debug, Default)]
pub struct Mail {
    pub id: String,
    pub from: Addr,
    pub to: Vec<Addr>,
    pub cc: Vec<Addr>,
    pub date: i64,
    pub date_text: String,
    pub subject: String,
    pub message_id: String,
    pub in_reply_to: String,
    pub references: String,
    pub text: String,
    pub quote: String,
    pub html: String,
    pub html_quote: String,
    pub attachments: Vec<Attachment>,
    pub invite: Value,
    pub unread: bool,
}

#[derive(Serialize, Clone, Debug)]
pub struct Summary {
    pub id: String,
    pub from: String,
    pub count: usize,
    pub subject: String,
    pub snippet: String,
    pub date: i64,
    pub unread: bool,
    pub important: bool,
    pub starred: bool,
    pub last_name: String,
    pub last_email: String,
}

pub fn text(v: &Value) -> String {
    match v {
        Value::String(s) => s.clone(),
        Value::Number(n) => n.to_string(),
        _ => String::new(),
    }
}

pub fn cut(s: &str, max: usize) -> String {
    let s = s.trim();
    if s.chars().count() <= max {
        return s.to_string();
    }
    let mut out: String = s.chars().take(max.saturating_sub(1)).collect();
    out = out.trim_end().to_string();
    out.push('…');
    out
}

pub fn header(message: &Value, name: &str) -> String {
    message["payload"]["headers"]
        .as_array()
        .into_iter()
        .flatten()
        .find(|h| text(&h["name"]).eq_ignore_ascii_case(name))
        .map(|h| text(&h["value"]))
        .unwrap_or_default()
}

fn labels(message: &Value) -> Vec<String> {
    message["labelIds"]
        .as_array()
        .into_iter()
        .flatten()
        .map(text)
        .collect()
}

pub fn has_label(message: &Value, label: &str) -> bool {
    labels(message).iter().any(|l| l == label)
}

pub fn parse_addresses(list: &str) -> Vec<Addr> {
    let mut parts = Vec::new();
    let (mut current, mut quoted, mut angle) = (String::new(), false, false);
    for c in list.chars() {
        match c {
            '"' => quoted = !quoted,
            '<' if !quoted => angle = true,
            '>' if !quoted => angle = false,
            ',' | ';' if !quoted && !angle => {
                parts.push(std::mem::take(&mut current));
                continue;
            }
            _ => {}
        }
        current.push(c);
    }
    parts.push(current);
    parts.iter().filter_map(|p| parse_address(p)).collect()
}

fn parse_address(part: &str) -> Option<Addr> {
    let part = part.trim();
    if part.is_empty() {
        return None;
    }
    if let (Some(open), Some(close)) = (part.rfind('<'), part.rfind('>'))
        && open < close
    {
        let email = part[open + 1..close].trim().to_lowercase();
        let name = part[..open]
            .trim()
            .trim_matches('"')
            .trim()
            .replace("\\\"", "\"");
        return Some(Addr { name, email });
    }
    part.contains('@').then(|| Addr {
        name: String::new(),
        email: part.trim_matches('"').to_lowercase(),
    })
}

pub fn decode(data: &str) -> Vec<u8> {
    let clean: String = data.chars().filter(|c| !c.is_whitespace()).collect();
    URL_SAFE
        .decode(&clean)
        .or_else(|_| URL_SAFE_NO_PAD.decode(clean.trim_end_matches('=')))
        .unwrap_or_default()
}

fn charset(part: &Value) -> String {
    let kind = header_of(part, "Content-Type").to_lowercase();
    kind.split(';')
        .filter_map(|p| p.trim().strip_prefix("charset="))
        .map(|c| c.trim_matches('"').to_string())
        .next()
        .unwrap_or_default()
}

fn header_of(part: &Value, name: &str) -> String {
    part["headers"]
        .as_array()
        .into_iter()
        .flatten()
        .find(|h| text(&h["name"]).eq_ignore_ascii_case(name))
        .map(|h| text(&h["value"]))
        .unwrap_or_default()
}

pub fn bytes_to_text(bytes: &[u8], charset: &str) -> String {
    if let Ok(text) = std::str::from_utf8(bytes) {
        return text.to_string();
    }
    match charset {
        "iso-8859-1" | "latin1" | "windows-1252" | "cp1252" | "iso-8859-15" => {
            bytes.iter().map(|&b| b as char).collect()
        }
        _ => String::from_utf8_lossy(bytes).into_owned(),
    }
}

fn part_text(part: &Value) -> String {
    bytes_to_text(&decode(&text(&part["body"]["data"])), &charset(part))
}

fn find_part<'a>(part: &'a Value, mime: &str) -> Option<&'a Value> {
    if text(&part["mimeType"]).eq_ignore_ascii_case(mime)
        && text(&part["filename"]).is_empty()
        && !part["body"]["data"].is_null()
    {
        return Some(part);
    }
    part["parts"]
        .as_array()
        .into_iter()
        .flatten()
        .find_map(|p| find_part(p, mime))
}

pub fn body_text(payload: &Value) -> String {
    if let Some(html) = find_part(payload, "text/html") {
        return html_to_text(&part_text(html));
    }
    find_part(payload, "text/plain")
        .map(|plain| part_text(plain).replace("\r\n", "\n"))
        .unwrap_or_default()
}

pub fn entities(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    let mut rest = s;
    while let Some(at) = rest.find('&') {
        out.push_str(&rest[..at]);
        rest = &rest[at..];
        let end = rest.find(';').filter(|&e| e <= 10);
        let decoded = end.and_then(|e| {
            let name = &rest[1..e];
            let c = match name {
                "amp" => Some('&'),
                "lt" => Some('<'),
                "gt" => Some('>'),
                "quot" => Some('"'),
                "apos" => Some('\''),
                "nbsp" => Some(' '),
                _ if named(name).is_some() => named(name),
                _ if name.starts_with("#x") || name.starts_with("#X") => {
                    u32::from_str_radix(&name[2..], 16)
                        .ok()
                        .and_then(char::from_u32)
                }
                _ if name.starts_with('#') => name[1..].parse().ok().and_then(char::from_u32),
                _ => None,
            };
            c.map(|c| (c, e))
        });
        match decoded {
            Some((c, e)) => {
                out.push(c);
                rest = &rest[e + 1..];
            }
            None => {
                out.push('&');
                rest = &rest[1..];
            }
        }
    }
    out.push_str(rest);
    out
}

fn named(name: &str) -> Option<char> {
    const TABLE: &[(&str, char)] = &[
        ("agrave", 'à'),
        ("aacute", 'á'),
        ("acirc", 'â'),
        ("auml", 'ä'),
        ("ccedil", 'ç'),
        ("egrave", 'è'),
        ("eacute", 'é'),
        ("ecirc", 'ê'),
        ("euml", 'ë'),
        ("icirc", 'î'),
        ("iuml", 'ï'),
        ("ocirc", 'ô'),
        ("ouml", 'ö'),
        ("ugrave", 'ù'),
        ("uacute", 'ú'),
        ("ucirc", 'û'),
        ("uuml", 'ü'),
        ("ntilde", 'ñ'),
        ("oelig", 'œ'),
        ("szlig", 'ß'),
        ("laquo", '«'),
        ("raquo", '»'),
        ("lsquo", '‘'),
        ("rsquo", '’'),
        ("ldquo", '“'),
        ("rdquo", '”'),
        ("hellip", '…'),
        ("ndash", '–'),
        ("mdash", '—'),
        ("euro", '€'),
        ("copy", '©'),
        ("reg", '®'),
        ("deg", '°'),
        ("middot", '·'),
        ("bull", '•'),
    ];
    let lower = name.to_ascii_lowercase();
    let c = TABLE.iter().find(|(n, _)| *n == lower)?.1;
    Some(if name.starts_with(|f: char| f.is_ascii_uppercase()) {
        c.to_uppercase().next().unwrap_or(c)
    } else {
        c
    })
}

pub fn html_to_text(html: &str) -> String {
    let lower = html.to_ascii_lowercase();
    let mut out = String::new();
    let mut pre = false;
    let mut i = 0;
    while i < html.len() {
        if !html[i..].starts_with('<') {
            let next = html[i..].find('<').map(|n| i + n).unwrap_or(html.len());
            let chunk = &html[i..next];
            if pre {
                out.push_str(&chunk.replace("\r\n", "\n"));
            } else {
                out.push_str(&chunk.replace(['\r', '\n', '\t'], " "));
            }
            i = next;
            continue;
        }
        let end = html[i..].find('>').map(|e| i + e + 1).unwrap_or(html.len());
        let name: String = lower[i..end]
            .trim_start_matches(['<', '/'])
            .chars()
            .take_while(|c| c.is_ascii_alphanumeric())
            .collect();
        let closing = lower[i..].starts_with("</");
        if !closing && matches!(name.as_str(), "style" | "script" | "head") {
            let stop = lower[end..]
                .find(&format!("</{name}"))
                .map(|e| end + e)
                .unwrap_or(html.len());
            i = lower[stop..]
                .find('>')
                .map(|e| stop + e + 1)
                .unwrap_or(html.len());
            continue;
        }
        let line_end = |out: &mut String| out.truncate(out.trim_end_matches(' ').len());
        let block = |out: &mut String| {
            line_end(out);
            if !out.is_empty() && !out.ends_with('\n') {
                out.push('\n');
            }
        };
        match name.as_str() {
            "br" => {
                line_end(&mut out);
                out.push('\n');
            }
            "p" | "div" | "tr" | "h1" | "h2" | "h3" | "blockquote" | "ul" | "ol" | "table" => {
                block(&mut out)
            }
            "li" => {
                block(&mut out);
                if !closing {
                    out.push_str("• ");
                }
            }
            "pre" => {
                pre = !closing;
                block(&mut out);
            }
            "hr" => {
                block(&mut out);
                out.push_str("________________________________\n");
            }
            "td" | "th" => out.push(' '),
            _ => {}
        }
        i = end;
    }
    let text = entities(&out).replace('\u{a0}', " ");
    let mut lines: Vec<String> = text
        .lines()
        .map(|l| l.split_whitespace().collect::<Vec<_>>().join(" "))
        .collect();
    lines.dedup_by(|a, b| a.is_empty() && b.is_empty());
    lines.join("\n").trim().to_string()
}

fn quote_start(lines: &[&str]) -> Option<usize> {
    for (i, line) in lines.iter().enumerate() {
        let l = line.trim();
        let next = lines.get(i + 1).map(|n| n.trim()).unwrap_or("");
        let wrote = |s: &str| {
            s.ends_with("wrote:")
                || s.ends_with("écrit :")
                || s.ends_with("écrit:")
                || s.ends_with("schrieb:")
        };
        if (l.starts_with("On ") || l.starts_with("Le ") || l.starts_with("Am "))
            && (wrote(l) || wrote(next))
        {
            return Some(i);
        }
        if l == "-----Original Message-----"
            || l == "-----Message d'origine-----"
            || l.starts_with("________________________________")
        {
            return Some(i);
        }
        if (l.starts_with("From: ") || l.starts_with("De : ") || l.starts_with("De: "))
            && i > 0
            && lines[i - 1].trim().is_empty()
            && (next.starts_with("Sent: ")
                || next.starts_with("Envoyé : ")
                || next.starts_with("Date: ")
                || next.starts_with("Date : "))
        {
            return Some(i);
        }
    }
    let quoted_tail = lines
        .iter()
        .rposition(|l| !l.trim().is_empty() && !l.trim_start().starts_with('>'));
    match quoted_tail {
        Some(last)
            if last + 1 < lines.len()
                && lines[last + 1..]
                    .iter()
                    .any(|l| l.trim_start().starts_with('>')) =>
        {
            Some(last + 1)
        }
        _ => None,
    }
}

fn html_body(html: &str) -> &str {
    let lower = html.to_ascii_lowercase();
    let start = lower
        .find("<body")
        .and_then(|b| lower[b..].find('>').map(|e| b + e + 1))
        .unwrap_or(0);
    let end = lower
        .rfind("</body")
        .filter(|&e| e >= start)
        .unwrap_or(html.len());
    &html[start..end]
}

pub fn split_html_quote(html: &str) -> (String, String) {
    let lower = html.to_ascii_lowercase();
    let markers = [
        "class=\"gmail_quote",
        "id=\"divrplyfwdmsg",
        "id=\"appendonsend",
        "class=\"moz-cite-prefix",
        "class=\"yahoo_quoted",
        "<blockquote",
        "<hr",
    ];
    let at = markers
        .iter()
        .filter_map(|m| lower.find(m))
        .map(|i| {
            if lower[i..].starts_with('<') {
                i
            } else {
                lower[..i].rfind('<').unwrap_or(i)
            }
        })
        .min();
    match at {
        Some(i) if i > 0 => (html[..i].to_string(), html[i..].to_string()),
        _ => (html.to_string(), String::new()),
    }
}

pub fn split_quote(body: &str) -> (String, String) {
    let lines: Vec<&str> = body.lines().collect();
    match quote_start(&lines) {
        Some(0) | None => (body.trim().to_string(), String::new()),
        Some(at) => (
            lines[..at].join("\n").trim().to_string(),
            lines[at..].join("\n").trim().to_string(),
        ),
    }
}

fn part_header(part: &Value, name: &str) -> String {
    part["headers"]
        .as_array()
        .into_iter()
        .flatten()
        .find(|h| text(&h["name"]).eq_ignore_ascii_case(name))
        .map(|h| text(&h["value"]))
        .unwrap_or_default()
}

pub fn attachments(part: &Value, out: &mut Vec<Attachment>) {
    let name = text(&part["filename"]);
    let id = text(&part["body"]["attachmentId"]);
    if !name.is_empty() && !id.is_empty() {
        out.push(Attachment {
            id,
            name,
            mime: text(&part["mimeType"]).to_lowercase(),
            size: part["body"]["size"].as_u64().unwrap_or(0),
            cid: part_header(part, "Content-ID")
                .trim_matches(['<', '>', ' '])
                .to_string(),
        });
    }
    for p in part["parts"].as_array().into_iter().flatten() {
        attachments(p, out);
    }
}

fn invite(part: &Value) -> Option<&Value> {
    if text(&part["mimeType"]).eq_ignore_ascii_case("text/calendar") {
        return Some(&part["body"]);
    }
    part["parts"].as_array()?.iter().find_map(invite)
}

pub fn date(message: &Value) -> i64 {
    text(&message["internalDate"]).parse().unwrap_or(0)
}

pub fn mail(message: &Value) -> Mail {
    let (body, quote) = split_quote(&body_text(&message["payload"]));
    let html = find_part(&message["payload"], "text/html")
        .map(part_text)
        .unwrap_or_default();
    let (html, html_quote) = if quote.is_empty() {
        (html_body(&html).to_string(), String::new())
    } else {
        split_html_quote(html_body(&html))
    };
    let mut files = Vec::new();
    attachments(&message["payload"], &mut files);
    Mail {
        id: text(&message["id"]),
        from: parse_addresses(&header(message, "From"))
            .into_iter()
            .next()
            .unwrap_or_default(),
        to: parse_addresses(&header(message, "To")),
        cc: parse_addresses(&header(message, "Cc")),
        date: date(message),
        date_text: header(message, "Date"),
        subject: header(message, "Subject"),
        message_id: header(message, "Message-ID"),
        in_reply_to: header(message, "In-Reply-To"),
        references: header(message, "References"),
        text: body,
        quote,
        html: cut(&html, 400_000),
        html_quote: cut(&html_quote, 400_000),
        attachments: files,
        invite: invite(&message["payload"]).cloned().unwrap_or_default(),
        unread: has_label(message, "UNREAD"),
    }
}

pub fn mails(thread: &Value) -> Vec<Mail> {
    thread["messages"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|m| !has_label(m, "DRAFT"))
        .map(mail)
        .collect()
}

pub fn summary(thread: &Value, me: &str) -> Summary {
    let messages: Vec<&Value> = thread["messages"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|m| !has_label(m, "DRAFT"))
        .collect();
    let last = messages.last().copied().unwrap_or(&Value::Null);
    let from = messages
        .iter()
        .rev()
        .filter_map(|m| parse_addresses(&header(m, "From")).into_iter().next())
        .find(|a| !a.email.eq_ignore_ascii_case(me))
        .map(|a| a.label())
        .or_else(|| {
            parse_addresses(&header(last, "To"))
                .first()
                .map(|a| a.label())
        })
        .unwrap_or_default();
    let sender = parse_addresses(&header(last, "From"))
        .into_iter()
        .next()
        .unwrap_or_default();
    Summary {
        last_name: sender.label(),
        last_email: sender.email.to_lowercase(),
        id: text(&thread["id"]),
        from,
        count: messages.len(),
        subject: messages
            .first()
            .map(|m| header(m, "Subject"))
            .unwrap_or_default(),
        snippet: entities(&text(&last["snippet"])),
        date: date(last),
        unread: messages.iter().any(|m| has_label(m, "UNREAD")),
        important: messages.iter().any(|m| has_label(m, "IMPORTANT")),
        starred: messages.iter().any(|m| has_label(m, "STARRED")),
    }
}

pub fn url(account: &str, thread: &str) -> String {
    format!("https://mail.google.com/mail/?authuser={account}#all/{thread}")
}

pub fn ticket_url(url: &str) -> Option<(String, String)> {
    let (email, thread) = url.strip_prefix("https://mail.google.com/mail/?authuser=")?.split_once("#all/")?;
    let email = email.replace("%40", "@").to_lowercase();
    let ok = email.contains('@') && !email.contains(['&', '#', '/', ' '])
        && (1..=32).contains(&thread.len()) && thread.chars().all(|c| c.is_ascii_alphanumeric());
    ok.then(|| (email, thread.to_string()))
}

fn attr(s: &str) -> String {
    s.replace('"', "'").replace(['\n', '\r'], " ")
}

fn list(addrs: &[Addr]) -> String {
    addrs.iter().map(Addr::full).collect::<Vec<_>>().join(", ")
}

pub fn parent<'a>(mails: &'a [Mail], mail: &Mail) -> Option<&'a Mail> {
    let target = mail.in_reply_to.trim();
    if target.is_empty() {
        return None;
    }
    mails.iter().find(|m| m.message_id.trim() == target)
}

pub fn ticket(mails: &[Mail], thread: &str, account: &str) -> String {
    let subject = mails.first().map(|m| m.subject.clone()).unwrap_or_default();
    let first_from = mails.first().map(|m| m.from.label()).unwrap_or_default();
    let mut out = format!(
        "<ticket source=\"gmail\" key=\"{}\" url=\"{}\">\n# Thread {} · {} mail{}\n",
        attr(&cut(&subject, 40)),
        url(account, thread),
        attr(&first_from),
        mails.len(),
        if mails.len() > 1 { "s" } else { "" }
    );
    for m in mails {
        let parent = parent(mails, m).map(|p| p.id.clone()).unwrap_or_default();
        out.push_str(&format!(
            "<mail id=\"{}\" from=\"{}\" to=\"{}\"{} date=\"{}\"{}>\n{}\n",
            m.id,
            attr(&m.from.full()),
            attr(&list(&m.to)),
            if m.cc.is_empty() {
                String::new()
            } else {
                format!(" cc=\"{}\"", attr(&list(&m.cc)))
            },
            attr(&m.date_text),
            if parent.is_empty() {
                String::new()
            } else {
                format!(" in-reply-to=\"{parent}\"")
            },
            m.text.trim()
        ));
        for a in &m.attachments {
            out.push_str(&format!(
                "[attachment: {}, {}, id {}]\n",
                a.name,
                size(a.size),
                a.id
            ));
        }
        out.push_str("</mail>\n");
    }
    out.push_str("</ticket>");
    out
}

pub fn size(bytes: u64) -> String {
    match bytes {
        b if b >= 1_048_576 => format!("{:.1} MB", b as f64 / 1_048_576.0),
        b if b >= 1024 => format!("{} KB", b / 1024),
        b => format!("{b} B"),
    }
}

pub fn read(mails: &[Mail], thread: &str, account: &str) -> String {
    let subject = mails.first().map(|m| m.subject.clone()).unwrap_or_default();
    let mut out = format!(
        "# {subject}\n\nAccount {account} · thread {thread} · {} mail{} · {}\n",
        mails.len(),
        if mails.len() > 1 { "s" } else { "" },
        url(account, thread)
    );
    for (i, m) in mails.iter().enumerate() {
        out.push_str(&format!(
            "\n## {} · {} · {}\n\nMail id: {}\nTo: {}\n",
            i + 1,
            m.from.full(),
            m.date_text,
            m.id,
            list(&m.to)
        ));
        if !m.cc.is_empty() {
            out.push_str(&format!("Cc: {}\n", list(&m.cc)));
        }
        if let Some(p) = parent(mails, m) {
            let n = mails.iter().position(|x| x.id == p.id).unwrap_or(0) + 1;
            out.push_str(&format!("Answers: mail {n}, from {}\n", p.from.label()));
        }
        if !m.attachments.is_empty() {
            out.push_str("Attachments:\n");
            for a in &m.attachments {
                out.push_str(&format!(
                    "- {} ({}, {}), id {}\n",
                    a.name,
                    a.mime,
                    size(a.size),
                    a.id
                ));
            }
        }
        out.push_str(&format!("\n{}\n", m.text.trim()));
    }
    out
}

fn encode_word(s: &str) -> String {
    if s.is_ascii() {
        return s.to_string();
    }
    format!(
        "=?UTF-8?B?{}?=",
        base64::engine::general_purpose::STANDARD.encode(s.as_bytes())
    )
}

fn encode_addr(a: &Addr) -> String {
    if a.name.is_empty() {
        return a.email.clone();
    }
    let name = if a.name.is_ascii() {
        format!("\"{}\"", a.name.replace('"', ""))
    } else {
        encode_word(&a.name)
    };
    format!("{name} <{}>", a.email)
}

pub struct Reply<'a> {
    pub from: &'a str,
    pub to: &'a [Addr],
    pub cc: &'a [Addr],
    pub subject: &'a str,
    pub in_reply_to: &'a str,
    pub references: &'a str,
    pub text: &'a str,
    pub html: &'a str,
    pub files: &'a [(Attachment, Vec<u8>)],
    pub inline: &'a [(Attachment, Vec<u8>)],
}

fn b64_lines(bytes: &[u8]) -> String {
    let body = base64::engine::general_purpose::STANDARD.encode(bytes);
    body.as_bytes()
        .chunks(76)
        .map(|c| String::from_utf8_lossy(c).into_owned())
        .collect::<Vec<_>>()
        .join("\r\n")
}

fn part(kind: &str, text: &str) -> String {
    format!(
        "Content-Type: {kind}; charset=\"UTF-8\"\r\nContent-Transfer-Encoding: base64\r\n\r\n{}",
        b64_lines(text.replace("\r\n", "\n").replace('\n', "\r\n").as_bytes())
    )
}

fn file_part((a, data): &(Attachment, Vec<u8>), how: &str) -> String {
    let name = encode_word(&a.name.replace(['"', '\r', '\n'], ""));
    let cid = if a.cid.is_empty() { String::new() } else { format!("Content-ID: <{}>\r\n", a.cid) };
    format!(
        "Content-Type: {}; name=\"{name}\"\r\nContent-Disposition: {how}; filename=\"{name}\"\r\n{cid}Content-Transfer-Encoding: base64\r\n\r\n{}",
        if a.mime.is_empty() { "application/octet-stream" } else { &a.mime },
        b64_lines(data)
    )
}

fn esc(s: &str) -> String {
    s.replace('&', "&amp;").replace('<', "&lt;").replace('>', "&gt;").replace('"', "&quot;")
}

pub fn forward(m: &Mail) -> (String, String) {
    let mut rows = vec![("From", m.from.full()), ("Date", m.date_text.clone()), ("Subject", m.subject.clone()), ("To", list(&m.to))];
    if !m.cc.is_empty() {
        rows.push(("Cc", list(&m.cc)));
    }
    let text_head: String = rows.iter().map(|(k, v)| format!("{k}: {v}\n")).collect();
    let html_head: String = rows.iter().map(|(k, v)| format!("{k}: {}<br>", esc(v))).collect();
    let body_text = [m.text.as_str(), m.quote.as_str()].iter().filter(|x| !x.is_empty()).copied().collect::<Vec<_>>().join("\n\n");
    let body_html = if m.html.is_empty() && m.html_quote.is_empty() {
        esc(&body_text).replace('\n', "<br>")
    } else {
        format!("{}{}", m.html, m.html_quote)
    };
    (
        format!("\n\n---------- Forwarded message ---------\n{text_head}\n{body_text}"),
        format!("<br><div class=\"gmail_quote\"><div dir=\"ltr\" class=\"gmail_attr\">---------- Forwarded message ---------<br>{html_head}</div><br><br>{body_html}</div>"),
    )
}

pub fn raw(reply: &Reply) -> String {
    let subject = if reply.in_reply_to.is_empty() || reply.subject.to_lowercase().starts_with("re:") {
        reply.subject.to_string()
    } else {
        format!("Re: {}", reply.subject)
    };
    let mut head = vec![
        format!("From: {}", reply.from),
        format!(
            "To: {}",
            reply
                .to
                .iter()
                .map(encode_addr)
                .collect::<Vec<_>>()
                .join(", ")
        ),
    ];
    if !reply.cc.is_empty() {
        head.push(format!(
            "Cc: {}",
            reply
                .cc
                .iter()
                .map(encode_addr)
                .collect::<Vec<_>>()
                .join(", ")
        ));
    }
    head.push(format!("Subject: {}", encode_word(&subject)));
    if !reply.in_reply_to.is_empty() {
        head.push(format!("In-Reply-To: {}", reply.in_reply_to));
        head.push(format!(
            "References: {}",
            format!("{} {}", reply.references, reply.in_reply_to).trim()
        ));
    }
    head.push("MIME-Version: 1.0".into());
    let mut body = if reply.html.is_empty() {
        part("text/plain", reply.text)
    } else {
        let b = "sq-alt-7f3a";
        format!(
            "Content-Type: multipart/alternative; boundary=\"{b}\"\r\n\r\n--{b}\r\n{}\r\n--{b}\r\n{}\r\n--{b}--",
            part("text/plain", reply.text),
            part("text/html", reply.html)
        )
    };
    if !reply.inline.is_empty() {
        let b = "sq-rel-5d1b";
        let imgs: String = reply.inline.iter().map(|f| format!("--{b}\r\n{}\r\n", file_part(f, "inline"))).collect();
        body = format!("Content-Type: multipart/related; boundary=\"{b}\"\r\n\r\n--{b}\r\n{body}\r\n{imgs}--{b}--");
    }
    if !reply.files.is_empty() {
        let b = "sq-mix-2c9e";
        let files: String = reply.files.iter().map(|f| format!("--{b}\r\n{}\r\n", file_part(f, "attachment"))).collect();
        body = format!("Content-Type: multipart/mixed; boundary=\"{b}\"\r\n\r\n--{b}\r\n{body}\r\n{files}--{b}--");
    }
    let message = format!("{}\r\n{body}\r\n", head.join("\r\n"));
    URL_SAFE_NO_PAD.encode(message.as_bytes())
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn b64(s: &str) -> String {
        URL_SAFE.encode(s.as_bytes())
    }

    #[test]
    fn addresses_keep_names_with_commas() {
        let list = parse_addresses(
            r#""Dubois, Cyril" <Cyril@Acme.example>, morgan@acme.example; Jessica <j@c.example>"#,
        );
        assert_eq!(list.len(), 3);
        assert_eq!(
            list[0],
            Addr {
                name: "Dubois, Cyril".into(),
                email: "cyril@acme.example".into()
            }
        );
        assert_eq!(list[1].email, "morgan@acme.example");
        assert_eq!(list[2].label(), "Jessica");
    }

    #[test]
    fn quote_splits_on_wrote_lines() {
        let (text, quote) = split_quote(
            "Sure, Monday.\n\nMarie\n\nOn Nov 26, 2026 at 16:40, Ada <a@x> wrote:\n> Could you send a quote?",
        );
        assert_eq!(text, "Sure, Monday.\n\nMarie");
        assert!(quote.starts_with("On Nov 26"));
        let (text, quote) =
            split_quote("Merci\n\nLe mer. 26 nov. 2026 à 16:40, Ada <a@x> a\nécrit :\n> Bonjour");
        assert_eq!(text, "Merci");
        assert!(quote.contains("> Bonjour"));
        let (text, quote) = split_quote("Only text, no quote.");
        assert_eq!(
            (text.as_str(), quote.as_str()),
            ("Only text, no quote.", "")
        );
    }

    #[test]
    fn mail_reads_plain_text_headers_and_attachments() {
        let message = json!({
            "id": "m2", "threadId": "t1", "labelIds": ["INBOX", "UNREAD"], "internalDate": "1764580320000",
            "payload": {
                "mimeType": "multipart/mixed",
                "headers": [
                    { "name": "From", "value": "Marie Lambert <marie@lambert.example>" },
                    { "name": "To", "value": "ada@acme.example" },
                    { "name": "Cc", "value": "\"Paul\" <paul@acme.example>" },
                    { "name": "Subject", "value": "Re: Quote" },
                    { "name": "Message-ID", "value": "<m2@x>" },
                    { "name": "In-Reply-To", "value": "<m1@x>" }
                ],
                "parts": [
                    { "mimeType": "multipart/alternative", "filename": "", "body": { "size": 0 }, "parts": [
                        { "mimeType": "text/plain", "filename": "", "headers": [{ "name": "Content-Type", "value": "text/plain; charset=\"UTF-8\"" }], "body": { "data": b64("Voilà le devis.\r\n\r\nOn Nov 27 Ada wrote:\r\n> ok") } },
                        { "mimeType": "text/html", "filename": "", "body": { "data": b64("<div dir=\"ltr\">Voil&agrave; le\r\ndevis.</div><div><br></div><div class=\"gmail_quote\">On Nov 27 Ada wrote:<br><blockquote>ok</blockquote></div>") } }
                    ]},
                    { "mimeType": "application/pdf", "filename": "quote.pdf", "headers": [{ "name": "Content-ID", "value": "<quote@x>" }], "body": { "attachmentId": "a1", "size": 188416 } },
                    { "mimeType": "text/calendar", "filename": "", "body": { "data": "QkVHSU4" } }
                ]
            }
        });
        let m = mail(&message);
        assert_eq!(m.from.label(), "Marie Lambert");
        assert_eq!(m.cc[0].name, "Paul");
        assert_eq!(m.text, "Voilà le devis.");
        assert_eq!(m.quote, "On Nov 27 Ada wrote:\nok");
        assert_eq!(
            m.attachments,
            vec![Attachment {
                id: "a1".into(),
                name: "quote.pdf".into(),
                mime: "application/pdf".into(),
                size: 188416,
                cid: "quote@x".into()
            }]
        );
        assert_eq!(m.invite["data"], "QkVHSU4");
        assert!(m.unread);
        assert_eq!(m.date, 1764580320000);
    }

    #[test]
    fn html_only_mail_becomes_text() {
        let payload = json!({ "mimeType": "text/html", "filename": "", "body": { "data": b64("<html><head><style>p{}</style></head><body><p>Hi&nbsp;Ada,</p><p>See you<br>Thursday &amp; Friday</p></body></html>") } });
        assert_eq!(body_text(&payload), "Hi Ada,\nSee you\nThursday & Friday");
    }

    #[test]
    fn plain_text_is_the_fallback_and_hr_starts_a_quote() {
        let plain = json!({ "mimeType": "text/plain", "filename": "", "body": { "data": b64("Hi\r\nAda") } });
        assert_eq!(body_text(&plain), "Hi\nAda");
        let (text, quote) = split_quote(&html_to_text("<p>Merci</p><hr><p>De : Paul</p>"));
        assert_eq!(
            (text.as_str(), quote.as_str()),
            ("Merci", "________________________________\nDe : Paul")
        );
    }

    #[test]
    fn gmail_divs_keep_one_line_each_and_empty_divs_make_a_gap() {
        let html = "<div dir=\"ltr\">Bonjour,<div><br></div><div>Merci.</div>\n<div>--</div>\n<div>Quentin</div><div>T : 01</div></div>";
        assert_eq!(
            html_to_text(html),
            "Bonjour,\n\nMerci.\n--\nQuentin\nT : 01"
        );
    }

    #[test]
    fn html_quote_starts_at_the_gmail_quote() {
        let (body, quote) = split_html_quote(
            "<div>Merci</div><div class=\"gmail_quote\">Le lun. Ada a écrit :<blockquote>ok</blockquote></div>",
        );
        assert_eq!(body, "<div>Merci</div>");
        assert!(quote.starts_with("<div class=\"gmail_quote\">"));
        assert_eq!(
            html_body("<html><body style=\"x\"><p>Hi</p></body></html>"),
            "<p>Hi</p>"
        );
    }

    #[test]
    fn utf8_bodies_labelled_latin1_keep_accents() {
        let part = json!({
            "mimeType": "text/html",
            "headers": [{ "name": "Content-Type", "value": "text/html; charset=\"iso-8859-1\"" }],
            "body": { "data": b64("<p>Déjà traité, j’ai relancé</p>") }
        });
        assert_eq!(body_text(&part), "Déjà traité, j’ai relancé");
    }

    #[test]
    fn latin1_bodies_keep_accents() {
        assert_eq!(
            bytes_to_text(&[0x44, 0xe9, 0x6a, 0xe0], "iso-8859-1"),
            "Déjà"
        );
    }

    #[test]
    fn summary_names_the_last_sender_who_is_not_me() {
        let thread = json!({ "id": "t1", "messages": [
            { "labelIds": ["INBOX"], "internalDate": "1", "snippet": "a", "payload": { "headers": [{ "name": "From", "value": "Marie <marie@x>" }, { "name": "Subject", "value": "Quote" }] } },
            { "labelIds": ["SENT", "IMPORTANT"], "internalDate": "2", "snippet": "it&#39;s fine", "payload": { "headers": [{ "name": "From", "value": "Ada <ada@acme.example>" }, { "name": "Subject", "value": "Re: Quote" }] } }
        ]});
        let s = summary(&thread, "ada@acme.example");
        assert_eq!(
            (
                s.from.as_str(),
                s.count,
                s.subject.as_str(),
                s.snippet.as_str(),
                s.date
            ),
            ("Marie", 2, "Quote", "it's fine", 2)
        );
        assert!(s.important && !s.unread);
    }

    #[test]
    fn ticket_urls_give_the_account_and_thread() {
        assert_eq!(ticket_url(&url("Me@X.fr", "19a2b3")), Some(("me@x.fr".into(), "19a2b3".into())));
        assert_eq!(ticket_url("https://mail.google.com/mail/?authuser=me%40x.fr#all/abc"), Some(("me@x.fr".into(), "abc".into())));
        assert_eq!(ticket_url("https://evil.com/?authuser=me@x.fr#all/abc"), None);
        assert_eq!(ticket_url("https://mail.google.com/mail/?authuser=me@x.fr#all/../x"), None);
        assert_eq!(ticket_url("https://mail.google.com/mail/?authuser=nobody#all/abc"), None);
        assert_eq!(ticket_url("https://mail.google.com/mail/?authuser=me@x.fr#all/"), None);
    }

    #[test]
    fn ticket_carries_recipients_and_parent() {
        let a = Mail {
            id: "m1".into(),
            from: Addr {
                name: "Jessica".into(),
                email: "j@c".into(),
            },
            to: vec![Addr {
                name: String::new(),
                email: "c@c".into(),
            }],
            cc: vec![],
            date: 1,
            date_text: "Mon, 1 Dec 2026 09:02".into(),
            subject: "Launch \"date\"".into(),
            message_id: "<1@c>".into(),
            in_reply_to: String::new(),
            references: String::new(),
            text: "Can we launch?".into(),
            quote: String::new(),
            html: String::new(),
            html_quote: String::new(),
            attachments: vec![],
            invite: Value::Null,
            unread: false,
        };
        let mut b = a.clone();
        b.id = "m2".into();
        b.message_id = "<2@c>".into();
        b.in_reply_to = "<1@c>".into();
        b.cc = vec![Addr {
            name: "Cyril".into(),
            email: "cy@c".into(),
        }];
        let t = ticket(&[a, b], "t9", "me@x");
        assert!(t.starts_with("<ticket source=\"gmail\" key=\"Launch 'date'\" url=\"https://mail.google.com/mail/?authuser=me@x#all/t9\">\n# Thread Jessica · 2 mails\n"));
        assert!(t.contains("cc=\"Cyril <cy@c>\""));
        assert!(t.contains("in-reply-to=\"m1\""));
        assert!(t.ends_with("</ticket>"));
    }

    #[test]
    fn raw_reply_is_rfc822_in_base64url() {
        let to = [Addr {
            name: "Jérôme".into(),
            email: "j@x".into(),
        }];
        let raw = raw(&Reply {
            from: "me@x",
            to: &to,
            cc: &[],
            subject: "Devis été",
            in_reply_to: "<1@x>",
            references: "<0@x>",
            text: "Merci\nà bientôt",
            html: "",
            files: &[],
            inline: &[],
        });
        let decoded = String::from_utf8(URL_SAFE_NO_PAD.decode(raw).unwrap()).unwrap();
        assert!(decoded.contains("To: =?UTF-8?B?SsOpcsO0bWU=?= <j@x>\r\n"));
        assert!(decoded.contains("Subject: =?UTF-8?B?"));
        assert!(decoded.contains("References: <0@x> <1@x>\r\n"));
        let body = decoded
            .split("\r\n\r\n")
            .nth(1)
            .unwrap()
            .replace("\r\n", "");
        assert_eq!(
            String::from_utf8(
                base64::engine::general_purpose::STANDARD
                    .decode(body)
                    .unwrap()
            )
            .unwrap(),
            "Merci\r\nà bientôt"
        );
    }

    #[test]
    fn new_mail_with_html_is_multipart_without_re() {
        let to = [Addr {
            name: String::new(),
            email: "j@x".into(),
        }];
        let raw = raw(&Reply {
            from: "me@x",
            to: &to,
            cc: &[],
            subject: "Devis",
            in_reply_to: "",
            references: "",
            text: "Bonjour",
            html: "<b>Bonjour</b>",
            files: &[],
            inline: &[],
        });
        let decoded = String::from_utf8(URL_SAFE_NO_PAD.decode(raw).unwrap()).unwrap();
        assert!(decoded.contains("Subject: Devis\r\n"));
        assert!(!decoded.contains("In-Reply-To"));
        assert!(decoded.contains("multipart/alternative"));
        assert!(decoded.contains("text/plain"));
        assert!(decoded.contains("text/html"));
        assert!(decoded.ends_with("--\r\n"));
    }

    #[test]
    fn forward_carries_the_original_and_its_files() {
        let m = Mail {
            from: Addr { name: "Marie".into(), email: "m@x".into() },
            subject: "Devis".into(),
            date_text: "Thu, 3 Dec 2026".into(),
            text: "Voici <le> devis".into(),
            ..Default::default()
        };
        let (text, html) = forward(&m);
        assert!(text.contains("Forwarded message") && text.contains("Subject: Devis") && text.ends_with("Voici <le> devis"));
        assert!(html.contains("Voici &lt;le&gt; devis"));
        let file = (Attachment { name: "devis été.pdf".into(), mime: "application/pdf".into(), ..Default::default() }, b"%PDF".to_vec());
        let to = [Addr { name: String::new(), email: "j@x".into() }];
        let raw = raw(&Reply { from: "me@x", to: &to, cc: &[], subject: "Fwd: Devis", in_reply_to: "", references: "", text: &text, html: &html, files: &[file], inline: &[] });
        let decoded = String::from_utf8(URL_SAFE_NO_PAD.decode(raw).unwrap()).unwrap();
        assert!(decoded.contains("multipart/mixed") && decoded.contains("multipart/alternative"));
        assert!(decoded.contains("Content-Disposition: attachment; filename=\"=?UTF-8?B?"));
        assert!(decoded.contains("JVBERg=="));
        assert!(decoded.ends_with("--sq-mix-2c9e--\r\n"));
    }

    #[test]
    fn pasted_images_go_inline_in_a_related_part() {
        let img = (Attachment { name: "image1.png".into(), mime: "image/png".into(), cid: "img0@squadron".into(), ..Default::default() }, b"PNG".to_vec());
        let to = [Addr { name: String::new(), email: "j@x".into() }];
        let raw = raw(&Reply { from: "me@x", to: &to, cc: &[], subject: "Capture", in_reply_to: "", references: "", text: "Voici", html: "Voici<img src=\"cid:img0@squadron\">", files: &[], inline: &[img] });
        let decoded = String::from_utf8(URL_SAFE_NO_PAD.decode(raw).unwrap()).unwrap();
        assert!(decoded.contains("multipart/related") && decoded.contains("multipart/alternative") && !decoded.contains("multipart/mixed"));
        assert!(decoded.contains("Content-Disposition: inline; filename=\"image1.png\"\r\nContent-ID: <img0@squadron>"));
        assert!(decoded.ends_with("--sq-rel-5d1b--\r\n"));
    }

    #[test]
    fn cut_counts_characters() {
        assert_eq!(cut("Réunion de lancement", 9), "Réunion…");
        assert_eq!(cut("court", 9), "court");
    }
}
