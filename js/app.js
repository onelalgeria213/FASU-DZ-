document.addEventListener('DOMContentLoaded', () => {

  // Current Year in Footer
  document.getElementById('currentYear').innerText = new Date().getFullYear();

  // Scroll Header Effect
  const header = document.getElementById('mainHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Language Toggle
  const langToggleBtn = document.getElementById('langToggle');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      window.I18nManager.toggleLang();
    });
  }

  // Admin Button Click
  const adminBtn = document.getElementById('adminBtn');
  if (adminBtn) {
    adminBtn.addEventListener('click', () => {
      if (sessionStorage.getItem('fasu_admin')) {
        window.location.hash = '#admin';
      } else {
        const pin = prompt("Enter Admin PIN (Default: 1234):");
        if (pin === '1234') {
          sessionStorage.setItem('fasu_admin', 'true');
          window.location.hash = '#admin';
        } else {
          alert("Incorrect PIN.");
        }
      }
    });
  }

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.querySelector('.main-nav');
  if (mobileMenuBtn && nav) {
    mobileMenuBtn.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    });
  }

  // Sync Footer Logic
  const syncFooter = () => {
    const data = window.SiteData.data;
    if (!data || !data.settings) return; // Defensive check
    
    const lang = window.I18nManager.currentLang;
    const settings = data.settings;
    if (!settings.contact) return; // Defensive check
    
    const emailEl = document.getElementById('footer-email');
    const faxEl = document.getElementById('footer-fax');
    const locEl = document.getElementById('footer-location');
    const socialEl = document.getElementById('footer-social-links');

    if(emailEl) emailEl.innerHTML = `<i class="fa-solid fa-envelope" style="color: var(--c-primary); margin-inline-end: 8px;"></i> ${settings.contact.email}`;
    if(faxEl) faxEl.innerHTML = `<i class="fa-solid fa-fax" style="color: var(--c-primary); margin-inline-end: 8px;"></i> ${settings.contact.fax}`;
    if(locEl) locEl.innerHTML = `<i class="fa-solid fa-location-dot" style="color: var(--c-primary); margin-inline-end: 8px;"></i> ${lang === 'ar' ? settings.contact.location_ar : settings.contact.location_en}`;
    
    if (socialEl && settings.social) {
      let socialHtml = '';
      if (settings.social.facebook && settings.social.facebook.trim() !== '') {
        socialHtml += `<a href="${settings.social.facebook}" target="_blank" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>`;
      }
      if (settings.social.instagram && settings.social.instagram.trim() !== '') {
        socialHtml += `<a href="${settings.social.instagram}" target="_blank" title="Instagram"><i class="fa-brands fa-instagram"></i></a>`;
      }
      if (settings.social.twitter && settings.social.twitter.trim() !== '') {
        socialHtml += `<a href="${settings.social.twitter}" target="_blank" title="X (Twitter)"><i class="fa-brands fa-x-twitter"></i></a>`;
      }
      if (settings.social.youtube && settings.social.youtube.trim() !== '') {
        socialHtml += `<a href="${settings.social.youtube}" target="_blank" title="YouTube"><i class="fa-brands fa-youtube"></i></a>`;
      }
      if (settings.social.linkedin && settings.social.linkedin.trim() !== '') {
        socialHtml += `<a href="${settings.social.linkedin}" target="_blank" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>`;
      }
      if (settings.social.tiktok && settings.social.tiktok.trim() !== '') {
        socialHtml += `<a href="${settings.social.tiktok}" target="_blank" title="TikTok"><i class="fa-brands fa-tiktok"></i></a>`;
      }
      socialEl.innerHTML = socialHtml;
    }
  };

  window.syncFooter = syncFooter;
  window.addEventListener('dataUpdate', syncFooter);
  syncFooter();

});

  // Background Parallax Effect
  document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    gsap.to('.orb-1', { x: x * 100, y: y * 50, duration: 2, ease: 'power2.out' });
    gsap.to('.orb-2', { x: x * -100, y: y * -50, duration: 2, ease: 'power2.out' });
    gsap.to('.orb-3', { x: x * 50, y: y * -100, duration: 2, ease: 'power2.out' });
    gsap.to('#bg-glow', { x: x * 20, y: y * 20, duration: 3, ease: 'power1.out' });
  });

