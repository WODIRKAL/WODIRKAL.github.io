/* عدّاد زيارات صامت.
   بيبعت طلب واحد بس لكل صفحة، وطلب تاني لما حد يدوس على زرار تحميل نور.
   من غير كوكيز ولا تخزين محلي ولا أي بيانات عن الزائر، ولو الطلب فشل مفيش أي حاجة بتظهر. */
(function () {
  var API = 'https://countapi.mileshilliard.com/api/v1/hit/';

  var PAGES = {
    '/':                 'wodirkal-site-b4ea789fa8901564',
    '/index.html':       'wodirkal-site-b4ea789fa8901564',
    '/noor/':            'wodirkal-noor-15ac35a5143a51ce',
    '/noor/index.html':  'wodirkal-noor-15ac35a5143a51ce',
    '/chase/':           'wodirkal-chase-4757595cc9c1fc78',
    '/chase/index.html': 'wodirkal-chase-4757595cc9c1fc78'
  };

  var DOWNLOAD = 'wodirkal-noor-dl-1badb71929c6c307';

  function ping(url) {
    try {
      var img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = url;
    } catch (e) {}
  }

  // زيارة الصفحة
  try {
    var key = PAGES[location.pathname];
    if (key) ping(API + key + '?_=' + Date.now());
  } catch (e) {}

  // دوسة التحميل: بتتحسب مرة واحدة لكل دوسة، والطلب بيكمل حتى لو الصفحة اتقفلت
  try {
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = (a.getAttribute('href') || '').split('#')[0].split('?')[0];
      if (!/(^|\/)noor\.apk$/.test(href)) return;
      try {
        fetch(API + DOWNLOAD + '?_=' + Date.now(), {
          mode: 'no-cors', keepalive: true, cache: 'no-store'
        }).catch(function () {});
      } catch (err) {}
    }, true);
  } catch (e) {}
})();
