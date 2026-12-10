document.addEventListener('DOMContentLoaded', function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navItems = [
    { href: 'index.html', label: 'Database' },
    { href: 'checklist.html', label: '100% Tracker' },
    { href: 'vehicles.html', label: 'Vehicles' },
    { href: 'weapons.html', label: 'Weapons' },
    { href: 'radio.html', label: 'Radio' },
    { href: 'money-guide.html', label: 'Payouts' },
    { href: 'cheats.html', label: 'Cheats' },
    { href: 'settings.html', label: 'Presets' }
  ];

  // 1. Update Header Subtitle to match Database style
  const headerP = document.querySelector('header p');
  if (headerP) {
    headerP.textContent = 'Grand Theft Auto VI Reference Database & Progress Tracker';
  }

  // 2. Replace Navigation Bar & highlight current active page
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

  // 3. Standardize Footer across all pages
  const footer = document.querySelector('footer');
  if (footer) {
    footer.innerHTML =
      '<p>Leonida Hub &mdash; Unofficial community game reference. Not affiliated with Rockstar Games. ' +
      '<a href="about.html" style="color:#00f0ff;">About</a> | ' +
      '<a href="privacy-policy.html" style="color:#00f0ff;">Privacy</a></p>';
  }
});
