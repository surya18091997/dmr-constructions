/**
 * DMR Constructions — client interactions.
 * Ported from the original single-file site: scroll progress, mobile menu,
 * reveal-on-scroll, hero 3D parallax, tilt cards, service filter,
 * swipeable Work Done deck with status filter, before/after slider,
 * photo lightbox, video testimonial slot, process steps, quote form.
 */

const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document): T | null =>
  c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document): T[] =>
  Array.from(c.querySelectorAll<T>(s));

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

/* duplicate marquee content for a seamless loop */
const stripTrack = $('#stripTrack');
if (stripTrack) stripTrack.innerHTML += stripTrack.innerHTML;

/* header, scroll progress, back-to-top */
const header = $('#siteHeader');
const bar = $('#scrollBar');
const toTop = $('#toTop');
function onScroll() {
  const y = window.scrollY || document.documentElement.scrollTop;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  header?.classList.toggle('scrolled', y > 10);
  toTop?.classList.toggle('show', y > 700);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop?.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }),
);

/* mobile menu */
const menuBtn = $('#menuBtn');
const nav = $('#navLinks');
menuBtn?.addEventListener('click', () => {
  if (!nav || !menuBtn) return;
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? '✕' : '☰';
});
if (nav) {
  $$('a', nav).forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      if (menuBtn) {
        menuBtn.textContent = '☰';
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    }),
  );
}

/* active nav highlighting */
if ('IntersectionObserver' in window && nav) {
  const navMap: Record<string, Element> = {};
  $$('a', nav).forEach((a) => {
    const id = a.getAttribute('href');
    if (id?.startsWith('#')) navMap[id.slice(1)] = a;
  });
  const secIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && navMap[e.target.id]) {
          $$('a', nav).forEach((a) => a.classList.remove('active'));
          navMap[e.target.id].classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  ['services', 'projects', 'process', 'quote'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) secIO.observe(el);
  });
}

/* reveal on scroll + animated progress bars */
function fillBars(scope: ParentNode) {
  $$<HTMLElement>('.progress-bar i[data-w]', scope).forEach((i) => {
    i.style.width = i.dataset.w + '%';
  });
}
function revealEl(el: Element) {
  if (el.classList.contains('in')) return;
  el.classList.add('in');
  fillBars(el);
  /* drop reveal classes once settled so 3D tilt transforms stay snappy */
  setTimeout(() => el.classList.remove('reveal', 'in'), 1100);
}
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          revealEl(e.target);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px 12% 0px' },
  );
  $$('.reveal').forEach((el) => io.observe(el));
  /* fallback: if observation ever misses, a scroll check still clears the blur */
  window.addEventListener(
    'scroll',
    () => {
      $$('.reveal:not(.in)').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) revealEl(el);
      });
    },
    { passive: true },
  );
} else {
  $$('.reveal').forEach((el) => el.classList.add('in'));
  fillBars(document);
}

/* hero 3D parallax stack + ghost type */
const heroVisual = $('#heroVisual');
const heroStack = $('#heroStack');
const ghost = $('#heroGhost');
const hero = $('.hero');
if (finePointer && !reduced && heroVisual && heroStack && ghost && hero) {
  let tx = 0,
    ty = 0,
    cx = 0,
    cy = 0;
  let raf: number | null = null;
  const heroLoop = () => {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    heroStack.style.transform = `rotateY(${cx}deg) rotateX(${-cy}deg)`;
    ghost.style.transform = `translate(${-cx * 2.2}px,${cy * 1.6}px)`;
    raf = Math.abs(tx - cx) > 0.01 || Math.abs(ty - cy) > 0.01 ? requestAnimationFrame(heroLoop) : null;
  };
  hero.addEventListener('pointermove', (e) => {
    const ev = e as PointerEvent;
    const r = heroVisual.getBoundingClientRect();
    tx = Math.max(-9, Math.min(9, ((ev.clientX - r.left) / r.width - 0.5) * 16));
    ty = Math.max(-7, Math.min(7, ((ev.clientY - r.top) / r.height - 0.5) * 12));
    if (!raf) raf = requestAnimationFrame(heroLoop);
  });
  hero.addEventListener('pointerleave', () => {
    tx = 0;
    ty = 0;
    if (!raf) raf = requestAnimationFrame(heroLoop);
  });
}

/* 3D tilt cards with glare */
if (finePointer && !reduced) {
  $$('.tilt').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const ev = e as PointerEvent;
      const r = card.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width;
      const py = (ev.clientY - r.top) / r.height;
      card.style.transform = `rotateY(${(px - 0.5) * 9}deg) rotateX(${(0.5 - py) * 9}deg) translateY(-4px)`;
      card.style.setProperty('--gx', px * 100 + '%');
      card.style.setProperty('--gy', py * 100 + '%');
    });
    card.addEventListener('pointerleave', () => {
      card.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)';
      card.style.transform = '';
      setTimeout(() => (card.style.transition = ''), 620);
    });
  });
}

/* service filter */
$$('[data-filter]').forEach((tab) => {
  tab.addEventListener('click', () => {
    $$('[data-filter]').forEach((t) => t.setAttribute('aria-selected', 'false'));
    tab.setAttribute('aria-selected', 'true');
    const f = tab.getAttribute('data-filter');
    $$<HTMLElement>('.svc').forEach((card) => {
      const show = f === 'all' || card.dataset.cat === f;
      card.hidden = !show;
      if (show) {
        card.classList.remove('pop');
        void card.offsetWidth;
        card.classList.add('pop');
      }
    });
  });
});

/* ============ work done: swipeable deck + status filter ============ */
const swipeTrack = $('#swipeTrack');
const swipeDots = $('#swipeDots');
const swipeCount = $('#swipeCount');
const swipePrev = $<HTMLButtonElement>('#swipePrev');
const swipeNext = $<HTMLButtonElement>('#swipeNext');

if (swipeTrack && swipeDots && swipeCount && swipePrev && swipeNext) {
  const visibleCards = () =>
    $$<HTMLElement>('.proj', swipeTrack).filter((c) => !c.hidden);
  const cardTarget = (card: HTMLElement) =>
    Math.max(0, card.offsetLeft - parseFloat(getComputedStyle(swipeTrack).paddingLeft || '0'));
  const currentIndex = () => {
    let best = 0;
    let bestDist = Infinity;
    visibleCards().forEach((c, i) => {
      const d = Math.abs(cardTarget(c) - swipeTrack.scrollLeft);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    return best;
  };
  const syncSwipeUI = (idx?: number) => {
    const cards = visibleCards();
    if (typeof idx !== 'number') idx = currentIndex();
    idx = Math.max(0, Math.min(idx, cards.length - 1));
    $$('.dot-btn', swipeDots).forEach((d, i) =>
      d.setAttribute('aria-current', i === idx ? 'true' : 'false'),
    );
    swipeCount.textContent = `${cards.length ? idx + 1 : 0} / ${cards.length}`;
    swipePrev.disabled = idx <= 0;
    swipeNext.disabled = idx >= cards.length - 1;
  };
  const goToCard = (i: number) => {
    const cards = visibleCards();
    i = Math.max(0, Math.min(i, cards.length - 1));
    if (!cards.length) return;
    swipeTrack.scrollTo({ left: cardTarget(cards[i]), behavior: reduced ? 'auto' : 'smooth' });
    syncSwipeUI(i);
  };
  const buildDots = () => {
    swipeDots.innerHTML = '';
    visibleCards().forEach((card, i) => {
      const d = document.createElement('button');
      d.className = 'dot-btn';
      d.type = 'button';
      const title = $('h3', card);
      d.setAttribute('aria-label', `Go to project ${i + 1}${title ? ': ' + title.textContent : ''}`);
      d.addEventListener('click', () => goToCard(i));
      swipeDots.appendChild(d);
    });
  };

  swipePrev.addEventListener('click', () => goToCard(currentIndex() - 1));
  swipeNext.addEventListener('click', () => goToCard(currentIndex() + 1));
  swipeTrack.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToCard(currentIndex() - 1);
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToCard(currentIndex() + 1);
    }
  });
  let swipeRaf: number | null = null;
  swipeTrack.addEventListener(
    'scroll',
    () => {
      if (swipeRaf) return;
      swipeRaf = requestAnimationFrame(() => {
        swipeRaf = null;
        syncSwipeUI();
      });
    },
    { passive: true },
  );

  /* mouse drag-to-swipe (touch uses native scrolling) */
  let dragDown = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  swipeTrack.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragDown = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartScroll = swipeTrack.scrollLeft;
  });
  swipeTrack.addEventListener('pointermove', (e) => {
    if (!dragDown) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) {
      dragMoved = true;
      swipeTrack.classList.add('dragging');
    }
    if (dragMoved) swipeTrack.scrollLeft = dragStartScroll - dx;
  });
  (['pointerup', 'pointercancel', 'pointerleave'] as const).forEach((ev) => {
    swipeTrack.addEventListener(ev, () => {
      if (!dragDown) return;
      dragDown = false;
      swipeTrack.classList.remove('dragging');
      if (dragMoved) goToCard(currentIndex());
    });
  });
  swipeTrack.addEventListener(
    'click',
    (e) => {
      if (dragMoved) {
        e.preventDefault();
        e.stopPropagation();
        dragMoved = false;
      }
    },
    true,
  );

  /* status filter keeps the deck in sync */
  $$('[data-pfilter]').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('[data-pfilter]').forEach((t) => t.setAttribute('aria-selected', 'false'));
      tab.setAttribute('aria-selected', 'true');
      const f = tab.getAttribute('data-pfilter');
      $$<HTMLElement>('.proj', swipeTrack).forEach((card) => {
        const st = card.dataset.status;
        const show = f === 'all' || st === f || st === 'all';
        card.hidden = !show;
        if (show) {
          card.classList.remove('pop');
          void card.offsetWidth;
          card.classList.add('pop');
          fillBars(card);
        }
      });
      swipeTrack.scrollLeft = 0;
      buildDots();
      syncSwipeUI(0);
    });
  });

  buildDots();
  syncSwipeUI(0);
  window.addEventListener('resize', () => syncSwipeUI());
}

/* ============ before / after slider ============ */
const baRange = $<HTMLInputElement>('#baRange');
const baAfter = $('#baAfter');
const baLine = $('#baLine');
const baHandle = $('#baHandle');
if (baRange && baAfter && baLine && baHandle) {
  const setBA = (v: number) => {
    baAfter.style.clipPath = `inset(0 0 0 ${v}%)`;
    baLine.style.left = v + '%';
    baHandle.style.left = v + '%';
  };
  baRange.addEventListener('input', () => setBA(Number(baRange.value)));
  setBA(50);
  /* gentle intro sweep when it first appears */
  const baBox = $('#baBox');
  if ('IntersectionObserver' in window && !reduced && baBox) {
    const baIO = new IntersectionObserver(
      (en) => {
        if (!en[0].isIntersecting) return;
        baIO.disconnect();
        let start: number | null = null;
        const sweep = (t: number) => {
          if (!start) start = t;
          const p = Math.min(1, (t - start) / 1600);
          const v = 50 + Math.sin(p * Math.PI * 2) * 26 * (1 - p);
          baRange.value = String(v);
          setBA(v);
          if (p < 1) requestAnimationFrame(sweep);
          else {
            baRange.value = '50';
            setBA(50);
          }
        };
        requestAnimationFrame(sweep);
      },
      { threshold: 0.4 },
    );
    baIO.observe(baBox);
  }
}

/* ============ lightbox with prev / next ============ */
const lb = $<HTMLDialogElement>('#lightbox');
const lbImg = $<HTMLImageElement>('#lbImg');
const lbTitle = $('#lbTitle');
const lbCount = $('#lbCount');
if (lb && lbImg && lbTitle && lbCount) {
  let lbList: HTMLElement[] = [];
  let lbIndex = 0;
  const visiblePhotos = () =>
    $$('[data-photo]').filter((b) => {
      const card = b.closest<HTMLElement>('.proj');
      return !card || !card.hidden;
    });
  const showPhoto = (i: number) => {
    lbIndex = (i + lbList.length) % lbList.length;
    const btn = lbList[lbIndex];
    lbImg.src = btn.dataset.photo ?? '';
    lbImg.alt = btn.dataset.title ?? '';
    lbTitle.textContent = btn.dataset.title ?? '';
    lbCount.textContent = `${lbIndex + 1} of ${lbList.length} · use ← → keys`;
  };
  $$('[data-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lbList = visiblePhotos();
      showPhoto(lbList.indexOf(btn));
      lb.showModal?.();
    });
  });
  $('#lbPrev')?.addEventListener('click', () => showPhoto(lbIndex - 1));
  $('#lbNext')?.addEventListener('click', () => showPhoto(lbIndex + 1));
  $('#lbClose')?.addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => {
    if (e.target === lb) lb.close();
  });
  document.addEventListener('keydown', (e) => {
    if (!lb.open) return;
    if (e.key === 'ArrowLeft') showPhoto(lbIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(lbIndex + 1);
  });
}

/* video testimonial slot */
const vd = $<HTMLDialogElement>('#videoDialog');
if (vd) {
  $$('[data-video]').forEach((btn) => btn.addEventListener('click', () => vd.showModal?.()));
  $('#videoClose')?.addEventListener('click', () => vd.close());
  vd.addEventListener('click', (e) => {
    if (e.target === vd) vd.close();
  });
}

/* ============ process ============ */
interface ProcessStep {
  title: string;
  detail: string;
  points: string[];
}
const stepsEl = $('#steps');
const detail = $('#stepDetail');
const processFill = $('#processFill');
const processDataEl = $('#processData');
if (stepsEl && detail && processFill && processDataEl) {
  const steps: ProcessStep[] = JSON.parse(processDataEl.textContent ?? '[]');
  let curStep = 0;
  const stepPrev = $<HTMLButtonElement>('#stepPrev');
  const stepNext = $<HTMLButtonElement>('#stepNext');
  const showStep = (i: number) => {
    curStep = i;
    const s = steps[i];
    $$('.step-btn', stepsEl).forEach((x, j) =>
      x.setAttribute('aria-selected', j === i ? 'true' : 'false'),
    );
    processFill.style.width = ((i + 1) / steps.length) * 100 + '%';
    detail.innerHTML =
      `<div><p class="eyebrow"><span class="dia"></span>Step 0${i + 1} of 0${steps.length}</p><h3></h3></div>` +
      `<div><p></p><ul>${s.points.map(() => '<li></li>').join('')}</ul></div>`;
    const heading = $('h3', detail);
    if (heading) heading.textContent = s.title;
    const body = $$('p', detail)[1];
    if (body) body.textContent = s.detail;
    $$('li', detail).forEach((li, j) => (li.textContent = s.points[j]));
    detail.classList.remove('swap');
    void detail.offsetWidth;
    detail.classList.add('swap');
    if (stepPrev) stepPrev.disabled = i === 0;
    if (stepNext) stepNext.disabled = i === steps.length - 1;
  };
  $$('.step-btn', stepsEl).forEach((btn, i) => btn.addEventListener('click', () => showStep(i)));
  stepPrev?.addEventListener('click', () => curStep > 0 && showStep(curStep - 1));
  stepNext?.addEventListener('click', () => curStep < steps.length - 1 && showStep(curStep + 1));
  showStep(0);
}

/* quote shortcuts */
$$('[data-quote]').forEach((b) => {
  b.addEventListener('click', () => {
    const v = b.getAttribute('data-quote');
    const sel = $<HTMLSelectElement>('#qService');
    if (sel && v) {
      for (const option of Array.from(sel.options)) {
        if (option.value === v) {
          sel.value = v;
          break;
        }
      }
    }
    document
      .getElementById('quote')
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });
});

/* quote form */
let enquiry = '';
const quoteForm = $<HTMLFormElement>('#quoteForm');
quoteForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $<HTMLInputElement>('#qName')?.value.trim() ?? '';
  const phone = $<HTMLInputElement>('#qPhone')?.value.trim() ?? '';
  if (!name || !phone) return;
  const service = $<HTMLSelectElement>('#qService')?.value ?? '';
  const place = $<HTMLInputElement>('#qPlace')?.value.trim() || '—';
  const msg = $<HTMLTextAreaElement>('#qMsg')?.value.trim() || '—';
  enquiry =
    `Hi DMR Constructions, I'd like a quote.\n\n` +
    `Name: ${name}\nPhone: ${phone}\nService: ${service}\n` +
    `Site location: ${place}\nDetails: ${msg}\n\nPlease schedule a site visit.`;
  const out = $('#quoteOutput');
  if (out) {
    out.textContent = enquiry;
    out.classList.add('show');
    out.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
  }
  $('#quoteActions')?.classList.add('show');
  const status = $('#copyStatus');
  if (status) status.textContent = 'Ready — copy it and send it to DMR on WhatsApp or email.';
});

$('#copyQuote')?.addEventListener('click', () => {
  const status = $('#copyStatus');
  const done = () => {
    if (status) status.textContent = 'Copied ✓ Paste it into WhatsApp or email.';
  };
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = enquiry;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      done();
    } catch {
      if (status) status.textContent = 'Select the text above to copy it.';
    }
    ta.remove();
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(enquiry).then(done, fallback);
  } else fallback();
});

$('#downloadQuote')?.addEventListener('click', () => {
  const blob = new Blob([enquiry], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'dmr-constructions-enquiry.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});
