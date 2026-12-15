/*
 * $89 Introductory Facial pop-up (Book Now -> Square booking page).
 * Self-contained: injects its own styles and markup, no dependencies.
 * Loaded on every page (Astro pages via BaseLayout, blog pages via the
 * netlify/edge-functions/intro-offer.js injector).
 *
 * To change the offer, edit CONFIG below. To stop it, set END to a past date.
 */
(function () {
	var CONFIG = {
		END: '', // e.g. '2027-03-01T08:00:00Z'; empty = no end date
		bookingUrl: 'https://book.squareup.com/appointments/xmuneycntbkxiy/location/LBR752NV5QEFB/services',
		photo: '/intro-facial-offer.webp',
		storageKey: 'haleIntroFacial89',
	};

	if (window.__haleIntroOffer) return;
	window.__haleIntroOffer = true;
	if (CONFIG.END && Date.now() > Date.parse(CONFIG.END)) return;

	function getFlag() {
		try {
			return sessionStorage.getItem(CONFIG.storageKey);
		} catch (e) {
			return null;
		}
	}
	function setFlag() {
		try {
			sessionStorage.setItem(CONFIG.storageKey, 'seen');
		} catch (e) {}
	}

	var serif = "'Cormorant Garamond',Georgia,'Times New Roman',serif";
	var sans = "'Jost','Helvetica Neue',Arial,sans-serif";

	var css =
		'.hio,.hio *{box-sizing:border-box}' +
		'.hio [hidden]{display:none !important}' +
		'.hio-backdrop{position:fixed;inset:0;z-index:2147483000;background:rgba(42,31,22,.42);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .3s ease}' +
		'.hio-backdrop.is-in{opacity:1}' +
		'.hio-card{position:fixed;z-index:2147483001;left:50%;top:50%;width:min(780px,calc(100vw - 40px));display:grid;grid-template-columns:42% 1fr;' +
		'background:#FAF6EF;color:#2A1F16;border-radius:24px;overflow:hidden;box-shadow:0 40px 120px rgba(42,31,22,.32),0 0 0 1px rgba(160,114,74,.16);' +
		'transform:translate(-50%,-47%);opacity:0;transition:opacity .35s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.16,1,.3,1);font-family:' + sans + ';line-height:1.5;text-align:left}' +
		'.hio-card.is-in{opacity:1;transform:translate(-50%,-50%)}' +
		'.hio-card:focus{outline:none}' +
		'.hio-photo{position:relative;min-height:440px;background:linear-gradient(160deg,#EDE0CE,#C9A882) center/cover no-repeat}' +
		'.hio-photo:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(42,31,22,0) 55%,rgba(42,31,22,.35) 100%)}' +
		'.hio-photo-tag{position:absolute;z-index:1;left:20px;bottom:18px;color:#FEFAF4;font-family:' + serif + ';font-style:italic;font-size:1.15rem;letter-spacing:.01em}' +
		'.hio-body{position:relative;display:flex;flex-direction:column;justify-content:center;padding:52px 48px 40px}' +
		'.hio-close{position:absolute;top:16px;right:16px;width:40px;height:40px;border:1px solid rgba(160,114,74,.25);border-radius:50%;background:transparent;color:#4A3728;cursor:pointer;display:grid;place-items:center;transition:background .25s,border-color .25s}' +
		'.hio-close svg{width:14px;height:14px}' +
		'.hio-close:hover{background:#F5EDE0;border-color:rgba(160,114,74,.5)}' +
		'.hio-close:focus-visible,.hio-cta:focus-visible,.hio-skip:focus-visible,.hio-pill:focus-visible{outline:2px solid #A0724A;outline-offset:3px}' +
		'.hio-kicker{display:flex;align-items:center;gap:12px;margin:0 0 18px;font-size:.66rem;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:#A0724A}' +
		'.hio-kicker:before{content:"";width:28px;height:1px;background:#C9A882}' +
		'.hio-title{margin:0 0 6px;font-family:' + serif + ';font-weight:300;font-size:2.7rem;line-height:1.02;color:#2A1F16;letter-spacing:-.005em;text-transform:none}' +
		'.hio-title em{font-style:italic;color:#7A4F2E}' +
		'.hio-price{display:flex;align-items:baseline;gap:12px;margin:14px 0 14px}' +
		'.hio-price b{font-family:' + serif + ';font-weight:500;font-size:4.6rem;line-height:.9;color:#7A4F2E;letter-spacing:-.02em}' +
		'.hio-price b sup{font-size:.45em;vertical-align:.95em;margin-right:2px;font-weight:400}' +
		'.hio-price span{font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;color:#7A6252;line-height:1.5}' +
		'.hio-rule{width:100%;height:1px;margin:4px 0 18px;background:linear-gradient(90deg,rgba(160,114,74,.35),rgba(160,114,74,0))}' +
		'.hio-text{margin:0 0 26px;font-size:.98rem;font-weight:300;color:#4A3728;max-width:32ch}' +
		'.hio-cta{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:54px;padding:14px 28px;border-radius:999px;background:linear-gradient(135deg,#A0724A,#7A4F2E);color:#FEFAF4 !important;text-decoration:none !important;font-size:.74rem;font-weight:500;letter-spacing:.22em;text-transform:uppercase;box-shadow:0 14px 34px rgba(122,79,46,.3);transition:transform .3s cubic-bezier(.16,1,.3,1),box-shadow .3s,opacity .3s}' +
		'.hio-cta:hover{transform:translateY(-2px);box-shadow:0 18px 40px rgba(122,79,46,.38)}' +
		'.hio-cta svg{width:16px;height:16px;flex:none}' +
		'.hio-skip{align-self:center;margin-top:14px;padding:6px 10px;border:0;background:none;color:#7A6252;font-family:' + sans + ';font-size:.78rem;letter-spacing:.06em;cursor:pointer;text-decoration:underline;text-decoration-color:rgba(122,98,82,.4);text-underline-offset:4px}' +
		'.hio-skip:hover{color:#2A1F16}' +
		'.hio-pill{position:fixed;z-index:2147482999;left:20px;bottom:20px;display:inline-flex;align-items:center;gap:12px;padding:8px 20px 8px 8px;border:1px solid rgba(160,114,74,.3);border-radius:999px;background:rgba(250,246,239,.94);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);color:#2A1F16;cursor:pointer;box-shadow:0 12px 36px rgba(42,31,22,.16);' +
		'font-family:' + sans + ';text-align:left;line-height:1.15;opacity:0;transform:translateY(14px);transition:opacity .35s ease,transform .45s cubic-bezier(.16,1,.3,1),box-shadow .3s}' +
		'.hio-pill.is-in{opacity:1;transform:none}' +
		'.hio-pill:hover{box-shadow:0 16px 44px rgba(42,31,22,.24)}' +
		'.hio-pill-price{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#A0724A,#7A4F2E);color:#FEFAF4;font-family:' + serif + ';font-size:1.15rem;font-weight:500;flex:none}' +
		'.hio-pill b{display:block;font-family:' + serif + ';font-size:1.08rem;font-weight:500;font-style:italic;color:#2A1F16}' +
		'.hio-pill small{display:block;margin-top:2px;font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;color:#A0724A}' +
		/* Mobile: bottom sheet that leaves the page visible above it. */
		'@media (max-width:720px){' +
		'.hio-backdrop{background:rgba(42,31,22,.22);-webkit-backdrop-filter:none;backdrop-filter:none}' +
		'.hio-card{left:0;right:0;top:auto;bottom:0;width:100%;max-height:88vh;overflow-y:auto;grid-template-columns:1fr;border-radius:26px 26px 0 0;transform:translateY(100%);transition:opacity .25s ease,transform .45s cubic-bezier(.16,1,.3,1)}' +
		'.hio-card.is-in{transform:translateY(0)}' +
		'.hio-card:before{content:"";position:absolute;z-index:2;top:10px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:4px;background:rgba(160,114,74,.3)}' +
		'.hio-photo{display:none}' +
		'.hio-body{padding:34px 24px calc(18px + env(safe-area-inset-bottom))}' +
		'.hio-close{top:14px;right:14px;width:38px;height:38px}' +
		'.hio-kicker{margin-bottom:12px;font-size:.62rem}' +
		'.hio-title{font-size:2.15rem;padding-right:44px}' +
		'.hio-price{margin:8px 0 10px}.hio-price b{font-size:3.7rem}' +
		'.hio-rule{margin-bottom:14px}' +
		'.hio-text{margin-bottom:20px;font-size:.94rem}' +
		'.hio-pill{left:14px;bottom:14px;padding:6px 16px 6px 6px;gap:10px}' +
		'.hio-pill-price{width:40px;height:40px;font-size:1.05rem}' +
		'.hio-pill b{font-size:1rem}' +
		'}' +
		'@media (min-width:721px){.hio-photo{background-image:url(' + CONFIG.photo + '),linear-gradient(160deg,#EDE0CE,#C9A882)}}' +
		'@media (prefers-reduced-motion:reduce){.hio-backdrop,.hio-card,.hio-pill{transition:none}}';

	var style = document.createElement('style');
	style.id = 'hio-style';
	style.textContent = css;
	document.head.appendChild(style);

	var arrow =
		'<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
	var cross =
		'<svg viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg>';

	var root = document.createElement('div');
	root.className = 'hio';
	root.innerHTML =
		'<div class="hio-backdrop" data-hio-close hidden></div>' +
		'<div class="hio-card" role="dialog" aria-modal="true" aria-labelledby="hio-title" aria-describedby="hio-text" tabindex="-1" hidden>' +
		'<div class="hio-photo" aria-hidden="true"><span class="hio-photo-tag">HALE Advanced Aesthetics</span></div>' +
		'<div class="hio-body">' +
		'<button class="hio-close" type="button" aria-label="Close offer" data-hio-close>' + cross + '</button>' +
		'<p class="hio-kicker">New client offer</p>' +
		'<h2 class="hio-title" id="hio-title">Introductory <em>Facial</em></h2>' +
		'<div class="hio-price"><b><sup>$</sup>89</b><span>Introductory<br>price</span></div>' +
		'<div class="hio-rule" aria-hidden="true"></div>' +
		'<p class="hio-text" id="hio-text">Begin your skin journey at HALE with our $89 Introductory Facial.</p>' +
		'<a class="hio-cta" href="' + CONFIG.bookingUrl + '" target="_blank" rel="noopener" data-hio-book>Book Now ' + arrow + '</a>' +
		'<button class="hio-skip" type="button" data-hio-close>Maybe later</button>' +
		'</div>' +
		'</div>' +
		'<button class="hio-pill" type="button" aria-label="Open the $89 Introductory Facial offer" hidden>' +
		'<span class="hio-pill-price">$89</span>' +
		'<span><b>Introductory Facial</b><small>New client offer</small></span>' +
		'</button>';
	document.body.appendChild(root);

	var backdrop = root.querySelector('.hio-backdrop');
	var card = root.querySelector('.hio-card');
	var pill = root.querySelector('.hio-pill');
	var lastFocus = null;
	var isMobile = window.matchMedia('(max-width: 720px)');

	function show(el) {
		el.hidden = false;
		void el.offsetWidth; // start the transition from the hidden state
		el.classList.add('is-in');
	}
	function hide(el) {
		el.classList.remove('is-in');
		el.hidden = true;
	}

	function open() {
		lastFocus = document.activeElement;
		hide(pill);
		show(backdrop);
		show(card);
		if (!isMobile.matches) {
			try {
				card.focus({ preventScroll: true });
			} catch (e) {}
		}
		document.addEventListener('keydown', onKey);
	}

	function close() {
		setFlag();
		hide(card);
		hide(backdrop);
		document.removeEventListener('keydown', onKey);
		show(pill);
		if (lastFocus && lastFocus.focus && !isMobile.matches) {
			try {
				lastFocus.focus({ preventScroll: true });
			} catch (e) {}
		}
	}

	function onKey(e) {
		if (e.key === 'Escape') {
			close();
			return;
		}
		if (e.key === 'Tab') {
			var f = card.querySelectorAll('a[href],button');
			var first = f[0];
			var last = f[f.length - 1];
			if (e.shiftKey && (document.activeElement === first || document.activeElement === card)) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		}
	}

	root.addEventListener('click', function (e) {
		if (e.target.closest('[data-hio-close]')) close();
	});
	root.querySelector('[data-hio-book]').addEventListener('click', function () {
		close();
		if (window.gtag) {
			try {
				window.gtag('event', 'intro_facial_book_click', { event_category: 'promo' });
			} catch (e) {}
		}
	});
	pill.addEventListener('click', open);

	// First page of the visit: open right away. Later pages: just the small badge.
	if (getFlag()) show(pill);
	else open();
})();
