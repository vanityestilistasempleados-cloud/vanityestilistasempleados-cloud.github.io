/* Vanity Citas: sin caché, para que el formulario esté siempre al día.
   Solo da un aviso si se abre sin conexión. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vanity Citas</title>' +
      '<body style="margin:0;padding:60px 24px;text-align:center;background:#f7f3ec;color:#2e2620;font-family:-apple-system,sans-serif">' +
      '<div style="font:400 28px Georgia,serif;letter-spacing:6px">VANITY</div>' +
      '<p style="margin-top:28px;font-size:16px;line-height:1.5">No hay conexión a internet.<br>Conéctate y vuelve a abrir Vanity Citas para pedir tu cita.</p></body></html>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
