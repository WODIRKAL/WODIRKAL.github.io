/* عدّاد زيارات صامت.
   بيبعت طلب واحد بس لكل صفحة، من غير كوكيز ولا تخزين محلي ولا أي بيانات عن الزائر.
   لو الطلب فشل، مفيش أي حاجة بتظهر للمستخدم. */
(function () {
  try {
    var p = location.pathname;
    var key = '';
    if (p === '/' || p === '/index.html') {
      key = 'wodirkal-site-b4ea789fa8901564';
    } else if (p === '/noor/' || p === '/noor/index.html') {
      key = 'wodirkal-noor-15ac35a5143a51ce';
    } else if (p === '/chase/' || p === '/chase/index.html') {
      key = 'wodirkal-chase-4757595cc9c1fc78';
    }
    if (!key) return;
    var img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = 'https://countapi.mileshilliard.com/api/v1/hit/' + key + '?_=' + Date.now();
  } catch (e) {}
})();
