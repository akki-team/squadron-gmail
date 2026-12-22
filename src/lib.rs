mod calendar;
mod google;
mod mail;

use google::{email, enc, get, get_many, signed_in};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use squadron_extension_api::{Account, Agent, Extension, Request, host, squadron_extension};
use std::collections::BTreeMap;
use std::time::{SystemTime, UNIX_EPOCH};

const PANEL: &str = "mail";
const ITEM: &str = "mail";
const POLL: u32 = 60;

struct Gmail;

pub fn now() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0)
}

fn day(ms: i64) -> String {
    let days = ms.div_euclid(86_400_000) + 719_468;
    let era = days.div_euclid(146_097);
    let doe = days - era * 146_097;
    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    let y = yoe + era * 400 + i64::from(m <= 2);
    format!("{y:04}-{m:02}-{d:02}")
}

thread_local! {
    static VIEW: std::cell::RefCell<Value> = const { std::cell::RefCell::new(Value::Null) };
    static OPEN: std::cell::RefCell<Value> = const { std::cell::RefCell::new(Value::Null) };
    static PHOTOS: std::cell::RefCell<BTreeMap<String, String>> = const { std::cell::RefCell::new(BTreeMap::new()) };
    static ROWS: std::cell::RefCell<std::collections::HashMap<String, (String, Value)>> = std::cell::RefCell::new(std::collections::HashMap::new());
    static MAILS: std::cell::RefCell<std::collections::HashMap<String, Value>> = std::cell::RefCell::new(std::collections::HashMap::new());
}

const PEOPLE: &str = "https://people.googleapis.com/v1";
const DAY: u64 = 86_400_000;

fn people_photos(list: &Value, out: &mut BTreeMap<String, String>) {
    for p in list.as_array().into_iter().flatten() {
        let Some(url) = p["photos"]
            .as_array()
            .into_iter()
            .flatten()
            .find(|ph| ph["default"] != true)
            .map(|ph| mail::text(&ph["url"]))
        else {
            continue;
        };
        for e in p["emailAddresses"].as_array().into_iter().flatten() {
            out.insert(mail::text(&e["value"]).to_lowercase(), url.clone());
        }
    }
}

fn directory(account: &str) -> Result<BTreeMap<String, String>, String> {
    let key = format!("directory:{account}");
    let cached: Value = state(&key);
    if cached["at"].as_u64().is_some_and(|at| now() - at < DAY) {
        return Ok(serde_json::from_value(cached["photos"].clone()).unwrap_or_default());
    }
    let mut photos = BTreeMap::new();
    let me = google::call(
        account,
        "GET",
        &format!("{PEOPLE}/people/me?personFields=photos,emailAddresses"),
        None,
    )?;
    people_photos(&json!([me]), &mut photos);
    let mut token = String::new();
    for _ in 0..10 {
        let page = format!(
            "{PEOPLE}/people:listDirectoryPeople?readMask=emailAddresses,photos&sources=DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE&pageSize=1000{}",
            if token.is_empty() {
                String::new()
            } else {
                format!("&pageToken={}", enc(&token))
            }
        );
        let Ok(list) = google::get(account, &page) else {
            break;
        };
        people_photos(&list["people"], &mut photos);
        token = mail::text(&list["nextPageToken"]);
        if token.is_empty() {
            break;
        }
    }
    save(&key, &json!({ "at": now(), "photos": photos }));
    Ok(photos)
}

fn rank_contacts(sent: &[mail::Addr], directory: &[mail::Addr], mine: &str) -> Vec<mail::Addr> {
    let mut seen: BTreeMap<String, (usize, mail::Addr)> = BTreeMap::new();
    for (n, a) in sent.iter().map(|a| (1, a)).chain(directory.iter().map(|a| (0, a))) {
        let email = a.email.to_lowercase();
        if !email.contains('@') || email == mine {
            continue;
        }
        let e = seen.entry(email.clone()).or_insert((0, mail::Addr { name: String::new(), email }));
        e.0 += n;
        if e.1.name.is_empty() {
            e.1.name = a.name.clone();
        }
    }
    let mut out: Vec<_> = seen.into_values().collect();
    out.sort_by(|a, b| b.0.cmp(&a.0).then_with(|| a.1.label().to_lowercase().cmp(&b.1.label().to_lowercase())));
    out.into_iter().take(3000).map(|(_, a)| a).collect()
}

fn gather_contacts(a: &Account) -> Vec<mail::Addr> {
    let mut sent = Vec::new();
    if let Ok(l) = get(&a.id, "/messages?labelIds=SENT&maxResults=150") {
        let paths: Vec<String> = l["messages"]
            .as_array()
            .into_iter()
            .flatten()
            .map(|m| format!("/messages/{}?format=metadata&metadataHeaders=To&metadataHeaders=Cc", mail::text(&m["id"])))
            .collect();
        for chunk in paths.chunks(25) {
            for m in get_many(&a.id, chunk).unwrap_or_default() {
                for h in ["To", "Cc"] {
                    sent.extend(mail::parse_addresses(&mail::header(&m, h)));
                }
            }
        }
    }
    let mut dir = Vec::new();
    let mut token = String::new();
    for _ in 0..5 {
        let page = format!(
            "{PEOPLE}/people:listDirectoryPeople?readMask=names,emailAddresses&sources=DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE&pageSize=1000{}",
            if token.is_empty() { String::new() } else { format!("&pageToken={}", enc(&token)) }
        );
        let Ok(list) = get(&a.id, &page) else { break };
        for p in list["people"].as_array().into_iter().flatten() {
            let name = mail::text(&p["names"][0]["displayName"]);
            for e in p["emailAddresses"].as_array().into_iter().flatten() {
                dir.push(mail::Addr { name: name.clone(), email: mail::text(&e["value"]) });
            }
        }
        token = mail::text(&list["nextPageToken"]);
        if token.is_empty() {
            break;
        }
    }
    rank_contacts(&sent, &dir, &me(a).to_lowercase())
}

fn contacts() -> Value {
    let mut all = Vec::new();
    for a in live() {
        let key = format!("contacts:{}", a.id);
        let cached: Value = state(&key);
        let list = if cached["at"].as_u64().is_some_and(|at| now() - at < DAY) {
            cached["list"].clone()
        } else {
            let list = json!(gather_contacts(&a));
            save(&key, &json!({ "at": now(), "list": list }));
            list
        };
        all.extend(list.as_array().cloned().unwrap_or_default());
    }
    json!({ "contacts": all })
}

fn sized(url: &str) -> String {
    let base = url.rfind("=s").map_or(url, |i| &url[..i]);
    format!("{base}=s96")
}

fn photos(m: &Value) -> Value {
    let wanted: Vec<String> = m["emails"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|e| mail::text(e).to_lowercase())
        .collect();
    let mut known = BTreeMap::new();
    let mut reconnect = false;
    for a in live() {
        match directory(&a.id) {
            Ok(d) => known.extend(d),
            Err(e) => {
                reconnect |=
                    e.contains("insufficient") || e.contains("scope") || e.contains("People API")
            }
        }
    }
    let found: BTreeMap<String, String> = wanted
        .iter()
        .filter_map(|e| {
            if let Some(hit) = PHOTOS.with(|p| p.borrow().get(e).cloned()) {
                return Some((e.clone(), hit));
            }
            let url = known.get(e)?;
            let data = host::fetch_bytes(&Request {
                method: "GET".into(),
                url: sized(url),
                headers: vec![],
                body: None,
            })
            .ok()
            .filter(|r| r.status == 200)
            .map(|r| {
                let mime = r
                    .headers
                    .iter()
                    .find(|(k, _)| k.eq_ignore_ascii_case("content-type"))
                    .map_or("image/jpeg".into(), |(_, v)| v.clone());
                format!(
                    "data:{mime};base64,{}",
                    base64::Engine::encode(&base64::engine::general_purpose::STANDARD, &r.body)
                )
            })
            .unwrap_or_default();
            PHOTOS.with(|p| p.borrow_mut().insert(e.clone(), data.clone()));
            Some((e.clone(), data))
        })
        .filter(|(_, d)| !d.is_empty())
        .collect();
    json!({ "photos": found, "reconnect": reconnect })
}

fn state<T: for<'a> Deserialize<'a> + Default>(key: &str) -> T {
    host::state_get(key)
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

fn save<T: Serialize>(key: &str, value: &T) {
    host::state_set(key, serde_json::to_string(value).ok().as_deref());
}

fn post(message: Value) {
    host::panel_post(PANEL, &message.to_string());
}

fn option(id: &str) -> bool {
    serde_json::from_str::<Value>(&host::options())
        .ok()
        .and_then(|o| o[id].as_bool())
        .unwrap_or(true)
}

fn account(id: &str) -> Result<Account, String> {
    host::accounts()
        .into_iter()
        .find(|a| a.id == id)
        .ok_or_else(|| "This Google account is no longer in Settings › Extensions › Gmail.".into())
}

fn me(account: &Account) -> String {
    host::state_get(&format!("email:{}", account.id)).unwrap_or_else(|| email(account))
}

fn live() -> Vec<Account> {
    host::accounts()
        .into_iter()
        .filter(|a| signed_in(&a.id))
        .collect()
}

fn status(account: &Account) -> &'static str {
    let id = &account.id;
    if signed_in(id) {
        "ok"
    } else if host::state_get(&format!("pending:{id}"))
        .and_then(|t| t.parse::<u64>().ok())
        .is_some_and(|t| now() - t < 300_000)
    {
        "pending"
    } else if host::state_get(&format!("revoked:{id}")).is_some() {
        "revoked"
    } else {
        "signin"
    }
}

fn post_accounts() {
    let accounts: Vec<Value> = host::accounts()
        .iter()
        .map(|a| json!({ "id": a.id, "email": me(a), "status": status(a) }))
        .collect();
    post(json!({ "type": "accounts", "accounts": accounts }));
}

fn sync_accounts(saved: Option<&str>) {
    let mut known: BTreeMap<String, String> = state("known");
    let accounts = host::accounts();
    for a in &accounts {
        let key = format!("{}|{}", email(a), google::field(a, "client-id"));
        let changed = known.get(&a.id) != Some(&key);
        let wanted = changed || saved == Some(a.id.as_str());
        if !signed_in(&a.id)
            && status(a) != "pending"
            && wanted
            && let Err(e) = google::sign_in(a)
        {
            host::notify("Gmail", &e);
        }
        known.insert(a.id.clone(), key);
    }
    known.retain(|id, _| accounts.iter().any(|a| &a.id == id));
    save("known", &known);
    post_accounts();
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq)]
struct Link {
    account: String,
    thread: String,
    subject: String,
    from: String,
    count: usize,
}

impl Link {
    fn from_message(m: &Value) -> Link {
        Link {
            account: mail::text(&m["account"]),
            thread: mail::text(&m["thread"]),
            subject: mail::text(&m["subject"]),
            from: mail::text(&m["from"]),
            count: m["count"].as_u64().unwrap_or(1) as usize,
        }
    }

    fn email(&self) -> String {
        account(&self.account).map(|a| me(&a)).unwrap_or_default()
    }

    fn title(&self) -> String {
        format!(
            "{} · {} mail{}",
            self.from,
            self.count,
            if self.count > 1 { "s" } else { "" }
        )
    }
}

fn links() -> BTreeMap<String, Vec<Link>> {
    state("links")
}

fn put_chips(agent: &str, list: &[Link]) {
    let chips: Vec<Value> = list
        .iter()
        .rev()
        .take(8)
        .rev()
        .map(|l| json!({ "key": mail::cut(&l.subject, 40), "title": l.title(), "url": mail::url(&l.email(), &l.thread) }))
        .collect();
    host::set_agent_chips(agent, &Value::Array(chips).to_string());
}

fn link(agent: &str, l: Link) {
    let mut all = links();
    let list = all.entry(agent.to_string()).or_default();
    list.retain(|x| !(x.account == l.account && x.thread == l.thread));
    list.push(l);
    put_chips(agent, list);
    save("links", &all);
}

fn unlink(agent: &str, account: &str, thread: &str) {
    let mut all = links();
    if let Some(list) = all.get_mut(agent) {
        list.retain(|x| !(x.account == account && x.thread == thread));
        put_chips(agent, list);
        if list.is_empty() {
            all.remove(agent);
        }
    }
    save("links", &all);
}

fn linked_to(account: &str, thread: &str) -> Vec<String> {
    links()
        .into_iter()
        .filter(|(_, l)| l.iter().any(|x| x.account == account && x.thread == thread))
        .map(|(a, _)| a)
        .collect()
}

fn newest(account: &str, page: &Value) -> Option<(i64, String)> {
    let id = mail::text(&page["threads"][0]["id"]);
    if id.is_empty() {
        return None;
    }
    let cached: (String, i64, String) = state(&format!("newest:{account}"));
    if cached.0 == id {
        return Some((cached.1, cached.2));
    }
    let thread = get(
        account,
        &format!("/threads/{id}?format=metadata&metadataHeaders=From&metadataHeaders=Subject"),
    )
    .ok()?;
    let me = account_email(account);
    let s = mail::summary(&thread, &me);
    let text = format!("{}: {}", s.from, s.subject);
    save(&format!("newest:{account}"), &(id, s.date, text.clone()));
    Some((s.date, text))
}

fn account_email(id: &str) -> String {
    account(id).map(|a| me(&a)).unwrap_or_default()
}

fn plain(s: &str) -> String {
    let s: String = s
        .chars()
        .map(|c| {
            if matches!(c, '/' | '\\' | ':' | '*' | '?' | '"' | '<' | '>' | '|') || c.is_control() {
                '_'
            } else {
                c
            }
        })
        .collect();
    let s = s.trim().trim_start_matches('.').to_string();
    if s.is_empty() { "attachment".into() } else { s }
}

fn open_attachment(m: &Value) -> Result<(), String> {
    let message = mail::text(&m["message"]);
    let b = get(
        &mail::text(&m["account"]),
        &format!("/messages/{message}/attachments/{}", mail::text(&m["id"])),
    )?;
    let bytes = base64::Engine::decode(
        &base64::engine::general_purpose::URL_SAFE_NO_PAD,
        mail::text(&b["data"]).trim_end_matches('='),
    )
    .map_err(|e| e.to_string())?;
    let path = host::save_file(
        &format!(
            "attachments/{}/{}",
            plain(&message),
            plain(&mail::text(&m["name"]))
        ),
        &bytes,
    )?;
    host::open_file(&path)
}

fn thread_do(m: &Value) -> Result<(), String> {
    let (account, thread) = (mail::text(&m["account"]), mail::text(&m["thread"]));
    let path = format!("/threads/{thread}/modify");
    let modify = |add: &[&str], remove: &[&str]| {
        google::call(
            &account,
            "POST",
            &path,
            Some(json!({ "addLabelIds": add, "removeLabelIds": remove })),
        )
        .map(|_| ())
    };
    match mail::text(&m["how"]).as_str() {
        "read" => modify(&[], &["UNREAD"]),
        "unread" => modify(&["UNREAD"], &[]),
        "star" => modify(&["STARRED"], &[]),
        "unstar" => modify(&[], &["STARRED"]),
        "archive" => modify(&[], &["INBOX"]),
        "trash" => {
            google::call(&account, "POST", &format!("/threads/{thread}/trash"), Some(json!({}))).map(|_| ())
        }
        "move" => {
            let ids: BTreeMap<String, String> = state(&format!("labels:{account}"));
            let id = ids
                .get(&mail::text(&m["label"]))
                .ok_or("This label no longer exists.")?;
            modify(&[id.as_str()], &["INBOX"])
        }
        how => Err(format!("Unknown action {how}.")),
    }
}

fn mark_read(m: &Value) -> Result<(), String> {
    let t = google::call(
        &mail::text(&m["account"]),
        "POST",
        &format!("/threads/{}/modify", mail::text(&m["thread"])),
        Some(json!({ "removeLabelIds": ["UNREAD"] })),
    )?;
    let inbox = t["messages"].as_array().into_iter().flatten().any(|x| {
        x["labelIds"]
            .as_array()
            .is_some_and(|l| l.iter().any(|v| v == "INBOX"))
    });
    if inbox {
        let (total, detail): (u64, String) = state("counts");
        save("counts", &(total.saturating_sub(1), detail));
        apply();
    }
    Ok(())
}

fn counts() {
    let (mut total, mut important, mut latest) = (0u64, 0u64, (0i64, String::new()));
    let paths = [
        "/labels/INBOX".to_string(),
        "/threads?labelIds=INBOX&labelIds=UNREAD&labelIds=IMPORTANT&maxResults=1".to_string(),
        "/threads?labelIds=INBOX&labelIds=UNREAD&maxResults=1".to_string(),
    ];
    for a in live() {
        let Ok(v) = get_many(&a.id, &paths) else {
            continue;
        };
        if v[0].is_null() {
            continue;
        }
        let unread = v[0]["threadsUnread"].as_u64().unwrap_or(0);
        total += unread;
        if unread == 0 {
            continue;
        }
        important += v[1]["resultSizeEstimate"].as_u64().unwrap_or(0).min(unread);
        if let Some(n) = newest(&a.id, &v[2]).filter(|n| n.0 > latest.0) {
            latest = n;
        }
    }
    let detail = match important {
        0 => latest.1.clone(),
        n => format!("{n} important · {}", latest.1),
    };
    save("counts", &(total, mail::cut(&detail, 60)));
    apply();
}

fn apply() {
    let (total, detail): (u64, String) = state("counts");
    let _ = host::set_waiting(
        ITEM,
        total as u32,
        (!detail.is_empty()).then_some(detail.as_str()),
        None,
    );
    host::set_badge(ITEM, None);
}

fn arrivals(account: &Account) -> Vec<String> {
    let key = format!("history:{}", account.id);
    let Some(start) = host::state_get(&key) else {
        if let Ok(profile) = get(&account.id, "/profile") {
            host::state_set(&key, Some(&mail::text(&profile["historyId"])));
        }
        return vec![];
    };
    let answer = match google::send(
        &account.id,
        "GET",
        &format!(
            "/history?startHistoryId={start}&historyTypes=messageAdded&labelId=INBOX&maxResults=100"
        ),
        None,
    ) {
        Ok(a) => a,
        Err(_) => return vec![],
    };
    if answer.status == 404 {
        host::state_set(&key, None);
        return vec![];
    }
    let Ok(history) = serde_json::from_str::<Value>(&answer.body) else {
        return vec![];
    };
    if let Some(id) = history["historyId"].as_str() {
        host::state_set(&key, Some(id));
    }
    let mut ids: Vec<String> = Vec::new();
    for h in history["history"].as_array().into_iter().flatten() {
        for added in h["messagesAdded"].as_array().into_iter().flatten() {
            let m = &added["message"];
            let labels: Vec<String> = m["labelIds"]
                .as_array()
                .into_iter()
                .flatten()
                .map(mail::text)
                .collect();
            let id = mail::text(&m["id"]);
            if labels.iter().any(|l| l == "INBOX")
                && labels.iter().any(|l| l == "UNREAD")
                && !labels.iter().any(|l| l == "SENT")
                && !ids.contains(&id)
            {
                ids.push(id);
            }
        }
    }
    ids
}

fn poll() {
    let mut fresh = 0;
    for a in live() {
        let ids = arrivals(&a);
        fresh += ids.len();
        if ids.is_empty() {
            continue;
        }
        fold(&a.id, list(&json!({ "account": a.id, "box": "inbox" })));
        if !option("notify") {
            continue;
        }
        if ids.len() > 3 {
            host::notify("Gmail", &format!("{} new mails in {}", ids.len(), me(&a)));
            continue;
        }
        let paths: Vec<String> = ids
            .iter()
            .map(|id| {
                format!(
                    "/messages/{id}?format=metadata&metadataHeaders=From&metadataHeaders=Subject"
                )
            })
            .collect();
        for m in get_many(&a.id, &paths)
            .unwrap_or_default()
            .into_iter()
            .filter(|m| !m.is_null())
        {
            let from = mail::parse_addresses(&mail::header(&m, "From"))
                .into_iter()
                .next()
                .unwrap_or_default();
            let snippet = mail::entities(&mail::text(&m["snippet"]));
            host::notify(
                &format!("Gmail · {}", from.label()),
                &mail::cut(&format!("{} — {snippet}", mail::header(&m, "Subject")), 140),
            );
        }
    }
    counts();
    if fresh > 0 {
        post(json!({ "type": "changed" }));
    }
}

fn fold(account: &str, fresh: Value) {
    VIEW.with(|v| {
        let mut view = v.borrow().clone();
        if view.is_null() {
            view = state("list");
        }
        if view["acc"] != account
            || view["box"] != "inbox"
            || !mail::text(&view["q"]).trim().is_empty()
        {
            return;
        }
        let key = |t: &Value| format!("{}:{}", mail::text(&t["account"]), mail::text(&t["id"]));
        let mut threads = fresh["threads"].as_array().cloned().unwrap_or_default();
        let seen: std::collections::HashSet<String> = threads.iter().map(key).collect();
        threads.extend(
            view["threads"]
                .as_array()
                .into_iter()
                .flatten()
                .filter(|t| !seen.contains(&key(t)))
                .cloned(),
        );
        view["threads"] = json!(threads);
        *v.borrow_mut() = view.clone();
        view["thread"] = Value::Null;
        save("list", &view);
    })
}

fn box_query(m: &Value, account: &str) -> Option<String> {
    let q = mail::text(&m["q"]);
    if !q.trim().is_empty() {
        return Some(format!("&q={}", enc(q.trim())));
    }
    let id = match mail::text(&m["box"]).as_str() {
        "important" => "IMPORTANT".to_string(),
        "starred" => "STARRED".to_string(),
        "sent" => "SENT".to_string(),
        "label" => {
            let names: BTreeMap<String, String> = state(&format!("labels:{account}"));
            names.get(&mail::text(&m["label"])).cloned()?
        }
        _ => "INBOX".to_string(),
    };
    Some(format!("&labelIds={}", enc(&id)))
}

fn chosen(m: &Value) -> Vec<Account> {
    let id = mail::text(&m["account"]);
    live()
        .into_iter()
        .filter(|a| id.is_empty() || a.id == id)
        .collect()
}

fn list(m: &Value) -> Value {
    let more = m["more"].as_object();
    let (mut threads, mut next, mut errors) = (Vec::new(), serde_json::Map::new(), Vec::new());
    for a in chosen(m) {
        let token = more.map(|t| mail::text(&t.get(&a.id).cloned().unwrap_or_default()));
        if matches!(&token, Some(t) if t.is_empty()) {
            continue;
        }
        let Some(filter) = box_query(m, &a.id) else {
            continue;
        };
        let page_token = token
            .map(|t| format!("&pageToken={}", enc(&t)))
            .unwrap_or_default();
        let page = match get(
            &a.id,
            &format!("/threads?maxResults=25{filter}{page_token}"),
        ) {
            Ok(p) => p,
            Err(e) => {
                errors.push(json!({ "account": me(&a), "error": e }));
                continue;
            }
        };
        if let Some(t) = page["nextPageToken"].as_str() {
            next.insert(a.id.clone(), json!(t));
        }
        let stream = m["stream"] == true;
        let mut paths = Vec::new();
        let mut hits = Vec::new();
        for t in page["threads"].as_array().into_iter().flatten() {
            let id = mail::text(&t["id"]);
            match ROWS.with(|r| r.borrow().get(&format!("{}:{id}", a.id)).filter(|(h, _)| *h == mail::text(&t["historyId"])).map(|(_, row)| row.clone())) {
                Some(row) => hits.push(row),
                None => paths.push(format!("/threads/{id}?format=metadata&metadataHeaders=From&metadataHeaders=To&metadataHeaders=Subject")),
            }
        }
        if stream && !hits.is_empty() {
            post(json!({ "type": "rows", "rid": m["rid"], "rows": hits }));
        }
        threads.extend(hits);
        let address = me(&a);
        let first = if stream {
            paths.len().min(8)
        } else {
            paths.len()
        };
        for chunk in [&paths[..first], &paths[first..]]
            .into_iter()
            .filter(|c| !c.is_empty())
        {
            let rows: Vec<Value> = get_many(&a.id, chunk)
                .unwrap_or_default()
                .into_iter()
                .filter(|t| !t.is_null())
                .map(|t| {
                    let mut row =
                        serde_json::to_value(mail::summary(&t, &address)).unwrap_or_default();
                    row["account"] = json!(a.id);
                    row["email"] = json!(address);
                    row["history"] = t["historyId"].clone();
                    ROWS.with(|r| {
                        let mut r = r.borrow_mut();
                        if r.len() > 2000 {
                            r.clear();
                        }
                        r.insert(
                            format!("{}:{}", a.id, mail::text(&t["id"])),
                            (mail::text(&t["historyId"]), row.clone()),
                        );
                    });
                    row
                })
                .collect();
            if stream {
                post(json!({ "type": "rows", "rid": m["rid"], "rows": rows }));
            }
            threads.extend(rows);
        }
    }
    threads.sort_by_key(|t| std::cmp::Reverse(t["date"].as_i64().unwrap_or(0)));
    json!({ "threads": threads, "more": next, "errors": errors })
}

fn label_order(name: &str) -> Vec<(bool, String)> {
    name.chars()
        .map(|c| {
            let base = match c.to_lowercase().next().unwrap_or(c) {
                'à' | 'â' | 'ä' | 'á' | 'ã' => 'a',
                'é' | 'è' | 'ê' | 'ë' => 'e',
                'î' | 'ï' | 'í' => 'i',
                'ô' | 'ö' | 'ó' | 'õ' => 'o',
                'ù' | 'û' | 'ü' | 'ú' => 'u',
                'ç' => 'c',
                'ñ' => 'n',
                '/' => '\0',
                l => l,
            };
            (base.is_alphanumeric(), base.to_string())
        })
        .collect()
}

fn labels() -> Value {
    let (mut labels, mut unread) = (serde_json::Map::new(), serde_json::Map::new());
    for a in live() {
        let mut ids = BTreeMap::new();
        let Ok(v) = get_many(&a.id, &["/labels".to_string(), "/labels/INBOX".to_string()]) else {
            continue;
        };
        let mut mine: Vec<Value> = v[0]["labels"]
            .as_array()
            .into_iter()
            .flatten()
            .filter(|l| l["type"] == "user")
            .map(|l| {
                ids.insert(mail::text(&l["name"]), mail::text(&l["id"]));
                json!({ "name": mail::text(&l["name"]), "color": mail::text(&l["color"]["backgroundColor"]) })
            })
            .collect();
        mine.sort_by_key(|l| label_order(&mail::text(&l["name"])));
        if !v[0].is_null() {
            save(&format!("labels:{}", a.id), &ids);
        }
        labels.insert(a.id.clone(), json!(mine));
        if !v[1].is_null() {
            unread.insert(
                a.id.clone(),
                json!(v[1]["threadsUnread"].as_u64().unwrap_or(0)),
            );
        }
    }
    json!({ "labels": labels, "unread": unread })
}

fn thread(account_id: &str, id: &str, history: &str) -> Result<(Vec<mail::Mail>, Value), String> {
    let key = format!("{account_id}:{id}");
    let hit = MAILS.with(|c| {
        c.borrow()
            .get(&key)
            .filter(|t| !history.is_empty() && mail::text(&t["historyId"]) == history)
            .cloned()
    });
    let thread = match hit {
        Some(t) => t,
        None => {
            let t = get(account_id, &format!("/threads/{id}?format=full"))?;
            MAILS.with(|c| {
                let mut c = c.borrow_mut();
                if c.len() >= 30 {
                    c.clear();
                }
                c.insert(key, t.clone());
            });
            t
        }
    };
    Ok((mail::mails(&thread), thread))
}

fn open_thread(m: &Value) -> Result<Value, String> {
    let (account_id, id) = (mail::text(&m["account"]), mail::text(&m["thread"]));
    let a = account(&account_id)?;
    let (mails, raw) = thread(&account_id, &id, &mail::text(&m["history"]))?;
    let names: BTreeMap<String, String> = state(&format!("labels:{account_id}"));
    let mut labels: Vec<String> = Vec::new();
    for m in raw["messages"].as_array().into_iter().flatten() {
        for l in m["labelIds"]
            .as_array()
            .into_iter()
            .flatten()
            .map(mail::text)
        {
            let name = match l.as_str() {
                "IMPORTANT" => Some("Important".to_string()),
                "STARRED" => Some("Starred".to_string()),
                _ => names.iter().find(|(_, v)| **v == l).map(|(k, _)| k.clone()),
            };
            if let Some(n) = name.filter(|n| !labels.contains(n)) {
                labels.push(n);
            }
        }
    }
    let address = me(&a);
    Ok(json!({
        "account": account_id,
        "email": address,
        "id": id,
        "subject": mails.first().map(|x| x.subject.clone()).unwrap_or_default(),
        "url": mail::url(&address, &id),
        "labels": labels,
        "mails": mails,
        "linked": linked_to(&account_id, &id),
    }))
}

fn addrs(v: &Value) -> Vec<mail::Addr> {
    v.as_array()
        .into_iter()
        .flatten()
        .map(|a| mail::Addr {
            name: mail::text(&a["name"]),
            email: mail::text(&a["email"]),
        })
        .filter(|a| a.email.contains('@'))
        .collect()
}

fn send_reply(m: &Value) -> Result<(), String> {
    let (account_id, id, target, fwd) = (
        mail::text(&m["account"]),
        mail::text(&m["thread"]),
        mail::text(&m["reply"]),
        mail::text(&m["forward"]),
    );
    let a = account(&account_id)?;
    let mut text = mail::text(&m["text"]);
    let (to, cc) = (addrs(&m["to"]), addrs(&m["cc"]));
    let mut inline = Vec::new();
    for f in m["inline"].as_array().into_iter().flatten() {
        let data = base64::Engine::decode(&base64::engine::general_purpose::STANDARD, mail::text(&f["data"]))
            .map_err(|_| "Could not read a pasted image.".to_string())?;
        let img = mail::Attachment { name: mail::text(&f["name"]), mime: mail::text(&f["mime"]), cid: mail::text(&f["cid"]), size: data.len() as u64, ..Default::default() };
        inline.push((img, data));
    }
    if (text.trim().is_empty() && fwd.is_empty() && inline.is_empty()) || to.is_empty() {
        return Err("A mail needs a text and at least one recipient.".into());
    }
    let mut html = mail::text(&m["html"]);
    let mut files = Vec::new();
    let (subject, in_reply_to, references) = if !fwd.is_empty() {
        let original = mail::mail(&get(&account_id, &format!("/messages/{fwd}?format=full"))?);
        let paths: Vec<String> = original.attachments.iter().map(|f| format!("/messages/{fwd}/attachments/{}", f.id)).collect();
        for (f, v) in original.attachments.iter().zip(google::get_many(&account_id, &paths)?) {
            if v.is_null() {
                return Err(format!("Could not fetch the attachment {} to forward it.", f.name));
            }
            files.push((f.clone(), mail::decode(&mail::text(&v["data"]))));
        }
        let (t, h) = mail::forward(&original);
        text.push_str(&t);
        html.push_str(&h);
        let s = original.subject.clone();
        let low = s.to_lowercase();
        let subject = if low.starts_with("fwd:") || low.starts_with("tr:") { s } else { format!("Fwd: {s}") };
        (subject, String::new(), String::new())
    } else if target.is_empty() {
        (mail::text(&m["subject"]), String::new(), String::new())
    } else {
        let original = get(
            &account_id,
            &format!(
                "/messages/{target}?format=metadata&metadataHeaders=Subject&metadataHeaders=Message-ID&metadataHeaders=References"
            ),
        )?;
        (
            mail::header(&original, "Subject"),
            mail::header(&original, "Message-ID"),
            mail::header(&original, "References"),
        )
    };
    for f in m["files"].as_array().into_iter().flatten() {
        let data = base64::Engine::decode(&base64::engine::general_purpose::STANDARD, mail::text(&f["data"]))
            .map_err(|_| format!("Could not read the file {}.", mail::text(&f["name"])))?;
        let file = mail::Attachment { name: mail::text(&f["name"]), mime: mail::text(&f["mime"]), size: data.len() as u64, ..Default::default() };
        files.push((file, data));
    }
    let raw = mail::raw(&mail::Reply {
        from: &me(&a),
        to: &to,
        cc: &cc,
        subject: &subject,
        in_reply_to: &in_reply_to,
        references: &references,
        text: &text,
        html: &html,
        files: &files,
        inline: &inline,
    });
    let body = if id.is_empty() { json!({ "raw": raw }) } else { json!({ "raw": raw, "threadId": id }) };
    google::call(
        &account_id,
        "POST",
        "/messages/send",
        Some(body),
    )?;
    Ok(())
}

fn agents() -> Vec<Value> {
    let colors: BTreeMap<String, String> = host::projects()
        .unwrap_or_default()
        .into_iter()
        .filter_map(|p| Some((p.id, p.color?)))
        .collect();
    let color: BTreeMap<String, String> = host::all_agents()
        .unwrap_or_default()
        .into_iter()
        .filter_map(|a| Some((a.id, colors.get(&a.project)?.clone())))
        .collect();
    host::agents()
        .unwrap_or_default()
        .into_iter()
        .map(|s| {
            let project = s.agent.project.rsplit(['/', '\\']).find(|p| !p.is_empty()).unwrap_or_default().to_string();
            json!({ "id": s.agent.id, "name": s.agent.name, "project": project, "dir": s.agent.project, "status": s.status, "shown": s.shown, "pinned": s.pinned, "color": color.get(&s.agent.id) })
        })
        .collect()
}

fn agent_action(m: &Value) -> Result<String, String> {
    let (how, agent) = (mail::text(&m["how"]), mail::text(&m["agent"]));
    let l = Link::from_message(m);
    match how.as_str() {
        "show" => host::show_agent(&agent).map(|_| String::new()),
        "link" => {
            link(&agent, l);
            Ok("linked".into())
        }
        "unlink" => {
            unlink(&agent, &l.account, &l.thread);
            Ok("unlinked".into())
        }
        "put" => {
            host::show_agent(&agent)?;
            let (mails, _) = thread(&l.account, &l.thread, "")?;
            host::insert_prompt(&agent, &mail::ticket(&mails, &l.thread, &l.email()));
            Ok("put".into())
        }
        "launch" => {
            host::show_agent(&agent)?;
            let (mails, _) = thread(&l.account, &l.thread, "")?;
            let draft = json!({
                "name": mail::cut(&l.subject, 60),
                "link": { "key": mail::cut(&l.subject, 40), "title": l.title(), "url": mail::url(&l.email(), &l.thread) },
                "context": mail::ticket(&mails, &l.thread, &l.email()),
            });
            let id = host::open_new_agent(&agent, &draft.to_string());
            save(&format!("draft:{id}"), &l);
            Ok("launched".into())
        }
        _ => Err(format!("Unknown action {how}.")),
    }
}

fn ticket_account(url: &str) -> Option<(Account, String)> {
    let (address, thread) = mail::ticket_url(url)?;
    host::accounts().into_iter().find(|a| me(a).eq_ignore_ascii_case(&address)).map(|a| (a, thread))
}

fn preview(url: &str) -> Value {
    let Some((address, _)) = mail::ticket_url(url) else {
        return json!({ "error": "link" });
    };
    let Some((a, thread)) = ticket_account(url) else {
        return json!({ "error": "account", "email": address });
    };
    if !signed_in(&a.id) {
        return json!({ "error": "signin", "account": a.id, "email": address });
    }
    match open_thread(&json!({ "account": a.id, "thread": thread })) {
        Ok(t) => json!({ "thread": t }),
        Err(e) => json!({ "error": "fetch", "detail": e, "account": a.id, "signin": status(&a) == "revoked" }),
    }
}

fn panel(from: &str, m: Value) {
    let rid = m["rid"].clone();
    let kind = mail::text(&m["type"]);
    let answer: Result<Value, String> = match kind.as_str() {
        "ready" => {
            post_accounts();
            OPEN.with(|o| if !o.borrow().is_null() { post(o.borrow().clone()) });
            Ok(json!({}))
        }
        "opened" => {
            OPEN.with(|o| *o.borrow_mut() = Value::Null);
            Ok(json!({}))
        }
        "view" => Ok(VIEW.with(|v| {
            if m["save"].is_null() {
                let kept = v.borrow().clone();
                if kept.is_null() { state("list") } else { kept }
            } else {
                *v.borrow_mut() = m["save"].clone();
                let mut list = m["save"].clone();
                list["thread"] = Value::Null;
                save("list", &list);
                json!({})
            }
        })),
        "guide" => {
            if !m["save"].is_null() {
                save("guide", &m["save"]);
            }
            Ok(state::<Value>("guide"))
        }
        "ui" => {
            let mut ui: BTreeMap<String, Value> = state("ui");
            if let Some(k) = m["key"].as_str() {
                if m["value"].is_null() {
                    ui.remove(k);
                } else {
                    ui.insert(k.to_string(), m["value"].clone());
                }
                save("ui", &ui);
            }
            Ok(json!(ui))
        }
        "labels" => Ok(labels()),
        "contacts" => Ok(contacts()),
        "list" => Ok(list(&m)),
        "thread" => open_thread(&m),
        "archive" => google::call(&mail::text(&m["account"]), "POST", &format!("/threads/{}/modify", mail::text(&m["thread"])), Some(json!({ "removeLabelIds": ["INBOX"] }))).map(|_| {
            counts();
            json!({})
        }),
        "photos" => Ok(photos(&m)),
        "read" => mark_read(&m).map(|_| json!({})),
        "do" => thread_do(&m).map(|_| {
            counts();
            json!({})
        }),
        "attachment" => google::get(&mail::text(&m["account"]), &format!("/messages/{}/attachments/{}", mail::text(&m["message"]), mail::text(&m["id"]))).map(|b| json!({ "data": b["data"] })),
        "invite" => calendar::look(&mail::text(&m["account"]), &mail::text(&m["message"]), &m["part"]),
        "respond" => calendar::respond(&mail::text(&m["account"]), &mail::text(&m["event"]), &mail::text(&m["answer"])),
        "file" => open_attachment(&m).map(|_| json!({})),
        "unread" => google::call(&mail::text(&m["account"]), "POST", &format!("/messages/{}/modify", mail::text(&m["message"])), Some(json!({ "addLabelIds": ["UNREAD"] }))).map(|_| {
            counts();
            json!({})
        }),
        "send" => send_reply(&m).map(|_| json!({})),
        "signature" => get(&mail::text(&m["account"]), "/settings/sendAs").map(|d| {
            let all = d["sendAs"].as_array().cloned().unwrap_or_default();
            let main = all.iter().find(|x| x["isPrimary"].as_bool() == Some(true)).or(all.first()).cloned().unwrap_or_default();
            json!({ "html": main["signature"] })
        }),
        "agents" => Ok(json!({ "agents": agents(), "links": links() })),
        "agent" => agent_action(&m).map(|done| json!({ "done": done, "linked": linked_to(&mail::text(&m["account"]), &mail::text(&m["thread"])) })),
        "signin" => {
            let id = mail::text(&m["account"]);
            let result = if id.is_empty() { host::open_account(None, "{}").map(|_| ()) } else { account(&id).and_then(|a| google::sign_in(&a)) };
            post_accounts();
            result.map(|_| json!({}))
        }
        "checks" => Ok(json!({ "checks": host::accounts().iter().map(|a| {
            let (ok, v) = match google::check(a) { Ok(v) => (true, v), Err(v) => (false, v) };
            json!({ "id": a.id, "email": email(a), "signed": signed_in(&a.id), "ok": ok, "result": serde_json::from_str::<Value>(&v).unwrap_or(Value::String(v)) })
        }).collect::<Vec<_>>() })),
        "settings" => host::open_account((!mail::text(&m["account"]).is_empty()).then(|| mail::text(&m["account"])).as_deref(), "{}").map(|_| json!({})),
        _ => Err(format!("Unknown request {kind}.")),
    };
    if !rid.is_null() {
        let answer = match answer {
            Ok(data) => json!({ "type": "answer", "rid": rid, "data": data }),
            Err(e) => json!({ "type": "answer", "rid": rid, "error": e }),
        };
        host::panel_post(from, &answer.to_string());
    }
}

fn find_thread(id: &str) -> Result<(Account, Vec<mail::Mail>), String> {
    let mut last = "No Google account is signed in: open the Gmail page and sign in.".to_string();
    for a in live() {
        match thread(&a.id, id, "") {
            Ok((mails, _)) => return Ok((a, mails)),
            Err(e) => last = e,
        }
    }
    Err(last)
}

fn tool(name: &str, input: &Value, agent: Option<Agent>) -> Result<String, String> {
    match name {
        "linked" => {
            let agent = agent.ok_or("No agent called this tool.")?;
            let list = links().remove(&agent.id).unwrap_or_default();
            if list.is_empty() {
                return Ok("The user has not linked any Gmail thread to you.".into());
            }
            let lines: Vec<String> = list
                .iter()
                .map(|l| {
                    format!(
                        "- {} · {} · thread {} · account {}",
                        l.subject,
                        l.title(),
                        l.thread,
                        l.email()
                    )
                })
                .collect();
            Ok(format!(
                "Gmail threads linked to you, read one with gmail_read:\n{}",
                lines.join("\n")
            ))
        }
        "search" => {
            let query = mail::text(&input["query"]);
            let accounts = live();
            if accounts.is_empty() {
                return Err("No Google account is signed in: ask the user to open the Gmail page and sign in.".into());
            }
            let mut out = Vec::new();
            for a in accounts {
                let page = get(&a.id, &format!("/threads?maxResults=20&q={}", enc(&query)))?;
                let paths: Vec<String> = page["threads"]
                    .as_array()
                    .into_iter()
                    .flatten()
                    .map(|t| format!("/threads/{}?format=metadata&metadataHeaders=From&metadataHeaders=To&metadataHeaders=Subject", mail::text(&t["id"])))
                    .collect();
                let address = me(&a);
                out.push(format!(
                    "## {address}: {} thread{}",
                    paths.len(),
                    if paths.len() == 1 { "" } else { "s" }
                ));
                for t in get_many(&a.id, &paths)?
                    .into_iter()
                    .filter(|t| !t.is_null())
                {
                    let s = mail::summary(&t, &address);
                    out.push(format!(
                        "- thread {} · {} · {} · {} ({} mail{}){} — {}",
                        s.id,
                        day(s.date),
                        s.from,
                        s.subject,
                        s.count,
                        if s.count > 1 { "s" } else { "" },
                        if s.unread { " · unread" } else { "" },
                        mail::cut(&s.snippet, 120)
                    ));
                }
            }
            Ok(out.join("\n"))
        }
        "read" => {
            let id = mail::text(&input["thread"]);
            let (a, mails) = find_thread(&id)?;
            Ok(mail::read(&mails, &id, &me(&a)))
        }
        "attachment" => {
            let (message, id) = (mail::text(&input["message"]), mail::text(&input["id"]));
            let mut last = "No Google account is signed in.".to_string();
            for a in live() {
                match get(&a.id, &format!("/messages/{message}/attachments/{id}")) {
                    Ok(body) => {
                        let bytes = mail::decode(&mail::text(&body["data"]));
                        let head = &bytes[..bytes.len().min(4096)];
                        if head.contains(&0) || std::str::from_utf8(&bytes).is_err() {
                            let name = Some(mail::text(&input["name"])).filter(|n| !n.is_empty()).unwrap_or_else(|| id.chars().take(24).collect());
                            let path = host::save_file(&format!("attachments/{}/{}", plain(&message), plain(&name)), &bytes)?;
                            let shown = host::tool_file(&path).is_ok();
                            return Ok(if shown {
                                format!("{name}, attached below. Also saved to {path}")
                            } else {
                                format!("{name} is a binary file, saved to {path}: read it from there.")
                            });
                        }
                        return Ok(mail::cut(&String::from_utf8_lossy(&bytes), 30_000));
                    }
                    Err(e) => last = e,
                }
            }
            Err(last)
        }
        _ => Err(format!("This extension has no tool {name}.")),
    }
}

impl Extension for Gmail {
    fn on_event(name: String, agent: Option<Agent>, data: String) {
        let data: Value = serde_json::from_str(&data).unwrap_or_default();
        event(&name, agent, data)
    }

    fn call_tool(name: String, input: String, agent: Option<Agent>) -> Result<String, String> {
        tool(
            &name,
            &serde_json::from_str(&input).unwrap_or_default(),
            agent,
        )
    }

    fn check_account(account: Account) -> Result<String, String> {
        google::check(&account)
    }
}

fn event(name: &str, agent: Option<Agent>, data: Value) {
    match name {
        "started" => {
            apply();
            host::set_timer(10);
        }
        "timer" => {
            host::set_timer(POLL);
            poll();
        }
        "options.changed" => apply(),
        "accounts.changed" => {
            sync_accounts(None);
            counts();
        }
        "account.form" => {
            sync_accounts(data["account"].as_str());
            counts();
        }
        "account.authorized" => {
            let id = mail::text(&data["account"]);
            let result = match data["error"].as_str() {
                Some(e) => {
                    host::state_set(&format!("pending:{id}"), None);
                    Err(format!("The Google sign-in did not finish: {e}"))
                }
                None => account(&id).and_then(|a| {
                    google::exchange(&a)?;
                    let profile = get(&id, "/profile")?;
                    let actual = mail::text(&profile["emailAddress"]).to_lowercase();
                    host::state_set(&format!("email:{id}"), Some(&actual));
                    host::state_set(
                        &format!("history:{id}"),
                        Some(&mail::text(&profile["historyId"])),
                    );
                    if actual != email(&a) {
                        host::notify(
                            "Gmail",
                            &format!(
                                "Signed in as {actual}, not {}: the page shows {actual}.",
                                email(&a)
                            ),
                        );
                    }
                    Ok(())
                }),
            };
            if let Err(e) = result {
                host::notify("Gmail", &e);
            }
            post_accounts();
            counts();
            post(json!({ "type": "changed" }));
        }
        "panel.message" => panel(data["panel"].as_str().unwrap_or(PANEL), data["message"].clone()),
        "ticket.preview" => host::panel_post(&mail::text(&data["panel"]), &preview(&mail::text(&data["url"])).to_string()),
        "ticket.clicked" => {
            if let Some((a, thread)) = ticket_account(&mail::text(&data["url"])) {
                let open = json!({ "type": "open", "account": a.id, "thread": thread });
                OPEN.with(|o| *o.borrow_mut() = open.clone());
                post(open);
            }
        }
        "new-agent.started" => {
            let key = format!("draft:{}", mail::text(&data["draft"]));
            let l: Option<Link> = host::state_get(&key).and_then(|s| serde_json::from_str(&s).ok());
            if let (Some(l), Some(agent)) = (l, agent) {
                link(&agent.id, l);
            }
            host::state_set(&key, None);
        }
        "new-agent.closed" => {
            host::state_set(&format!("draft:{}", mail::text(&data["draft"])), None)
        }
        "agent.archived" => {
            let mut all = links();
            if all.remove(&mail::text(&data["id"])).is_some() {
                save("links", &all);
            }
        }
        _ => {}
    }
}

squadron_extension!(Gmail);

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn contacts_rank_by_mails_sent() {
        let a = |n: &str, e: &str| mail::Addr { name: n.into(), email: e.into() };
        let sent = [a("", "bob@x.fr"), a("Bob", "Bob@x.fr"), a("Me", "me@x.fr"), a("Ann", "ann@x.fr")];
        let dir = [a("Zoé", "zoe@x.fr"), a("Ann B", "ann@x.fr"), a("", "nobody")];
        let got: Vec<(String, String)> = rank_contacts(&sent, &dir, "me@x.fr").into_iter().map(|c| (c.name, c.email)).collect();
        assert_eq!(got, [("Bob".into(), "bob@x.fr".into()), ("Ann".into(), "ann@x.fr".into()), ("Zoé".into(), "zoe@x.fr".into())]);
    }

    #[test]
    fn labels_sort_like_gmail() {
        let mut l = vec!["Zeta", "_Test", "équipe", "Alpha 2", "Alpha/Sub", "alpha", "2026", "Beta"];
        l.sort_by_key(|n| label_order(n));
        assert_eq!(l, ["_Test", "2026", "alpha", "Alpha/Sub", "Alpha 2", "Beta", "équipe", "Zeta"]);
    }

    #[test]
    fn plain_names() {
        assert_eq!(plain("../Facture: mars?.pdf"), "_Facture_ mars_.pdf");
        assert_eq!(plain(".."), "attachment");
    }

    #[test]
    fn day_formats_utc_dates() {
        assert_eq!(day(0), "1970-01-01");
        assert_eq!(day(1_764_580_320_000), "2025-12-01");
        assert_eq!(day(951_782_400_000), "2000-02-29");
    }

    #[test]
    fn link_titles_count_mails() {
        let l = Link {
            account: "a".into(),
            thread: "t".into(),
            subject: "Quote".into(),
            from: "Marie".into(),
            count: 3,
        };
        assert_eq!(l.title(), "Marie · 3 mails");
        let one = Link { count: 1, ..l };
        assert_eq!(one.title(), "Marie · 1 mail");
    }
}
