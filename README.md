# Freshchat GTM Event Listener

**Free Google Tag Manager listener for Freshchat tracking. It fires freshchat_chat when a visitor opens the chat, sends the first message or gets a reply, so you can track chat leads in GA4, Google Ads and Meta.**

![Freshchat GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/freshchat-gtm-listener/

---

## What it does

The Freshchat widget comes with its own API (`window.fcWidget`). This listener binds to its events (`widget:opened`, `widget:closed`, `message:sent`, `message:received`, `user:created`) and pushes:

```js
{
  event: 'freshchat_chat',
  chat_action: 'chat_started',
  is_first_message: false,
  page_path: '/pricing/'
}
```

Built-in safety:

- chat_started and user_created count once per session, chat_opened once per page
- Works whether GTM loads before or after Freshchat
- One copy only when the tag fires twice
- Never sends name, email, phone or message text

## Install in 6 steps

1. Keep the Freshchat widget code on your site.
2. **GTM → Tags → New → Custom HTML.** Paste [`freshchat-gtm-listener.html`](freshchat-gtm-listener.html), trigger **All Pages**.
3. **Triggers → New → Custom Event**, event name `freshchat_chat`, condition `chat_action` equals `chat_started`.
4. **Variables → New → Data Layer Variable**: `chat_action`, `is_first_message`.
5. Fire your **GA4 event**, **Google Ads conversion** or **Meta Pixel** `Contact` on that trigger.
6. **Preview**, send a test message, check `chat_started` fires once, then **Publish**.

## Files

| File | What it is |
|---|---|
| `freshchat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `freshchat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/freshchat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/freshchat-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** adds message counts, reply time, SHA-256 hashed email, phone and name from the Freshchat visitor profile, UTM values, every ad click ID, first-party cookies, IP location and a unique `event_id`, ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another tool tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the Freshchat widget is not on this page. Check `window.fcWidget` in the console.
- **Two conversions per chat:** an old Freshchat tag or Freshworks' own GA integration is still sending events.
- **See what Freshchat sends:** `['widget:opened','message:sent','user:created'].forEach(n => fcWidget.on(n, d => console.log(n, d)));`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Freshchat and Freshworks is a trademark of its owner. This project is not made by Freshchat and Freshworks.
