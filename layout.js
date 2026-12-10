document.addEventListener('DOMContentLoaded', function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navItems = [
    { href: 'index.html', label: 'Database' },
    { href: 'checklist.html', label: '100% Tracker' },
    { href: 'collectibles.html', label: 'Collectibles' },
    { href: 'vehicles.html', label: 'Vehicles' },
    { href: 'weapons.html', label: 'Weapons' },
    { href: 'radio.html', label: 'Radio' },
    { href: 'money-guide.html', label: 'Payouts' },
    { href: 'cheats.html', label: 'Cheats' },
    { href: 'settings.html', label: 'Presets' }
  ];

  // 1. Update Header Subtitle
  const headerP = document.querySelector('header p');
  if (headerP) {
    headerP.textContent = 'Grand Theft Auto VI Reference Database & Progress Tracker';
  }

  // 2. Render Navigation Bar & highlight active page
  const nav = document.querySelector('nav');
  if (nav) {
    nav.innerHTML = navItems.map(function (item) {
      const isActive = currentPage === item.href;
      const activeStyle = isActive
        ? ' style="background: rgba(255, 42, 133, 0.18); color: #00f0ff; border-bottom: 2px solid #00f0ff;"'
        : '';
      return '<a href="' + item.href + '"' + activeStyle + '>' + item.label + '</a>';
    }).join('');
  }

  // 3. Standardize Footer with live visitor counter
  const footer = document.querySelector('footer');
  if (footer) {
    footer.innerHTML =
      '<p>Leonida Hub &mdash; Unofficial community game reference. Not affiliated with Rockstar Games. ' +
      '<a href="about.html" style="color:#00f0ff;">About</a> | ' +
      '<a href="privacy-policy.html" style="color:#00f0ff;">Privacy</a> | ' +
      '<span style="font-family:monospace; color:#00f0ff;">VIEWS: <strong id="liveVisitorCount">...</strong></span></p>';
  }

  // 4. Fetch & increment real visitor count (counts once per browser session)
  const namespace = 'leonida-hub-vicegaminghub';
  const counterKey = 'total-site-visits';
  const alreadyCounted = sessionStorage.getItem('lh_counted');
  const endpoint = alreadyCounted
    ? 'https://api.counterapi.dev/v1/' + namespace + '/' + counterKey + '/'
    : 'https://api.counterapi.dev/v1/' + namespace + '/' + counterKey + '/up';

  fetch(endpoint)
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (data && typeof data.count === 'number') {
        if (!alreadyCounted) {
          sessionStorage.setItem('lh_counted', 'true');
        }
        const formatted = data.count.toLocaleString();

        const footerCounter = document.getElementById('liveVisitorCount');
        if (footerCounter) {
          footerCounter.textContent = formatted;
        }

        const dbMeta = document.querySelector('.db-meta');
        if (dbMeta) {
          dbMeta.innerHTML =
            'BUILD <span>v1.4</span> &bull; TOTAL VISITS: <span>' + formatted + '</span> &bull; LOCAL SAVE';
        }
      }
    })
    .catch(function () {
      const footerCounter = document.getElementById('liveVisitorCount');
      if (footerCounter) footerCounter.textContent = 'ONLINE';
    });

  // 5. Inject Cloudflare Web Analytics Beacon across all pages
  if (!document.querySelector('script[src*="cloudflareinsights.com/beacon.min.js"]')) {
    const cfBeacon = document.createElement('script');
    cfBeacon.type = 'module';
    cfBeacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    cfBeacon.setAttribute('data-cf-beacon', '{"token": "227f1c736225453386c1b49aaa001328"}');
    document.body.appendChild(cfBeacon);
  }
});
