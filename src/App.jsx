import { useEffect, useRef, useState } from 'react';
import { Sparkles, Shuffle, MessageCircle, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { splashMarkup } from './splashMarkup';

const FLAVORS = [
  {
    name: 'Anaar',
    tag: 'Tangy & Rich',
    desc: 'Juicy pomegranate, rich Medjool dates and crisp crunch.',
    spec: 'Pomegranate + Medjool Dates + Crunch',
    bg: '#C8577A',
    accent: '#FFD3DF',
    img: '/Anaar copy.png',
  },
  {
    name: 'Aam',
    tag: 'Tropical Sun',
    desc: 'Sun-ripened mango, soft dates and tropical zest.',
    spec: 'Mango + Medjool Dates + Tropical Zest',
    bg: '#E8A07A',
    accent: '#FFF4EA',
    img: '/aam copy.png',
  },
  {
    name: 'Apple Cinnamon',
    tag: 'Warm Spice',
    desc: 'Crisp apple, warm cinnamon and sweet dates.',
    spec: 'Apple + Cinnamon + Medjool Dates',
    bg: '#9C84C8',
    accent: '#F3ECFF',
    img: '/Apple cinnamon copy.png',
  },
  {
    name: 'Chilli Lemon Guava',
    tag: 'Bold Kick',
    desc: 'Tangy guava, zesty lemon, chilli kick and dates.',
    spec: 'Guava + Lemon + Chilli + Medjool Dates',
    bg: '#6B9E78',
    accent: '#E3F7E8',
    img: '/Chilli lemon Guava copy.png',
  },
];

const ALL_FLAVORS = [
  { name: 'Anaar', cat: 'Fruity', tag: 'Tangy & Rich', desc: 'Juicy pomegranate, rich Medjool dates and crisp crunch.', img: '/Anaar copy.png' },
  { name: 'Aam', cat: 'Fruity', tag: 'Tropical Sun', desc: 'Sun-ripened mango, soft dates and tropical zest.', img: '/aam copy.png' },
  { name: 'Apple Cinnamon', cat: 'Spiced', tag: 'Warm Spice', desc: 'Crisp apple, warm cinnamon and sweet dates.', img: '/Apple cinnamon copy.png' },
  { name: 'Chilli Lemon Guava', cat: 'Spiced', tag: 'Bold Kick', desc: 'Tangy guava, zesty lemon, chilli kick and dates.', img: '/Chilli lemon Guava copy.png' },
  { name: 'Strawberry Mint', cat: 'Fruity', tag: 'Fresh Berry', desc: 'Sweet strawberries, garden mint and soft dates.', img: '/Anaar copy.png' },
  { name: 'Pineapple Ginger', cat: 'Spiced', tag: 'Zesty', desc: 'Golden pineapple with a warm ginger finish.', img: '/aam copy.png' },
  { name: 'Blackcurrant', cat: 'Fruity', tag: 'Deep Berry', desc: 'Bold blackcurrant paired with rich Medjool dates.', img: '/Anaar copy.png' },
  { name: 'Orange Zest', cat: 'Fruity', tag: 'Citrus', desc: 'Bright Nagpur orange peel and sweet dates.', img: '/aam copy.png' },
  { name: 'Cardamom Rose', cat: 'Spiced', tag: 'Royal', desc: 'Fragrant green elaichi, rose petals and dates.', img: '/Apple cinnamon copy.png' },
  { name: 'Masala Chai', cat: 'Spiced', tag: 'Aromatic', desc: 'Warm chai spices blended into chewy date bites.', img: '/Apple cinnamon copy.png' },
  { name: 'Roasted Almond', cat: 'Nutty & Classic', tag: 'Crunchy', desc: 'Whole roasted almonds folded into caramel-like dates.', img: '/Apple cinnamon copy.png' },
  { name: 'Pistachio Saffron', cat: 'Nutty & Classic', tag: 'Kesar Pista', desc: 'Crunchy pistachios and Kashmiri saffron.', img: '/Chilli lemon Guava copy.png' },
  { name: 'Dark Cocoa Hazelnut', cat: 'Nutty & Classic', tag: 'Choco', desc: '70% dark cocoa, roasted hazelnuts and dates.', img: '/Apple cinnamon copy.png' },
  { name: 'Coconut Lime', cat: 'Fruity', tag: 'Island', desc: 'Toasted coconut flakes with a zesty lime twist.', img: '/Chilli lemon Guava copy.png' },
  { name: 'Blueberry Chia', cat: 'Fruity', tag: 'Superfood', desc: 'Wild blueberries, chia seeds and natural dates.', img: '/Anaar copy.png' },
  { name: 'Peanut Butter Crunch', cat: 'Nutty & Classic', tag: 'Protein', desc: 'Creamy roasted peanut butter with date sweetness.', img: '/aam copy.png' },
  { name: 'Fig & Walnut', cat: 'Nutty & Classic', tag: 'Classic', desc: 'Sun-dried figs, crunchy walnuts and Medjool dates.', img: '/Apple cinnamon copy.png' },
  { name: 'Salted Caramel Date', cat: 'Nutty & Classic', tag: 'Bestseller', desc: 'Sea salt flakes and naturally caramel-rich dates.', img: '/aam copy.png' },
];

const CATEGORIES = ['All', 'Fruity', 'Spiced', 'Nutty & Classic'];

const BOX_SIZES = [
  { label: 'Single Pack', price: 299 },
  { label: 'Duo Pack', price: 549 },
  { label: '4-Pack Box', price: 999 },
];

const REVIEWS = [
  { quote: '"Chilli Lemon Guava is unreal — sweet dates with a tangy, spicy kick. My new 4 pm desk snack."', author: '— Priya M., Mumbai' },
  { quote: '"Finally a snack with zero refined sugar that actually tastes like real mango and pomegranate."', author: '— Aarav K., Bengaluru' },
  { quote: '"Apple Cinnamon feels like dessert without the crash. I keep a pack in my gym bag every day."', author: '— Sana R., Delhi' },
];

const FAQS = [
  { q: 'Are there any added sugars or preservatives?', a: 'Never. All sweetness comes naturally from whole Medjool dates and real fruit, with zero refined sugar or artificial preservatives.' },
  { q: 'How long do the packs stay fresh?', a: 'Each pack is freshly sealed and stays delicious for up to 6 months in a cool, dry place.' },
  { q: 'Are all 18 flavors vegan and gluten-free?', a: 'Yes! Every Dates Delight pack is 100% plant-based, dairy-free, and naturally gluten-free.' },
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'flavors', label: 'Flavors' },
  { id: 'about', label: 'About' },
  { id: 'build', label: 'Build' },
  { id: 'contact', label: 'Contact' },
];

const decay = (k, T) => (t) => (Math.exp(-k * t) - Math.exp(-k * T)) / (1 - Math.exp(-k * T));
const tf = (x, y, r) => `translate(${x}px,${y}px) rotate(${r}deg)`;

function curve(el, delay, T, fn) {
  const ms = T * 1000;
  const n = Math.ceil(ms / 20);
  const k = [];
  for (let i = 0; i <= n; i++) {
    const t = Math.min(i * 20, ms);
    k.push({ offset: t / ms, transform: fn(t / 1000) });
  }
  return el.animate(k, { delay, duration: ms, fill: 'both' });
}

const fade = (el, delay, duration, y) =>
  el.animate(
    [{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }],
    { delay, duration, fill: 'both', easing: 'cubic-bezier(.2,.75,.25,1)' }
  );

export default function App() {
  const [page, setPage] = useState('home');
  const [cur, setCur] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [splashUp, setSplashUp] = useState(false);
  const [splashHidden, setSplashHidden] = useState(false);
  const [items, setItems] = useState([]);
  const [boxFlavor, setBoxFlavor] = useState(0);
  const [boxPrice, setBoxPrice] = useState(299);
  const [addedKey, setAddedKey] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [subscribed, setSubscribed] = useState(false);
  const [activeCat, setActiveCat] = useState('All');
  const [contactSent, setContactSent] = useState(false);
  const [moodOpen, setMoodOpen] = useState(false);
  const [moodIdx, setMoodIdx] = useState(0);
  const [moodSpin, setMoodSpin] = useState(false);

  const spinKhajur = () => {
    setMoodSpin(true);
    setTimeout(() => {
      setMoodIdx(Math.floor(Math.random() * ALL_FLAVORS.length));
      setMoodSpin(false);
    }, 600);
  };

  const heroRef = useRef(null);
  const bgARef = useRef(null);
  const bgBRef = useRef(null);
  const curRef = useRef(0);
  const readyRef = useRef(false);
  const seenRef = useRef(true);
  const timerRef = useRef(null);
  const runRef = useRef(null);
  const introRef = useRef([]);

  const reduce = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stacked = typeof window !== 'undefined' && matchMedia('(max-width:820px),(orientation:portrait) and (max-aspect-ratio:100/115),(orientation:landscape) and (max-height:500px)');

  const totalCount = items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = items.reduce((s, i) => s + i.qty * i.price, 0);

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const paint = (i) => {
    document.documentElement.style.setProperty('--c', FLAVORS[i].bg);
    document.documentElement.style.setProperty('--accent', FLAVORS[i].accent);
    setCur(i);
  };

  const finish = () => {
    if (!runRef.current) return;
    const { from, to, anims, t } = runRef.current;
    runRef.current = null;
    clearTimeout(t);
    paint(to);
    if (bgARef.current) bgARef.current.style.setProperty('--bc', FLAVORS[to].bg);
    document.querySelectorAll(`.small.s${from}, .big.s${from}`).forEach((b) => b.classList.remove('on'));
    anims.forEach((a) => a.cancel());
  };

  const schedule = (ms = 3030) => {
    clearTimeout(timerRef.current);
    if (reduce || document.hidden || !readyRef.current || !seenRef.current) return;
    timerRef.current = setTimeout(() => go(1), ms);
  };

  const go = (dir) => {
    if (!readyRef.current) return;
    finish();
    introRef.current.forEach((a) => a.cancel());
    introRef.current = [];
    const from = curRef.current;
    const to = (curRef.current = (from + dir + 4) % 4);
    const logoEl = document.querySelector('.nav-logo');
    const u = logoEl ? logoEl.offsetWidth / (stacked.matches ? 118 : 170) : 1;
    const anims = [];

    document.querySelectorAll(`.small.s${to}, .big.s${to}`).forEach((b) => b.classList.add('on'));
    const mine = { from, to, anims };
    runRef.current = mine;

    if (reduce) {
      finish();
      return;
    }

    [document.querySelector(`.small.s${from}`), document.querySelector(`.big.s${from}`)].forEach((b, i) => {
      if (!b) return;
      const r = b.getBoundingClientRect();
      const out = dir > 0 ? -(r.bottom + 40) : innerHeight - r.top + 40;
      const rest = i ? -12 : -8;
      const tilt = i ? 10 : -8;
      const side = (i ? 15 : -50) * u;
      anims.push(curve(b, i * 15, 0.28, (t) => {
        const p = t / 0.28;
        const q = p ** 1.5;
        return tf(side * q, out * q, rest + tilt * p);
      }));
    });

    const e = decay(7.5, 0.75);
    [document.querySelector(`.small.s${to}`), document.querySelector(`.big.s${to}`)].forEach((b, i) => {
      if (!b) return;
      const r = b.getBoundingClientRect();
      const start = dir > 0 ? innerHeight - r.top + 10 : -(r.bottom + 10);
      const rest = i ? -12 : -8;
      const x = (i ? -25 : 53) * u;
      const tilt = i ? -8 : 6;
      anims.push(curve(b, i ? 150 : 120, 0.75, (t) => tf(x * e(t), start * e(t), rest + tilt * e(t))));
    });

    if (bgBRef.current) {
      bgBRef.current.style.setProperty('--bc', FLAVORS[to].bg);
      anims.push(bgBRef.current.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 470, duration: 230, easing: 'ease-in-out', fill: 'both' }));
    }
    mine.t = setTimeout(() => paint(to), 470);
    Promise.all(anims.map((a) => a.finished)).then(() => {
      if (runRef.current === mine) finish();
    }, () => { });
    schedule();
  };

  const loadHero = () => {
    const logoEl = document.querySelector('.nav-logo');
    const u = logoEl ? logoEl.offsetWidth / (stacked.matches ? 118 : 170) : 1;
    const a = introRef.current;
    const slow = decay(4.6, 0.9);
    const word = decay(5.5, 1);
    const small = document.querySelector('.small.s0');
    const big = document.querySelector('.big.s0');
    const w1i = document.querySelector('#w1 i');
    const w2i = document.querySelector('#w2 i');
    if (!w1i || !w2i || !small || !big) return;
    const r1 = w1i.getBoundingClientRect();
    const r2 = w2i.getBoundingClientRect();
    const x1 = -r1.right - 4;
    const x2 = innerWidth - r2.left + 4;

    a.push(document.querySelector('#bloom').animate([{ opacity: 1, transform: 'scale(1.06)' }, { opacity: 0, transform: 'scale(.86)' }], { duration: 260, fill: 'both', easing: 'cubic-bezier(.3,.6,.3,1)' }));
    a.push(logoEl.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 167, duration: 300, fill: 'both', easing: 'ease-out' }));
    document.querySelectorAll('.links a, .links button').forEach((el, i) => a.push(fade(el, 233 + 67 * i, 350, 6)));
    a.push(curve(document.querySelector('#w1'), 233, 1, (t) => `translateX(${x1 * word(t)}px)`));
    a.push(curve(document.querySelector('#w2'), 300, 1, (t) => `translateX(${x2 * word(t)}px)`));

    const rise = (el, delay, L, x, r0, dr) => {
      const y0 = innerHeight - el.getBoundingClientRect().top + 10;
      a.push(curve(el, delay, 0.9, (t) => {
        const s = slow(t);
        return tf(x * u * s, (y0 - L * u) * Math.exp(-14 * t) + L * u * s, r0 + dr * s);
      }));
    };
    rise(small, 400, 160, 53, -8, 6);
    rise(big, 430, 60, -25, -12, -8);
    a.push(fade(document.querySelector('.para'), 567, 420, 8));
    document.querySelectorAll('.ic').forEach((el, i) => a.push(fade(el, 700 + 67 * i, 320, 6)));
    [['.back', 733], ['h1', 733], ['.spec', 867], ['.pills', 967], ['.buy', 1033]].forEach(([s, d]) => {
      const el = document.querySelector(s);
      if (el) a.push(fade(el, d, 420, 14));
    });
    document.documentElement.classList.remove('pre');
    a.forEach((x) => x.finished.then(() => x.cancel(), () => { }));
  };

  const leaveSplash = () => {
    setSplashUp(true);
    setTimeout(() => {
      setSplashHidden(true);
      if (!reduce) {
        loadHero();
        schedule(3600);
      } else {
        document.documentElement.classList.remove('pre');
      }
    }, 1150);
  };

  useEffect(() => {
    const spTimer = setTimeout(leaveSplash, 3900);
    Promise.race([
      Promise.all([
        document.fonts.load('100px "League Gothic"'),
        document.fonts.load('500 16px Manrope'),
        document.fonts.load('40px "Kaushan Script"'),
      ]).catch(() => { }),
      new Promise((r) => setTimeout(r, 1200)),
    ]).then(() => {
      readyRef.current = true;
    });
    return () => clearTimeout(spTimer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (page !== 'home') {
      clearTimeout(timerRef.current);
      return;
    }
    const heroObs = new IntersectionObserver(
      ([e]) => {
        seenRef.current = e.intersectionRatio > 0.35;
        if (seenRef.current) schedule();
        else clearTimeout(timerRef.current);
      },
      { threshold: [0, 0.35, 0.6] }
    );
    if (heroRef.current) heroObs.observe(heroRef.current);

    return () => {
      clearTimeout(timerRef.current);
      heroObs.disconnect();
    };
  }, [page]);

  useEffect(() => {
    const revObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            revObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));
    return () => revObs.disconnect();
  }, [page, activeCat]);

  const flyToCart = (el, src) => {
    if (reduce || !el) return;
    const r = el.getBoundingClientRect();
    const targetEl = document.querySelector('.navbar .cart');
    if (!targetEl) return;
    const target = targetEl.getBoundingClientRect();
    const f = document.createElement('img');
    f.src = src;
    f.className = 'fly-img';
    f.style.left = `${r.left + r.width / 2 - 32}px`;
    f.style.top = `${r.top + r.height / 2 - 32}px`;
    document.body.appendChild(f);
    f.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        {
          transform: `translate(${target.left + target.width / 2 - (r.left + r.width / 2)}px,${target.top + target.height / 2 - (r.top + r.height / 2)}px) scale(.25)`,
          opacity: 0.2,
        },
      ],
      { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }
    ).finished.then(() => {
      f.remove();
      targetEl.classList.remove('cart-bump');
      void targetEl.offsetWidth;
      targetEl.classList.add('cart-bump');
    });
  };

  const getQty = (name, price) => items.find((i) => i.id === `${name}-${price}`)?.qty || 0;

  const updateQty = (name, price, delta, img, srcEl) => {
    const id = `${name}-${price}`;
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === id);
      if (idx > -1) {
        return prev
          .map((x, i) => (i === idx ? { ...x, qty: x.qty + delta } : x))
          .filter((x) => x.qty > 0);
      }
      if (delta > 0) return [...prev, { id, name, qty: delta, price, img }];
      return prev;
    });
    if (delta > 0 && srcEl) flyToCart(srcEl, img);
  };

  const renderPackControl = (name, price, img, label = 'Add to basket') => {
    const q = getQty(name, price);
    if (q === 0) {
      return (
        <button className="btn" onClick={(e) => updateQty(name, price, 1, img, e.currentTarget)}>
          {label}
        </button>
      );
    }
    return (
      <div className="card-step" aria-label={`${name} quantity`}>
        <button aria-label={`Remove one ${name}`} onClick={() => updateQty(name, price, -1, img)}>
          &minus;
        </button>
        <span>{q}</span>
        <button aria-label={`Add one more ${name}`} onClick={(e) => updateQty(name, price, 1, img, e.currentTarget)}>
          +
        </button>
      </div>
    );
  };

  const orderOnWhatsApp = () => {
    if (!items.length) {
      alert('Your basket is empty! Add some Dates Delight packs first.');
      return;
    }
    const lines = items.map((it, idx) => `${idx + 1}. ${it.name} × ${it.qty} = ₹${it.qty * it.price}`);
    const text = `Hello Dates Delight! I would like to place an order:\n\n${lines.join('\n')}\n\nTotal: ₹${totalPrice}\n\nPlease confirm my order.`;
    window.open(`https://wa.me/917223861653?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const renderFooter = () => (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/DD logo.png" alt="Dates Delight" />
          <p>Handcrafted Medjool khajur packs blended with real fruits, roasted nuts, and warm spices. Zero refined sugar, 100% guilt-free snacking.</p>
          <div className="footer-pills">
            {FLAVORS.map((f) => (
              <button key={f.name} className="footer-pill" onClick={() => navigate('flavors')}>{f.name}</button>
            ))}
            <button className="footer-pill" onClick={() => navigate('flavors')}>+14 More</button>
          </div>
        </div>
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <button onClick={() => navigate(n.id)}>{n.label}</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><MapPin size={15} /> 12 Orchard Lane, Mumbai</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Phone size={15} /> <a href="tel:+917223861653">+91 72238 61653</a></li>
            <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Mail size={15} /> <a href="mailto:hello@datesdelight.in">hello@datesdelight.in</a></li>
            <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Clock size={15} /> Mon&ndash;Sun, 9 am &ndash; 9 pm</li>
            <li style={{ marginTop: 6 }}>
              <a
                href="https://wa.me/917223861653"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-pill"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}
              >
                <MessageCircle size={14} /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Fresh Drops</h4>
          <form
            className="news"
            style={{ margin: 0, justifyContent: 'flex-start' }}
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
              e.currentTarget.reset();
            }}
          >
            <input type="email" placeholder="Your email" required aria-label="Email address" />
            <button className="btn" type="submit">{subscribed ? 'Subscribed ✓' : 'Join'}</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; 2026 Dates Delight. All rights reserved.</span>
        <span>Guilt-Free Khajur Club &bull; Zero Refined Sugar &bull; Made in India</span>
      </div>
      <div className="footer-giant" aria-hidden="true">DATES DELIGHT</div>
    </footer>
  );

  return (
    <>
      {!splashHidden && (
        <div
          id="splash"
          className={splashUp ? 'up' : ''}
          role="button"
          tabIndex={0}
          aria-label="Dates Delight — click to enter"
          onClick={leaveSplash}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              leaveSplash();
            }
          }}
          dangerouslySetInnerHTML={{ __html: splashMarkup }}
        />
      )}

      <header className={`navbar ${scrolled || page !== 'home' ? 'scrolled' : ''}`}>
        <button className="nav-logo" onClick={() => navigate('home')} aria-label="Dates Delight home">
          <img src="/DD logo.png" alt="Dates Delight" />
        </button>

        <nav className="nav-links" aria-label="Main">
          {NAV_ITEMS.map((n) => (
            <button key={n.id} className={page === n.id ? 'on' : ''} onClick={() => navigate(n.id)}>
              {n.label}
            </button>
          ))}
        </nav>

        <div className="nav-icons">
          <button className="ic user" aria-label="Account" onClick={() => navigate('contact')}>
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
            </svg>
          </button>
          <button className="ic cart open-cart" aria-label={`Basket, ${totalCount} items`} onClick={() => setDrawerOpen(true)}>
            <svg viewBox="0 0 24 24">
              <path d="M3.5 9h17l-1.6 10.2a1.5 1.5 0 0 1-1.5 1.3H6.6a1.5 1.5 0 0 1-1.5-1.3zM8 9l2.5-5M16 9l-2.5-5M9 13v4M12 13v4M15 13v4" />
            </svg>
            <span className="badge count">{totalCount}</span>
          </button>
        </div>
      </header>

      {page === 'home' ? (
        <>
          <div id="top" />

          <main className="hero" id="hero" ref={heroRef}>
            <div className="bg" id="bgA" ref={bgARef} style={{ '--bc': '#C8577A' }} />
            <div className="bg" id="bgB" ref={bgBRef} style={{ '--bc': '#E8A07A' }} />
            <div className="orb o1" />
            <div className="orb o2" />
            <div className="orb o3" />

            <div className="stage">
              <div className="bloom" id="bloom" />
              <div className="frame" id="frame">
                <div className="w w1" id="w1"><i>Dates</i></div>
                <div className="prods">
                  {FLAVORS.map((f, i) => (
                    <div key={f.name}>
                      <div className={`bowl small s${i} ${i === 0 ? 'on' : ''}`} role="img" aria-label={`${f.name} Dates Delight pack`} />
                      <div className={`bowl big s${i} ${i === 0 ? 'on' : ''}`} role="img" aria-label={`${f.name} Dates Delight pack`} />
                    </div>
                  ))}
                </div>
                <div className="w w2" id="w2"><i>Delight</i></div>
              </div>
            </div>

            <div className="lower">
              <p className="para">We craft naturally sweet date packs with real fruit, warm spices and bold flavor &mdash; because better energy tastes amazing.</p>
              <div className="info">
                <button className="back" onClick={() => navigate('flavors')}>All 18 Flavors &rarr;</button>
                <h1 id="heroTitle"><span>Dates Delight /</span> <span>{FLAVORS[cur].name}</span></h1>
                <p className="spec" id="heroSpec">{FLAVORS[cur].spec}</p>
                <div className="pills"><span className="pill">100% Natural</span><span className="pill">No Added Sugar</span></div>
              </div>
              <div className="buy">
                <button className="cta" style={{ marginLeft: 0 }} onClick={() => navigate('flavors')}>
                  Explore Flavors &rarr;
                </button>
              </div>
            </div>

            <div className="hero-nav" aria-label="Flavor switcher">
              <button className="h-arr" aria-label="Previous flavor" onClick={() => go(-1)}>&lsaquo;</button>
              <div className="dots">
                {FLAVORS.map((f, i) => (
                  <button
                    key={f.name}
                    className={`dot ${cur === i ? 'on' : ''}`}
                    aria-label={f.name}
                    onClick={() => { if (i !== cur) go((i - cur + 4) % 4); }}
                  />
                ))}
              </div>
              <button className="h-arr" aria-label="Next flavor" onClick={() => go(1)}>&rsaquo;</button>
            </div>
          </main>

          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              <span>100% Medjool Dates</span><span>&bull;</span><span>Zero Refined Sugar</span><span>&bull;</span><span>18 Bold Flavors</span><span>&bull;</span><span>Freshly Sealed Packs</span><span>&bull;</span>
              <span>100% Medjool Dates</span><span>&bull;</span><span>Zero Refined Sugar</span><span>&bull;</span><span>18 Bold Flavors</span><span>&bull;</span><span>Freshly Sealed Packs</span><span>&bull;</span>
            </div>
          </div>

          <section className="sec ruby">
            <div className="reveal">
              <h2>Signature packs</h2>
              <div className="grid">
                {FLAVORS.map((f) => (
                  <article className="card" key={f.name}>
                    <div className="pic" style={{ backgroundImage: `url("${f.img}")` }} role="img" aria-label={`${f.name} pack`} />
                    <span className="tag">{f.tag}</span>
                    <h3>{f.name}</h3>
                    <p>{f.desc}</p>
                    <div className="row">
                      &#8377;299
                      {renderPackControl(`${f.name} Pack`, 299, f.img)}
                    </div>
                  </article>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: 40 }}>
                <button className="btn" onClick={() => navigate('flavors')}>View All 18 Flavors &rarr;</button>
              </div>
            </div>
          </section>

          <div className="strip">
            <div className="strip-in reveal">
              <div className="perk"><b>100% Plant-Based</b><span>Pure fruit, dates &amp; spices</span></div>
              <div className="perk"><b>Zero Refined Sugar</b><span>Naturally sweetened by dates</span></div>
              <div className="perk"><b>Freshly Sealed</b><span>Locked-in crunch &amp; aroma</span></div>
              <div className="perk"><b>WhatsApp Ordering</b><span>Fast &amp; direct checkout</span></div>
            </div>
          </div>

          <section className="sec guava">
            <div className="reveal">
              <h2>Loved daily</h2>
              <div className="rev-grid">
                {REVIEWS.map((r) => (
                  <article className="rev-card" key={r.author}>
                    <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                    <p>{r.quote}</p>
                    <b>{r.author}</b>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="sec peach">
            <div className="reveal">
              <h2>Quick answers</h2>
              <div className="faq-list">
                {FAQS.map((f, i) => (
                  <div key={f.q} className={`faq-item ${openFaq === i ? 'open' : ''}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <div className="faq-q">{f.q}<span className="faq-ic">+</span></div>
                    <div className="faq-a">{f.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <div className="subpage-wrap">

          {page === 'flavors' && (
            <section className="sec ruby">
              <div className="reveal in">
                <h2>All 18 flavors</h2>
                <div className="tabs" role="tablist" aria-label="Filter flavors">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={activeCat === cat}
                      className={`tab ${activeCat === cat ? 'on' : ''}`}
                      onClick={() => setActiveCat(cat)}
                    >
                      {cat === 'All' ? `All (${ALL_FLAVORS.length})` : cat}
                    </button>
                  ))}
                </div>
                <div className="grid">
                  {ALL_FLAVORS.filter((f) => activeCat === 'All' || f.cat === activeCat).map((f) => (
                    <article className="card" key={f.name}>
                      <div className="pic" style={{ backgroundImage: `url("${f.img}")` }} role="img" aria-label={`${f.name} pack`} />
                      <span className="tag">{f.tag}</span>
                      <h3>{f.name}</h3>
                      <p>{f.desc}</p>
                      <div className="row">
                        &#8377;299
                        {renderPackControl(`${f.name} Pack`, 299, f.img)}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {page === 'about' && (
            <section className="sec peach">
              <div className="two reveal in">
                <div>
                  <h2>About us</h2>
                  <p>Dates Delight began with a simple idea: a quick snack should still taste like real fruit. We blend handpicked Medjool dates with vibrant fruits, nuts, and warm spices, sealing every pack fresh.</p>
                  <p>With 18 crafted flavors across fruity, spiced, and nutty blends, there is a Dates Delight pack for every craving &mdash; whether at your desk, post-workout, or on the go.</p>
                  <div className="stats">
                    <div className="stat"><b>100%</b><span>Natural Fruit</span></div>
                    <div className="stat"><b>0g</b><span>Refined Sugar</span></div>
                    <div className="stat"><b>18</b><span>Bold Flavors</span></div>
                  </div>
                  <div className="pillars">
                    <div className="pillar"><b>Handpicked Dates</b><span>Soft, caramel-rich Medjool dates sourced with care.</span></div>
                    <div className="pillar"><b>Real Ingredients</b><span>Whole fruits, roasted nuts, and aromatic Indian spices.</span></div>
                    <div className="pillar"><b>Zero Preservatives</b><span>Clean-label snacking with nothing artificial.</span></div>
                  </div>
                </div>
                <div className="pic p1 float-pic" aria-hidden="true" />
              </div>
            </section>
          )}

          {page === 'build' && (
            <section className="sec ube">
              <div className="two reveal in">
                <div>
                  <h2>Build your box</h2>
                  <p>Pick your favorite flavor to preview, or mix a custom 4-pack box.</p>
                  <button
                    className="btn"
                    id="surprise"
                    onClick={() => {
                      setBoxFlavor(Math.floor(Math.random() * 4));
                      setBoxPrice(BOX_SIZES[Math.floor(Math.random() * 3)].price);
                    }}
                  >
                    Surprise me
                  </button>
                  <div id="maker">
                    <fieldset>
                      <legend>Choose Flavor</legend>
                      {FLAVORS.map((f, i) => (
                        <label className="chip" key={f.name}>
                          <input type="radio" name="Base" checked={boxFlavor === i} onChange={() => setBoxFlavor(i)} />
                          <span>{f.name}</span>
                        </label>
                      ))}
                    </fieldset>
                    <fieldset>
                      <legend>Box Size</legend>
                      {BOX_SIZES.map((b) => (
                        <label className="chip" key={b.label}>
                          <input type="radio" name="Box" checked={boxPrice === b.price} onChange={() => setBoxPrice(b.price)} />
                          <span>{b.label} (&#8377;{b.price})</span>
                        </label>
                      ))}
                    </fieldset>
                  </div>
                  <div className="row">
                    <span id="total" aria-live="polite">&#8377;{boxPrice}</span>
                    {renderPackControl(
                      `${FLAVORS[boxFlavor].name} (${BOX_SIZES.find((b) => b.price === boxPrice)?.label || 'Box'})`,
                      boxPrice,
                      FLAVORS[boxFlavor].img,
                      'Add my box'
                    )}
                  </div>
                </div>
                <div className={`pic p${boxFlavor}`} id="preview" aria-hidden="true" />
              </div>
            </section>
          )}

          {page === 'contact' && (
            <section className="sec ruby">
              <div className="reveal in">
                <h2>Contact us</h2>
                <p>Have a question about bulk orders, gifting boxes, or our 18 flavors? Reach out anytime.</p>
                <div className="contact-wrap">
                  <dl className="visit-grid" style={{ marginTop: 0 }}>
                    <div className="vcard"><dt>Address</dt><dd>12 Orchard Lane, Mumbai</dd></div>
                    <div className="vcard"><dt>WhatsApp / Phone</dt><dd>+91 72238 61653</dd></div>
                    <div className="vcard"><dt>Email</dt><dd>hello@datesdelight.in</dd></div>
                    <div className="vcard"><dt>Hours</dt><dd>Mon&ndash;Sun, 9 am &ndash; 9 pm</dd></div>
                  </dl>
                  <form
                    className="c-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSent(true);
                      e.currentTarget.reset();
                      setTimeout(() => setContactSent(false), 3000);
                    }}
                  >
                    <input type="text" placeholder="Your name" required aria-label="Your name" />
                    <input type="email" placeholder="Your email" required aria-label="Your email" />
                    <textarea rows={4} placeholder="Your message or bulk order inquiry" required aria-label="Your message" />
                    <button className="btn" type="submit">{contactSent ? 'Message Sent ✓' : 'Send Message'}</button>
                  </form>
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      {renderFooter()}

      <button
        className="mood-fab"
        onClick={() => {
          setMoodIdx(Math.floor(Math.random() * ALL_FLAVORS.length));
          setMoodOpen((o) => !o);
        }}
      >
        <Sparkles size={18} strokeWidth={2.2} /> Pick My Khajur
      </button>

      {moodOpen && (
        <div className="mood-pop" role="dialog" aria-label="Khajur Mood Picker">
          <div className="khajur-stage">
            <svg className={`khajur-svg ${moodSpin ? 'spin' : ''}`} viewBox="0 0 80 80" fill="none" aria-hidden="true">
              <ellipse cx="40" cy="42" rx="22" ry="30" transform="rotate(-18 40 42)" fill="url(#khajurGrad)" stroke="#ffd699" strokeWidth="2" />
              <path d="M32 22c4 10 8 24 6 38" stroke="rgba(255,214,153,0.45)" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M44 16c2 3 5 5 8 4" stroke="#8fd19e" strokeWidth="2.5" strokeLinecap="round" />
              <defs>
                <linearGradient id="khajurGrad" x1="18" y1="14" x2="60" y2="70" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8c3b1a" />
                  <stop offset="0.55" stopColor="#5a200c" />
                  <stop offset="1" stopColor="#2f0e04" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h4>Today&rsquo;s Khajur Match</h4>
          <p>Spin the Medjool date to discover your flavor match:</p>
          <div className="mood-res">
            <img src={ALL_FLAVORS[moodIdx].img} alt={ALL_FLAVORS[moodIdx].name} />
            <div>
              <b>{ALL_FLAVORS[moodIdx].name}</b>
              <div style={{ fontSize: 12, opacity: 0.8 }}>{ALL_FLAVORS[moodIdx].tag} &bull; &#8377;299</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn"
              style={{ flex: 1, minHeight: 40, fontSize: 13, whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
              onClick={spinKhajur}
            >
              <Shuffle size={14} /> {moodSpin ? 'Spinning...' : 'Spin Again'}
            </button>
            {renderPackControl(`${ALL_FLAVORS[moodIdx].name} Pack`, 299, ALL_FLAVORS[moodIdx].img)}
          </div>
        </div>
      )}

      <div className={`drawer-bg ${drawerOpen ? 'open' : ''}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`drawer ${drawerOpen ? 'open' : ''}`} aria-label="Your Basket">
        <div className="drawer-hd">
          <h3>Your Basket</h3>
          <button className="close-btn" aria-label="Close basket" onClick={() => setDrawerOpen(false)}>&times;</button>
        </div>
        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="d-empty">Your basket is empty.<br />Add a Dates Delight pack to get started!</div>
          ) : (
            items.map((it) => (
              <div className="d-item" key={it.id}>
                <img className="d-thumb" src={it.img} alt={it.name} />
                <div className="d-info">
                  <b>{it.name}</b>
                  <small>&#8377;{it.price} each</small>
                </div>
                <div className="d-ctrl">
                  <button
                    className="d-qbtn"
                    aria-label="Decrease"
                    onClick={() =>
                      setItems((prev) =>
                        prev.map((x) => (x.id === it.id ? { ...x, qty: x.qty - 1 } : x)).filter((x) => x.qty > 0)
                      )
                    }
                  >
                    &minus;
                  </button>
                  <span>{it.qty}</span>
                  <button
                    className="d-qbtn"
                    aria-label="Increase"
                    onClick={() =>
                      setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, qty: x.qty + 1 } : x)))
                    }
                  >
                    +
                  </button>
                  <button
                    className="d-rm"
                    aria-label="Remove"
                    onClick={() => setItems((prev) => prev.filter((x) => x.id !== it.id))}
                  >
                    &times;
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="d-ft">
          <div className="d-total"><span>Total</span><span>&#8377;{totalPrice}</span></div>
          <div className="d-actions">
            <button className="d-clear" onClick={() => setItems([])}>Clear</button>
            <button className="wa-btn" onClick={orderOnWhatsApp}>
              Order on WhatsApp
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
