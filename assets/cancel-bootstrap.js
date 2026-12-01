// Run before analytics: never leave the private capability in page_location.
(function(){'use strict';const token=location.hash.slice(1);if(token){history.replaceState(null,'',location.pathname);if(/^[A-Za-z0-9_-]{1,1400}\.[a-f0-9]{64}$/.test(token))window.ClinicCancellationToken=token;}})();
