// ===== Skills Ticker (خاص بالسيكشن skillsTicker) =====
document.addEventListener('DOMContentLoaded', function () {
  var root = document.getElementById('skillsTicker');            // سيكشن الشريط
  if (!root) { return; }

  var viewport = root.querySelector('.skillsTicker__viewport');   // الإطار الظاهر
  var track    = root.querySelector('.skillsTicker__track');      // العناصر المتحركة
  if (!viewport || !track) { return; }

  // إعدادات
  var SPEED   = 80;                                               // بكسل/ثانية
  var isRTL   = (root.getAttribute('dir') || '').toLowerCase() === 'rtl';
  var paused  = false;

  // لو RTL نعكس ترتيب العناصر عشان الشكل يكون منطقي
  if (isRTL) { track.style.flexDirection = 'row-reverse'; }

  // نكرر العناصر لحد ما يبقى عندنا عرض كافي (ضعف عرض الحاوية) للّوب السلس
  function fillForLoop() {
    if (!viewport.clientWidth) { requestAnimationFrame(fillForLoop); return; }
    var originals = [];
    for (var i = 0; i < track.children.length; i++) {
      originals.push(track.children[i].cloneNode(true));
    }
    // reset
    while (track.firstChild) { track.removeChild(track.firstChild); }
    for (i = 0; i < originals.length; i++) { track.appendChild(originals[i].cloneNode(true)); }

    var target = viewport.clientWidth * 2;
    var guard = 0;
    while (track.scrollWidth < target && guard < 20) {
      for (i = 0; i < originals.length; i++) {
        track.appendChild(originals[i].cloneNode(true));
      }
      guard++;
    }
  }
  fillForLoop();

  // إيقاف عند الهوفر (اختياري)
  root.addEventListener('mouseenter', function(){ paused = true; });
  root.addEventListener('mouseleave', function(){ paused = false; });

  // إعادة ضبط عند تغيير الحجم
  var resizeTimer = null;
  window.addEventListener('resize', function(){
    if (resizeTimer) { clearTimeout(resizeTimer); }
    resizeTimer = setTimeout(function(){
      var prevHalf = track.scrollWidth / 2 || 1;
      fillForLoop();
      var newHalf = track.scrollWidth / 2 || prevHalf;
      x = x % newHalf; // احتفاظ تقريبي بالموضع
    }, 120);
  });

  // حركة مستمرة
  var x = 0;
  var last = 0;
  function loop(ts) {
    if (!last) { last = ts; }
    var dt = (ts - last) / 1000;  // ثواني
    last = ts;

    if (!paused) {
      var dir = isRTL ? 1 : -1;   // RTL يتحرك يمين
      x += dir * SPEED * dt;

      var half = track.scrollWidth / 2; // لأننا مكررين المحتوى
      if (half > 0 && Math.abs(x) >= half) {
        x += (x > 0 ? -1 : 1) * half;   // رجوع ناعم
      }
      track.style.transform = 'translateX(' + x + 'px)';
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
});
// ===== /Skills Ticker =====


