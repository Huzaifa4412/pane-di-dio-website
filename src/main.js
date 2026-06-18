import './style.css'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import logoUrl from '../images/logo.jpg'

gsap.registerPlugin(ScrollTrigger)

/* ============================================================
   Content — single source of truth for brand + copy
   ============================================================ */
const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Panetteria%20Pane%20di%20Dio&query_place_id=ChIJGwHCG7jDhkcR7ujk2ho9F2k'
const instagramUrl = 'https://www.instagram.com/pane.di.dio?igsh=M3JpeG14YWprOWs0'

const photos = {
  hero:
    'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=2200&q=85',
  bread:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1500&q=85',
  espresso:
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1400&q=85',
  pastry:
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1500&q=85',
  counter:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=85',
  table:
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85',
  croissants:
    'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=1400&q=85',
  coffee:
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85',
  oven:
    'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1500&q=85',
  storefront:
    'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1600&q=85',
}

const menu = [
  {
    label: 'Forno',
    title: 'Pane del giorno',
    text: 'Pagnotte, filoni e piccoli formati di semola e farine selezionate, sfornati ogni mattina.',
    image: photos.bread,
  },
  {
    label: 'Mattina',
    title: 'Colazione',
    text: 'Cornetti, brioches e dolci da banco per cominciare la giornata nel modo giusto.',
    image: photos.pastry,
  },
  {
    label: 'Banco',
    title: 'Espresso bar',
    text: 'Caffè, cappuccino e cremosi da bere al banco, in fretta o con calma.',
    image: photos.espresso,
  },
  {
    label: 'Forno',
    title: 'Lievito madre',
    text: 'Lievitati che seguono il tempo della stagione e la pazienza della pasta madre.',
    image: photos.counter,
  },
]

const ritual = [
  {
    time: '04:00',
    tag: 'Notte',
    title: 'Accendiamo il forno',
    text: 'Il quartiere dorme ancora. Si accende il forno e parte il primo impasto della giornata.',
    image: photos.counter,
    caption: 'Primo calore',
  },
  {
    time: '06:00',
    tag: 'Alba',
    title: 'Esce il primo pane',
    text: 'Pagnotte e filoni caldi, crosta dorata, e un profumo che arriva fino in strada.',
    image: photos.bread,
    caption: 'Pane fresco',
  },
  {
    time: '07:30',
    tag: 'Mattino',
    title: 'Colazione di quartiere',
    text: 'Cornetti appena sfornati e caffè per chi comincia presto, con la luce morbida del mattino.',
    image: photos.pastry,
    caption: 'Cornetti & caffè',
  },
  {
    time: '12:00',
    tag: 'Mezzogiorno',
    title: 'Pausa caffè',
    text: 'Un espresso veloce al banco e un momento di calore in mezzo alla giornata.',
    image: photos.espresso,
    caption: 'Pausa',
  },
  {
    time: '18:00',
    tag: 'Sera',
    title: 'Ultimo filone',
    text: 'Gli ultimi formati della giornata e il saluto di chi entra per domani.',
    image: photos.table,
    caption: 'Ultimo filone',
  },
]

const gallery = [
  { image: photos.bread, caption: 'Crosta' },
  { image: photos.espresso, caption: 'Crema' },
  { image: photos.croissants, caption: 'Cornetti' },
  { image: photos.counter, caption: 'Banco' },
  { image: photos.pastry, caption: 'Mattina' },
  { image: photos.oven, caption: 'Forno' },
  { image: photos.coffee, caption: 'Caffè' },
  { image: photos.table, caption: 'Pausa' },
]

const numeri = [
  {
    num: 5,
    decimals: 1,
    suffix: '',
    label: 'Valutazione Google',
    note: '8 recensioni · da verificare',
  },
  {
    num: 100,
    decimals: 0,
    suffix: '%',
    label: 'Pane sfornato fresco',
    note: 'ogni mattina, nel quartiere',
  },
  {
    num: 8,
    decimals: 0,
    suffix: '',
    label: 'Recensioni',
    note: 'su Google, in crescita',
  },
]

const marqueeWords = ['Pane fresco', 'Espresso', 'Cornetti', 'Colazione', 'Lievito madre', 'Caffè']

const renderMarquee = (alt) => {
  const item = marqueeWords
    .map((w) => `<span>${w}</span><i class="marquee-dot" aria-hidden="true"></i>`)
    .join('')
  return `<div class="marquee-row${alt ? ' marquee-row--alt' : ''}" aria-hidden="true">${item}${item}</div>`
}

/* ============================================================
   Markup
   ============================================================ */
document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#top">Vai al contenuto</a>

  <div class="loader" aria-hidden="true">
    <img class="loader-logo" src="${logoUrl}" alt="" />
    <span class="loader-word">Pane di Dio</span>
    <div class="loader-meta">
      <span>Milano</span>
      <span class="loader-bar"><i></i></span>
      <span>Via Valle Isorno, 8</span>
    </div>
  </div>

  <div class="cursor" aria-hidden="true"><span class="cursor-label"></span></div>

  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="#top" aria-label="Panetteria Pane di Dio — home">
        <img src="${logoUrl}" alt="Logo Panetteria Pane di Dio" />
        <span>Pane di Dio</span>
      </a>
      <nav aria-label="Navigazione principale">
        <a href="#rituale">Il rito</a>
        <a href="#menu">Banco</a>
        <a href="#atmosfera">Atmosfera</a>
        <a href="#ordina">Ordina</a>
      </nav>
      <a class="topbar-cta magnetic" href="${mapsUrl}" target="_blank" rel="noreferrer">Maps</a>
    </div>
    <div class="scroll-progress" aria-hidden="true"><i></i></div>
  </header>

  <main id="top">
    <!-- ============ HERO ============ -->
    <section class="hero on-dark" data-theme="dark">
      <div class="hero-bg" aria-hidden="true"><img src="${photos.hero}" alt="" /></div>
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="hero-grain" aria-hidden="true"></div>

      <div class="hero-inner">
        <div class="hero-top">
          <p class="eyebrow" data-fade>Panetteria &amp; Espresso Bar · Milano</p>
          <p class="hero-coords" data-fade>
            45.46° N<br />Via Valle Isorno, 8
          </p>
        </div>

        <div class="hero-main">
          <h1 class="hero-title">
          <span class="line-mask"><span class="line-inner">Pane <em>vivo.</em></span></span>
          <span class="line-mask"><span class="line-inner">Caffè <em>acceso.</em></span></span>
        </h1>

        <div class="hero-grid">
          <div>
            <p class="hero-text" data-fade>
              In Via Valle Isorno, Pane di Dio trasforma colazione, pane fresco
              e pausa caffè in un rito caldo di quartiere.
            </p>
            <div class="hero-actions" data-fade>
              <a class="btn btn-primary magnetic" href="${mapsUrl}" target="_blank" rel="noreferrer" data-cursor="Vai">
                Apri in Maps
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
              </a>
              <a class="btn magnetic" href="${instagramUrl}" target="_blank" rel="noreferrer" data-cursor="Vai">
                Instagram
              </a>
            </div>
          </div>

          <aside class="hero-side">
            <div class="hero-rating" data-fade>
              <b class="count" data-count="5" data-decimals="1">0.0</b>
              <div>
                <small>Su Google</small>
                <p>Dato indicato · verificabile live su Google Maps.</p>
              </div>
            </div>
            <span class="hero-cue" data-fade>
              Scorri <span class="cue-line"></span>
            </span>
          </aside>
        </div>
        </div>
      </div>
    </section>

    <!-- ============ MARQUEE ============ -->
    <section class="marquee" data-theme="light" aria-label="Specialità">
      ${renderMarquee(false)}
      ${renderMarquee(true)}
    </section>

    <!-- ============ MANIFESTO ============ -->
    <section class="manifesto" data-theme="light" id="manifesto">
      <div class="shell manifesto-wrap">
        <header class="manifesto-top">
          <p class="eyebrow reveal">La filosofia</p>
          <span class="manifesto-meta reveal">Milano · Via Valle Isorno</span>
        </header>

        <h2 class="manifesto-title">
          <span class="line-mask"><span class="line-inner">Un pane <em>fatto bene</em></span></span>
          <span class="line-mask"><span class="line-inner">è un piccolo atto</span></span>
          <span class="line-mask"><span class="line-inner">di cura per il <em>quartiere.</em></span></span>
        </h2>

        <div class="manifesto-divider" aria-hidden="true">
          <svg viewBox="0 0 120 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M60 2 C55 8, 45 12, 30 12 C18 12, 8 8, 2 2" stroke="currentColor" stroke-width="1" stroke-linecap="round" opacity="0.35"/>
            <path d="M60 2 C65 8, 75 12, 90 12 C102 12, 112 8, 118 2" stroke="currentColor" stroke-width="1" stroke-linecap="round" opacity="0.35"/>
            <circle cx="60" cy="12" r="2.5" fill="currentColor" opacity="0.5"/>
          </svg>
        </div>

        <div class="manifesto-body">
          <figure class="manifesto-figure">
            <div class="manifesto-media" data-clip>
              <img src="${photos.bread}" alt="Pagnotta di pane fresco dalla crosta dorata" loading="lazy" />
              <div class="manifesto-img-gradient"></div>
              <figcaption>Pane fresco · ogni mattina</figcaption>
            </div>
            <div class="stamp" aria-hidden="true">
              <svg class="stamp-ring" viewBox="0 0 140 140">
                <defs>
                  <path id="stampPath" fill="none" d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
                </defs>
                <text class="stamp-text">
                  <textPath href="#stampPath" startOffset="0">PANE FRESCO · OGNI MATTINA · MILANO · </textPath>
                </text>
              </svg>
              <span class="stamp-core">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              </span>
            </div>
          </figure>

          <div class="manifesto-text">
            <p class="manifesto-lede reveal">
              Pane di Dio nasce per questo: portare ogni mattina pane fresco,
              cornetti caldi e un caffè come si deve a Via Valle Isorno.
              Niente di più, niente di meno.
            </p>
            <p class="reveal">
              Crediamo che un quartiere si riconosca dai suoi profumi —
              dal pane esposto al mattino, dal caffè bevuto al banco,
              dal saluto di chi ti conosce per nome.
            </p>
            <div class="manifesto-sign reveal">
              <img src="${logoUrl}" alt="" />
              <span>Panetteria Pane di Dio · Milano</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ RITUAL — signature ============ -->
    <section class="ritual" data-theme="light" id="rituale">
      <div class="ritual-head">
        <p class="eyebrow reveal">Una giornata al forno</p>
        <h2 class="reveal">Dalla prima brace<br/>all'ultimo filone.</h2>
        <p class="lede reveal">
          Cinque momenti che riassumono una giornata da Pane di Dio —
          dal primo calore del forno al saluto della sera.
        </p>
      </div>
      <div class="ritual-pin">
        <div class="ritual-timeline" aria-hidden="true"></div>
        <ol class="ritual-list">
          ${ritual
            .map(
              (s, i) => `
              <li class="ritual-step" data-idx="${i}">
                <div class="ritual-step-inner">
                  <div class="ritual-visual">
                    <figure class="ritual-figure">
                      <img src="${s.image}" alt="${s.caption}" loading="lazy" />
                      <div class="ritual-img-overlay"></div>
                      <figcaption>${s.caption}</figcaption>
                    </figure>
                    <div class="ritual-time-badge">
                      <time class="ritual-time">${s.time}</time>
                      <span class="ritual-tag">${s.tag}</span>
                    </div>
                  </div>
                  <div class="ritual-content">
                    <h3 class="ritual-title">${s.title}</h3>
                    <p>${s.text}</p>
                  </div>
                </div>
              </li>`,
            )
            .join('')}
        </ol>
      </div>
    </section>

    <!-- ============ MENU — Al banco ============ -->
    <section class="menu on-dark" data-theme="dark" id="menu">
      <div class="menu-head">
        <p class="eyebrow reveal">Al banco</p>
        <h2 class="reveal">Quattro motivi chiari per fermarsi.</h2>
      </div>

      <div class="menu-stage">
        <div class="menu-preview reveal" data-fade>
          <img id="menuPreviewImg" src="${menu[0].image}" alt="Anteprima prodotti della panetteria" />
          <div class="preview-caption">
            <span data-preview-label>${menu[0].label}</span>
            <b data-preview-title>${menu[0].title}</b>
          </div>
        </div>

        <div class="menu-rows">
          ${menu
            .map(
              (item, i) => `
              <button class="menu-row magnetic" type="button"
                data-image="${item.image}" data-label="${item.label}" data-title="${item.title}">
                <span class="menu-row-index">${String(i + 1).padStart(2, '0')}</span>
                <span class="menu-row-main">
                  <b>${item.title}</b>
                  <span>${item.label}</span>
                  <p>${item.text}</p>
                </span>
              </button>`,
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- ============ GALLERY — Atmosfera ============ -->
    <section class="gallery on-dark" data-theme="dark" id="atmosfera">
      <div class="gallery-head">
        <p class="eyebrow reveal">Atmosfera</p>
        <h2 class="reveal">Il bancone, la luce,<br/>il mattino.</h2>
        <p class="gallery-subtitle reveal">
          Ogni angolo racconta una storia — dalla luce che entra al bancone
          al profumo del pane appena sfornato.
        </p>
      </div>
      <div class="gallery-grid">
        ${gallery
          .map(
            (g) => `
            <figure class="gallery-item" data-clip>
              <img src="${g.image}" alt="${g.caption} — Panetteria Pane di Dio" loading="lazy" />
              <div class="gallery-overlay"></div>
              <figcaption>${g.caption}</figcaption>
            </figure>`,
          )
          .join('')}
      </div>
    </section>

    <!-- ============ ORDINA / CONTATTACI ============ -->
    <section class="contact on-dark" data-theme="dark" id="ordina">
      <div class="contact-inner">
        <div class="contact-head">
          <p class="eyebrow reveal">Ordina ora</p>
          <h2 class="reveal">Come vuoi<br/>il tuo pane?</h2>
          <p class="contact-subtitle reveal">
            Prenota per WhatsApp, chiamaci o passa direttamente al banco.
            Scegli il metodo che preferisci.
          </p>
        </div>

        <div class="contact-cards">
          <a class="contact-card contact-card--primary reveal" href="https://wa.me/3900000000000?text=Vorrei%20ordinare%20pane%20fresco" target="_blank" rel="noreferrer" data-cursor="Ordina">
            <div class="contact-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/>
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1zm0 0a5 5 0 0 0 5 5m0 0a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1h1z"/>
              </svg>
            </div>
            <div class="contact-card-body">
              <span class="contact-card-label">WhatsApp</span>
              <span class="contact-card-action">Scrivici un messaggio</span>
            </div>
            <span class="contact-card-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            </span>
          </a>

          <a class="contact-card reveal" href="tel:+390000000000" data-cursor="Chiama">
            <div class="contact-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div class="contact-card-body">
              <span class="contact-card-label">Telefono</span>
              <span class="contact-card-action">Chiamaci direttamente</span>
            </div>
            <span class="contact-card-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            </span>
          </a>

          <a class="contact-card reveal" href="${instagramUrl}" target="_blank" rel="noreferrer" data-cursor="Segui">
            <div class="contact-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="5"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </div>
            <div class="contact-card-body">
              <span class="contact-card-label">Instagram</span>
              <span class="contact-card-action">@pane.di.dio</span>
            </div>
            <span class="contact-card-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            </span>
          </a>
        </div>

        <div class="contact-info reveal">
          <div class="contact-info-item">
            <span class="contact-info-label">Indirizzo</span>
            <span class="contact-info-value">Via Valle Isorno, 8 — Milano</span>
          </div>
          <div class="contact-info-item">
            <span class="contact-info-label">Orari</span>
            <span class="contact-info-value">Mattina presto, ogni giorno</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ NUMERI ============ -->
    <section class="numeri" data-theme="light">
      <div class="numeri-grid">
        ${numeri
          .map(
            (n) => `
            <div class="stat">
              <span class="stat-num count" data-count="${n.num}" data-decimals="${n.decimals}" data-suffix="${n.suffix}">0</span>
              <span class="stat-label">${n.label}</span>
              <span class="stat-note">${n.note}</span>
            </div>`,
          )
          .join('')}
      </div>
    </section>

    <!-- ============ VISITA ============ -->
    <section class="visit on-dark" data-theme="dark" id="visita">
      <div class="visit-inner">
        <div>
          <p class="eyebrow reveal">Visita</p>
          <h2 class="visit-title reveal">Vieni a trovarci.</h2>
        </div>
        <div class="visit-details">
          <dl>
            <div class="visit-row reveal">
              <dt>Indirizzo</dt>
              <dd>Via Valle Isorno, 8 — Milano</dd>
            </div>
            <div class="visit-row reveal">
              <dt>Orari</dt>
              <dd><span class="pending">Da confermare</span></dd>
            </div>
            <div class="visit-row reveal">
              <dt>Telefono</dt>
              <dd><span class="pending">Da confermare</span></dd>
            </div>
            <div class="visit-row reveal">
              <dt>Instagram</dt>
              <dd><a href="${instagramUrl}" target="_blank" rel="noreferrer">@pane.di.dio</a></dd>
            </div>
          </dl>
          <div class="visit-actions reveal">
            <a class="btn btn-primary magnetic" href="${mapsUrl}" target="_blank" rel="noreferrer" data-cursor="Vai">
              Apri su Maps
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </a>
            <a class="btn magnetic" href="${instagramUrl}" target="_blank" rel="noreferrer" data-cursor="Vai">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ============ FOOTER ============ -->
  <footer class="footer on-dark" data-theme="dark">
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-col">
          <img src="${logoUrl}" alt="Logo Panetteria Pane di Dio" width="56" height="56"
            style="width:56px;height:56px;border-radius:50%;object-fit:cover;margin-bottom:16px;" />
          <p>Panetteria &amp; espresso bar a Milano. Pane fresco, colazione e un caffè come si deve, ogni mattina.</p>
        </div>
        <div class="footer-col">
          <h4>Esplora</h4>
          <a href="#rituale">Il rito</a>
          <a href="#menu">Al banco</a>
          <a href="#atmosfera">Atmosfera</a>
          <a href="#ordina">Ordina</a>
        </div>
        <div class="footer-col">
          <h4>Contatti</h4>
          <p>Via Valle Isorno, 8<br />Milano, Italia</p>
          <a href="${instagramUrl}" target="_blank" rel="noreferrer">@pane.di.dio</a>
          <a href="${mapsUrl}" target="_blank" rel="noreferrer">Google Maps</a>
        </div>
        <div class="footer-col">
          <h4>Nota</h4>
          <p>Orari, telefono e recensioni saranno confermati dal cliente. Le foto sono temporanee.</p>
        </div>
      </div>

      <div class="footer-word" aria-hidden="true">Pane&nbsp;di&nbsp;Dio</div>

      <div class="footer-base">
        <span>© 2026 Panetteria Pane di Dio · Milano</span>
        <span>Concept &amp; sviluppo — SyenxaTech</span>
      </div>
    </div>
  </footer>

  <nav class="dock" aria-label="Azioni rapide">
    <a href="${mapsUrl}" target="_blank" rel="noreferrer">Maps</a>
    <a href="${instagramUrl}" target="_blank" rel="noreferrer">Instagram</a>
  </nav>
`

/* ============================================================
   Setup
   ============================================================ */
const html = document.documentElement

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = window.matchMedia('(pointer: fine)').matches
// ?static=1 — render everything visible at natural heights (no motion, no pinning).
// Useful for screenshots / static preview. Not part of the normal UX.
const staticMode = new URLSearchParams(location.search).has('static')
if (!staticMode) html.classList.add('js')
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel))
const qs = (sel, root = document) => root.querySelector(sel)

function finalizeCounters() {
  qsa('.count').forEach((el) => {
    const target = Number(el.dataset.count)
    const decimals = Number(el.dataset.decimals || 0)
    const suffix = el.dataset.suffix || ''
    el.textContent = target.toFixed(decimals) + suffix
  })
}

/* Menu preview swap — interaction, works with or without motion */
function setupMenuPreview() {
  const previewImg = qs('#menuPreviewImg')
  const labelEl = qs('[data-preview-label]')
  const titleEl = qs('[data-preview-title]')
  const rows = qsa('.menu-row')

  const select = (row) => {
    if (previewImg) previewImg.src = row.dataset.image
    if (labelEl) labelEl.textContent = row.dataset.label
    if (titleEl) titleEl.textContent = row.dataset.title
    rows.forEach((r) => r.classList.toggle('is-selected', r === row))
  }

  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => select(row))
    row.addEventListener('focus', () => select(row))
  })
}

function setupMotion() {
  const lenis = new Lenis({
    duration: 1.1,
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 0.9,
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  gsap.defaults({ ease: 'power3.out' })

  /* ---- Intro / loader ---- */
  const intro = gsap.timeline()
  intro
    .to('.loader-bar > i', { width: '100%', duration: 0.7, ease: 'power1.inOut' }, 0)
    .to(['.loader-word', '.loader-logo'], { y: -14, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0.75)
    .to(
      '.loader',
      {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.9,
        ease: 'power4.inOut',
        onComplete: () => qs('.loader')?.remove(),
      },
      1.05,
    )
    .from('.topbar-inner', { y: -30, opacity: 0, duration: 0.7 }, '-=0.55')
    .from('.hero-bg img', { scale: 1.25, duration: 1.7, ease: 'power2.out' }, '-=1.25')
    .to('.hero-title .line-inner', { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12 }, '-=1.15')
    .fromTo(
      '.hero [data-fade]',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 },
      '-=0.7',
    )

  /* ---- Scroll progress ---- */
  gsap.to('.scroll-progress > i', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
  })

  /* ---- Hero parallax ---- */
  gsap.to('.hero-bg img', {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
  })

  /* ---- Marquee ---- */
  gsap.to('.marquee-row:not(.marquee-row--alt)', {
    xPercent: -50,
    repeat: -1,
    duration: 32,
    ease: 'none',
  })
  gsap.fromTo(
    '.marquee-row--alt',
    { xPercent: -50 },
    { xPercent: 0, repeat: -1, duration: 40, ease: 'none' },
  )

  /* ---- Generic reveals ---- */
  qsa('.reveal').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 38, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      },
    )
  })

  /* ---- Manifesto line reveal ---- */
  gsap.to('.manifesto-title .line-inner', {
    yPercent: 0,
    duration: 1,
    ease: 'power4.out',
    stagger: 0.12,
    scrollTrigger: { trigger: '.manifesto-title', start: 'top 80%', once: true },
  })

  /* ---- Ritual: staggered card reveals ---- */
  qsa('.ritual-step').forEach((step, i) => {
    const isEven = i % 2 === 1
    gsap.fromTo(
      step,
      { opacity: 0, y: 48, x: isEven ? 32 : -32 },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: step,
          start: 'top 85%',
          once: true,
        },
      },
    )
  })

  /* ---- Menu rows reveal ---- */
  gsap.fromTo(
    '.menu-row',
    { x: 40, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.08,
      scrollTrigger: { trigger: '.menu-rows', start: 'top 80%', once: true },
    },
  )

  /* ---- Clip reveal (gallery figures + manifesto image) ---- */
  qsa('[data-clip]').forEach((fig) => {
    const img = fig.querySelector('img')
    gsap.fromTo(
      fig,
      { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
      {
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: fig, start: 'top 88%', once: true },
      },
    )
    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.3 },
        {
          scale: 1,
          duration: 1.4,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: fig, start: 'top 88%', once: true },
        },
      )
    }
  })

  /* ---- Counters ---- */
  qsa('.count').forEach((el) => {
    const target = Number(el.dataset.count)
    const decimals = Number(el.dataset.decimals || 0)
    const suffix = el.dataset.suffix || ''
    const obj = { val: 0 }
    gsap.to(obj, {
      val: target,
      duration: 1.4,
      ease: 'power2.out',
      snap: { val: decimals ? 0.1 : 1 },
      onUpdate: () => {
        el.textContent = obj.val.toFixed(decimals) + suffix
      },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
  })

  /* ---- Topbar theme follows section under it ---- */
  const topbar = qs('.topbar')
  const themed = qsa('[data-theme]')
  const themeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          topbar.classList.toggle('is-light', entry.target.dataset.theme === 'light')
        }
      })
    },
    { rootMargin: '-70px 0px -85% 0px', threshold: 0 },
  )
  themed.forEach((s) => themeObserver.observe(s))

  /* ---- Custom cursor + magnetic (fine pointer only) ---- */
  if (finePointer) {
    const cursor = qs('.cursor')
    const cursorLabel = qs('.cursor-label')
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' })

    window.addEventListener('mousemove', (e) => {
      cursor.classList.add('is-visible')
      xTo(e.clientX)
      yTo(e.clientY)
    })

    qsa('.magnetic').forEach((item) => {
      const mx = gsap.quickTo(item, 'x', { duration: 0.3, ease: 'power3.out' })
      const my = gsap.quickTo(item, 'y', { duration: 0.3, ease: 'power3.out' })
      item.addEventListener('mousemove', (e) => {
        const r = item.getBoundingClientRect()
        mx((e.clientX - r.left - r.width / 2) * 0.25)
        my((e.clientY - r.top - r.height / 2) * 0.3)
        cursor.classList.add('is-active')
        if (cursorLabel && item.dataset.cursor) cursorLabel.textContent = item.dataset.cursor
      })
      item.addEventListener('mouseleave', () => {
        mx(0)
        my(0)
        cursor.classList.remove('is-active')
        if (cursorLabel) cursorLabel.textContent = ''
      })
    })
  }

  window.addEventListener('load', () => ScrollTrigger.refresh())
}

/* ============================================================
   Boot
   ============================================================ */
setupMenuPreview()

if (staticMode) {
  html.classList.add('static')
  qs('.loader')?.remove()
  finalizeCounters()
} else if (reduceMotion) {
  qs('.loader')?.remove()
  finalizeCounters()
} else {
  try {
    setupMotion()
  } catch (err) {
    console.error('Motion setup failed, falling back to static:', err)
    html.classList.add('reduce-motion')
    qs('.loader')?.remove()
    finalizeCounters()
    qsa('[data-fade], .reveal, .line-inner').forEach((el) => {
      el.style.opacity = 1
      el.style.transform = 'none'
    })
    qsa('[data-clip]').forEach((el) => {
      el.style.opacity = 1
      el.style.clipPath = 'none'
    })
  }
}
