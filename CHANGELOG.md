# Changelog

## 0.13.0 · 2026-12-22

- Answering an invitation shows that the answer is on its way, then a confirmation in the card in the colour of your answer
- An answer that could not be sent says why in the card, with a button to try again

## 0.12.0 · 2026-12-22

- Answer a calendar invitation from its mail: Yes, Maybe or No updates Google Calendar without opening the browser
- Accounts already added sign in again once to allow Google Calendar, with the Google Calendar API turned on in the Google Cloud project

## 0.11.4 · 2026-12-22

- Accented letters no longer show as garbled characters in mails whose declared encoding does not match their text

## 0.11.3 · 2026-12-17

- Web addresses written as plain text in a mail are now links you can click

## 0.11.2 · 2026-12-16

- Recipient suggestions now show up while you type, even when the contacts are still loading
- The full name of a suggested recipient shows instead of being cut after a few letters

## 0.11.1 · 2026-12-15

- A screenshot pasted with Ctrl+V now reaches the editor in Squadron on Linux (needs Squadron 0.94.0)

## 0.11.0 · 2026-12-15

- A screenshot pasted or an image dropped in the editor goes into the text where the cursor is, and is sent inside the mail instead of as an attachment

## 0.10.0 · 2026-12-14

- The reply editor stays hidden until you click Reply; a thread with a draft opens with it, and × closes it without losing the draft
- Attach files to a mail with the paperclip, by pasting a screenshot or by dropping files on the editor
- The editor grows with a long pasted text
- The Gmail page no longer flashes the setup guide before your inbox

## 0.9.0 · 2026-12-14

- A click on a Gmail chip shows the thread in a dialog, with its attachments; Open in Gmail opens it on the page

## 0.8.1 · 2026-12-14

- Inbox: a new mail you were notified of is already in the list when you open the panel

## 0.8.0 · 2026-12-09

- Link to and Put in: search your conversations by name or project, with suggestions for the thread and a folding block per project

## 0.7.0 · 2026-12-09

- Move to has a search field and shows labels as a tree you can unfold, with arrow keys and Enter to pick one
- Clicking a label in Move to moves the thread there instead of opening the label

## 0.6.0 · 2026-12-08

- Choose whether unread mail shows in the Overview in Squadron's Where it shows section, which replaces Count in the Overview: a previous off is not carried over
- Needs Squadron 0.84.0 or later

## 0.5.1 · 2026-12-07

- Open a mail at its top instead of the bottom of the thread

## 0.5.0 · 2026-12-07

- See the mail you are forwarding in a folded row under the editor, one click shows its sender, recipients, text and attachments

## 0.4.0 · 2026-12-07

- Forward any mail of a thread with the Forward button on that mail

## 0.3.0 · 2026-12-03

- Fold the signature under the editor by default; one click shows it

## 0.2.0 · 2026-12-03

- Resize the reply editor by dragging the line above it; the height is kept

## 0.1.10 · 2026-12-03

- Show the right account's mails when you switch account while a list is loading
- Load a new mail before its notification, so it is in the list when you open Gmail

## 0.1.9 · 2026-12-03

- Show sub-labels under their parent label, and fold them away with the arrow next to it

## 0.1.8 · 2026-12-03

- Mark the threads with an unsent reply or forward with a red Draft
- Suggest recipients as you type in To, Cc and Forward, with their photo: the people you write to most first, then your Google domain

## 0.1.7 · 2026-12-03

- Forward a mail with its attachments, and add a message above it
- Select several mails (checkbox, Ctrl+click, Shift+click) to mark them read, star, archive, move or delete them at once, from the bar or the right-click menu
- Sort labels like Gmail: _Test first, accents and case ignored, sub-labels under their parent
- Keep drafts, signatures, column widths and folded labels across restarts

## 0.1.6 · 2026-12-03

- Write a new mail from the New mail button
- Format replies and new mails: bold, italic, underline, lists, links
- Add a signature to your mails, taken from Gmail at first and editable for each account
- Fold the labels, the panel remembers it
- Drag the edge of the nav or of the list to resize it
- Loading lists, mails, labels and image thumbnails show placeholders instead of a spinner

## 0.1.5 · 2026-12-03

- The account switcher no longer disappears when the account has many labels

## 0.1.4 · 2026-12-03

- The reply box grows with its text
- The reply draft and the open mail are kept when you leave the Gmail panel and come back

## 0.1.3 · 2026-12-03

- Each account is its own mailbox: no more merged All accounts, the labels are those of the account, and the account switcher shows the unread mails of the others

## 0.1.2 · 2026-12-03

- `gmail_attachment` gives agents images and PDFs, attached to its result, and saves other files to a path they can read
- Project colors in the Launch an agent menu

## 0.1.1 · 2026-12-02

- Deleting a thread no longer fails with “Gmail answered 411.”

## 0.1.0 · 2026-12-02

- The Gmail page in the Extensions menu: labels, mails, search, threads drawn as a discussion, attachments, reply and reply all
- The unread count in the Overview and new-mail notifications, both optional
- Gmail threads handed to agents: launch, link, or put in my message
- The `gmail_linked`, `gmail_search`, `gmail_read` and `gmail_attachment` tools for agents
- Needs Squadron 0.71
