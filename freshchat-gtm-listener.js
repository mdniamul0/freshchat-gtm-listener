/* Freshchat listener by MD Niamul - mdniamul.com */
/* Free basic version for the Freshchat (Freshworks) chat widget. Uses the
   widget's own API (window.fcWidget.on) and pushes one dataLayer event,
   freshchat_chat, with chat_action: chat_opened (once per page),
   chat_started (first visitor message, once per session), visitor_message
   (with is_first_message), agent_message, user_created (Freshchat created
   the visitor profile, once per session) and chat_closed. Works whether
   GTM loads before or after Freshchat. Never sends the visitor's name,
   email, phone or message text. */
(function () {
  if (window.__mdnFreshchatListener) return; // tag fired twice: keep one copy
  window.__mdnFreshchatListener = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT = 'freshchat_chat';
  var mem = {}, bound = false;
  function push(action, extra) {
    var d = { event: EVENT, chat_action: action, is_first_message: false, page_path: location.pathname };
    for (var k in extra) if (extra.hasOwnProperty(k)) d[k] = extra[k];
    window.dataLayer.push(d);
  }
  function once(key) { // once per browser session
    try { if (sessionStorage.getItem('mdn_fc_' + key)) return false; sessionStorage.setItem('mdn_fc_' + key, '1'); } catch (e) {}
    if (mem[key]) return false;
    mem[key] = 1;
    return true;
  }
  function bind() {
    var w = window.fcWidget;
    if (bound || !w || typeof w.on !== 'function') return;
    bound = true;
    w.on('widget:opened', function () { if (once('open_' + location.pathname)) push('chat_opened', {}); });
    w.on('widget:closed', function () { push('chat_closed', {}); });
    w.on('message:sent', function () {
      var first = once('first_msg');
      if (first) push('chat_started', {});
      push('visitor_message', { is_first_message: first });
    });
    w.on('message:received', function () { push('agent_message', {}); });
    w.on('user:created', function (r) { if ((!r || !r.status || r.status === 200) && once('user')) push('user_created', {}); });
  }
  bind();
  var tries = 0, t = setInterval(function () { bind(); if (bound || ++tries > 60) clearInterval(t); }, 500);
})();
