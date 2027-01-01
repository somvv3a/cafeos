/* CafeOS — public ordering page (vanilla JS, no build step) */
(function () {
  'use strict';

  var SB_URL = 'https://ebdtleacjxnawyzjrzpl.supabase.co';
  var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImViZHRsZWFjanhuYXd5empyenBsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3MzYzMDUsImV4cCI6MjExNDMxMjMwNX0.O66RydfW-mLjmUFoaW7ABjVfXXc0jwseEyHBzix7S3s';

  /* ---------------- copy ---------------- */
  var T = {
    open_now: ['مفتوح دلوقتي', 'Open now'],
    closed_now: ['مقفول دلوقتي', 'Closed now'],
    hours_unset: ['المواعيد لسه متحددتش', 'Hours not set yet'],
    hours_tba: ['المواعيد هتتعلن قريباً', 'Opening hours coming soon'],
    closed_notice: ['بنستقبل الطلبات في مواعيد العمل بس. المواعيد: ', 'We take orders during opening hours only. Hours: '],
    closed_toast: ['المحل مقفول دلوقتي — بنستقبل الطلبات في مواعيد العمل', 'The shop is closed right now — we take orders during opening hours'],
    hero_kicker: ['قهوة مختصة · بنها', 'Specialty coffee · Banha'],
    hero_desc: ['قهوة محمّصة عندنا، حلويات طازة كل يوم، وتوصيل لحد باب البيت.', 'Coffee roasted in house, pastries baked daily, delivered to your door.'],
    chip_delivery: ['توصيل مجاني داخل بنها', 'Free delivery in Banha'],
    chip_hours: ['يومياً ٨ ص – ٢ ص', 'Daily 8am – 2am'],
    search: ['دوّر على حاجة تحبها…', 'Search the menu…'],
    all: ['الكل', 'All'],
    sold_out: ['خلصان', 'Sold out'],
    from: ['من', 'from'],
    add: ['أضف', 'Add'],
    cart: ['السلة', 'Cart'],
    items: ['أصناف', 'items'],
    item: ['صنف', 'item'],
    empty_cart: ['السلة فاضية', 'Your cart is empty'],
    empty_cart_sub: ['اختار حاجة من المنيو وابدأ', 'Pick something from the menu to start'],
    browse: ['شوف المنيو', 'Browse the menu'],
    size: ['الحجم', 'Size'],
    extras: ['إضافات', 'Extras'],
    optional: ['اختياري', 'optional'],
    notes: ['ملاحظات', 'Notes'],
    notes_ph: ['مثلاً: سكر خفيف، حليب بارد…', 'e.g. light sugar, cold milk…'],
    add_to_cart: ['أضف للسلة', 'Add to cart'],
    checkout: ['كمّل الأوردر', 'Checkout'],
    your_order: ['أوردرك', 'Your order'],
    order_type: ['طريقة الاستلام', 'How do you want it'],
    delivery: ['توصيل', 'Delivery'],
    takeaway: ['استلام', 'Pickup'],
    dine_in: ['على الطاولة', 'Dine in'],
    name: ['الاسم', 'Name'],
    name_ph: ['اسمك إيه؟', 'Your name'],
    phone: ['رقم الموبايل', 'Mobile number'],
    phone_ph: ['01xxxxxxxxx', '01xxxxxxxxx'],
    address: ['العنوان', 'Address'],
    address_ph: ['الشارع، رقم العمارة، الدور، علامة مميزة', 'Street, building, floor, landmark'],
    table: ['رقم الطاولة', 'Table'],
    choose_table: ['اختار الطاولة', 'Choose a table'],
    pay_cash: ['الدفع كاش عند الاستلام', 'Cash on delivery'],
    subtotal: ['المجموع', 'Subtotal'],
    tax: ['ضريبة', 'Tax'],
    total: ['الإجمالي', 'Total'],
    place: ['أكّد الأوردر', 'Place order'],
    placing: ['بنسجّل أوردرك…', 'Placing your order…'],
    required: ['مطلوب', 'Required'],
    bad_phone: ['اكتب رقم موبايل مصري صح', 'Enter a valid Egyptian mobile number'],
    bad_address: ['اكتب العنوان بالتفصيل', 'Add a full address'],
    bad_table: ['اختار الطاولة', 'Choose a table'],
    bad_name: ['اكتب اسمك', 'Enter your name'],
    cart_empty_err: ['ضيف حاجة للسلة الأول', 'Add something to the cart first'],
    done_title: ['أوردرك وصل للمطبخ', 'Your order is in'],
    done_sub: ['هنبدأ نحضّره على طول. رقم أوردرك تحت.', "We're on it. Your order number is below."],
    order_no: ['رقم الأوردر', 'Order no.'],
    track_pending: ['اتسجل', 'Received'],
    track_preparing: ['بيتحضّر', 'Preparing'],
    track_ready: ['جاهز', 'Ready'],
    track_done: ['تم', 'Done'],
    wa: ['ابعت الأوردر على واتساب', 'Send it on WhatsApp'],
    again: ['اطلب حاجة تانية', 'Order something else'],
    done_note: ['لو حصل أي تغيير هنتصل بيك على رقمك. الأوردر بيظهر في شاشة الكاشير عندنا في نفس اللحظة.', 'If anything changes we will call you. The order shows on our counter screen instantly.'],
    cancelled_note: ['الأوردر ده اتلغى. كلّمنا لو محتاج تعرف السبب.', 'This order was cancelled. Call us if you need to know why.'],
    foot_hours: ['يومياً ٨ ص – ٢ ص', 'Daily 8am – 2am'],
    foot_call: ['كلّمنا', 'Call us'],
    foot_map: ['مكاننا', 'Find us'],
    powered: ['مدعوم بـ CafeOS', 'Powered by CafeOS'],
    empty_search: ['مفيش حاجة بالاسم ده', 'Nothing matches that'],
    empty_search_sub: ['جرّب كلمة تانية أو شوف الأقسام', 'Try another word or browse the categories'],
    loading: ['بنجهّز المنيو…', 'Loading the menu…'],
    load_err: ['مش قادرين نحمّل المنيو', "Couldn't load the menu"],
    retry: ['جرّب تاني', 'Try again'],
    item_notes: ['ملاحظات على الصنف', 'Item note'],
    delivered_to: ['التوصيل على', 'Deliver to'],
    pickup_from: ['الاستلام من', 'Pickup from'],
    total_items: ['الإجمالي', 'Total'],
    hold_pour: ['دوس مطوّل على الكوباية تصب', 'Press and hold to pour'],
    tap_serve: ['دوس على الطبق يتقدم', 'Tap to serve'],
    err_name: ['اكتب اسمك عشان ننده عليك', 'Enter your name'],
    err_phone: ['رقم الموبايل مش صح، اكتبه زي 01012345678', 'That mobile number looks wrong, e.g. 01012345678'],
    err_addr: ['اكتب العنوان بالتفصيل: الشارع والعمارة والدور', 'Add the full address: street, building, floor'],
    err_table: ['اختار رقم الطاولة', 'Choose your table'],
    see_menu: ['شوف المنيو كله', 'See the whole menu'],
    payment: ['الدفع', 'Payment'],
    too_many: ['عندك أوردرات كتير مفتوحة دلوقتي، كلّمنا على الفرع', 'You already have a few open orders, please call the shop'],
    product_gone: ['في صنف في السلة خلص، امسحه وجرّب تاني', 'An item in your cart just sold out, remove it and try again'],
    generic_err: ['مش عارفين نسجّل الأوردر، جرّب تاني', "We couldn't place the order, please try again"],
  };

  var state = {
    lang: localStorage.getItem('cafeos_pub_lang') || 'ar',
    menu: null,
    error: null,
    cat: 'all',
    q: '',
    cart: [],
    type: 'delivery',
    tableId: null,
    sheet: null,
    last: null,
    placing: false
  };

  function t(key) { var e = T[key]; return e ? (state.lang === 'ar' ? e[0] : e[1]) : key; }
  function dir() { return state.lang === 'ar' ? 'rtl' : 'ltr'; }
  function money(n) {
    var v = Number(n || 0);
    var s = v.toLocaleString('en-US', { minimumFractionDigits: v % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
    return state.lang === 'ar' ? s + ' ج.م' : 'EGP ' + s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function name(p) { return state.lang === 'ar' ? (p.name_ar || p.name_en) : (p.name_en || p.name_ar); }
  function desc(p) { return state.lang === 'ar' ? (p.description_ar || '') : (p.description_en || ''); }
  function $(sel, root) { return (root || document).querySelector(sel); }

  /* ---------------- icons ---------------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    bag: '<path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="m20 6-11 11-5-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3Z"/>',
    bike: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h6l-3-7h4l2 7M9 10h4"/>',
    table: '<path d="M3 9h18M5 9v10M19 9v10M8 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"/>',
    trash: '<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',
    wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/><path d="M8.5 9.5c0 3 2.5 5.5 5.5 5.5.8 0 1.3-.7 1-1.4l-.6-1-1.6.6-1.9-1.9.6-1.6-1-.6c-.7-.3-1.4.2-1.4 1Z" stroke-width="1.3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    dot: '<circle cx="12" cy="12" r="3"/>'
  };
  function icon(n, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>';
  }

  /* ---------------- api ---------------- */
  function rpc(fn, body) {
    return fetch(SB_URL + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: {
        apikey: SB_KEY,
        Authorization: 'Bearer ' + SB_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        if (!r.ok) {
          var msg = (data && (data.message || data.error_description || data.hint)) || ('HTTP ' + r.status);
          var err = new Error(msg);
          err.code = String(msg).split('\n')[0].trim();
          throw err;
        }
        return data;
      });
    });
  }

  function loadMenu() {
    return rpc('get_public_menu', {}).then(function (d) {
      state.menu = d;
      state.error = null;
      if (state.tableId) state.type = 'dine_in';
      return d;
    }).catch(function (e) {
      state.error = e;
      throw e;
    });
  }

  function placeOrder(payload) { return rpc('place_public_order', { payload: payload }); }
  function trackOrder(token) { return rpc('public_order_status', { p_token: token }); }

  /* ---------------- cart ---------------- */
  function saveCart() {
    try { localStorage.setItem('cafeos_pub_cart', JSON.stringify(state.cart)); } catch (e) {}
  }
  function loadCart() {
    try {
      var raw = localStorage.getItem('cafeos_pub_cart');
      if (raw) state.cart = JSON.parse(raw) || [];
    } catch (e) { state.cart = []; }
  }
  function cartCount() { return state.cart.reduce(function (a, i) { return a + i.qty; }, 0); }
  function cartSubtotal() { return state.cart.reduce(function (a, i) { return a + i.line_total * i.qty; }, 0); }
  function taxRate() { return Number((state.menu && state.menu.settings && state.menu.settings.tax_rate) || 14); }
  function cartTax() { return Math.round(cartSubtotal() * taxRate()) / 100; }
  function cartTotal() { return Math.round((cartSubtotal() + cartTax()) * 100) / 100; }

  function lineKey(it) {
    var ids = (it.extras || []).map(function (e) { return e.id; }).sort().join(',');
    return [it.product_id, it.size || '', ids, it.notes || ''].join('|');
  }
  function addToCart(line) {
    var key = lineKey(line);
    var found = state.cart.filter(function (i) { return i.key === key; })[0];
    if (found) found.qty = Math.min(found.qty + line.qty, 20);
    else state.cart.push(line);
    saveCart();
    updateCartUI();
  }
  function setQty(key, qty) {
    var i = state.cart.filter(function (x) { return x.key === key; })[0];
    if (!i) return;
    if (qty <= 0) state.cart = state.cart.filter(function (x) { return x.key !== key; });
    else i.qty = Math.min(qty, 20);
    saveCart();
    updateCartUI();
  }
  function clearCart() { state.cart = []; saveCart(); updateCartUI(); }
  function productById(id) {
    return ((state.menu && state.menu.products) || []).filter(function (p) { return p.id === id; })[0];
  }

  /* ---------------- toast ---------------- */
  function toast(msg, kind) {
    var root = $('#toasts');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast' + (kind === 'err' ? ' err' : '');
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }

  /* ---------------- header / hero / toolbar ---------------- */
  /* Opening hours belong to the server: public.shop_is_open() decides, in Africa/Cairo.
     The browser only reads that answer, so the pill, the hero chip, the cart note and the
     confirm button can never disagree with each other or with the order endpoint. */
  function minutesOf(hhmm) {
    if (!hhmm) return null;
    var p = String(hhmm).split(':');
    var h = Number(p[0]), m = Number(p[1]);
    if (isNaN(h) || isNaN(m)) return null;
    return h * 60 + m;
  }

  function shopInfo() { return (state.menu && state.menu.hours) || {}; }

  /* 'open' | 'closed' | 'unset', straight from the server. Never computed here. */
  function shopState() {
    var v = shopInfo().is_open;
    if (v === true) return 'open';
    if (v === false) return 'closed';
    return 'unset';
  }

  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function arNum(n) {
    return String(n).split('').map(function (d) { return AR_DIGITS[Number(d)]; }).join('');
  }

  function fmtClock(hhmm) {
    var m = minutesOf(hhmm);
    if (m === null) return '';
    var h24 = Math.floor(m / 60), mm = m % 60;
    var h12 = h24 % 12; if (h12 === 0) h12 = 12;
    if (state.lang === 'ar') {
      return arNum(h12) + (mm ? ':' + (mm < 10 ? '٠' + AR_DIGITS[mm] : arNum(mm)) : '') + ' ' + (h24 < 12 ? 'ص' : 'م');
    }
    return h12 + (mm ? ':' + (mm < 10 ? '0' + mm : mm) : '') + (h24 < 12 ? 'am' : 'pm');
  }

  function hoursText() {
    var h = (state.menu && state.menu.hours) || {};
    if (!h.open || !h.close) return t('hours_tba');
    return (state.lang === 'ar' ? 'يومياً ' : 'Daily ') + fmtClock(h.open) + ' – ' + fmtClock(h.close);
  }

  /* keep the state honest while the page sits open: re-read the server answer */
  function applyHours() {
    var pill = document.querySelector('#top .pill');
    if (pill) {
      var st = shopState();
      pill.className = 'pill' + (st === 'open' ? '' : ' ' + st);
      pill.innerHTML = '<span class="dot"></span>' +
        esc(st === 'open' ? t('open_now') : st === 'closed' ? t('closed_now') : t('hours_unset'));
    }
    var chip = $('#hero-hours');
    if (chip) chip.innerHTML = icon('clock') + esc(hoursText());
    var foot = $('#foot-hours');
    if (foot) foot.innerHTML = icon('clock') + esc(hoursText());
    if (state.sheet) renderSheet();
  }

  function refreshHours() {
    if (!state.menu) return Promise.resolve();
    return rpc('shop_status', {}).then(function (h) {
      if (!h) return;
      var before = shopState();
      state.menu.hours = h;
      if (shopState() !== before) applyHours();
    }).catch(function () {});
  }

  function renderHeader() {
    var s = (state.menu && state.menu.settings) || {};
    var st = shopState();
    return '' +
      '<header class="top" id="top">' +
        '<div class="top-brand">' +
          '<div class="top-mark">C</div>' +
          '<div>' +
            '<div class="top-name">' + esc(s.cafe_name || 'CafeOS Roasters') + '</div>' +
            '<div class="top-sub">' + esc(t('hero_kicker')) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="top-spacer"></div>' +
        '<span class="pill ' + (st === 'open' ? '' : st) + '"><span class="dot"></span>' +
          esc(st === 'open' ? t('open_now') : st === 'closed' ? t('closed_now') : t('hours_unset')) + '</span>' +
        '<button class="lang-btn" data-act="lang">' + (state.lang === 'ar' ? 'EN' : 'ع') + '</button>' +
      '</header>';
  }

  function renderHero() {
    var s = (state.menu && state.menu.settings) || {};
    return '' +
      '<section class="hero">' +
        '<img class="hero-img" alt="" src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=80&auto=format&fit=crop" />' +
        '<div class="hero-veil"></div>' +
        '<div class="hero-in">' +
          '<div class="hero-kicker">' + esc(t('hero_kicker')) + '</div>' +
          '<h1 class="hero-title">' + esc(s.cafe_name || 'CafeOS Roasters') + '</h1>' +
          '<p class="hero-desc">' + esc(t('hero_desc')) + '</p>' +
          '<div class="hero-chips">' +
            '<span class="hero-chip">' + icon('bike') + esc(t('chip_delivery')) + '</span>' +
            '<span class="hero-chip" id="hero-hours">' + icon('clock') + esc(hoursText()) + '</span>' +
            '<span class="hero-chip">' + icon('pin') + esc(s.address || '') + '</span>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function renderToolbar() {
    var cats = (state.menu && state.menu.categories) || [];
    var chips = [{ id: 'all', label: t('all') }].concat(cats.map(function (c) {
      return { id: String(c.id), label: state.lang === 'ar' ? c.name_ar : c.name_en };
    }));
    return '' +
      '<div class="toolbar">' +
        '<div class="search">' + icon('search') +
          '<input id="q" type="search" value="' + esc(state.q) + '" placeholder="' + esc(t('search')) + '" autocomplete="off" />' +
          (state.q ? '<button class="clear-x" data-act="clearq">×</button>' : '') +
        '</div>' +
        '<div class="chips">' + chips.map(function (c) {
          return '<button class="chip ' + (state.cat === c.id ? 'on' : '') + '" data-act="cat" data-id="' + c.id + '">' + esc(c.label) + '</button>';
        }).join('') + '</div>' +
      '</div>';
  }

  /* ---------------- menu ---------------- */
  function catById(id) {
    return ((state.menu && state.menu.categories) || []).filter(function (c) { return c.id === id; })[0] || {};
  }
  function visibleProducts() {
    var list = ((state.menu && state.menu.products) || []);
    var q = state.q.trim().toLowerCase();
    return list.filter(function (p) {
      if (state.cat !== 'all' && String(p.category_id) !== state.cat) return false;
      if (!q) return true;
      var c = catById(p.category_id);
      var hay = ((p.name_ar || '') + ' ' + (p.name_en || '') + ' ' +
        (p.description_ar || '') + ' ' + (p.description_en || '') + ' ' +
        (c.name_ar || '') + ' ' + (c.name_en || '')).toLowerCase();
      return hay.indexOf(q) >= 0;
    });
  }

  function priceLabel(p) {
    if (p.has_sizes && (p.sizes || []).length) {
      var min = Math.min.apply(null, p.sizes.map(function (s) { return Number(s.price); }));
      return '<span class="item-from">' + esc(t('from')) + '</span> ' + money(min);
    }
    return money(p.base_price);
  }

  function qtyInCart(productId) {
    return state.cart.filter(function (i) { return i.product_id === productId; })
      .reduce(function (a, i) { return a + i.qty; }, 0);
  }

  function renderItem(p) {
    var out = !p.available;
    var qn = qtyInCart(p.id);
    return '' +
      '<article class="item ' + (out ? 'out' : '') + '" data-act="product" data-id="' + p.id + '">' +
        (out ? '<span class="out-tag">' + esc(t('sold_out')) + '</span>' : '') +
        '<img class="item-img" loading="lazy" alt="' + esc(name(p)) + '" src="' + esc(p.image_url || '') + '" />' +
        '<div class="item-body">' +
          '<div class="item-name">' + esc(name(p)) + '</div>' +
          '<div class="item-desc">' + esc(desc(p)) + '</div>' +
          '<div class="item-foot">' +
            '<span class="item-price">' + priceLabel(p) + '</span>' +
            (out ? '' : '<button class="add-btn ' + (qn ? 'qty-btn' : '') + '" data-act="quickadd" data-id="' + p.id + '" aria-label="' + esc((state.lang === 'ar' ? 'أضف ' : 'Add ') + name(p)) + '">' + (qn ? '<span class="num" style="font-size:13px;font-weight:800">' + qn + '</span>' : icon('plus')) + '</button>') +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderMenu() {
    var cats = (state.menu && state.menu.categories) || [];
    var list = visibleProducts();
    if (!list.length) {
      return '<div class="menu"><div class="section-empty"><div class="big">☕</div>' +
        '<div style="font-weight:800;font-size:16px">' + esc(t('empty_search')) + '</div>' +
        '<div class="tiny" style="margin-top:6px">' + esc(t('empty_search_sub')) + '</div>' +
        '<button class="btn ghost" style="width:auto;padding:0 20px;height:44px;margin:16px auto 0" data-act="resetq">' +
        esc(t('see_menu')) + '</button></div></div>';
    }
    var groups;
    if (state.cat !== 'all') {
      groups = [{ title: '', items: list }];
    } else {
      groups = cats.map(function (c) {
        return {
          title: state.lang === 'ar' ? c.name_ar : c.name_en,
          items: list.filter(function (p) { return p.category_id === c.id; })
        };
      }).filter(function (g) { return g.items.length; });
      if (state.q.trim()) groups = [{ title: '', items: list }];
    }
    return '<main class="menu">' + groups.map(function (g) {
      return '<section class="cat">' +
        (g.title ? '<div class="cat-head"><h2 class="cat-title">' + esc(g.title) + '</h2>' +
          '<span class="cat-count">' + g.items.length + ' ' + esc(t('items')) + '</span></div>' : '') +
        '<div class="list">' + g.items.map(renderItem).join('') + '</div>' +
      '</section>';
    }).join('') + '</main>';
  }

  function renderFooter() {
    var s = (state.menu && state.menu.settings) || {};
    var phone = String(s.phone || '').replace(/[^\d+]/g, '');
    return '<footer class="foot">' +
      '<div class="foot-name">' + esc(s.cafe_name || '') + '</div>' +
      '<div>' + esc(s.address || '') + '</div>' +
      '<div class="foot-row">' +
        (phone ? '<a href="tel:' + esc(phone) + '">' + icon('phone') + esc(t('foot_call')) + '</a>' : '') +
        '<span id="foot-hours" style="display:inline-flex;align-items:center;gap:5px">' + icon('clock') + esc(hoursText()) + '</span>' +
      '</div>' +
      '<div class="foot-brand">' + esc(t('powered')) + '</div>' +
    '</footer>';
  }

  /* ---------------- cart bar ---------------- */
  function renderCartBar() {
    return '<div class="cartbar" id="cartbar"><div class="cartbar-in">' +
      '<div class="cartbar-count num" id="cb-count">0</div>' +
      '<div class="cartbar-txt"><div class="cartbar-lbl" id="cb-lbl">' + esc(t('cart')) + '</div>' +
        '<div class="cartbar-total num" id="cb-total">0</div></div>' +
      '<button class="cartbar-go" data-act="opencart">' + esc(t('cart')) + icon('arrow') + '</button>' +
    '</div></div>';
  }

  function updateCartUI() {
    var bar = $('#cartbar');
    var n = cartCount();
    if (bar) {
      bar.classList.toggle('show', n > 0);
      var c = $('#cb-count'); if (c) c.textContent = n;
      var l = $('#cb-lbl'); if (l) l.textContent = n === 1 ? t('item') : t('items');
      var tt = $('#cb-total'); if (tt) tt.textContent = money(cartTotal());
    }
    document.querySelectorAll('[data-act="quickadd"]').forEach(function (b) {
      var id = Number(b.getAttribute('data-id'));
      var q = qtyInCart(id);
      b.classList.toggle('qty-btn', q > 0);
      b.innerHTML = q ? '<span class="num" style="font-size:13px;font-weight:800">' + q + '</span>' : icon('plus');
    });
    var badge = $('#cart-count-badge');
    if (badge) badge.textContent = n;
  }


  /* ---------------- product scenes (inline SVG, touch driven) ---------------- */
  var sceneSeq = 0;

  function familyOf(p) {
    var c = p.category_id;
    if (c === 1) return { kind: 'cup', hot: true };
    if (c === 2) return { kind: 'glass', iced: true, straw: true };
    if (c === 3) return { kind: 'glass', iced: /مثلج/.test(p.name_ar || ''), straw: false };
    if (c === 6) return { kind: 'glass', iced: true, straw: true };
    if (c === 7) return { kind: 'glass', iced: true, straw: true, fizz: true };
    if (c === 8) return { kind: 'glass', iced: true, straw: true, cream: true };
    if (c === 4) return { kind: 'plate', food: 'dessert' };
    if (c === 5) return { kind: 'plate', food: 'food' };
    return { kind: 'can', fizz: true };
  }

  function liquidColor(p) {
    var n = p.name_ar || '';
    var map = [
      ['مانجو', '#F2A93B'], ['برتقال', '#F0891F'], ['فراولة', '#D6425A'], ['جوافة', '#E36B7A'],
      ['تفاح', '#E3B23C'], ['بطيخ', '#E2556B'], ['موز', '#F2D06B'], ['كوكتيل', '#E8663C'],
      ['قصب', '#C9D46A'], ['ليمون', '#E8D44D'], ['كركديه', '#A32B4A'], ['ينسون', '#D9C27A'],
      ['قرفة', '#B5651D'], ['زنجبيل', '#D9A63C'], ['كاموميل', '#D9A63C'], ['أخضر', '#7FA04A'],
      ['ماتشا', '#7FA04A'], ['فستق', '#8FA85A'], ['لوتس', '#B57A3C'], ['كراميل', '#C08A4A'],
      ['سحلب', '#F0E2CE'], ['نوتيلا', '#4A2C1A'], ['أوريو', '#4A4038'], ['فانيليا', '#F3E3D3'],
      ['شوكولاتة', '#4A2C1A'], ['موكا', '#5A3520'], ['مياه', '#BFE3F2'], ['كوكاكولا', '#4A2412'],
      ['سبرايت', '#CFE8C8'], ['فانتا', '#F0891F'], ['بُل', '#C9D2DE'], ['غازية', '#CFE8C8'],
      ['شاي', '#B5651D'], ['قهوة', '#4A2C1A'], ['إسبريسو', '#3B2317']
    ];
    for (var i = 0; i < map.length; i++) if (n.indexOf(map[i][0]) >= 0) return map[i][1];
    if (p.category_id === 1) {
      if (n.indexOf('كابتشينو') >= 0) return '#C08A52';
      if (n.indexOf('فلات') >= 0) return '#C99765';
      if (n.indexOf('لاتيه') >= 0) return '#B9803F';
      if (n.indexOf('إسبريسو') >= 0) return '#3B2317';
      if (n.indexOf('أمريكانو') >= 0) return '#4A2C1A';
      return '#6B4423';
    }
    if (p.category_id === 2) return '#A97742';
    return '#C08A4A';
  }

  function sceneSVG(p, opts) {
    opts = opts || {};
    var f = familyOf(p);
    var col = opts.color || liquidColor(p);
    var id = 'sc' + (++sceneSeq);
    var cls = ['scene'];
    if (f.hot) cls.push('hot');
    if (f.iced) cls.push('iced');
    if (f.fizz) cls.push('fizz');
    var body = '';

    if (f.kind === 'cup') {
      body =
        '<defs><clipPath id="' + id + '"><path d="M26 34 h48 v24 a24 24 0 0 1 -48 0 z"/></clipPath></defs>' +
        '<ellipse cx="50" cy="90" rx="30" ry="5" fill="rgba(36,24,18,.10)"/>' +
        '<g clip-path="url(#' + id + ')">' +
          '<rect class="liq" data-y0="34" data-h0="48" x="26" y="82" width="48" height="0" fill="' + col + '"/>' +
        '</g>' +
        '<path class="vessel" d="M26 34 h48 v24 a24 24 0 0 1 -48 0 z"/>' +
        '<path class="vessel" d="M74 40 h7 a9 9 0 0 1 0 18 h-7"/>' +
        '<g class="steam"><path d="M40 26 c0 -5 4 -5 4 -10"/><path d="M50 23 c0 -6 4 -6 4 -12"/><path d="M60 26 c0 -5 4 -5 4 -10"/></g>' +
        '<g class="garnish"><circle cx="62" cy="36" r="3.4" fill="#C08A4A"/></g>';
    } else if (f.kind === 'glass') {
      var dome = f.cream ? '<path class="garnish" d="M34 30 q16 -18 32 0 q-6 6 -16 6 q-10 0 -16 -6 z" fill="#FBF3E9" stroke="#E7DCCC" stroke-width="1.2"/>' : '';
      var straw = f.straw ? '<path d="M62 20 l-6 26" stroke="#C07A3A" stroke-width="4.5" stroke-linecap="round"/>' : '';
      body =
        '<defs><clipPath id="' + id + '"><path d="M31 30 L36 92 q0 5 5 5 h18 q5 0 5 -5 L69 30 z"/></clipPath></defs>' +
        '<ellipse cx="50" cy="98" rx="24" ry="4" fill="rgba(36,24,18,.10)"/>' +
        '<g clip-path="url(#' + id + ')">' +
          '<rect class="liq" data-y0="30" data-h0="67" x="31" y="97" width="38" height="0" fill="' + col + '"/>' +
          '<g class="ice"><rect x="38" y="58" width="12" height="12" rx="2.5" fill="rgba(255,255,255,.65)" stroke="rgba(255,255,255,.9)" stroke-width="1"/>' +
          '<rect x="52" y="46" width="11" height="11" rx="2.5" fill="rgba(255,255,255,.55)" stroke="rgba(255,255,255,.85)" stroke-width="1"/>' +
          '<rect x="44" y="72" width="10" height="10" rx="2.5" fill="rgba(255,255,255,.5)" stroke="rgba(255,255,255,.8)" stroke-width="1"/></g>' +
          '<g class="bub"><circle cx="45" cy="80" r="1.8" fill="rgba(255,255,255,.75)"/><circle cx="56" cy="70" r="1.5" fill="rgba(255,255,255,.7)"/><circle cx="50" cy="86" r="1.3" fill="rgba(255,255,255,.6)"/></g>' +
        '</g>' +
        '<path class="vessel" d="M31 30 L36 92 q0 5 5 5 h18 q5 0 5 -5 L69 30 z"/>' +
        '<path class="glass-line" d="M31 30 h38"/>' + straw + dome +
        '<g class="garnish"><circle cx="63" cy="34" r="4" fill="#F2C14E" stroke="#D9A63C" stroke-width="1"/></g>';
    } else if (f.kind === 'can') {
      body =
        '<defs><clipPath id="' + id + '"><rect x="36" y="24" width="28" height="62" rx="6"/></clipPath></defs>' +
        '<ellipse cx="50" cy="90" rx="20" ry="4" fill="rgba(36,24,18,.10)"/>' +
        '<g clip-path="url(#' + id + ')"><rect class="liq" data-y0="24" data-h0="62" x="36" y="86" width="28" height="0" fill="' + col + '"/>' +
        '<g class="bub"><circle cx="45" cy="76" r="1.7" fill="rgba(255,255,255,.7)"/><circle cx="55" cy="64" r="1.4" fill="rgba(255,255,255,.6)"/></g></g>' +
        '<rect class="vessel" x="36" y="24" width="28" height="62" rx="6"/>' +
        '<path class="vessel" d="M36 34 h28"/>' +
        '<g class="garnish"><path d="M56 18 l6 -8" stroke="#8B7A6B" stroke-width="2.6" stroke-linecap="round"/></g>';
    } else {
      var item = f.food === 'food'
        ? '<g class="garnish"><path d="M34 56 l16 -14 l16 14 z" fill="#E8C79B" stroke="#C08A4A" stroke-width="2"/><path d="M34 66 l16 -14 l16 14 z" fill="#F3E3D3" stroke="#C08A4A" stroke-width="2"/></g>'
        : '<g class="garnish"><path d="M38 68 v-22 q0 -6 6 -6 h12 q6 0 6 6 v22 z" fill="#8B5A2B" stroke="#5A3520" stroke-width="2"/><path d="M38 52 h24" stroke="#FBF3E9" stroke-width="3"/><circle cx="50" cy="34" r="3" fill="#B3402F"/></g>';
      body =
        '<ellipse cx="50" cy="72" rx="34" ry="10" fill="#F3EBE0" stroke="#E7DCCC" stroke-width="2"/>' +
        '<ellipse cx="50" cy="70" rx="24" ry="6" fill="#fff" opacity=".6"/>' + item;
    }

    return '<div class="' + cls.join(' ') + '" data-scene="1">' +
      '<svg viewBox="0 0 100 104" aria-hidden="true">' + body + '</svg>' +
      '<div class="pulse"></div>' +
      '<div class="hint">' + esc(opts.hint || (f.kind === 'plate' ? t('tap_serve') : t('hold_pour'))) + '</div>' +
    '</div>';
  }

  function bindScene(root, opts) {
    if (!root) return;
    opts = opts || {};
    var liq = root.querySelector('.liq');
    if (!liq) return;
    var y0 = Number(liq.getAttribute('data-y0'));
    var h0 = Number(liq.getAttribute('data-h0'));
    var lvl = 0, pouring = false, raf = null, auto = !!opts.auto;

    function set(v) {
      lvl = Math.max(0, Math.min(1, v));
      liq.setAttribute('y', String(y0 + h0 * (1 - lvl)));
      liq.setAttribute('height', String(Math.max(0.5, h0 * lvl)));
      root.classList.toggle('full', lvl > 0.9);
      if (lvl > 0.15) {
        var ice = root.querySelectorAll('.ice');
        for (var i = 0; i < ice.length; i++) ice[i].classList.add('on');
      }
    }
    function tick() {
      if (!pouring) return;
      set(lvl + 0.02);
      if (lvl < 1) raf = requestAnimationFrame(tick);
      else { pouring = false; root.classList.remove('pouring'); }
    }
    function start(ev) {
      if (auto) return;
      ev.preventDefault();
      pouring = true;
      root.classList.add('pouring');
      if (lvl >= 1) set(0);
      raf = requestAnimationFrame(tick);
    }
    function stop() {
      pouring = false;
      root.classList.remove('pouring');
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }
    function drag(ev) {
      if (auto || !pouring) return;
      var r = root.getBoundingClientRect();
      var rel = 1 - ((ev.clientY - r.top) / r.height);
      set(Math.max(0.05, Math.min(1, rel * 1.15)));
    }
    root.addEventListener('pointerdown', start);
    root.addEventListener('pointerup', stop);
    root.addEventListener('pointerleave', stop);
    root.addEventListener('pointercancel', stop);
    root.addEventListener('pointermove', drag);
    if (auto) {
      root.classList.add('pouring');
      var t0 = Date.now();
      (function loop() {
        var p = Math.min(1, (Date.now() - t0) / 1100);
        set(0.08 + p * 0.55);
        if (p < 1) requestAnimationFrame(loop);
        else { root.classList.remove('pouring'); root.classList.add('full'); set(0.72); }
      })();
    }
  }


  /* ---------------- 3D upgrade (lazy, CDN three, SVG stays the fallback) ---------------- */
  var cup3d = null;

  function supports3D() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }

  function dispose3D() {
    if (cup3d) { try { cup3d.dispose(); } catch (e) {} cup3d = null; }
  }

  var USE_3D = true; // 3D cup is built but not shipped yet: it reads grey on a phone until the model and lighting are reworked

  function upgradeTo3D(sceneEl, p) {
    if (!USE_3D || !sceneEl || !supports3D()) return;
    sceneEl.classList.add('loading3d');
    import('./three-scene.js?h=' + Math.floor(Date.now()/3600000)).then(function (mod) {
      if (!document.body.contains(sceneEl)) return;
      var canvas = document.createElement('canvas');
      canvas.className = 'scene3d';
      sceneEl.appendChild(canvas);
      var f = familyOf(p);
      cup3d = mod.createCup(canvas, { autoRotate: true, beans: true });
      cup3d.setDrink({
        color: liquidColor(p),
        streamColor: liquidColor(p),
        art: f.kind === 'cup'
      });
      cup3d.pour(0.92, 1250);
      sceneEl.classList.add('has3d');
      sceneEl.classList.remove('loading3d');
    }).catch(function () {
      sceneEl.classList.remove('loading3d');
    });
  }

  /* ---------------- product sheet ---------------- */
  function openProduct(id) {
    var p = productById(id);
    if (!p) return;
    var sizes = p.sizes || [];
    var def = sizes.filter(function (s) { return s.is_default; })[0] || sizes[0];
    state.sheet = {
      kind: 'product',
      p: p,
      size: p.has_sizes && def ? def.name : null,
      extras: [],
      qty: 1,
      notes: ''
    };
    renderSheet();
  }

  function sheetUnitPrice(s) {
    var p = s.p;
    var base = Number(p.base_price);
    if (p.has_sizes && s.size) {
      var sz = (p.sizes || []).filter(function (x) { return x.name === s.size; })[0];
      if (sz) base = Number(sz.price);
    }
    var ex = s.extras.reduce(function (a, id) {
      var e = (p.extras || []).filter(function (x) { return x.id === id; })[0];
      return a + (e ? Number(e.price) : 0);
    }, 0);
    return base + ex;
  }
  function sheetLineTotal(s) { return Math.round(sheetUnitPrice(s) * s.qty * 100) / 100; }

  function renderProductSheet() {
    var s = state.sheet;
    var p = s.p;
    var sizes = p.sizes || [];
    var extras = p.extras || [];
    return '' +
      '<div class="sheet-wrap" data-act="backdrop"><div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-grab"></div>' +
        '<div class="sheet-head"><div class="sheet-title">' + esc(name(p)) + '</div>' +
          '<button class="sheet-close" data-act="closesheet">' + icon('x') + '</button></div>' +
        '<div class="sheet-body">' +
          sceneSVG(p, {}) +
          '<div class="ps-name">' + esc(name(p)) + '</div>' +
          (desc(p) ? '<div class="ps-desc">' + esc(desc(p)) + '</div>' : '') +
          '<div class="ps-meta"><span class="ps-price num">' + money(sheetUnitPrice(s)) + '</span></div>' +
          (sizes.length ? '<div class="opt"><div class="opt-label">' + esc(t('size')) + ' <span class="req">' + esc(t('required')) + '</span></div><div class="seg">' +
            sizes.map(function (sz) {
              return '<button class="seg-btn ' + (s.size === sz.name ? 'on' : '') + '" data-act="size" data-v="' + esc(sz.name) + '">' +
                '<span class="s-n">' + esc(sz.name) + '</span><span class="s-p num">' + money(sz.price) + '</span></button>';
            }).join('') + '</div></div>' : '') +
          (extras.length ? '<div class="opt"><div class="opt-label">' + esc(t('extras')) + ' <span class="muted tiny" style="font-weight:600">· ' + esc(t('optional')) + '</span></div>' +
            extras.map(function (e) {
              var on = s.extras.indexOf(e.id) >= 0;
              return '<button class="extra ' + (on ? 'on' : '') + '" data-act="extra" data-id="' + e.id + '">' +
                '<span class="ex-box">' + icon('check') + '</span>' +
                '<span class="ex-name">' + esc(state.lang === 'ar' ? e.name_ar : e.name_en) + '</span>' +
                '<span class="ex-price num">+ ' + money(e.price) + '</span></button>';
            }).join('') + '</div>' : '') +
          '<div class="opt"><div class="opt-label">' + esc(t('notes')) + '</div>' +
            '<div class="field" style="margin-top:0"><textarea id="ps-notes" placeholder="' + esc(t('notes_ph')) + '" maxlength="120">' + esc(s.notes) + '</textarea></div></div>' +
          '<div class="opt" style="display:flex;align-items:center;justify-content:space-between">' +
            '<div class="opt-label" style="margin:0">' + esc(t('item')) + '</div>' +
            '<div class="stepper"><button data-act="qty" data-v="-1" ' + (s.qty <= 1 ? 'disabled' : '') + '>' + icon('minus') + '</button>' +
              '<span class="q num">' + s.qty + '</span>' +
              '<button data-act="qty" data-v="1">' + icon('plus') + '</button></div>' +
          '</div>' +
        '</div>' +
        '<div class="sheet-foot"><button class="btn primary" data-act="addline">' + icon('bag') +
          esc(t('add_to_cart')) + ' · <span class="num">' + money(sheetLineTotal(s)) + '</span></button></div>' +
      '</div></div>';
  }

  /* ---------------- cart sheet ---------------- */
  function renderCartSheet() {
    var n = cartCount();
    var s = (state.menu && state.menu.settings) || {};
    var tables = (state.menu && state.menu.tables) || [];
    var body;
    if (!n) {
      body = '<div class="section-empty" style="padding:40px 10px"><div class="big">🛒</div>' +
        '<div style="font-weight:800;font-size:16px">' + esc(t('empty_cart')) + '</div>' +
        '<div class="tiny" style="margin-top:6px">' + esc(t('empty_cart_sub')) + '</div></div>';
    } else {
      body = state.cart.map(function (i) {
        var p = productById(i.product_id);
        var exNames = (i.extras || []).map(function (e) { return state.lang === 'ar' ? e.name_ar : e.name_en; }).join('، ');
        return '<div class="cart-line">' +
          (p && p.image_url ? '<img class="cl-img" alt="" src="' + esc(p.image_url) + '" />' : '') +
          '<div class="cl-body">' +
            '<div class="cl-name">' + esc(i.name) + (i.size ? ' <span class="muted tiny">· ' + esc(i.size) + '</span>' : '') + '</div>' +
            (exNames ? '<div class="cl-meta">+ ' + esc(exNames) + '</div>' : '') +
            (i.notes ? '<div class="cl-meta">📝 ' + esc(i.notes) + '</div>' : '') +
            '<div class="cl-foot">' +
              '<div class="stepper" style="padding:2px"><button data-act="lineqty" data-key="' + esc(i.key) + '" data-v="-1">' + icon('minus') + '</button>' +
                '<span class="q num" style="min-width:24px;font-size:13px">' + i.qty + '</span>' +
                '<button data-act="lineqty" data-key="' + esc(i.key) + '" data-v="1">' + icon('plus') + '</button></div>' +
              '<span class="cl-price num">' + money(i.line_total * i.qty) + '</span>' +
              '<button class="cl-del" data-act="delline" data-key="' + esc(i.key) + '">' + icon('trash') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    var form = '';
    if (n) {
      form =
        '<div class="opt"><div class="opt-label">' + esc(t('order_type')) + '</div><div class="type-seg">' +
          '<button class="type-btn ' + (state.type === 'delivery' ? 'on' : '') + '" data-act="type" data-v="delivery">' + icon('bike') + esc(t('delivery')) + '</button>' +
          '<button class="type-btn ' + (state.type === 'takeaway' ? 'on' : '') + '" data-act="type" data-v="takeaway">' + icon('bag') + esc(t('takeaway')) + '</button>' +
          '<button class="type-btn ' + (state.type === 'dine_in' ? 'on' : '') + '" data-act="type" data-v="dine_in">' + icon('table') + esc(t('dine_in')) + '</button>' +
        '</div></div>' +
        '<div class="field" id="f-name"><label>' + esc(t('name')) + '</label>' +
          '<input id="c-name" autocomplete="name" value="' + esc(state.form && state.form.name || '') + '" placeholder="' + esc(t('name_ph')) + '" /></div>' +
        '<div class="field" id="f-phone"><label>' + esc(t('phone')) + '</label>' +
          '<input id="c-phone" inputmode="tel" autocomplete="tel" dir="ltr" style="text-align:start" value="' + esc(state.form && state.form.phone || '') + '" placeholder="' + esc(t('phone_ph')) + '" /></div>' +
        (state.type === 'delivery' ?
          '<div class="field" id="f-addr"><label>' + esc(t('address')) + '</label>' +
          '<textarea id="c-addr" placeholder="' + esc(t('address_ph')) + '">' + esc(state.form && state.form.addr || '') + '</textarea>' +
          '<div class="hint">' + esc(t('chip_delivery')) + '</div></div>' : '') +
        (state.type === 'dine_in' ?
          '<div class="field" id="f-table"><label>' + esc(t('table')) + '</label>' +
          '<select id="c-table"><option value="">' + esc(t('choose_table')) + '</option>' +
          tables.map(function (tb) {
            return '<option value="' + tb.id + '"' + (String(state.tableId) === String(tb.id) ? ' selected' : '') + '>' +
              esc(tb.label) + (tb.zone ? ' · ' + esc(tb.zone) : '') + '</option>';
          }).join('') + '</select></div>' : '') +
        '<div class="field"><label>' + esc(t('notes')) + '</label>' +
          '<textarea id="c-notes" maxlength="300" placeholder="' + esc(t('notes_ph')) + '">' + esc(state.form && state.form.notes || '') + '</textarea></div>' +
        '<div class="totals">' +
          '<div class="t-row"><span>' + esc(t('subtotal')) + '</span><span class="num">' + money(cartSubtotal()) + '</span></div>' +
          '<div class="t-row"><span>' + esc(t('tax')) + ' ' + taxRate() + '%</span><span class="num">' + money(cartTax()) + '</span></div>' +
          '<div class="t-row"><span>' + esc(t('payment')) + '</span><span>' + esc(t('pay_cash')) + '</span></div>' +
          '<div class="t-row grand"><span>' + esc(t('total')) + '</span><span class="num">' + money(cartTotal()) + '</span></div>' +
        '</div>' +
        (state.type === 'delivery' ? '<div class="tiny muted" style="margin-top:8px;text-align:center">' + esc(t('chip_delivery')) + '</div>' : '');
    }

    return '' +
      '<div class="sheet-wrap" data-act="backdrop"><div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-grab"></div>' +
        '<div class="sheet-head"><div class="sheet-title">' + esc(t('your_order')) + ' · ' + n + ' ' + esc(n === 1 ? t('item') : t('items')) + '</div>' +
          '<button class="sheet-close" data-act="closesheet">' + icon('x') + '</button></div>' +
        '<div class="sheet-body">' + body + form + '</div>' +
        (n && shopState() === 'closed' ? '<div class="closed-note">' + icon('clock') + '<span>' + esc(t('closed_notice') + hoursText()) + '</span></div>' : '') +
        (n ? '<div class="sheet-foot"><button class="btn primary" data-act="place" ' + ((state.placing || shopState() === 'closed') ? 'disabled' : '') + '>' +
          (state.placing ? '<span class="spin"></span>' + esc(t('placing')) : icon('check') + esc(t('place')) + ' · <span class="num">' + money(cartTotal()) + '</span>') +
          '</button></div>' : '') +
      '</div></div>';
  }

  function renderSheet() {
    var root = $('#sheet-root');
    if (!root) return;
    if (!state.sheet) { root.innerHTML = ''; document.body.style.overflow = ''; return; }
    root.innerHTML = state.sheet.kind === 'cart' ? renderCartSheet() : renderProductSheet();
    if (state.sheet && state.sheet.kind === 'product') {
      var sc = root.querySelector('.scene');
      bindScene(sc);
      if (sc) upgradeTo3D(sc, state.sheet.p);
    }
    document.body.style.overflow = 'hidden';
  }
  function closeSheet() {
    dispose3D();
    var root = $('#sheet-root');
    var wrap = root && root.querySelector('.sheet-wrap');
    state.sheet = null;
    document.body.style.overflow = '';
    if (wrap) {
      wrap.classList.add('closing');
      setTimeout(function () { if (root) root.innerHTML = ''; }, 170);
    } else if (root) root.innerHTML = '';
  }

  /* ---------------- done / tracking ---------------- */
  var trackTimer = null;

  function statusIndex(st) {
    return { pending: 0, preparing: 1, ready: 2, completed: 3, cancelled: -1 }[st] != null ? { pending: 0, preparing: 1, ready: 2, completed: 3, cancelled: -1 }[st] : 0;
  }

  function renderDone() {
    var o = state.last;
    var s = (state.menu && state.menu.settings) || {};
    var idx = statusIndex(o.status);
    var cancelled = o.status === 'cancelled';
    var steps = [
      { i: 0, lbl: t('track_pending') },
      { i: 1, lbl: t('track_preparing') },
      { i: 2, lbl: t('track_ready') },
      { i: 3, lbl: t('track_done') }
    ];
    var track = '<div class="track">' + steps.map(function (st) {
      var cls = 'step' + (idx >= st.i ? ' on' : '') + (idx === st.i ? ' now' : '');
      return '<div class="' + cls + '"><div class="bub">' + (idx > st.i ? icon('check') : String(st.i + 1)) + '</div>' +
        '<div class="lbl">' + esc(st.lbl) + '</div></div>';
    }).join('') + '</div>';

    var waText = t('order_no') + ' #' + o.order_number + '\n' +
      (o.items || []).map(function (i) { return '• ' + i.name + (i.size ? ' (' + i.size + ')' : '') + ' ×' + i.qty; }).join('\n') +
      '\n' + t('total') + ': ' + money(o.total) +
      '\n' + t('name') + ': ' + (o.customer_name || '') +
      (o.customer_address ? '\n' + t('address') + ': ' + o.customer_address : '');
    var waPhone = String(s.phone || '').replace(/[^\d]/g, '');

    return '' +
      renderHeader() +
      '<div class="done">' +
        '<div class="done-ring">' + icon('check') + '</div>' +
        '<h1 class="done-title">' + esc(cancelled ? t('cancelled_note') : t('done_title')) + '</h1>' +
        '<div class="done-sub">' + esc(cancelled ? '' : t('done_sub')) + '</div>' +
        '<div class="ticket">' +
          '<div class="ticket-top">' +
            '<div><div class="ticket-lbl">' + esc(t('order_no')) + '</div><div class="ticket-no num">#' + esc(o.order_number) + '</div></div>' +
            '<span class="ticket-status" id="tk-status">' + esc(t('track_' + (o.status === 'completed' ? 'done' : o.status) ) || o.status) + '</span>' +
          '</div>' +
          '<div class="ticket-items" id="tk-items">' + (o.items || []).map(function (i) {
            return '<div class="ti"><span class="ti-q num">' + i.qty + '×</span>' +
              '<span class="ti-n">' + esc(i.name) + (i.size ? ' <span class="muted tiny">· ' + esc(i.size) + '</span>' : '') +
              ((i.extras || []).length ? '<div class="tiny muted">+ ' + esc(i.extras.join('، ')) + '</div>' : '') + '</span>' +
              '<span class="ti-p num">' + money(i.line_total) + '</span></div>';
          }).join('') + '</div>' +
          '<div class="ticket-total"><span>' + esc(t('total')) + '</span><span class="num">' + money(o.total) + '</span></div>' +
          (cancelled ? '' : track) +
        '</div>' +
        '<div class="done-actions">' +
          (waPhone ? '<a class="btn wa" href="https://wa.me/' + esc(waPhone) + '?text=' + encodeURIComponent(waText) + '" target="_blank" rel="noopener">' + icon('wa') + esc(t('wa')) + '</a>' : '') +
          '<button class="btn ghost" data-act="again">' + esc(t('again')) + '</button>' +
        '</div>' +
        '<div class="done-note">' + esc(t('done_note')) + '</div>' +
      '</div>' +
      renderFooter();
  }

  function showDone() {
    document.body.style.overflow = '';
    var app = $('#app');
    app.innerHTML = renderDone();
    window.scrollTo(0, 0);
    startTracking();
  }

  function startTracking() {
    stopTracking();
    if (!state.last || !state.last.token) return;
    var ticks = 0;
    trackTimer = setInterval(function () {
      ticks++;
      if (ticks > 40) { stopTracking(); return; }
      trackOrder(state.last.token).then(function (o) {
        if (!o) return;
        var changed = o.status !== state.last.status;
        state.last.status = o.status;
        var chip = $('#tk-status');
        if (chip) chip.textContent = t('track_' + (o.status === 'completed' ? 'done' : o.status));
        if (changed) {
          var app = $('#app');
          var scroll = window.scrollY;
          app.innerHTML = renderDone();
          window.scrollTo(0, scroll);
          if (o.status === 'ready') toast(state.lang === 'ar' ? 'أوردرك جاهز ✨' : 'Your order is ready ✨');
          if (o.status === 'completed') stopTracking();
          if (o.status === 'cancelled') stopTracking();
        }
      }).catch(function () {});
    }, 15000);
  }
  function stopTracking() { if (trackTimer) { clearInterval(trackTimer); trackTimer = null; } }

  /* ---------------- placing an order ---------------- */
  function readForm() {
    var f = state.form || (state.form = {});
    var n = $('#c-name'), p = $('#c-phone'), a = $('#c-addr'), nt = $('#c-notes'), tb = $('#c-table');
    if (n) f.name = n.value.trim();
    if (p) f.phone = p.value.trim();
    if (a) f.addr = a.value.trim();
    if (nt) f.notes = nt.value.trim();
    if (tb) f.table = tb.value;
    return f;
  }

  function validPhone(v) {
    var d = String(v || '').replace(/[^\d]/g, '');
    return /^(\+?20|0020)?1[0125]\d{8}$/.test(String(v || '').replace(/\s/g, '')) || /^01[0125]\d{8}$/.test(d);
  }

  function markBad(id, bad, msg) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('bad', !!bad);
    var old = el.querySelector('.hint.err');
    if (old) old.remove();
    if (bad && msg) {
      var d = document.createElement('div');
      d.className = 'hint err';
      d.textContent = msg;
      el.appendChild(d);
    }
  }

  function place() {
    if (state.placing) return;
    if (!cartCount()) { toast(t('cart_empty_err'), 'err'); return; }
    if (shopState() === 'closed') { toast(t('closed_toast'), 'err'); return; }
    var f = readForm();
    var bad = false, firstMsg = '';
    markBad('f-name', false); markBad('f-phone', false); markBad('f-addr', false); markBad('f-table', false);
    if (!f.name || f.name.length < 2) { markBad('f-name', true, t('err_name')); bad = true; firstMsg = firstMsg || t('err_name'); }
    if (!validPhone(f.phone)) { markBad('f-phone', true, t('err_phone')); bad = true; firstMsg = firstMsg || t('err_phone'); }
    if (state.type === 'delivery' && (!f.addr || f.addr.length < 8)) { markBad('f-addr', true, t('err_addr')); bad = true; firstMsg = firstMsg || t('err_addr'); }
    if (state.type === 'dine_in' && !f.table) { markBad('f-table', true, t('err_table')); bad = true; firstMsg = firstMsg || t('err_table'); }
    if (bad) {
      var first = document.querySelector('.field.bad');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast(firstMsg, 'err');
      return;
    }

    var payload = {
      customer_name: f.name,
      customer_phone: f.phone,
      customer_address: state.type === 'delivery' ? f.addr : null,
      type: state.type,
      table_id: state.type === 'dine_in' ? Number(f.table) : null,
      notes: f.notes || null,
      items: state.cart.map(function (i) {
        return {
          product_id: i.product_id,
          size: i.size,
          qty: i.qty,
          extras: (i.extras || []).map(function (e) { return e.id; }),
          notes: i.notes || null
        };
      })
    };

    state.placing = true;
    renderSheet();
    placeOrder(payload).then(function (res) {
      state.placing = false;
      state.last = {
        order_number: res.order_number,
        token: res.token,
        total: res.total,
        status: res.status,
        customer_name: f.name,
        customer_address: payload.customer_address,
        items: state.cart.map(function (i) {
          return {
            name: i.name, size: i.size, qty: i.qty, line_total: i.line_total * i.qty,
            extras: (i.extras || []).map(function (e) { return state.lang === 'ar' ? e.name_ar : e.name_en; })
          };
        })
      };
      state.last.at = Date.now();
      try { localStorage.setItem('cafeos_pub_last', JSON.stringify(state.last)); } catch (e) {}
      state.form = null;
      clearCart();
      closeSheet();
      setTimeout(showDone, 120);
    }).catch(function (e) {
      state.placing = false;
      renderSheet();
      toast(errText(e), 'err');
    });
  }

  function errText(e) {
    var c = String((e && e.code) || '');
    if (c.indexOf('invalid_phone') >= 0) return t('bad_phone');
    if (c.indexOf('address_required') >= 0) return t('bad_address');
    if (c.indexOf('table_required') >= 0) return t('bad_table');
    if (c.indexOf('invalid_name') >= 0) return t('bad_name');
    if (c.indexOf('empty_order') >= 0) return t('cart_empty_err');
    if (c.indexOf('too_many_orders') >= 0) return t('too_many');
    if (c.indexOf('product_unavailable') >= 0) return t('product_gone');
    if (c.indexOf('shop_closed') >= 0) { refreshHours(); return t('closed_toast'); }
    return t('generic_err');
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');

    if (act === 'lang') {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('cafeos_pub_lang', state.lang);
      document.documentElement.lang = state.lang;
      document.documentElement.dir = dir();
      document.title = (state.menu && state.menu.settings && state.menu.settings.cafe_name || 'CafeOS') + ' — ' + (state.lang === 'ar' ? 'اطلب أونلاين' : 'Order online');
      if (state.last && document.querySelector('.ticket-no')) { showDone(); }
      else { paint(); }
      if (state.sheet) renderSheet();
      return;
    }
    if (act === 'cat') { state.cat = el.getAttribute('data-id'); paint(); var tb = $('.toolbar'); if (tb) window.scrollTo({ top: Math.max(tb.offsetTop - 4, 0), behavior: 'smooth' }); return; }
    if (act === 'clearq') { state.q = ''; paint(); return; }
    if (act === 'resetq') { state.q = ''; state.cat = 'all'; paint(); return; }
    if (act === 'product') { openProduct(Number(el.getAttribute('data-id'))); return; }
    if (act === 'quickadd') {
      ev.stopPropagation();
      var pid = Number(el.getAttribute('data-id'));
      var p = productById(pid);
      if (!p) return;
      if (p.has_sizes && (p.sizes || []).length) { openProduct(pid); return; }
      addToCart({ key: '', product_id: pid, name: name(p), size: null, extras: [], notes: '', unit: Number(p.base_price), qty: 1, line_total: Number(p.base_price) });
      toast((state.lang === 'ar' ? 'اتضاف للسلة · ' : 'Added · ') + name(p));
      return;
    }
    if (act === 'opencart') { state.sheet = { kind: 'cart' }; renderSheet(); return; }
    if (act === 'closesheet') { closeSheet(); return; }
    if (act === 'backdrop') { if (ev.target === el) closeSheet(); return; }
    if (act === 'size') { state.sheet.size = el.getAttribute('data-v'); renderSheet(); return; }
    if (act === 'extra') {
      var id = Number(el.getAttribute('data-id'));
      var arr = state.sheet.extras;
      var at = arr.indexOf(id);
      if (at >= 0) arr.splice(at, 1); else arr.push(id);
      renderSheet();
      return;
    }
    if (act === 'qty') {
      state.sheet.qty = Math.min(Math.max(state.sheet.qty + Number(el.getAttribute('data-v')), 1), 20);
      renderSheet();
      return;
    }
    if (act === 'addline') {
      var s = state.sheet;
      var exObjs = s.extras.map(function (eid) { return (s.p.extras || []).filter(function (x) { return x.id === eid; })[0]; }).filter(Boolean);
      var line = {
        key: '', product_id: s.p.id, name: name(s.p), size: s.size, extras: exObjs,
        notes: s.notes, unit: sheetUnitPrice(s), qty: s.qty, line_total: sheetUnitPrice(s)
      };
      addToCart(line);
      closeSheet();
      toast((state.lang === 'ar' ? 'اتضاف للسلة · ' : 'Added · ') + name(s.p));
      return;
    }
    if (act === 'lineqty') {
      var key = el.getAttribute('data-key');
      var v = Number(el.getAttribute('data-v'));
      var cur = state.cart.filter(function (x) { return x.key === key; })[0];
      setQty(key, (cur ? cur.qty : 0) + v);
      renderSheet();
      return;
    }
    if (act === 'delline') { setQty(el.getAttribute('data-key'), 0); renderSheet(); return; }
    if (act === 'type') {
      readForm();
      state.type = el.getAttribute('data-v');
      renderSheet();
      return;
    }
    if (act === 'place') { place(); return; }
    if (act === 'again') {
      stopTracking();
      state.last = null;
      try { localStorage.removeItem('cafeos_pub_last'); } catch (e) {}
      state.cat = 'all'; state.q = '';
      paint();
      window.scrollTo(0, 0);
      return;
    }
  });

  document.addEventListener('input', function (ev) {
    if (ev.target.id === 'q') {
      state.q = ev.target.value;
      clearTimeout(window.__qT);
      window.__qT = setTimeout(function () {
        var val = state.q;
        paint();
        var q = $('#q');
        if (q) { q.value = val; q.focus(); }
      }, 220);
      return;
    }
    if (ev.target.id === 'ps-notes' && state.sheet) { state.sheet.notes = ev.target.value; return; }
    if (ev.target.id && /^c-/.test(ev.target.id)) readForm();
  });

  document.addEventListener('change', function (ev) {
    if (ev.target.id === 'c-table') { readForm(); }
  });

  window.addEventListener('scroll', function () {
    var top = $('#top');
    if (top) top.classList.toggle('scrolled', window.scrollY > 6);
  }, { passive: true });

  /* ---------------- loader + skeletons ---------------- */
  function renderLoader() {
    var demo = { category_id: 1, name_ar: 'إسبريسو' };
    return '<div class="loader"><div class="loader-scene">' + sceneSVG(demo, { auto: true, hint: ' ' }) + '</div></div>' +
      '<div class="skel-wrap">' +
        [1, 2, 3, 4, 5, 6].map(function () {
          return '<div class="skel"><div class="skel-img shimmer"></div>' +
            '<div class="skel-lines"><div class="skel-l1 shimmer"></div><div class="skel-l2 shimmer"></div><div class="skel-l3 shimmer"></div></div></div>';
        }).join('') +
      '</div>';
  }

  /* last good menu, so a slow or failed refresh never hides the shop */
  function cachedMenu() {
    try {
      var raw = localStorage.getItem('cafeos_pub_menu');
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (o && o.products && o.products.length) return o;
    } catch (e) {}
    return null;
  }
  function cacheMenu(d) {
    try { localStorage.setItem('cafeos_pub_menu', JSON.stringify(d)); } catch (e) {}
  }

  /* ---------------- paint ---------------- */
  function paint() {
    var app = $('#app');
    if (!app) return;
    if (!state.menu) {
      app.innerHTML = renderHeader() + renderLoader() +
        (state.error ? '<div style="text-align:center;margin-top:-30px;padding:0 20px 40px">' +
          '<div class="tiny" style="color:var(--red);font-weight:700">' + esc(t('load_err')) + '</div>' +
          '<button class="btn ghost" style="width:auto;padding:0 22px;height:44px;margin:12px auto 0" data-act="reload">' + esc(t('retry')) + '</button></div>' : '');
      bindScene(app.querySelector('.loader .scene'), { auto: true });
      return;
    }
    app.innerHTML = renderHeader() + renderHero() + renderToolbar() + renderMenu() + renderFooter() + renderCartBar();
    updateCartUI();
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act="reload"]');
    if (el) { location.reload(); }
  });

  /* ---------------- init ---------------- */
  function init() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = dir();
    loadCart();
    setInterval(refreshHours, 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshHours(); });
    var params = new URLSearchParams(location.search);
    if (params.get('table')) { state.tableId = Number(params.get('table')); state.type = 'dine_in'; }
    var cached = cachedMenu();
    if (cached) {
      state.menu = cached;
      /* a cached menu must never claim a shop state; wait for the server */
      if (cached.hours) cached.hours.is_open = null;
    }
    paint();
    loadMenu().then(function (d) {
      cacheMenu(d);
      document.title = ((d.settings && d.settings.cafe_name) || 'CafeOS') + ' — ' + (state.lang === 'ar' ? 'اطلب أونلاين' : 'Order online');
      if (!cached || JSON.stringify(d) !== JSON.stringify(cached)) paint();
      // a customer who reloads keeps seeing the order they just placed
      try {
        var last = JSON.parse(localStorage.getItem('cafeos_pub_last') || 'null');
        if (last && last.token && (Date.now() - (last.at || 0)) < 1000 * 60 * 30 && last.status !== 'cancelled') {
          state.last = last;
          showDone();
        }
      } catch (e) {}
    }).catch(function (e) {
      state.error = e;
      if (!cached) paint();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
