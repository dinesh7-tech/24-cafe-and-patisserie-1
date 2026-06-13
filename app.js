/* =============================================================
   24 Cafe & Patisserie - REFACTOR INTERACTIVE LOGIC
   ============================================================= */

const initApp = () => {
  // 1. PRELOADER
  const preloader = document.getElementById('preloader');
  
  // Browsers sometimes freeze autoplay videos, especially Cloudinary links or hidden videos.
  // This explicitly forces them to play.
  const forceVideoPlay = () => {
    document.querySelectorAll('video').forEach(vid => {
      vid.muted = true;
      vid.setAttribute('playsinline', '');
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Video play prevented, retrying...", error);
        });
      }
    });
  };

  const hidePreloader = () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      forceVideoPlay();
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 800);
    }, 500);
  };

  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    window.addEventListener('load', hidePreloader);
  }
  
  // Also force play immediately on init just in case
  forceVideoPlay();



  // 2. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-in');
        // Unobserve to keep active state
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // 3. HEADER SCROLL OBSERVER
  const header = document.getElementById('main-header');

  const checkHeaderScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', checkHeaderScroll);
  checkHeaderScroll(); // Check on init load


  // 4. MODALS CONTROLLER
  const bookingModal = document.getElementById('booking-modal');
  const orderModal = document.getElementById('order-modal');
  
  const openBookingBtns = document.querySelectorAll('.open-booking-modal-btn');
  const openOrderBtns = document.querySelectorAll('.open-order-modal-btn');
  const navReserveBtn = document.getElementById('nav-reserve-btn');
  
  const bookingClose = document.getElementById('booking-modal-close');
  const orderClose = document.getElementById('order-modal-close');

  const openModal = (modal) => {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modal) => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  // Intercept the desktop header 'Reserve' link to open our Booking Modal
  if (navReserveBtn) {
    navReserveBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(bookingModal);
    });
  }

  openBookingBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(bookingModal);
    });
  });

  openOrderBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(orderModal);
    });
  });

  bookingClose.addEventListener('click', () => closeModal(bookingModal));
  orderClose.addEventListener('click', () => closeModal(orderModal));

  // Close modals on overlay clicks
  [bookingModal, orderModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Close modals on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(bookingModal);
      closeModal(orderModal);
    }
  });


  // 5. INTERACTIVE MENU LIST ITEMS
  // Attach event listeners to all menu list item rows to open the order modal
  document.querySelectorAll('.menu-item-row').forEach(row => {
    row.addEventListener('click', () => {
      openModal(orderModal);
    });
  });


  // 6. PREMIUM SUCCESS DIALOG ALERTS
  const showPremiumAlert = (title, message, iconType) => {
    const alertOverlay = document.createElement('div');
    alertOverlay.style.position = 'fixed';
    alertOverlay.style.top = '0';
    alertOverlay.style.left = '0';
    alertOverlay.style.width = '100vw';
    alertOverlay.style.height = '100vh';
    alertOverlay.style.backgroundColor = 'rgba(13, 11, 9, 0.9)';
    alertOverlay.style.zIndex = '3000';
    alertOverlay.style.display = 'flex';
    alertOverlay.style.alignItems = 'flex-start';
    alertOverlay.style.justifyContent = 'center';
    alertOverlay.style.padding = '40px 20px';
    alertOverlay.style.overflowY = 'auto';
    
    let iconColor = 'var(--color-gold)';
    let iconClass = 'fa-circle-check';
    if (iconType === 'error') {
      iconColor = '#cf6666';
      iconClass = 'fa-circle-xmark';
    }
 
    alertOverlay.innerHTML = `
      <div class="modal-card" style="max-width: 440px; text-align: center; border-color: ${iconColor}; margin: auto 0;">
        <div class="modal-body" style="padding: 40px 30px;">
          <div style="font-size: 3.5rem; color: ${iconColor}; margin-bottom: 20px;">
            <i class="fa-solid ${iconClass}"></i>
          </div>
          <h3 style="font-size: 1.6rem; margin-bottom: 12px; font-family: var(--font-display);">${title}</h3>
          <p style="color: var(--color-cream-dim); font-size: 0.95rem; margin-bottom: 25px;">${message}</p>
          <button class="btn-gold" id="alert-ok-btn" style="width: 120px; justify-content: center; padding: 0.75rem 1.5rem;">OK</button>
        </div>
      </div>
    `;

    document.body.appendChild(alertOverlay);

    const okBtn = alertOverlay.querySelector('#alert-ok-btn');
    okBtn.focus();

    const closeAlert = () => {
      alertOverlay.style.opacity = '0';
      setTimeout(() => {
        alertOverlay.remove();
      }, 300);
    };

    okBtn.addEventListener('click', closeAlert);
    alertOverlay.addEventListener('click', (e) => {
      if (e.target === alertOverlay) closeAlert();
    });
    
    document.addEventListener('keydown', function escHandler(e) {
      if (e.key === 'Escape') {
        closeAlert();
        document.removeEventListener('keydown', escHandler);
      }
    });
  };


  // 7. FORM SUBMISSIONS
  // Booking Reservation Form
  const bookingForm = document.getElementById('booking-form');
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('book-name').value;
    const phone = document.getElementById('book-phone').value;
    const guests = document.getElementById('book-guests').value;
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;
    const notes = document.getElementById('book-notes').value || 'None';

    closeModal(bookingModal);
    
    // Construct WhatsApp pre-filled message
    const message = `Hello 24 Cafe & Patisserie!\n\nI would like to request a table reservation:\n\n` +
                    `• *Name:* ${name}\n` +
                    `• *Phone:* ${phone}\n` +
                    `• *Guests:* ${guests} guests\n` +
                    `• *Date:* ${date}\n` +
                    `• *Time:* ${time}\n` +
                    `• *Notes:* ${notes}`;
                    
    const whatsappUrl = `https://wa.me/919121292306?text=${encodeURIComponent(message)}`;
    
    setTimeout(() => {
      showPremiumAlert(
        'Sending to WhatsApp...', 
        `Thank you, ${name}. We are opening WhatsApp to submit your reservation for ${guests} guests on ${date} at ${time}.`,
        'success'
      );
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1200);
      bookingForm.reset();
    }, 400);
  });

  // Online Order Form submission is now handled via external Swiggy / Zomato links

  // 8. MENU TAB SWITCHER
  const tabBtns = document.querySelectorAll('.menu-tab-btn');
  const tabPanels = document.querySelectorAll('.menu-tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      // Add active to current button
      btn.classList.add('active');

      const targetId = btn.getAttribute('data-category');
      
      // Hide all panels
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
      });

      // Show target panel
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
        
        // Re-trigger scroll reveal animations inside the active panel
        const panelReveals = targetPanel.querySelectorAll('.reveal');
        panelReveals.forEach(el => {
          el.classList.add('reveal-in');
        });
      }
    });
  });

  // 9. CUSTOM TABLE SCHEDULER CONTROLLER (UX of React DeliveryScheduler)
  const schedMonthYear = document.getElementById('scheduler-month-year');
  const schedDaysContainer = document.getElementById('scheduler-days-container');
  const schedTimeContainer = document.getElementById('scheduler-time-container');
  const inputDate = document.getElementById('book-date');
  const inputTime = document.getElementById('book-time');
  const prevWeekBtn = document.getElementById('sched-prev-week');
  const nextWeekBtn = document.getElementById('sched-next-week');

  if (schedMonthYear && schedDaysContainer && schedTimeContainer && inputDate && inputTime) {
    const timeSlots = [
      '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
      '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
      '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
      '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM'
    ];

    let currentDate = new Date();
    let selectedDate = new Date();
    let selectedTime = timeSlots[0];

    // Format utility helper
    const formatDateString = (d) => {
      return d.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
    };

    // Set default input values
    inputDate.value = formatDateString(selectedDate);
    inputTime.value = selectedTime;

    // Helper: Get week days starting from Monday
    const getWeekDays = (startDate) => {
      const days = [];
      const startOfWeek = new Date(startDate);
      const day = startOfWeek.getDay();
      // Adjust start to Monday (getDay() returns 0 for Sunday, 1 for Monday, etc.)
      const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
      startOfWeek.setDate(diff);

      for (let i = 0; i < 6; i++) {
        const nextDay = new Date(startOfWeek);
        nextDay.setDate(startOfWeek.getDate() + i);
        days.push(nextDay);
      }
      return days;
    };

    const renderScheduler = () => {
      const weekDays = getWeekDays(currentDate);
      
      // Update Month and Year Header
      schedMonthYear.textContent = currentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });

      // Render Day Selection Columns
      schedDaysContainer.innerHTML = '';
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      weekDays.forEach((day) => {
        const col = document.createElement('div');
        col.className = 'sched-day-col';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'sched-day-name';
        nameSpan.textContent = day.toLocaleDateString('en-US', { weekday: 'short' });

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sched-day-btn';
        btn.textContent = day.getDate();

        const isSelected = selectedDate.toDateString() === day.toDateString();
        const isPast = day < today;

        if (isSelected) btn.classList.add('active');
        if (isPast) {
          btn.classList.add('disabled');
        } else {
          btn.addEventListener('click', () => {
            selectedDate = new Date(day);
            inputDate.value = formatDateString(selectedDate);
            renderScheduler();
          });
        }

        col.appendChild(nameSpan);
        col.appendChild(btn);
        schedDaysContainer.appendChild(col);
      });

      // Render Time Slots Grid
      schedTimeContainer.innerHTML = '';
      timeSlots.forEach((time) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sched-time-btn';
        btn.textContent = time;

        const isSelected = selectedTime === time;
        if (isSelected) btn.classList.add('active');

        btn.addEventListener('click', () => {
          selectedTime = time;
          inputTime.value = time;
          renderScheduler();
        });

        schedTimeContainer.appendChild(btn);
      });
    };

    // Navigation Events
    prevWeekBtn.addEventListener('click', () => {
      currentDate.setDate(currentDate.getDate() - 7);
      renderScheduler();
    });

    nextWeekBtn.addEventListener('click', () => {
      currentDate.setDate(currentDate.getDate() + 7);
      renderScheduler();
    });

    // Initial render call
    renderScheduler();

    // Hook into bookingForm reset to reset states to defaults
    if (bookingForm) {
      bookingForm.addEventListener('reset', () => {
        setTimeout(() => {
          currentDate = new Date();
          selectedDate = new Date();
          selectedTime = timeSlots[0];
          inputDate.value = formatDateString(selectedDate);
          inputTime.value = selectedTime;
          renderScheduler();
        }, 50);
      });
    }
  }

  // 10. MOBILE GALLERY — SCROLL IMAGE STACK
  const initMobileGalleryStack = () => {
    const section  = document.getElementById('gallery');
    const wrapper  = document.querySelector('.mobile-stack-wrapper');
    const grid     = document.querySelector('.gallery-grid');
    const cards    = document.querySelectorAll('.gallery-card[data-stack-index]');
    const dotsEl   = document.getElementById('stackDots');
    const dots     = dotsEl ? dotsEl.querySelectorAll('.stack-dot') : [];

    if (!section || !wrapper || !grid || cards.length === 0) return;

    const CARD_COUNT    = cards.length;
    const SCROLL_PER_CARD = window.innerHeight; // 1 full viewport per card

    let isActive = false;
    let rafId    = null;
    let sectionTop = 0; // cached offset from document top

    // ── Z-index setup: first card = highest (appears on top first) ──
    cards.forEach((card, i) => {
      card.style.zIndex = CARD_COUNT - i;
    });

    // ── Cache section offset ─────────────────────────────────────────
    const cacheSectionTop = () => {
      const r = section.getBoundingClientRect();
      sectionTop = r.top + window.scrollY;
    };

    // ── Set wrapper height so sticky lasts long enough ───────────────
    const setWrapperHeight = () => {
      // Each card needs 1 full viewport of scroll space
      wrapper.style.height = `${CARD_COUNT * SCROLL_PER_CARD}px`;
    };

    // ── Core animation ───────────────────────────────────────────────
    const VH = () => window.innerHeight;

    const updateStack = () => {
      if (!isActive) return;

      const wrapperStart = sectionTop + section.querySelector('.grid').offsetHeight;
      const scrolled     = window.scrollY - wrapperStart;

      // rawProgress: 0 = first card entering, 1 = second card, 2 = third, etc.
      const rawProgress  = scrolled / SCROLL_PER_CARD;
      const clampedProg  = Math.max(0, rawProgress);
      const activeIdx    = Math.min(Math.floor(clampedProg), CARD_COUNT - 1);
      // 0 → 1: progress of exit animation for the active card
      const exitProgress = clampedProg - Math.floor(clampedProg);

      cards.forEach((card, i) => {
        if (i < activeIdx) {
          // ── PAST cards: parked completely off-screen above ──
          // Full opacity, no scale change — just out of view
          card.style.transform = `translateY(-${VH()}px)`;
          card.style.opacity   = '1';

        } else if (i === activeIdx) {
          if (activeIdx < CARD_COUNT - 1) {
            // ── ACTIVE card: slides upward as user scrolls ──
            // Uses eased exit: slow start, accelerates at the end
            const eased  = exitProgress * exitProgress; // ease-in
            const slideY = -(eased * VH());
            card.style.transform = `translateY(${slideY}px)`;
            card.style.opacity   = '1';
          } else {
            // ── LAST card: stays put permanently ──
            card.style.transform = 'translateY(0px)';
            card.style.opacity   = '1';
          }

        } else {
          // ── UPCOMING cards: sit at rest underneath ──
          // Full opacity and no transform — they'll be revealed when the card above slides away
          card.style.transform = 'translateY(0px)';
          card.style.opacity   = '1';
        }
      });

      // ── Dots ──
      if (dotsEl) {
        const inGallery = scrolled > -window.innerHeight * 0.3 &&
                          scrolled <= CARD_COUNT * SCROLL_PER_CARD;
        dotsEl.classList.toggle('visible', inGallery && rawProgress >= 0);
        dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIdx));
      }
    };

    const onScroll = () => {
      if (!isActive) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateStack);
    };

    // ── Mobile detection ─────────────────────────────────────────────
    const activate = () => {
      isActive = true;
      cacheSectionTop();
      setWrapperHeight();
      window.addEventListener('scroll', onScroll, { passive: true });
      updateStack();
    };

    const deactivate = () => {
      isActive = false;
      window.removeEventListener('scroll', onScroll);
      if (dotsEl) dotsEl.classList.remove('visible');
      cards.forEach(card => {
        card.style.transform = '';
        card.style.opacity   = '';
        card.style.zIndex    = '';
      });
      wrapper.style.height = '';
    };

    const checkMobile = () => {
      if (window.innerWidth <= 640) {
        if (!isActive) activate();
        else { cacheSectionTop(); setWrapperHeight(); }
      } else {
        if (isActive) deactivate();
      }
    };

    window.addEventListener('resize', checkMobile);
    // Re-cache on any layout shift (images loading can shift offsets)
    window.addEventListener('load', () => {
      if (isActive) { cacheSectionTop(); setWrapperHeight(); updateStack(); }
    });

    checkMobile();
  };

  initMobileGalleryStack();

  // 11. DESKTOP GALLERY — INFINITE AUTO-SCROLL MARQUEE
  const initDesktopGalleryMarquee = () => {
    const grid = document.querySelector('.gallery-grid');
    if (!grid) return;

    // Original cards (only those with data-stack-index — not clones)
    const origCards = Array.from(grid.querySelectorAll('.gallery-card[data-stack-index]'));
    if (origCards.length === 0) return;

    let clonesAdded = false;

    const addClones = () => {
      if (clonesAdded) return;
      clonesAdded = true;
      // Clone each original card and append — makes the track double-width
      // Clones have no data-stack-index so mobile JS ignores them
      origCards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.removeAttribute('data-stack-index');
        clone.setAttribute('aria-hidden', 'true');
        clone.classList.add('gallery-clone');
        // Remove duplicate id from stack dots (if any child has id)
        clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
        grid.appendChild(clone);
      });
    };

    const removeClones = () => {
      if (!clonesAdded) return;
      clonesAdded = false;
      grid.querySelectorAll('.gallery-clone').forEach(c => c.remove());
    };

    const checkDesktop = () => {
      if (window.innerWidth > 640) {
        addClones();
      } else {
        removeClones();
      }
    };

    window.addEventListener('resize', checkDesktop);
    checkDesktop();
  };

  initDesktopGalleryMarquee();
};

// Start application logic safely
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

