use crate::google::{enc, get, send};
use crate::mail::{bytes_to_text, cut, decode, text};
use serde_json::{Value, json};

const API: &str = "https://www.googleapis.com/calendar/v3/calendars/primary/events";
const NO_SCOPE: &str = "Google Calendar is not allowed for this account: sign in again.";
const NO_API: &str = "The Google Calendar API is off in your Google Cloud project.";

#[derive(Debug, PartialEq)]
struct Invite {
    uid: String,
    title: String,
    moved: Option<(String, String)>,
}

fn digits(time: &str) -> String {
    time.chars()
        .take(19)
        .filter(char::is_ascii_digit)
        .collect()
}

fn parse(ics: &str) -> Option<Invite> {
    let ics = ics
        .replace("\r\n", "\n")
        .replace("\n ", "")
        .replace("\n\t", "");
    if !ics
        .lines()
        .any(|l| l.trim().eq_ignore_ascii_case("METHOD:REQUEST"))
    {
        return None;
    }
    let event = ics
        .split_once("BEGIN:VEVENT")?
        .1
        .split("END:VEVENT")
        .next()?;
    let field = |name: &str| {
        event.lines().find_map(|l| {
            let (key, value) = l.split_once(':')?;
            let (key, params) = key.split_once(';').unwrap_or((key, ""));
            key.eq_ignore_ascii_case(name)
                .then(|| (params.to_string(), value.trim().to_string()))
        })
    };
    Some(Invite {
        uid: field("UID")?.1,
        title: field("SUMMARY")
            .map(|(_, v)| {
                v.replace("\\,", ",")
                    .replace("\\;", ";")
                    .replace("\\n", " ")
                    .replace("\\\\", "\\")
            })
            .unwrap_or_default(),
        moved: field("RECURRENCE-ID").map(|(params, value)| {
            let zone = if value.ends_with('Z') {
                "UTC"
            } else {
                params
                    .split(';')
                    .find_map(|p| p.strip_prefix("TZID="))
                    .map(|z| z.trim_matches('"'))
                    .filter(|z| z.contains('/'))
                    .unwrap_or_default()
            };
            (zone.to_string(), digits(&value))
        }),
    })
}

fn pick<'a>(events: &'a Value, invite: &Invite) -> Option<&'a Value> {
    events["items"]
        .as_array()?
        .iter()
        .filter(|e| e["status"] != "cancelled")
        .find(|e| match &invite.moved {
            None => e["recurringEventId"].is_null(),
            Some((_, at)) => {
                let start = &e["originalStartTime"];
                [&start["dateTime"], &start["date"]]
                    .iter()
                    .any(|t| t.as_str().is_some_and(|t| digits(t) == *at))
            }
        })
}

fn guest(event: &Value) -> Option<&Value> {
    event["attendees"]
        .as_array()?
        .iter()
        .find(|g| g["self"] == true)
}

fn card(event: &Value) -> Option<Value> {
    let me = guest(event)?;
    if event["organizer"]["self"] == true {
        return None;
    }
    let guests = event["attendees"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|g| g["resource"] != true)
        .count();
    let organizer = &event["organizer"];
    let name = text(&organizer["displayName"]);
    Some(json!({
        "id": event["id"],
        "title": event["summary"],
        "start": event["start"],
        "end": event["end"],
        "place": cut(&text(&event["location"]), 80),
        "meeting": event["conferenceData"]["conferenceSolution"]["name"],
        "guests": guests,
        "recurring": event["recurrence"].is_array(),
        "organizer": if name.is_empty() { text(&organizer["email"]) } else { name },
        "answer": me["responseStatus"],
    }))
}

fn refusal(status: u16, body: &str) -> String {
    let message = serde_json::from_str::<Value>(body)
        .map(|v| text(&v["error"]["message"]))
        .unwrap_or_default();
    match status {
        403 if message.contains("insufficient") => NO_SCOPE.into(),
        403 if message.contains("has not been used") || message.contains("disabled") => {
            NO_API.into()
        }
        _ if message.is_empty() => format!("Google Calendar answered {status}."),
        _ => format!("Google Calendar answered {status}: {message}"),
    }
}

fn call(account: &str, method: &str, url: &str, body: Option<Value>) -> Result<Value, String> {
    let answer = send(account, method, url, body)?;
    if !(200..300).contains(&answer.status) {
        return Err(refusal(answer.status, &answer.body));
    }
    serde_json::from_str(&answer.body).map_err(|e| e.to_string())
}

pub fn look(account: &str, message: &str, part: &Value) -> Result<Value, String> {
    let data = match part["attachmentId"].as_str() {
        Some(id) => get(account, &format!("/messages/{message}/attachments/{id}"))?,
        None => part.clone(),
    };
    let Some(invite) = parse(&bytes_to_text(&decode(&text(&data["data"])), "")) else {
        return Ok(json!({}));
    };
    let zone = match &invite.moved {
        Some((zone, _)) if !zone.is_empty() => format!("&timeZone={}", enc(zone)),
        _ => String::new(),
    };
    let url = format!("{API}?iCalUID={}&maxResults=2500{zone}", enc(&invite.uid));
    match call(account, "GET", &url, None) {
        Ok(events) => Ok(json!({ "event": pick(&events, &invite).and_then(card) })),
        Err(e) if e == NO_SCOPE => Ok(json!({ "blocked": "scope", "title": invite.title })),
        Err(e) if e == NO_API => Ok(json!({ "blocked": "api", "title": invite.title })),
        Err(e) => Err(e),
    }
}

pub fn respond(account: &str, id: &str, answer: &str) -> Result<Value, String> {
    if !["accepted", "tentative", "declined"].contains(&answer) {
        return Err(format!("Unknown answer {answer}."));
    }
    let url = format!("{API}/{}", enc(id));
    let event = call(account, "GET", &url, None)?;
    let mut me = guest(&event)
        .cloned()
        .ok_or("You are no longer a guest of this event.")?;
    me["responseStatus"] = json!(answer);
    call(
        account,
        "PATCH",
        &format!("{url}?sendUpdates=all"),
        Some(json!({ "attendeesOmitted": true, "attendees": [me] })),
    )?;
    Ok(json!({ "answer": answer }))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn ics(method: &str, extra: &str) -> String {
        format!(
            "BEGIN:VCALENDAR\r\nMETHOD:{method}\r\nBEGIN:VTIMEZONE\r\nTZID:Europe/Paris\r\nEND:VTIMEZONE\r\nBEGIN:VEVENT\r\nDTSTART;TZID=Europe/Paris:20261210T090000\r\nUID:abc_R2026\r\n 0423@google.com\r\n{extra}SUMMARY:Lunch\\, then review\r\nEND:VEVENT\r\nEND:VCALENDAR"
        )
    }

    #[test]
    fn reads_folded_invitations_and_skips_other_methods() {
        let invite = parse(&ics("REQUEST", "")).unwrap();
        assert_eq!(invite.uid, "abc_R20260423@google.com");
        assert_eq!(invite.title, "Lunch, then review");
        assert_eq!(invite.moved, None);
        assert_eq!(parse(&ics("CANCEL", "")), None);
        assert_eq!(parse(&ics("REPLY", "")), None);
    }

    #[test]
    fn picks_the_series_or_the_moved_occurrence() {
        let events = json!({ "items": [
            { "id": "gone", "status": "cancelled" },
            { "id": "one", "recurringEventId": "all", "originalStartTime": { "dateTime": "2026-12-03T09:40:00+01:00" } },
            { "id": "two", "recurringEventId": "all", "originalStartTime": { "dateTime": "2026-12-10T09:40:00+01:00" } },
            { "id": "day", "recurringEventId": "all", "originalStartTime": { "date": "2026-12-17" } },
            { "id": "all", "recurrence": ["RRULE:FREQ=WEEKLY"] },
        ] });
        let id = |extra: &str| {
            let invite = parse(&ics("REQUEST", extra)).unwrap();
            pick(&events, &invite).map(|e| text(&e["id"]))
        };
        assert_eq!(id("").as_deref(), Some("all"));
        assert_eq!(
            id("RECURRENCE-ID;TZID=Europe/Paris:20261210T094000\r\n").as_deref(),
            Some("two")
        );
        assert_eq!(
            id("RECURRENCE-ID;VALUE=DATE:20261217\r\n").as_deref(),
            Some("day")
        );
        assert_eq!(id("RECURRENCE-ID:20261224T084000Z\r\n"), None);
    }

    #[test]
    fn only_a_guest_gets_a_card() {
        let event = |organizer: bool| {
            json!({
                "id": "e", "summary": "Review",
                "organizer": { "email": "ann@x.fr", "self": organizer },
                "attendees": [
                    { "email": "ann@x.fr", "responseStatus": "accepted" },
                    { "email": "me@x.fr", "self": true, "responseStatus": "needsAction" },
                    { "email": "room@x.fr", "resource": true },
                ],
            })
        };
        let shown = card(&event(false)).unwrap();
        assert_eq!(shown["guests"], 2);
        assert_eq!(shown["organizer"], "ann@x.fr");
        assert_eq!(shown["answer"], "needsAction");
        assert!(card(&event(true)).is_none());
        assert!(card(&json!({ "id": "e" })).is_none());
    }

    #[test]
    fn tells_a_missing_scope_from_an_api_turned_off() {
        let body = |m: &str| json!({ "error": { "message": m } }).to_string();
        assert_eq!(
            refusal(403, &body("Request had insufficient authentication scopes.")),
            NO_SCOPE
        );
        assert_eq!(
            refusal(403, &body("Google Calendar API has not been used in project 1 before or it is disabled.")),
            NO_API
        );
        assert_eq!(refusal(500, ""), "Google Calendar answered 500.");
    }
}
