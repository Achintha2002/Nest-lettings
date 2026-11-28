// ==========================================================================
// NEST LETTINGS - INTERACTIVE SCRIPTS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerClose = document.querySelector('.drawer-close');
  const backToTopBtn = document.getElementById('backToTop');

  // Sticky Header Scroll Effect
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile Drawer Toggle
  const openDrawer = () => {
    mobileDrawer?.classList.add('active');
    drawerBackdrop?.classList.add('active');
    menuToggle?.classList.add('active');
    menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer?.classList.remove('active');
    drawerBackdrop?.classList.remove('active');
    menuToggle?.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuToggle?.addEventListener('click', () => {
    if (mobileDrawer?.classList.contains('active')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  // Close drawer when any mobile navigation link is clicked
  const drawerLinks = document.querySelectorAll('.drawer-link');
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Back to Top Button
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ==========================================================================
  // LIVE SUTTON IN ASHFIELD (UK) TIME & BRANCH STATUS CLOCK
  // ==========================================================================
  const liveTimeEl = document.getElementById('liveUkTime');
  const liveDateEl = document.getElementById('liveUkDate');
  const liveStatusBadge = document.getElementById('liveStatusBadge');

  if (liveTimeEl) {
    const updateUkTime = () => {
      const now = new Date();

      // Formatter for UK Time (Europe/London)
      const timeFormatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/London',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });

      const dateFormatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/London',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });

      // Numerical values for branch hours logic
      const partsFormatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/London',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h23'
      });

      const parts = partsFormatter.formatToParts(now);
      let weekday = '';
      let hour = 0;
      let minute = 0;

      parts.forEach(p => {
        if (p.type === 'weekday') weekday = p.value;
        if (p.type === 'hour') hour = parseInt(p.value, 10);
        if (p.type === 'minute') minute = parseInt(p.value, 10);
      });

      liveTimeEl.textContent = timeFormatter.format(now);
      if (liveDateEl) {
        liveDateEl.textContent = dateFormatter.format(now);
      }

      // Business Hours Calculation:
      // Mon-Fri: 9:00 - 17:30
      // Sat: 10:00 - 14:00
      // Sun: Closed
      if (liveStatusBadge) {
        let isOpen = false;
        let statusMessage = '';

        const timeInMinutes = hour * 60 + minute;

        if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday)) {
          if (timeInMinutes >= 9 * 60 && timeInMinutes < 17 * 60 + 30) {
            isOpen = true;
            statusMessage = 'Open Now · Closes at 5:30 PM';
          } else if (timeInMinutes < 9 * 60) {
            statusMessage = 'Closed Now · Opens today at 9:00 AM';
          } else {
            statusMessage = weekday === 'Fri' ? 'Closed Now · Opens Saturday at 10:00 AM' : 'Closed Now · Opens tomorrow at 9:00 AM';
          }
        } else if (weekday === 'Sat') {
          if (timeInMinutes >= 10 * 60 && timeInMinutes < 14 * 60) {
            isOpen = true;
            statusMessage = 'Open Now · Closes at 2:00 PM';
          } else if (timeInMinutes < 10 * 60) {
            statusMessage = 'Closed Now · Opens today at 10:00 AM';
          } else {
            statusMessage = 'Closed Now · Opens Monday at 9:00 AM';
          }
        } else {
          // Sunday
          statusMessage = 'Closed Today · Opens Monday at 9:00 AM';
        }

        liveStatusBadge.className = isOpen ? 'status-badge' : 'status-badge closed';
        liveStatusBadge.innerHTML = `
          <span class="pulse-dot"></span>
          <span class="status-text">${statusMessage}</span>
        `;
      }
    };

    updateUkTime();
    setInterval(updateUkTime, 1000);
  }

  // ==========================================================================
  // DIRECT EMAIL CONTACT FORM HANDLER
  // ==========================================================================
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName')?.value.trim();
    const emailAddress = document.getElementById('emailAddress')?.value.trim();
    const phoneNumber = document.getElementById('phoneNumber')?.value.trim() || 'Not provided';
    const enquiryType = document.getElementById('enquiryType')?.value;
    const messageText = document.getElementById('messageText')?.value.trim();

    if (!fullName || !emailAddress || !messageText) {
      if (formFeedback) {
        formFeedback.style.display = 'block';
        formFeedback.className = 'form-feedback';
        formFeedback.style.background = '#fef2f2';
        formFeedback.style.color = '#991b1b';
        formFeedback.style.border = '1px solid #fecaca';
        formFeedback.innerHTML = '⚠️ Please complete all required fields.';
      }
      return;
    }

    const emailSubject = encodeURIComponent(`[NEST LETTINGS Enquiry] - ${enquiryType} from ${fullName}`);
    const emailBody = encodeURIComponent(
      `Dear NEST LETTINGS Team,\n\n` +
      `You have received a new enquiry via the website contact form:\n\n` +
      `--------------------------------------------------\n` +
      `Full Name: ${fullName}\n` +
      `Email: ${emailAddress}\n` +
      `Telephone/WhatsApp: ${phoneNumber}\n` +
      `Enquiry Topic: ${enquiryType}\n` +
      `--------------------------------------------------\n\n` +
      `Message:\n${messageText}\n\n` +
      `Kind regards,\n${fullName}`
    );

    // Open user's default email client pre-filled
    const mailtoUri = `mailto:info@nestlettings.com?subject=${emailSubject}&body=${emailBody}`;
    window.location.href = mailtoUri;

    // Display professional feedback message
    if (formFeedback) {
      formFeedback.style.display = 'block';
      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `
        <strong>Thank you, ${fullName}!</strong><br>
        Your email application has been launched to send this message to <strong>info@nestlettings.com</strong>.<br>
        Our Sutton in Ashfield letting team will review your message and reply promptly.
      `;
    }

    contactForm.reset();
  });
});
