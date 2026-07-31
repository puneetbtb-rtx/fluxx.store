/* assets/theme.js */

document.addEventListener('DOMContentLoaded', () => {
  initAgeVerifier();
  initBackToTop();
  initStickyHeader();
  initParallaxHero();
  initBeforeAfterSliders();
  initQuickView();
  initProductCardSwatches();
  initInfiniteScroll();
  initCountdownTimer();
});

/* 1. Age Verifier Modal Cookie check */
function initAgeVerifier() {
  const modal = document.getElementById('AgeVerifierModal');
  if (!modal) return;

  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  };

  if (!getCookie('paradox_age_verified')) {
    modal.showModal();
  }

  const yesBtn = document.getElementById('AgeVerifyYes');
  const noBtn = document.getElementById('AgeVerifyNo');

  if (yesBtn) {
    yesBtn.addEventListener('click', () => {
      document.cookie = "paradox_age_verified=true; max-age=31536000; path=/";
      modal.close();
    });
  }

  if (noBtn) {
    noBtn.addEventListener('click', () => {
      window.location.href = 'https://google.com';
    });
  }
}

/* 2. Back To Top scroll monitoring */
function initBackToTop() {
  const btn = document.getElementById('BackToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('opacity-0', 'pointer-events-none');
      btn.classList.add('opacity-100');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none');
      btn.classList.remove('opacity-100');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* 3. Sticky Navigation velocity hiding/revealing */
function initStickyHeader() {
  const header = document.querySelector('header');
  if (!header) return;

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 120) {
      header.classList.add('shadow-md');
      if (currentScrollY > lastScrollY) {
        // Scrolling down -> hide header
        header.style.transform = 'translateY(-100%)';
      } else {
        // Scrolling up -> show header
        header.style.transform = 'translateY(0)';
      }
    } else {
      header.classList.remove('shadow-md');
      header.style.transform = 'translateY(0)';
    }

    lastScrollY = currentScrollY;
  });
}

/* 4. Cinematic Parallax Scroll drift */
function initParallaxHero() {
  const bgImg = document.querySelector('.parallax-hero-img');
  if (!bgImg) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    // Translate background image slower (coefficient 0.25x)
    bgImg.style.transform = `translateY(${scrolled * 0.25}px)`;
  });
}

/* 5. Before / After Sliders interaction */
function initBeforeAfterSliders() {
  document.querySelectorAll('.before-after-container').forEach(container => {
    const overlay = container.querySelector('.before-after-overlay');
    const handle = container.querySelector('.before-after-handle');
    if (!overlay || !handle) return;

    const drag = (x) => {
      const rect = container.getBoundingClientRect();
      let shift = ((x - rect.left) / rect.width) * 100;
      if (shift < 0) shift = 0;
      if (shift > 100) shift = 100;

      overlay.style.width = `${shift}%`;
      handle.style.left = `${shift}%`;
    };

    const onMouseMove = (e) => drag(e.clientX);
    const onTouchMove = (e) => {
      if (e.touches.length > 0) drag(e.touches[0].clientX);
    };

    const stopDrag = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', stopDrag);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', stopDrag);
    };

    const startDrag = (e) => {
      e.preventDefault();
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', stopDrag);
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('touchend', stopDrag);
    };

    handle.addEventListener('mousedown', startDrag);
    handle.addEventListener('touchstart', startDrag, { passive: true });
  });
}

/* 6. Quick View Ajax detail popups */
function initQuickView() {
  const modal = document.getElementById('QuickViewModal');
  const content = document.getElementById('QuickViewContent');
  const closeBtn = document.getElementById('CloseQuickView');
  
  if (!modal || !content || !closeBtn) return;

  closeBtn.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productHandle = btn.dataset.productHandle;
      if (!productHandle) return;

      content.innerHTML = `
        <div class="col-span-full text-center py-12">
          <span class="infinite-scroll-spinner"></span>
          <p class="font-sans text-xs text-secondary uppercase mt-2 tracking-widest">Fetching details...</p>
        </div>
      `;
      modal.showModal();

      fetch(`/products/${productHandle}.js`)
        .then(res => res.json())
        .then(product => {
          const formattedPrice = (product.price / 100).toFixed(2);
          const featuredImg = product.featured_image || '';
          
          let variantsHtml = '';
          if (product.variants.size > 1) {
            variantsHtml = `
              <div class="mt-4">
                <label class="block font-sans text-xs font-bold uppercase tracking-widest text-primary mb-2">Select Variant</label>
                <select id="QuickViewVariantSelect" class="w-full bg-surface-container text-primary border border-outline/20 font-sans text-xs px-4 py-3 outline-none uppercase cursor-pointer">
                  ${product.variants.map(v => `<option value="${v.id}">${v.title} - $${(v.price/100).toFixed(2)}</option>`).join('')}
                </select>
              </div>
            `;
          } else {
            variantsHtml = `<input type="hidden" id="QuickViewVariantSelect" value="${product.variants[0].id}">`;
          }

          content.innerHTML = `
            <div class="border border-outline/15 aspect-square bg-surface-container overflow-hidden">
              <img src="${featuredImg}" alt="${product.title}" class="w-full h-full object-cover">
            </div>
            <div class="flex flex-col justify-between py-2 text-left">
              <div>
                <span class="text-[10px] font-sans font-bold uppercase tracking-widest text-secondary">${product.vendor}</span>
                <h3 class="font-display text-2xl uppercase tracking-wide text-primary mt-1 mb-2">${product.title}</h3>
                <p class="font-sans text-xl font-bold text-primary">$${formattedPrice}</p>
                <div class="mt-4 text-xs text-secondary leading-relaxed">${product.description}</div>
                ${variantsHtml}
              </div>
              
              <div class="mt-8">
                <button id="QuickViewAddToCart" class="w-full bg-paradox-pink hover:invert text-white py-4 font-sans font-bold text-xs uppercase tracking-widest transition-colors rounded-none">
                  Add to Bag
                </button>
              </div>
            </div>
          `;

          const addBtn = document.getElementById('QuickViewAddToCart');
          if (addBtn) {
            addBtn.addEventListener('click', () => {
              const variantId = document.getElementById('QuickViewVariantSelect').value;
              fetch('/cart/add.js', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items: [{ id: parseInt(variantId), quantity: 1 }] })
              })
              .then(() => {
                modal.close();
                location.href = '/cart';
              })
              .catch(err => console.error(err));
            });
          }
        })
        .catch(err => {
          console.error(err);
          content.innerHTML = `<div class="col-span-full text-center text-error py-12">Failed to load product.</div>`;
        });
    });
  });
}

/* 7. Product card swatch image swap features */
function initProductCardSwatches() {
  document.querySelectorAll('.color-swatch-btn').forEach(swatch => {
    swatch.addEventListener('click', (e) => {
      e.preventDefault();
      
      const parentCard = swatch.closest('.group');
      if (!parentCard) return;

      // Toggle active states
      const row = swatch.parentElement;
      row.querySelectorAll('.color-swatch-btn').forEach(btn => btn.classList.remove('active'));
      swatch.classList.add('active');

      const newImageSrc = swatch.dataset.variantImage;
      const cardImg = parentCard.querySelector('img');
      if (newImageSrc && cardImg) {
        cardImg.src = newImageSrc;
      }
    });
  });
}

/* 8. Infinite Scroll loading */
function initInfiniteScroll() {
  const trigger = document.getElementById('InfiniteScrollTrigger');
  if (!trigger) return;

  const grid = document.querySelector('.infinite-scroll-grid');
  if (!grid) return;

  let loading = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !loading) {
      const nextPageUrl = trigger.dataset.nextPageUrl;
      if (!nextPageUrl) return;

      loading = true;
      trigger.classList.remove('hidden');

      fetch(nextPageUrl)
        .then(response => response.text())
        .then(html => {
          const parser = new DOMParser();
          const doc = parser.parseFromString(html, 'text/html');
          
          // Append new products
          const newProducts = doc.querySelectorAll('.infinite-scroll-grid > *');
          newProducts.forEach(prod => grid.appendChild(prod));

          // Set up new triggers inside page
          const nextTrigger = doc.getElementById('InfiniteScrollTrigger');
          if (nextTrigger && nextTrigger.dataset.nextPageUrl) {
            trigger.dataset.nextPageUrl = nextTrigger.dataset.nextPageUrl;
            loading = false;
          } else {
            trigger.remove(); // No more pages
          }
          
          trigger.classList.add('hidden');
          initProductCardSwatches(); // Re-bind card swatch handlers
        })
        .catch(err => {
          console.error(err);
          trigger.classList.add('hidden');
          loading = false;
        });
    }
  }, { rootMargin: '200px' });

  observer.observe(trigger);
}

/* 9. Dynamic Countdown loop calculation */
function initCountdownTimer() {
  const countdown = document.getElementById('countdown');
  if (!countdown) return;

  const hoursVal = countdown.querySelector('.hours-val');
  const minutesVal = countdown.querySelector('.minutes-val');
  const secondsVal = countdown.querySelector('.seconds-val');

  if (!hoursVal || !minutesVal || !secondsVal) return;

  let h = parseInt(hoursVal.textContent) || 4;
  let m = parseInt(minutesVal.textContent) || 12;
  let s = parseInt(secondsVal.textContent) || 47;

  let totalSeconds = h * 3600 + m * 60 + s;

  const interval = setInterval(() => {
    if (totalSeconds <= 0) {
      clearInterval(interval);
      countdown.textContent = "DROPPED";
      return;
    }
    totalSeconds--;

    const currentH = Math.floor(totalSeconds / 3600);
    const currentM = Math.floor((totalSeconds % 3600) / 60);
    const currentS = totalSeconds % 60;

    hoursVal.textContent = String(currentH).padStart(2, '0');
    minutesVal.textContent = String(currentM).padStart(2, '0');
    secondsVal.textContent = String(currentS).padStart(2, '0');
  }, 1000);
}
