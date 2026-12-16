// ============================================================
//  GOOGLE ANALYTICS — the only line you need to change:
//  paste your Measurement ID (looks like G-ABC123XYZ) below.
// ============================================================
var GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
// ============================================================

(function () {
  // Don't load until a real ID has been added
  if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID.indexOf('XXXX') !== -1) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);

  // Track the actions that matter most for this site.
  // In GA4, mark these as Key Events: Admin → Events → toggle "Mark as key event".
  //   phone_call_click   — someone tapped the phone number (any tel: link)
  //   consultation_click — someone tapped a "Schedule / Request a Consultation" button
  //   email_click        — someone tapped the email address
  // Outbound clicks (e.g. to the floor-plan collection) are tracked automatically
  // by GA4's Enhanced Measurement.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var where = { link_text: (a.textContent || '').trim().slice(0, 80), page_path: location.pathname };
    if (a.dataset.track) gtag('event', a.dataset.track, where);
    if (href.indexOf('tel:') === 0) gtag('event', 'phone_call_click', where);
    if (href.indexOf('mailto:') === 0) gtag('event', 'email_click', where);
  });
})();
