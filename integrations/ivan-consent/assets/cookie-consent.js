/* Automatic site measurement, requested by the site owner on 2026-12-16. */
(function () {
  'use strict';
  if (window.IvanMeasurement) return;
  var allowedHost = /^(www\.)?drcolumnavertebral\.com$/.test(window.location.hostname);
  window.IvanMeasurement = { enabled: allowedHost };
  if (!allowedHost) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'granted',
    ad_user_data: 'granted', ad_personalization: 'denied'
  });
  window.gtag('set', 'ads_data_redaction', true);
  window.gtag('set', 'url_passthrough', false);
  window['ga-disable-G-F9YPDKJ64X'] = false;

  // Remove obsolete choice records; never fabricate a visitor's acceptance.
  var domains = ['', window.location.hostname, '.drcolumnavertebral.com'];
  domains.forEach(function (domain) {
    document.cookie = 'ivan_cookie_consent_v1=; Max-Age=0; path=/; SameSite=Lax' +
      (domain ? '; domain=' + domain : '') + (window.location.protocol === 'https:' ? '; Secure' : '');
  });
  try { window.localStorage.removeItem('ivan-cookie-consent-v1'); } catch (_) {}

  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-MQMHWNXK';
  document.head.appendChild(script);
  // Preserve the existing GA4 trigger in the published GTM container.
  window.dataLayer.push({ event: 'ivan_analytics_consent_granted' });

  document.addEventListener('click', function (event) {
    // Cached pages may still contain the retired preferences link.
    if (event.target.closest('[data-cookie-preferences]')) {
      event.preventDefault();
      window.location.assign('/privacidad/#cookies');
      return;
    }
    var link = event.target.closest('a[href]');
    if (!link) return;
    var raw = link.getAttribute('href') || '';
    var action = null;
    if (/^tel:/i.test(raw)) action = 'phone_click';
    else {
      var url;
      try { url = new URL(raw, window.location.href); } catch (_) { return; }
      if (/^(www\.)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)$/.test(url.hostname)) action = 'whatsapp_click';
      else if (link.dataset.section === 'agenda' || /Agendar (cita|consulta)/i.test(link.textContent || '')) action = 'appointment_click';
    }
    // Never send link URLs, phone numbers, form values, messages or medical data.
    if (action) window.dataLayer.push({ event: action });
  }, true);
}());
