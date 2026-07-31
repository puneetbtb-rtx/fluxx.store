// Wilder Heritage Core Scripting File

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initCountdownTimer();
  initBeforeAfterSliders();
  initAgeVerifier();
  initBackToTop();
  initQuickView();
  initInfiniteScroll();
  initColorSwatches();
});

// 1. Sticky Header scroll hiding
function initStickyHeader() {
  const header = document.querySelector('header');
  if (!header) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > lastScroll && currentScroll > 120) {
      header.classList.remove('sticky-visible');
      header.classList.add('sticky-hidden');
    } else {
      header.classList.remove('sticky-hidden');
      header.classList.add('sticky-visible');
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

// 2. Countdown timer decrementer
function initCountdownTimer() {
  const timers = document.querySelectorAll('.countdown-timer-wrapper');
  timers.forEach(wrapper => {
    const hoursEl = wrapper.querySelector('.hours-val');
    const minutesEl = wrapper.querySelector('.minutes-val');
    const secondsEl = wrapper.querySelector('.seconds-val');
    
    if (!hoursEl || !minutesEl || !secondsEl) return;

    let h = parseInt(hoursEl.innerText) || 0;
    let m = parseInt(minutesEl.innerText) || 0;
    let s = parseInt(secondsEl.innerText) || 0;

    const interval = setInterval(() => {
      s--;
      if (s < 0) {
        s = 59;
        m--;
        if (m < 0) {
          m = 59;
          h--;
          if (h < 0) {
            h = 0; m = 0; s = 0;
            clearInterval(interval);
          }
        }
      }
      
      const pad = (val) => val.toString().padStart(2, '0');
      hoursEl.innerText = pad(h);
      minutesEl.innerText = pad(m);
      secondsEl.innerText = pad(s);
    }, 1000);
  });
}

// 3. Before/After slider drag handles
function initBeforeAfterSliders() {
  const sliders = document.querySelectorAll('.before-after-container');
  sliders.forEach(slider => {
    const overlay = slider.querySelector('.before-after-overlay');
    const handle = slider.querySelector('.before-after-handle');
    if (!overlay || !handle) return;

    const drag = (x) => {
      const rect = slider.getBoundingClientRect();
      let pos = (x - rect.left) / rect.width;
      if (pos < 0) pos = 0;
      if (pos > 1) pos = 1;
      
      overlay.style.width = `${pos * 100}%`;
      handle.style.left = `${pos * 100}%`;
    };

    const onMove = (e) => {
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      drag(x);
    };

    const startDrag = () => {
      window.addEventListener('mousemove', onMove);
      window.addEventListener('touchmove', onMove);
      window.addEventListener('mouseup', endDrag);
      window.addEventListener('touchend', endDrag);
    };

    const endDrag = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };

    handle.addEventListener('mousedown', startDrag);
    handle.addEventListener('touchstart', startDrag, { passive: true });
  });
}

// 4. Age Verifier Modal Cookie Storage
function initAgeVerifier() {
  const modal = document.getElementById('AgeVerifierModal');
  if (!modal) return;

  const verified = localStorage.getItem('wilder_age_verified');
  if (verified === 'true') {
    modal.classList.add('hidden');
    modal.style.display = 'none';
    return;
  }

  document.getElementById('AgeVerifyYes').addEventListener('click', () => {
    localStorage.setItem('wilder_age_verified', 'true');
    modal.classList.add('opacity-0');
    setTimeout(() => modal.remove(), 300);
  });

  document.getElementById('AgeVerifyNo').addEventListener('click', () => {
    window.location.href = 'https://google.com';
  });
}

// 5. Back To Top scroll visibility
function initBackToTop() {
  const btn = document.getElementById('BackToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      btn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
      btn.classList.add('opacity-100');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
      btn.classList.remove('opacity-100');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 6. Quick View modal ajax loading
function initQuickView() {
  // We'll create a floating modal in the DOM if not exists
  let modal = document.getElementById('QuickViewModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'QuickViewModal';
    modal.className = 'fixed inset-0 z-[80] hidden flex items-center justify-center bg-black/60 backdrop-blur-sm p-4';
    modal.innerHTML = `
      <div class="quickview-dialog bg-background border-2 border-primary max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 shadow-2xl relative">
        <button id="CloseQuickView" class="absolute top-4 right-4 text-primary hover:text-secondary z-10">
          <span class="material-symbols-outlined">close</span>
        </button>
        <div class="quickview-image aspect-square md:aspect-auto h-64 md:h-[400px] bg-surface-container/20 border-b md:border-b-0 md:border-r border-primary/10 overflow-hidden">
          <img src="" alt="" class="w-full h-full object-cover">
        </div>
        <div class="p-8 flex flex-col justify-between">
          <div>
            <span class="quickview-vendor text-xs uppercase font-bold text-secondary tracking-widest"></span>
            <h3 class="quickview-title font-display text-2xl font-bold uppercase italic mt-1 mb-2"></h3>
            <p class="quickview-price font-display text-lg font-bold text-primary mb-4"></p>
            <p class="quickview-desc font-sans text-xs text-on-surface-variant leading-relaxed mb-6"></p>
          </div>
          <form class="quickview-form m-0" method="post" action="/cart/add">
            <input type="hidden" name="id" class="quickview-variant-id" value="">
            <button type="submit" class="w-full bg-primary text-white font-sans font-bold text-xs uppercase py-4 hover:bg-secondary transition-colors">
              Add To Cart
            </button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#CloseQuickView').addEventListener('click', () => {
      modal.classList.add('hidden');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  }

  // Bind to cards quick view buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-view-btn');
    if (!btn) return;

    e.preventDefault();
    const handle = btn.dataset.productHandle;
    if (!handle) return;

    fetch(`/products/${handle}.js`)
      .then(res => res.json())
      .then(product => {
        modal.querySelector('.quickview-title').innerText = product.title;
        modal.querySelector('.quickview-vendor').innerText = product.vendor;
        modal.querySelector('.quickview-price').innerText = (product.price / 100).toLocaleString('en-EU', {style: 'currency', currency: 'EUR'});
        modal.querySelector('.quickview-desc').innerHTML = product.description.replace(/<[^>]*>/g, '').substring(0, 160) + '...';
        modal.querySelector('.quickview-image img').src = product.images[0];
        modal.querySelector('.quickview-variant-id').value = product.variants[0].id;
        
        modal.classList.remove('hidden');
      })
      .catch(err => console.error(err));
  });
}

// 7. Infinite Scroll logic for Collections
function initInfiniteScroll() {
  const grid = document.querySelector('.infinite-scroll-grid');
  const trigger = document.getElementById('InfiniteScrollTrigger');
  if (!grid || !trigger) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && trigger.dataset.nextPageUrl) {
        loadNextPage();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(trigger);

  const loadNextPage = () => {
    const url = trigger.dataset.nextPageUrl;
    // Temporarily deactivate triggers
    trigger.dataset.nextPageUrl = "";
    trigger.classList.remove('hidden');

    fetch(url)
      .then(res => res.text())
      .then(html => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const newProducts = doc.querySelectorAll('.infinite-scroll-grid > *');
        newProducts.forEach(node => grid.appendChild(node));

        const newTrigger = doc.getElementById('InfiniteScrollTrigger');
        if (newTrigger && newTrigger.dataset.nextPageUrl) {
          trigger.dataset.nextPageUrl = newTrigger.dataset.nextPageUrl;
        } else {
          trigger.remove();
          observer.disconnect();
        }
        trigger.classList.add('hidden');
        initColorSwatches(); // Re-bind swatches on new cards
      })
      .catch(err => console.error(err));
  };
}

// 8. Color swatches toggle on grid list
function initColorSwatches() {
  document.querySelectorAll('.color-swatch-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const parentCard = btn.closest('.group');
      if (!parentCard) return;

      // Unselect siblings
      btn.parentElement.querySelectorAll('.color-swatch-btn').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');

      // Update image if data source exists
      const targetImg = btn.dataset.variantImage;
      const cardImg = parentCard.querySelector('img');
      if (targetImg && cardImg) {
        cardImg.src = targetImg;
      }
    });
  });
}
