# Gmail

A [Squadron](https://github.com/akki-team/squadron) extension that puts your Gmail next to your agents: read and answer your mails, see the unread count in the Overview, and hand a thread to an agent.

## Set up

Each company uses its own Google OAuth client, made once in its Google Cloud; everyone then adds their account with the client's ID and secret.

1. In [Google Auth Platform](https://console.cloud.google.com/auth/overview), Get started with Audience **Internal** (a personal Gmail address has no organization: **External**, then Audience › **Publish app**). In Data Access, add the scopes `https://www.googleapis.com/auth/gmail.modify`, `https://www.googleapis.com/auth/calendar.events`, `https://www.googleapis.com/auth/directory.readonly` and `https://www.googleapis.com/auth/userinfo.profile`.
2. Turn on the [Gmail API](https://console.cloud.google.com/apis/library/gmail.googleapis.com), the [People API](https://console.cloud.google.com/apis/library/people.googleapis.com) and the [Google Calendar API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com), then Clients › Create client › **Desktop app**, and keep its ID and secret. Reusing a client from another project? Its Google Cloud project may not have the Gmail API on yet.
3. Settings › Extensions › Gmail › **Add an account**: your address, the client ID and the client secret. **Test the connection** checks that Google knows the client.
4. Save: Google opens in your browser, then Allow.

`gmail.modify` reads, sends, and marks mails read or archived; `calendar.events` answers the invitations you receive; `directory.readonly` and `userinfo.profile` only show the profile photos of you and your colleagues. `gmail.readonly` cannot mark a mail read, so the count would never go down, and it is just as restricted.

## Use

- **Gmail** in the Extensions menu of the header opens the page: one account at a time with its own boxes and labels (the switcher shows the unread mails of the others), and the thread as a discussion. When the people of a thread change, a divider says who reads what, and a side talk gets a rail. Reply or Reply all to the mail you click; the field warns when someone did not get it.
- A calendar invitation shows its event above the mail: **Yes**, **Maybe** or **No** answers it in Google Calendar, and so do the same links in Google's mail. An account added before 0.12.0 signs in again once to allow it.
- **Agent ▾** on a thread: **Launch an agent** opens New agent with the thread as its link and context; **Link to an agent** puts a chip on its row, next to its Jira tickets; **Put in my message** brings the agent to the front with the whole thread in your message. **Linked to** on the thread shows the agents, ✕ unlinks.
- A click on a Gmail chip (a thread in a conversation, an agent's row, New agent) shows the thread in a dialog: older mails folded to one line, the latest open with its attachments. **Open in Gmail** opens it on the page.
- The unread mails of your Inbox wait for you in the Overview; Settings › Extensions › Gmail › **Where it shows** chooses where they appear, and **Notify on new mail** sends a system notification for each new mail.

Agents get four tools:

- `gmail_linked`: the threads you linked to the agent;
- `gmail_search`: threads matching a Gmail search (`from:`, `has:attachment`, `newer_than:7d`…);
- `gmail_read`: a thread, each mail with its sender, To, Cc, the mail it answers, its text and its attachments;
- `gmail_attachment`: an attachment: text as text, images and PDFs attached to the result, other files saved to a path.

Agents cannot send mail: replies only leave from the page.

## What it asks Squadron for

- HTTPS requests to `accounts.google.com`, `oauth2.googleapis.com` and `gmail.googleapis.com`, to `people.googleapis.com` and `lh3.googleusercontent.com` for the profile photos, and to `www.googleapis.com` for Google Calendar;
- `agents: read`, `activity` and `show`: the agents to offer in Agent ▾, forget the links of an archived agent, and bring the agent you pick to the front.

The Google tokens stay in the system keyring. Squadron adds them to the requests, and the extension never reads them.

## Build

```sh
rustup target add wasm32-wasip2
cargo build --release --target wasm32-wasip2
cargo test
```

Then add this folder in Settings › Extensions › Add an extension › A folder on this computer.
