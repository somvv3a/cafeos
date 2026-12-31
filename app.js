window.CONFIG = {
  SUPABASE_URL: "https://ebdtleacjxnawyzjrzpl.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImViZHRsZWFjanhuYXd5empyenBsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3MzYzMDUsImV4cCI6MjExNDMxMjMwNX0.O66RydfW-mLjmUFoaW7ABjVfXXc0jwseEyHBzix7S3s",
  CURRENCY: "EGP",
  TAX_RATE: 14,
  VERSION: "1.0.0"
};
/* CafeOS core: i18n, helpers, data layer */
window.html = htm.bind(React.createElement);
const { useState, useEffect, useMemo, useCallback, useRef, createContext, useContext } = React;

const sb = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
window.sb = sb;

/* ---------------- i18n ---------------- */
const T = {
  app_name: ['CafeOS', 'CafeOS'],
  app_tag: ['إدارة الكافيه', 'Cafe management'],
  nav_main: ['الرئيسية', 'Overview'],
  nav_ops: ['التشغيل', 'Operations'],
  nav_admin: ['الإدارة', 'Management'],
  dashboard: ['لوحة التحكم', 'Dashboard'],
  pos: ['نقطة البيع', 'Point of sale'],
  orders: ['الأوردرات', 'Orders'],
  tables: ['الترابيزات', 'Tables'],
  menu: ['المنيو', 'Menu'],
  inventory: ['المخزون', 'Inventory'],
  staff: ['الموظفين', 'Staff'],
  reports: ['التقارير', 'Reports'],
  settings: ['الإعدادات', 'Settings'],
  logout: ['تسجيل الخروج', 'Sign out'],
  login: ['تسجيل الدخول', 'Sign in'],
  login_title: ['أهلاً بيك تاني', 'Welcome back'],
  login_sub: ['سجّل دخولك تكمل شغل الكافيه', 'Sign in to continue running your cafe'],
  email: ['البريد الإلكتروني', 'Email'],
  password: ['كلمة السر', 'Password'],
  signing_in: ['جاري الدخول…', 'Signing in…'],
  demo_accounts: ['حسابات للتجربة', 'Demo accounts'],
  today_sales: ['مبيعات اليوم', "Today's sales"],
  today_orders: ['أوردرات اليوم', "Today's orders"],
  avg_order: ['متوسط الأوردر', 'Average order'],
  active_now: ['أوردرات شغّالة', 'Active orders'],
  revenue: ['الإيرادات', 'Revenue'],
  revenue_sub: ['آخر ١٤ يوم', 'Last 14 days'],
  best_sellers: ['الأكثر مبيعاً', 'Best sellers'],
  recent_orders: ['أحدث الأوردرات', 'Recent orders'],
  low_stock: ['مخزون قارب على الخلاص', 'Low stock alerts'],
  perf: ['أداء الأسبوع', 'Weekly performance'],
  vs_prev: ['مقارنة بالفترة السابقة', 'vs previous period'],
  view_all: ['عرض الكل', 'View all'],
  all_good: ['كل حاجة تمام', 'All stocked'],
  order_no: ['أوردر', 'Order'],
  type: ['النوع', 'Type'],
  status: ['الحالة', 'Status'],
  total: ['الإجمالي', 'Total'],
  time: ['الوقت', 'Time'],
  items: ['الأصناف', 'Items'],
  qty: ['الكمية', 'Qty'],
  price: ['السعر', 'Price'],
  subtotal: ['المجموع', 'Subtotal'],
  discount: ['الخصم', 'Discount'],
  tax: ['الضريبة', 'Tax'],
  payment: ['الدفع', 'Payment'],
  cash: ['كاش', 'Cash'],
  card: ['فيزا', 'Card'],
  wallet: ['محفظة', 'Wallet'],
  dine_in: ['في المكان', 'Dine in'],
  takeaway: ['تيك أواي', 'Takeaway'],
  delivery: ['دليفري', 'Delivery'],
  pending: ['قيد الانتظار', 'Pending'],
  preparing: ['جاري التحضير', 'Preparing'],
  ready: ['جاهز', 'Ready'],
  completed: ['مكتمل', 'Completed'],
  cancelled: ['ملغي', 'Cancelled'],
  available: ['متاحة', 'Available'],
  occupied: ['مشغولة', 'Occupied'],
  reserved: ['محجوزة', 'Reserved'],
  cart: ['السلة', 'Cart'],
  empty_cart: ['السلة فاضية', 'Cart is empty'],
  empty_cart_sub: ['اختار صنف من المنيو عشان تبدأ', 'Pick something from the menu to start'],
  search_products: ['دوّر على صنف…', 'Search products…'],
  all: ['الكل', 'All'],
  add_to_cart: ['أضف للسلة', 'Add to cart'],
  checkout: ['إتمام الدفع', 'Checkout'],
  charge: ['تحصيل', 'Charge'],
  clear: ['مسح', 'Clear'],
  notes: ['ملاحظات', 'Notes'],
  order_notes: ['ملاحظات على الأوردر', 'Order notes'],
  customer: ['العميل', 'Customer'],
  phone: ['الموبايل', 'Phone'],
  address: ['العنوان', 'Address'],
  table: ['الترابيزة', 'Table'],
  size: ['الحجم', 'Size'],
  extras: ['إضافات', 'Extras'],
  receipt: ['الفاتورة', 'Receipt'],
  print: ['طباعة', 'Print'],
  paid: ['المدفوع', 'Paid'],
  change: ['الباقي', 'Change'],
  new_order: ['أوردر جديد', 'New order'],
  save: ['حفظ', 'Save'],
  saving: ['جاري الحفظ…', 'Saving…'],
  cancel: ['إلغاء', 'Cancel'],
  delete: ['حذف', 'Delete'],
  edit: ['تعديل', 'Edit'],
  add: ['إضافة', 'Add'],
  close: ['إغلاق', 'Close'],
  search: ['بحث', 'Search'],
  filter: ['فلتر', 'Filter'],
  from: ['من', 'From'],
  to: ['إلى', 'To'],
  today: ['اليوم', 'Today'],
  yesterday: ['أمس', 'Yesterday'],
  week: ['أسبوع', 'Week'],
  month: ['شهر', 'Month'],
  no_data: ['مفيش بيانات', 'No data yet'],
  no_data_sub: ['لسه محصلش أي نشاط في الفترة دي', 'Nothing recorded for this period yet'],
  loading: ['لحظة…', 'Loading…'],
  categories: ['الأقسام', 'Categories'],
  products: ['المنتجات', 'Products'],
  new_product: ['صنف جديد', 'New product'],
  edit_product: ['تعديل الصنف', 'Edit product'],
  name_ar: ['الاسم بالعربي', 'Arabic name'],
  name_en: ['الاسم بالإنجليزي', 'English name'],
  desc_ar: ['الوصف بالعربي', 'Arabic description'],
  desc_en: ['الوصف بالإنجليزي', 'English description'],
  image: ['الصورة', 'Image'],
  upload_image: ['ارفع صورة', 'Upload image'],
  category: ['القسم', 'Category'],
  active: ['مفعّل', 'Active'],
  inactive: ['موقوف', 'Inactive'],
  available_now: ['متاح', 'Available'],
  unavailable: ['غير متاح', 'Unavailable'],
  base_price: ['السعر', 'Base price'],
  cost: ['التكلفة', 'Cost'],
  sizes: ['الأحجام', 'Sizes'],
  has_sizes: ['فيه أحجام', 'Has sizes'],
  ingredients: ['المواد الخام', 'Ingredients'],
  suppliers: ['الموردين', 'Suppliers'],
  purchases: ['المشتريات', 'Purchases'],
  movements: ['حركة المخزون', 'Stock movements'],
  stock: ['الرصيد', 'Stock'],
  reorder: ['حد الطلب', 'Reorder at'],
  unit: ['الوحدة', 'Unit'],
  add_stock: ['إضافة رصيد', 'Add stock'],
  stock_in: ['توريد', 'Stock in'],
  stock_out: ['صرف', 'Stock out'],
  waste: ['هالك', 'Waste'],
  recipes: ['الوصفات', 'Recipes'],
  employees: ['الموظفين', 'Employees'],
  attendance: ['الحضور', 'Attendance'],
  shifts: ['الورديات', 'Shifts'],
  activity: ['سجل النشاط', 'Activity log'],
  role: ['الدور', 'Role'],
  admin: ['مدير النظام', 'Admin'],
  manager: ['مدير', 'Manager'],
  cashier: ['كاشير', 'Cashier'],
  barista: ['باريستا', 'Barista'],
  clock_in: ['حضور', 'Clock in'],
  clock_out: ['انصراف', 'Clock out'],
  sales_report: ['تقرير المبيعات', 'Sales report'],
  export_csv: ['تصدير Excel', 'Export Excel'],
  export_pdf: ['طباعة PDF', 'Print PDF'],
  payment_split: ['توزيع طرق الدفع', 'Payment methods'],
  top_products: ['أفضل المنتجات', 'Top products'],
  profit: ['الربح', 'Profit'],
  expenses: ['المصروفات', 'Expenses'],
  cafe_name: ['اسم الكافيه', 'Cafe name'],
  currency: ['العملة', 'Currency'],
  tax_rate: ['نسبة الضريبة', 'Tax rate'],
  receipt_footer: ['تذييل الفاتورة', 'Receipt footer'],
  theme: ['المظهر', 'Theme'],
  light: ['فاتح', 'Light'],
  dark: ['غامق', 'Dark'],
  language: ['اللغة', 'Language'],
  general: ['عام', 'General'],
  account: ['الحساب', 'Account'],
  saved: ['تم الحفظ', 'Saved'],
  order_created: ['الأوردر اتسجل', 'Order created'],
  status_updated: ['الحالة اتحدثت', 'Status updated'],
  confirm_delete: ['متأكد من الحذف؟', 'Delete this?'],
  required: ['مطلوب', 'Required'],
  all_categories: ['كل الأقسام', 'All categories'],
  orders_count: ['أوردر', 'orders'],
  shift_note: ['وردية', 'Shift'],
  min: ['د', 'min'],
  pcs: ['قطعة', 'pcs'],
  per_period: ['خلال الفترة', 'in period'],
  employees_on_shift: ['على الوردية', 'On shift'],
  low_stock_count: ['أصناف ناقصة', 'Low items'],
  new: ['جديد', 'New'],
  print_receipt: ['طباعة الفاتورة', 'Print receipt'],
  done: ['تم', 'Done'],
  order_details: ['تفاصيل الأوردر', 'Order details'],
  update_status: ['تغيير الحالة', 'Update status'],
  tax_number: ['الرقم الضريبي', 'Tax number'],
  dashboard_welcome: ['نظرة سريعة على شغل النهاردة', "A quick look at today's business"],
  pos_sub: ['اختار الأصناف وحصّل', 'Build the order and charge'],
  orders_sub: ['تابع وحدّث كل الأوردرات', 'Track and update every order'],
  menu_sub: ['أصناف، أسعار، أحجام وإضافات', 'Products, prices, sizes and extras'],
  inventory_sub: ['متابعة الخام والموردين', 'Raw stock and suppliers'],
  staff_sub: ['الفريق، الحضور والورديات', 'Team, attendance and shifts'],
  reports_sub: ['أرقامك بالتفصيل', 'Your numbers in detail'],
  tables_sub: ['حالة الصالة والترابيزات', 'Floor status at a glance'],
  settings_sub: ['بيانات الكافيه والفاتورة', 'Cafe profile and receipt'],
  manager_only: ['الصفحة دي للمدير بس', 'Managers only'],
  manager_only_sub: ['كلّم المدير لو محتاج صلاحية', 'Ask a manager for access'],
  add_employee: ['موظف جديد', 'New employee'],
  created_by: ['بواسطة', 'By'],
  greeting: ['أهلاً', 'Hello'],
  net: ['الصافي', 'Net'],
  gross: ['الإجمالي', 'Gross'],
  per_day: ['يومي', 'Daily'],
  weekly: ['أسبوعي', 'Weekly'],
  monthly: ['شهري', 'Monthly'],
  last_7: ['آخر ٧ أيام', 'Last 7 days'],
  last_30: ['آخر ٣٠ يوم', 'Last 30 days'],
  table_free: ['فاضية', 'Free'],
  no_orders: ['مفيش أوردرات', 'No orders'],
  mark_ready: ['جاهز', 'Mark ready'],
  mark_completed: ['تم التسليم', 'Complete'],
  cancel_order: ['إلغاء الأوردر', 'Cancel order'],
  extras_selected: ['إضافات مختارة', 'Selected extras'],
  order_type: ['نوع الأوردر', 'Order type'],
  walk_in: ['عميل مباشر', 'Walk-in'],
  print_hint: ['هتفتح نافذة الطباعة', 'Print dialog will open'],
  items_count: ['صنف', 'items'],
  since: ['من', 'since'],
  all_staff: ['كل الفريق', 'All staff'],
  no_results: ['مفيش نتايج', 'No results'],
  clear_filters: ['مسح الفلاتر', 'Clear filters']
};

const LangCtx = createContext({ lang: 'ar', setLang: () => {}, dir: 'rtl' });
function LangProvider({ children }) {
  const [lang, setLangState] = useState(localStorage.getItem('cafeos_lang') || 'ar');
  const setLang = (l) => { localStorage.setItem('cafeos_lang', l); setLangState(l); };
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);
  const t = useCallback((k) => { const e = T[k]; return e ? (lang === 'ar' ? e[0] : e[1]) : k; }, [lang]);
  return html`<${LangCtx.Provider} value=${{ lang, setLang, dir, t }}>${children}<//>`;
}
const useLang = () => useContext(LangCtx);

/* ---------------- helpers ---------------- */
const fmtNum = (n, d = 0) => Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
function money(n, lang = 'ar') {
  const v = Number(n || 0);
  const s = v.toLocaleString('en-US', { minimumFractionDigits: v % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
  return lang === 'ar' ? `${s} ج.م` : `EGP ${s}`;
}
const shortMoney = (n) => { const v = Number(n || 0); return v >= 1000 ? (v / 1000).toFixed(1).replace('.0', '') + 'k' : String(Math.round(v)); };
const fmtDate = (d, lang = 'ar') => new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short' });
const fmtTime = (d) => new Date(d).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
const fmtDateTime = (d, lang = 'ar') => `${fmtDate(d, lang)} · ${fmtTime(d)}`;
const todayISO = () => new Date().toISOString().slice(0, 10);
const daysAgoISO = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
const startOfDay = (iso) => new Date(iso + 'T00:00:00');
const pct = (a, b) => (b ? ((a - b) / b) * 100 : 0);
const cls = (...a) => a.filter(Boolean).join(' ');

/* ---------------- data layer ---------------- */
const db = {
  async profile(userId) {
    const { data, error } = await sb.from('profiles').select('*').eq('id', userId).maybeSingle();
    if (error) throw error; return data;
  },
  async settings() {
    const { data, error } = await sb.from('settings').select('*').eq('id', 1).maybeSingle();
    if (error) throw error; return data || { cafe_name: 'CafeOS', currency: 'EGP', tax_rate: 14 };
  },
  async saveSettings(patch) {
    const { error } = await sb.from('settings').update(patch).eq('id', 1);
    if (error) throw error;
  },
  async categories() {
    const { data, error } = await sb.from('categories').select('*').order('sort');
    if (error) throw error; return data || [];
  },
  async products() {
    const { data, error } = await sb.from('products')
      .select('*, product_sizes(*), product_extras(*)').order('id');
    if (error) throw error; return data || [];
  },
  async saveProduct(p) {
    const { id, product_sizes, product_extras, ...row } = p;
    if (id) { const { error } = await sb.from('products').update(row).eq('id', id); if (error) throw error; }
    else { const { error } = await sb.from('products').insert(row); if (error) throw error; }
  },
  async deleteProduct(id) { const { error } = await sb.from('products').delete().eq('id', id); if (error) throw error; },
  async orders({ limit = 200, status, type, from, to, search } = {}) {
    let q = sb.from('orders').select('*, order_items(id)').order('created_at', { ascending: false }).limit(limit);
    if (status && status !== 'all') q = q.eq('status', status);
    if (type && type !== 'all') q = q.eq('type', type);
    if (from) q = q.gte('created_at', startOfDay(from).toISOString());
    if (to) { const e = startOfDay(to); e.setDate(e.getDate() + 1); q = q.lt('created_at', e.toISOString()); }
    if (search) q = q.or(`order_number.eq.${Number(search) || 0},customer_name.ilike.%${search}%,customer_phone.ilike.%${search}%`);
    const { data, error } = await q;
    if (error) throw error; return data || [];
  },
  async order(id) {
    const { data, error } = await sb.from('orders').select('*, order_items(*), cafe_tables(label)').eq('id', id).maybeSingle();
    if (error) throw error; return data;
  },
  async orderRange(fromISO, toISO) {
    const { data, error } = await sb.from('orders')
      .select('id,total,subtotal,tax_total,discount_total,status,type,payment_method,created_at,completed_at,order_items(name,qty,line_total,unit_price,product_id)')
      .gte('created_at', fromISO).lt('created_at', toISO).order('created_at', { ascending: false }).limit(5000);
    if (error) throw error; return data || [];
  },
  async createOrder(payload) {
    const { data, error } = await sb.rpc('create_order', { payload });
    if (error) throw error; return data;
  },
  async setStatus(id, status) {
    const { data, error } = await sb.rpc('set_order_status', { p_order_id: id, p_status: status });
    if (error) throw error; return data;
  },
  async tables() { const { data, error } = await sb.from('cafe_tables').select('*').order('id'); if (error) throw error; return data || []; },
  async setTable(id, status) { const { error } = await sb.from('cafe_tables').update({ status }).eq('id', id); if (error) throw error; },
  async ingredients() { const { data, error } = await sb.from('ingredients').select('*, suppliers(name)').order('name_ar'); if (error) throw error; return data || []; },
  async suppliers() { const { data, error } = await sb.from('suppliers').select('*').order('name'); if (error) throw error; return data || []; },
  async movements(limit = 60) { const { data, error } = await sb.from('stock_movements').select('*, ingredients(name_ar,name_en)').order('created_at', { ascending: false }).limit(limit); if (error) throw error; return data || []; },
  async addMovement({ ingredient_id, type, qty, note }) {
    const { error } = await sb.from('stock_movements').insert({ ingredient_id, type, qty, note });
    if (error) throw error;
    const ing = (await sb.from('ingredients').select('stock').eq('id', ingredient_id).maybeSingle()).data;
    const next = Number(ing?.stock || 0) + (type === 'usage' || type === 'waste' ? -Math.abs(qty) : Math.abs(qty));
    const { error: e2 } = await sb.from('ingredients').update({ stock: next }).eq('id', ingredient_id);
    if (e2) throw e2;
  },
  async saveIngredient(row) {
    if (row.id) { const { error } = await sb.from('ingredients').update(row).eq('id', row.id); if (error) throw error; }
    else { const { error } = await sb.from('ingredients').insert(row); if (error) throw error; }
  },
  async staff() { const { data, error } = await sb.from('profiles').select('*').order('role'); if (error) throw error; return data || []; },
  async attendance() { const { data, error } = await sb.from('attendance').select('*, profiles(full_name,role)').order('work_date', { ascending: false }).limit(80); if (error) throw error; return data || []; },
  async shifts() { const { data, error } = await sb.from('shifts').select('*, profiles(full_name,role)').order('starts_at'); if (error) throw error; return data || []; },
  async logs(limit = 40) { const { data, error } = await sb.from('activity_logs').select('*, profiles(full_name)').order('created_at', { ascending: false }).limit(limit); if (error) throw error; return data || []; },
  async purchases() { const { data, error } = await sb.from('purchases').select('*, suppliers(name)').order('created_at', { ascending: false }).limit(40); if (error) throw error; return data || []; },
  async recipes() { const { data, error } = await sb.from('recipes').select('*, ingredients(name_ar,name_en,unit), products(name_ar,name_en)'); if (error) throw error; return data || []; }
};
window.db = db;
window.APP = { T, LangProvider, useLang, useAuth: null, money, fmtNum, fmtDate, fmtTime, fmtDateTime, shortMoney, pct, cls, todayISO, daysAgoISO, startOfDay };
/* CafeOS UI kit */
(function () {
  const html = window.html;
  const { useState, useEffect, useRef, useMemo } = React;

  function renderNode(node, key) {
    if (!node) return null;
    const [tag, attrs, children] = node;
    return React.createElement(tag, { ...attrs, key }, (children || []).map((c, i) => renderNode(c, i)));
  }
  function Icon({ name, size = 18, className = '', strokeWidth }) {
    const node = (window.lucide && lucide.icons && lucide.icons[name]) || null;
    if (!node) return html`<span style=${{ width: size, height: size, display: 'inline-block' }} />`;
    const [tag, attrs, children] = node;
    return html`<svg xmlns="http://www.w3.org/2000/svg" width=${size} height=${size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth=${strokeWidth || attrs['stroke-width'] || 2}
      strokeLinecap="round" strokeLinejoin="round" className=${className}>
      ${(children || []).map((c, i) => renderNode(c, i))}
    </svg>`;
  }

  function Button({ children, variant = 'primary', size, icon, onClick, disabled, type = 'button', className = '', title }) {
    const v = variant === 'primary' ? 'btn-primary' : variant === 'dark' ? 'btn-dark' : variant === 'ghost' ? 'btn-ghost' : variant === 'soft' ? 'btn-soft' : variant === 'danger' ? 'btn-danger' : '';
    return html`<button type=${type} title=${title} className=${`btn ${v} ${size ? 'btn-' + size : ''} ${className}`} onClick=${onClick} disabled=${disabled}>
      ${icon ? html`<${Icon} name=${icon} />` : null}${children}
    </button>`;
  }

  function Field({ label, children, hint }) {
    return html`<label className="field"><span className="label">${label}</span>${children}${hint ? html`<span className="tiny muted">${hint}</span>` : null}</label>`;
  }
  const Input = (p) => html`<input className=${'input ' + (p.className || '')} ...${p} />`;
  const Textarea = (p) => html`<textarea className=${'textarea ' + (p.className || '')} ...${p} />`;
  const Select = ({ children, ...p }) => html`<select className=${'select ' + (p.className || '')} ...${p}>${children}</select>`;

  function SearchInput({ value, onChange, placeholder, icon = 'Search' }) {
    return html`<div className="input-group"><${Icon} name=${icon} /><input className="input" value=${value} placeholder=${placeholder} onChange=${e => onChange(e.target.value)} /></div>`;
  }

  function Badge({ tone = 'gray', children, dot }) {
    return html`<span className=${`badge badge-${tone}`}>${dot ? html`<span className="badge-dot" />` : null}${children}</span>`;
  }
  const STATUS_TONE = { pending: 'amber', preparing: 'blue', ready: 'caramel', completed: 'green', cancelled: 'red', available: 'green', occupied: 'caramel', reserved: 'blue' };

  function StatusBadge({ status, t }) {
    return html`<${Badge} tone=${STATUS_TONE[status] || 'gray'} dot>${t(status)}<//>`;
  }

  function Modal({ open, onClose, title, children, footer, size }) {
    useEffect(() => {
      if (!open) return;
      const h = (e) => { if (e.key === 'Escape') onClose(); };
      window.addEventListener('keydown', h);
      return () => window.removeEventListener('keydown', h);
    }, [open, onClose]);
    if (!open) return null;
    return html`<div className="overlay" onClick=${e => { if (e.target.classList.contains('overlay')) onClose(); }}>
      <div className=${'modal ' + (size === 'lg' ? 'modal-lg' : '')}>
        <div className="modal-head"><h3 className="card-title">${title}</h3>
          <button className="icon-btn" onClick=${onClose} aria-label="close"><${Icon} name="X" /></button>
        </div>
        <div className="modal-body">${children}</div>
        ${footer ? html`<div className="modal-foot">${footer}</div>` : null}
      </div>
    </div>`;
  }

  function EmptyState({ icon = 'Inbox', title, sub, action }) {
    return html`<div className="empty"><div className="empty-icon"><${Icon} name=${icon} /></div>
      <h4>${title}</h4>${sub ? html`<div className="small">${sub}</div>` : null}${action || null}</div>`;
  }

  function Skeleton({ h = 16, w = '100%', r = 8, style }) {
    return html`<div className="skeleton" style=${{ height: h, width: w, borderRadius: r, ...(style || {}) }} />`;
  }
  function PageSkeleton() {
    return html`<div className="grid" style=${{ gridTemplateColumns: 'repeat(4,1fr)' }}>
      ${[0, 1, 2, 3].map(i => html`<div key=${i} className="card card-pad"><${Skeleton} h=${12} w="50%" /><div style=${{ height: 10 }} /><${Skeleton} h=${26} w="70%" /></div>`)}
    </div>`;
  }

  /* ---------- toasts ---------- */
  function toast(message, type = 'ok') {
    window.dispatchEvent(new CustomEvent('cafeos:toast', { detail: { message, type } }));
  }
  function Toasts() {
    const [list, setList] = useState([]);
    useEffect(() => {
      const h = (e) => {
        const id = Math.random().toString(36).slice(2);
        setList(l => [...l, { id, ...e.detail }]);
        setTimeout(() => setList(l => l.filter(x => x.id !== id)), 3200);
      };
      window.addEventListener('cafeos:toast', h);
      return () => window.removeEventListener('cafeos:toast', h);
    }, []);
    return html`<div className="toasts">${list.map(x => html`<div key=${x.id} className=${'toast ' + (x.type === 'error' ? 'error' : '')}>
      <${Icon} name=${x.type === 'error' ? 'CircleAlert' : 'CircleCheck'} /><span>${x.message}</span></div>`)}</div>`;
  }

  /* ---------- charts (hand-rolled SVG) ---------- */
  function AreaChart({ data, height = 210, color = '#C07A3A', valueFmt = (v) => v, showAxis = true }) {
    const [hover, setHover] = useState(null);
    if (!data || !data.length) return html`<div style=${{ height, display: 'grid', placeItems: 'center' }} className="muted small">—</div>`;
    const w = 640, h = height, pad = { t: 14, r: 8, b: showAxis ? 24 : 8, l: 8 };
    const max = Math.max(...data.map(d => d.value), 1) * 1.15;
    const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
    const x = i => pad.l + (data.length === 1 ? iw / 2 : (i / (data.length - 1)) * iw);
    const y = v => pad.t + ih - (v / max) * ih;
    const pts = data.map((d, i) => [x(i), y(d.value)]);
    let path = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = pts[i - 1], [cx, cy] = pts[i];
      const mx = (px + cx) / 2;
      path += ` C ${mx} ${py}, ${mx} ${cy}, ${cx} ${cy}`;
    }
    const area = `${path} L ${pts[pts.length - 1][0]} ${pad.t + ih} L ${pts[0][0]} ${pad.t + ih} Z`;
    const gid = 'g' + Math.random().toString(36).slice(2, 7);
    return html`<div style=${{ position: 'relative' }}>
      <svg viewBox=${`0 0 ${w} ${h}`} style=${{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
        <defs><linearGradient id=${gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor=${color} stopOpacity="0.28" /><stop offset="100%" stopColor=${color} stopOpacity="0.01" />
        </linearGradient></defs>
        ${[0.25, 0.5, 0.75, 1].map((f, i) => html`<line key=${i} x1=${pad.l} x2=${w - pad.r} y1=${pad.t + ih * f} y2=${pad.t + ih * f}
          stroke="currentColor" strokeOpacity="0.09" strokeDasharray="3 5" />`)}
        <path d=${area} fill=${`url(#${gid})`} />
        <path d=${path} fill="none" stroke=${color} strokeWidth="2.4" strokeLinecap="round" />
        ${pts.map((p, i) => html`<circle key=${i} cx=${p[0]} cy=${p[1]} r=${hover === i ? 5 : 3} fill="#fff" stroke=${color} strokeWidth="2"
          onMouseEnter=${() => setHover(i)} onMouseLeave=${() => setHover(null)} style=${{ cursor: 'pointer' }} />`)}
        ${showAxis ? data.map((d, i) => (i % Math.ceil(data.length / 7) === 0 || i === data.length - 1) ?
          html`<text key=${'t' + i} x=${x(i)} y=${h - 4} fontSize="10" fill="currentColor" opacity="0.45" textAnchor="middle">${d.label}</text>` : null) : null}
      </svg>
      ${hover != null ? html`<div style=${{ position: 'absolute', insetInlineStart: '50%', top: 0, transform: 'translateX(-50%)', background: 'var(--espresso)', color: '#FBF3E9', padding: '4px 9px', borderRadius: 8, fontSize: 11.5, fontWeight: 700, pointerEvents: 'none' }}>
        ${data[hover].label} · ${valueFmt(data[hover].value)}</div>` : null}
    </div>`;
  }

  function BarChart({ data, height = 190, color = '#C07A3A', valueFmt = (v) => v }) {
    if (!data || !data.length) return html`<div style=${{ height, display: 'grid', placeItems: 'center' }} className="muted small">—</div>`;
    const max = Math.max(...data.map(d => d.value), 1);
    return html`<div style=${{ display: 'flex', alignItems: 'flex-end', gap: 8, height }}>
      ${data.map((d, i) => html`<div key=${i} style=${{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }} title=${`${d.label}: ${valueFmt(d.value)}`}>
        <div style=${{ fontSize: 10.5, fontWeight: 700, color: 'var(--ink-3)' }}>${shortMoney(d.value)}</div>
        <div style=${{ width: '100%', maxWidth: 42, height: Math.max(4, (d.value / max) * (height - 46)), borderRadius: 7, background: d.highlight ? color : 'color-mix(in srgb,' + color + ' 35%, var(--cream-2))', transition: 'height .4s cubic-bezier(.2,.9,.3,1)' }} />
        <div style=${{ fontSize: 10.5, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>${d.label}</div>
      </div>`)}
    </div>`;
  }

  function DonutChart({ data, size = 168, thickness = 18, centerLabel, centerValue }) {
    const total = data.reduce((s, d) => s + d.value, 0) || 1;
    const r = (size - thickness) / 2, c = 2 * Math.PI * r;
    let acc = 0;
    return html`<div style=${{ position: 'relative', width: size, height: size, flex: '0 0 auto' }}>
      <svg width=${size} height=${size} style=${{ transform: 'rotate(-90deg)' }}>
        <circle cx=${size / 2} cy=${size / 2} r=${r} fill="none" stroke="var(--cream-2)" strokeWidth=${thickness} />
        ${data.map((d, i) => {
          const len = (d.value / total) * c; const off = acc; acc += len;
          return html`<circle key=${i} cx=${size / 2} cy=${size / 2} r=${r} fill="none" stroke=${d.color} strokeWidth=${thickness}
            strokeDasharray=${`${len} ${c - len}`} strokeDashoffset=${-off} strokeLinecap="round" />`;
        })}
      </svg>
      <div style=${{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
        <div><div style=${{ fontSize: 20, fontWeight: 800, letterSpacing: '-.03em' }}>${centerValue}</div>
        <div className="tiny muted">${centerLabel}</div></div>
      </div>
    </div>`;
  }

  function StatCard({ label, value, icon, trend, foot, accent }) {
    return html`<div className="card stat">
      <div className="stat-top">
        <div><div className="stat-label">${label}</div><div className="stat-value" style=${accent ? { color: accent } : null}>${value}</div></div>
        <div className="stat-icon"><${Icon} name=${icon} /></div>
      </div>
      ${foot ? html`<div className="stat-foot">${trend != null ? html`<span className=${'trend ' + (trend >= 0 ? 'up' : 'down')}>
        <${Icon} name=${trend >= 0 ? 'TrendingUp' : 'TrendingDown'} />${Math.abs(trend).toFixed(1)}%</span>` : null}${foot}</div>` : null}
    </div>`;
  }

  function Tabs({ tabs, active, onChange }) {
    return html`<div className="tabs">${tabs.map(x => html`<button key=${x.id} className=${'tab ' + (active === x.id ? 'on' : '')} onClick=${() => onChange(x.id)}>${x.label}</button>`)}</div>`;
  }

  function Progress({ value, max, color = 'var(--caramel)' }) {
    const p = Math.min(100, Math.max(0, (value / (max || 1)) * 100));
    return html`<div style=${{ height: 7, borderRadius: 8, background: 'var(--cream-2)', overflow: 'hidden' }}>
      <div style=${{ width: p + '%', height: '100%', borderRadius: 8, background: color, transition: 'width .5s cubic-bezier(.2,.9,.3,1)' }} /></div>`;
  }

  window.UI = { Icon, Button, Field, Input, Textarea, Select, SearchInput, Badge, StatusBadge, Modal, EmptyState, Skeleton, PageSkeleton, toast, Toasts, AreaChart, BarChart, DonutChart, StatCard, Tabs, Progress, STATUS_TONE };
})();
/* CafeOS pages: login, dashboard */
(function () {
  const html = window.html;
  const { useState, useEffect, useMemo } = React;
  const { Icon, Button, Field, Input, Badge, StatusBadge, EmptyState, PageSkeleton, toast, AreaChart, BarChart, DonutChart, StatCard, Progress } = UI;
  const { money, fmtNum, fmtDate, fmtTime, fmtDateTime, pct, cls, todayISO, daysAgoISO, shortMoney } = APP;
  const useAuth = () => React.useContext(window.AuthCtx);
  const useLang = APP.useLang;

  /* ---------------- LOGIN ---------------- */
  function Login() {
    const { t, lang, setLang } = useLang();
    const { signIn } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState('');
    const demo = [
      { role: t('admin'), email: 'admin@cafeos.app', pass: 'Cafeos@2027' },
      { role: t('manager'), email: 'manager@cafeos.app', pass: 'Manager@2027' },
      { role: t('cashier'), email: 'cashier@cafeos.app', pass: 'Cashier@2027' }
    ];
    async function submit(e) {
      e.preventDefault(); setErr(''); setBusy(true);
      const { error } = await signIn(email.trim(), password);
      setBusy(false);
      if (error) setErr(lang === 'ar' ? 'الإيميل أو كلمة السر غلط' : 'Wrong email or password');
    }
    return html`<div className="login-wrap">
      <div className="login-art">
        <div className="row" style=${{ gap: 12 }}>
          <div className="brand-mark" style=${{ width: 44, height: 44 }}><${Icon} name="Coffee" size=${22} /></div>
          <div><div className="brand-name" style=${{ fontSize: 19 }}>CafeOS</div>
            <div className="brand-sub" style=${{ color: '#B39C86' }}>${t('app_tag')}</div></div>
        </div>
        <div>
          <div className="login-quote">${lang === 'ar' ? 'كل الكافيه في شاشة واحدة — من أول ما العميل يطلب لحد آخر قرش في الدرج.' : 'Your whole cafe on one screen, from the first order to the last pound in the drawer.'}</div>
          <div className="login-points">
            ${[[lang === 'ar' ? 'نقطة بيع سريعة وحساب تلقائي للفكة' : 'Fast POS with automatic change', 'ScanLine'],
               [lang === 'ar' ? 'مخزون بيخصم لوحده مع كل أوردر' : 'Inventory that deducts itself', 'Boxes'],
               [lang === 'ar' ? 'تقارير مبيعات وأرباح لحظة بلحظة' : 'Live sales and profit reports', 'ChartLine']].map(([txt, ic], i) =>
              html`<div key=${i} className="login-point"><${Icon} name=${ic} /><span>${txt}</span></div>`)}
          </div>
        </div>
        <div className="tiny" style=${{ color: '#8C7663', position: 'relative', zIndex: 2 }}>© 2027 CafeOS</div>
      </div>
      <div className="login-form-side">
        <form className="login-card" onSubmit=${submit}>
          <div className="row" style=${{ justifyContent: 'space-between', marginBottom: 26 }}>
            <div>
              <h1 style=${{ fontSize: 26, letterSpacing: '-.03em' }}>${t('login_title')}</h1>
              <div className="muted small" style=${{ marginTop: 4 }}>${t('login_sub')}</div>
            </div>
            <div className="pill-toggle">
              <button type="button" className=${lang === 'ar' ? 'on' : ''} onClick=${() => setLang('ar')}>ع</button>
              <button type="button" className=${lang === 'en' ? 'on' : ''} onClick=${() => setLang('en')}>EN</button>
            </div>
          </div>
          <div className="grid" style=${{ gap: 14 }}>
            <${Field} label=${t('email')}><${Input} type="email" value=${email} onInput=${e => setEmail(e.target.value)} placeholder="admin@cafeos.app" required /><//>
            <${Field} label=${t('password')}><${Input} type="password" value=${password} onInput=${e => setPassword(e.target.value)} placeholder="••••••••" required /><//>
            ${err ? html`<div className="badge badge-red" style=${{ padding: '8px 12px', borderRadius: 10 }}>${err}</div>` : null}
            <${Button} type="submit" size="lg" disabled=${busy} icon=${busy ? 'LoaderCircle' : 'ArrowRight'}>${busy ? t('signing_in') : t('login')}<//>
          </div>
          <div style=${{ marginTop: 26, borderTop: '1px solid var(--line)', paddingTop: 16 }}>
            <div className="tiny muted bold" style=${{ marginBottom: 8 }}>${t('demo_accounts')}</div>
            <div className="grid" style=${{ gap: 7 }}>
              ${demo.map(d => html`<button key=${d.email} type="button" onClick=${() => { setEmail(d.email); setPassword(d.pass); }}
                className="row" style=${{ justifyContent: 'space-between', background: 'var(--cream-2)', border: '1px solid var(--line)', borderRadius: 10, padding: '8px 12px', width: '100%' }}>
                <span className="small bold">${d.role}</span><span className="tiny muted num">${d.email}</span></button>`)}
            </div>
          </div>
        </form>
      </div>
    </div>`;
  }

  /* ---------------- DASHBOARD ---------------- */
  function Dashboard() {
    const { t, lang } = useLang();
    const { profile } = useAuth();
    const [orders, setOrders] = useState(null);
    const [products, setProducts] = useState([]);
    const [ings, setIngs] = useState([]);
    const [range, setRange] = useState(14);

    useEffect(() => {
      let alive = true;
      (async () => {
        const from = new Date(); from.setDate(from.getDate() - 60);
        const load = () => Promise.all([
          db.orderRange(from.toISOString(), new Date(Date.now() + 86400000).toISOString()),
          db.products(), db.ingredients()
        ]);
        let [o, p, i] = await load();
        if (!o.length) { await new Promise(r => setTimeout(r, 700)); [o, p, i] = await load(); }
        if (!alive) return;
        setOrders(o); setProducts(p); setIngs(i);
      })().catch(e => { console.error(e); if (alive) setOrders([]); });
      return () => { alive = false; };
    }, []);

    const valid = (orders || []).filter(o => o.status !== 'cancelled');
    const dayKey = (d) => new Date(d).toISOString().slice(0, 10);
    const today = todayISO();
    const tOrders = valid.filter(o => dayKey(o.created_at) === today);
    const yOrders = valid.filter(o => dayKey(o.created_at) === daysAgoISO(1));
    const sum = (a) => a.reduce((s, o) => s + Number(o.total || 0), 0);
    const tSales = sum(tOrders), ySales = sum(yOrders);
    const aov = tOrders.length ? tSales / tOrders.length : 0;
    const yAov = yOrders.length ? ySales / yOrders.length : 0;
    const active = (orders || []).filter(o => ['pending', 'preparing', 'ready'].includes(o.status));

    // series
    const series = useMemo(() => {
      if (!orders) return [];
      const days = range;
      const out = [];
      for (let i = days - 1; i >= 0; i--) {
        const key = daysAgoISO(i);
        const total = valid.filter(o => dayKey(o.created_at) === key).reduce((s, o) => s + Number(o.total || 0), 0);
        out.push({ label: fmtDate(key + 'T12:00:00', lang), value: Math.round(total) });
      }
      return out;
    }, [orders, range, lang]);

    const weekSeries = useMemo(() => {
      if (!orders) return [];
      const out = [];
      for (let w = 5; w >= 0; w--) {
        let total = 0;
        for (let d = 0; d < 7; d++) { const key = daysAgoISO(w * 7 + d); total += valid.filter(o => dayKey(o.created_at) === key).reduce((s, o) => s + Number(o.total || 0), 0); }
        out.push({ label: (lang === 'ar' ? 'أ' : 'W') + (6 - w), value: Math.round(total) });
      }
      return out;
    }, [orders, lang]);

    const best = useMemo(() => {
      if (!orders) return [];
      const m = new Map();
      valid.forEach(o => (o.order_items || []).forEach(it => m.set(it.name, (m.get(it.name) || 0) + Number(it.qty || 0))));
      return [...m.entries()].map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty).slice(0, 5);
    }, [orders]);

    const paySplit = useMemo(() => {
      if (!orders) return [];
      const m = { cash: 0, card: 0, wallet: 0 };
      tOrders.forEach(o => { if (o.payment_method) m[o.payment_method] += Number(o.total || 0); });
      const colors = { cash: '#2F7D5D', card: '#C07A3A', wallet: '#3B5C8A' };
      return Object.entries(m).map(([k, v]) => ({ label: t(k), value: v, color: colors[k] }));
    }, [orders, lang]);

    if (!orders) return html`<div className="page"><${PageSkeleton} /></div>`;
    const low = ings.filter(i => Number(i.stock) <= Number(i.reorder_level)).sort((a, b) => Number(a.stock) / (a.reorder_level || 1) - Number(b.stock) / (b.reorder_level || 1)).slice(0, 4);
    const recent = valid.slice(0, 6);
    const bestMax = best.length ? best[0].qty : 1;
    const weekTotal = weekSeries.reduce((s, d) => s + d.value, 0);

    return html`<div className="page">
      <div className="between wrap" style=${{ marginBottom: 20 }}>
        <div>
          <h1 style=${{ fontSize: 23, letterSpacing: '-.03em' }}>${t('greeting')} ${profile?.full_name?.split(' ')[0] || ''} 👋</h1>
          <div className="muted small" style=${{ marginTop: 3 }}>${t('dashboard_welcome')}</div>
        </div>
        <div className="row">
          <div className="pill-toggle">
            ${[7, 14, 30].map(r => html`<button key=${r} className=${range === r ? 'on' : ''} onClick=${() => setRange(r)}>${r}${lang === 'ar' ? 'ي' : 'd'}</button>`)}
          </div>
          <${Button} variant="dark" icon="Plus" onClick=${() => location.hash = '#/pos'}>${t('new_order')}<//>
        </div>
      </div>

      <div className="grid" style=${{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: 18 }}>
        <${StatCard} label=${t('today_sales')} value=${money(tSales, lang)} icon="Wallet" trend=${pct(tSales, ySales)} foot=${t('vs_prev')} />
        <${StatCard} label=${t('today_orders')} value=${fmtNum(tOrders.length)} icon="ReceiptText" trend=${pct(tOrders.length, yOrders.length)} foot=${t('vs_prev')} />
        <${StatCard} label=${t('avg_order')} value=${money(aov, lang)} icon="ChartPie" trend=${pct(aov, yAov)} foot=${t('vs_prev')} />
        <${StatCard} label=${t('active_now')} value=${fmtNum(active.length)} icon="Timer" foot=${t('per_period')} accent="#C07A3A" />
      </div>

      <div className="grid" style=${{ gridTemplateColumns: '1.65fr 1fr', marginBottom: 18 }}>
        <div className="card">
          <div className="card-head">
            <div style=${{ flex: 1 }}><div className="card-title">${t('revenue')}</div><div className="card-sub">${t('revenue_sub')}</div></div>
            <div className="chart-legend"><span><span className="legend-dot" style=${{ background: '#C07A3A' }} />${t('net')}</span></div>
          </div>
          <div className="card-pad">
            <div className="row" style=${{ gap: 20, marginBottom: 10 }}>
              <div><div className="tiny muted">${t('gross')}</div><div className="num bold" style=${{ fontSize: 21 }}>${money(series.reduce((s, d) => s + d.value, 0), lang)}</div></div>
              <div><div className="tiny muted">${t('per_day')}</div><div className="num bold" style=${{ fontSize: 21 }}>${money(series.reduce((s, d) => s + d.value, 0) / (series.length || 1), lang)}</div></div>
            </div>
            <${AreaChart} data=${series} height=${218} valueFmt=${(v) => money(v, lang)} />
          </div>
        </div>

        <div className="card">
          <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('payment_split')}</div><div className="card-sub">${t('today')}</div></div></div>
          <div className="card-pad" style=${{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <${DonutChart} data=${paySplit} centerLabel=${t('today_sales')} centerValue=${shortMoney(tSales)} />
            <div style=${{ width: '100%', display: 'flex', flexDirection: 'column', gap: 9 }}>
              ${paySplit.map(p => html`<div key=${p.label} className="between small">
                <span className="row" style=${{ gap: 7 }}><span className="legend-dot" style=${{ background: p.color }} />${p.label}</span>
                <span className="num bold">${money(p.value, lang)}</span></div>`)}
            </div>
          </div>
        </div>
      </div>

      <div className="grid" style=${{ gridTemplateColumns: '1fr 1fr 1.1fr' }}>
        <div className="card">
          <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('best_sellers')}</div><div className="card-sub">${t('last_30')}</div></div>
            <${Icon} name="Flame" size=${17} className="muted" /></div>
          <div className="card-pad" style=${{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            ${best.length ? best.map((b, i) => html`<div key=${b.name}>
              <div className="between small" style=${{ marginBottom: 5 }}><span className="cell-main">${b.name}</span><span className="num muted">${b.qty} ${t('items_count')}</span></div>
              <${Progress} value=${b.qty} max=${bestMax} color=${i === 0 ? '#C07A3A' : 'color-mix(in srgb, #C07A3A 55%, var(--cream-2))'} />
            </div>`) : html`<${EmptyState} icon="Coffee" title=${t('no_data')} />`}
          </div>
        </div>

        <div className="card">
          <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('low_stock')}</div><div className="card-sub">${t('inventory')}</div></div>
            <${Badge} tone=${low.length ? 'red' : 'green'}>${low.length || '0'}<//></div>
          <div className="card-pad" style=${{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            ${low.length ? low.map(i => html`<div key=${i.id} className="between" style=${{ gap: 10 }}>
              <div><div className="cell-main small">${lang === 'ar' ? i.name_ar : i.name_en}</div>
                <div className="tiny muted">${fmtNum(i.stock, 1)} / ${fmtNum(i.reorder_level, 1)} ${i.unit}</div></div>
              <${Badge} tone=${Number(i.stock) <= 0 ? 'red' : 'amber'}>${Number(i.stock) <= 0 ? (lang === 'ar' ? 'خلص' : 'Out') : (lang === 'ar' ? 'قليل' : 'Low')}<//>
            </div>`) : html`<${EmptyState} icon="CircleCheck" title=${t('all_good')} />`}
          </div>
        </div>

        <div className="card">
          <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('perf')}</div><div className="card-sub">${money(weekTotal, lang)}</div></div>
            <a href="#/reports" className="small bold" style=${{ color: 'var(--caramel-2)' }}>${t('view_all')}</a></div>
          <div className="card-pad"><${BarChart} data=${weekSeries} height=${176} valueFmt=${(v) => money(v, lang)} /></div>
        </div>
      </div>

      <div className="card" style=${{ marginTop: 18 }}>
        <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('recent_orders')}</div><div className="card-sub">${t('orders_sub')}</div></div>
          <a href="#/orders" className="small bold" style=${{ color: 'var(--caramel-2)' }}>${t('view_all')}</a></div>
        <div className="table-wrap"><table className="tbl">
          <thead><tr><th>${t('order_no')}</th><th>${t('type')}</th><th>${t('items')}</th><th>${t('total')}</th><th>${t('payment')}</th><th>${t('status')}</th><th>${t('time')}</th></tr></thead>
          <tbody>${recent.map(o => html`<tr key=${o.id} style=${{ cursor: 'pointer' }} onClick=${() => location.hash = '#/orders?order=' + o.id}>
            <td className="cell-main num">#${o.order_number || o.id}</td>
            <td><${Badge} tone="gray">${t(o.type)}<//></td>
            <td className="muted small">${(o.order_items || []).length} ${t('items_count')}</td>
            <td className="num bold">${money(o.total, lang)}</td>
            <td className="muted small">${o.payment_method ? t(o.payment_method) : '—'}</td>
            <td><${StatusBadge} status=${o.status} t=${t} /></td>
            <td className="muted small num">${fmtTime(o.created_at)}</td></tr>`)}</tbody>
        </table></div>
      </div>
    </div>`;
  }

  window.Pages = window.Pages || {};
  window.Pages.Login = Login;
  window.Pages.Dashboard = Dashboard;
})();
/* CafeOS pages: POS + ops stubs */
(function () {
  const html = window.html;
  const { useState, useEffect, useMemo } = React;
  const { Icon, Button, Field, Input, Select, Textarea, Badge, StatusBadge, Modal, EmptyState, PageSkeleton, toast, Tabs } = UI;
  const { money, fmtNum, fmtTime, cls } = APP;
  const useLang = APP.useLang;
  const useAuth = () => React.useContext(window.AuthCtx);

  function POS() {
    const { t, lang } = useLang();
    const { profile } = useAuth();
    const [products, setProducts] = useState(null);
    const [cats, setCats] = useState([]);
    const [tables, setTables] = useState([]);
    const [settings, setSettings] = useState({ tax_rate: 14, cafe_name: 'CafeOS' });
    const [cat, setCat] = useState('all');
    const [q, setQ] = useState('');
    const [cart, setCart] = useState([]);
    const [type, setType] = useState('dine_in');
    const [tableId, setTableId] = useState('');
    const [customer, setCustomer] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [discountType, setDiscountType] = useState('percent');
    const [discountValue, setDiscountValue] = useState(0);
    const [notes, setNotes] = useState('');
    const [pick, setPick] = useState(null);
    const [checkout, setCheckout] = useState(false);
    const [receipt, setReceipt] = useState(null);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
      (async () => {
        const [p, c, tb, s] = await Promise.all([db.products(), db.categories(), db.tables(), db.settings()]);
        setProducts(p); setCats(c); setTables(tb); setSettings(s);
      })().catch(e => { console.error(e); setProducts([]); });
    }, []);

    const taxRate = Number(settings.tax_rate || 14);
    const filtered = useMemo(() => (products || []).filter(p =>
      (cat === 'all' || p.category_id === cat) && p.active && p.available &&
      (!q || (p.name_ar + ' ' + p.name_en).toLowerCase().includes(q.toLowerCase()))), [products, cat, q]);

    const subtotal = cart.reduce((s, l) => s + l.unit_price * l.qty + (l.extras || []).reduce((a, e) => a + e.price, 0) * l.qty, 0);
    const discountTotal = discountType === 'percent' ? subtotal * (Number(discountValue) || 0) / 100 : Math.min(Number(discountValue) || 0, subtotal);
    const taxTotal = (subtotal - discountTotal) * taxRate / 100;
    const total = subtotal - discountTotal + taxTotal;

    function addLine(product, size, extras, note) {
      const price = size ? Number(size.price) : Number(product.base_price);
      setCart(c => {
        const key = [product.id, size?.id || 0, (extras || []).map(e => e.id).sort().join('-'), note || ''].join('|');
        const found = c.find(l => l.key === key);
        if (found) return c.map(l => l.key === key ? { ...l, qty: l.qty + 1 } : l);
        return [...c, { key, product_id: product.id, name: product.name_ar, name_en: product.name_en, unit_price: price, size: size?.name || null, extras: extras || [], notes: note || '', qty: 1 }];
      });
    }
    function onProduct(p) {
      if (p.has_sizes || (p.product_extras || []).length) { setPick(p); return; }
      addLine(p, null, [], '');
    }
    const setQty = (key, d) => setCart(c => c.map(l => l.key === key ? { ...l, qty: Math.max(0, l.qty + d) } : l).filter(l => l.qty > 0));

    async function placeOrder(payment_method, paid) {
      if (!cart.length) return;
      setBusy(true);
      try {
        const payload = {
          type, status: 'pending', table_id: type === 'dine_in' ? (tableId || null) : null,
          customer_name: customer || null, customer_phone: phone || null, customer_address: address || null,
          subtotal: +subtotal.toFixed(2), discount_type: discountTotal ? discountType : null,
          discount_value: Number(discountValue) || 0, discount_total: +discountTotal.toFixed(2),
          tax_rate: taxRate, tax_total: +taxTotal.toFixed(2), total: +total.toFixed(2),
          payment_method, paid_amount: paid != null ? paid : +total.toFixed(2),
          change_amount: paid != null ? +(paid - total).toFixed(2) : 0,
          notes: notes || null,
          items: cart.map(l => ({ product_id: l.product_id, name: l.name, size: l.size, unit_price: l.unit_price, qty: l.qty, extras: l.extras, line_total: +(l.unit_price * l.qty).toFixed(2), notes: l.notes }))
        };
        const order = await db.createOrder(payload);
        setReceipt({ ...payload, order_number: order.order_number, created_at: order.created_at, id: order.id });
        setCart([]); setDiscountValue(0); setNotes(''); setCustomer(''); setPhone(''); setAddress(''); setTableId('');
        setCheckout(false);
        toast(t('order_created'));
        const tb = await db.tables(); setTables(tb);
      } catch (e) { console.error(e); toast(e.message || 'error', 'error'); }
      setBusy(false);
    }

    if (!products) return html`<div className="page"><${PageSkeleton} /></div>`;

    return html`<div className="page pos">
      <div>
        <div className="row wrap" style=${{ gap: 8, marginBottom: 14 }}>
          <div className="pill-toggle">
            ${['dine_in', 'takeaway', 'delivery'].map(x => html`<button key=${x} className=${type === x ? 'on' : ''} onClick=${() => setType(x)}>${t(x)}</button>`)}
          </div>
          ${type === 'dine_in' ? html`<select className="select" style=${{ width: 150 }} value=${tableId} onChange=${e => setTableId(e.target.value)}>
            <option value="">${t('table')}…</option>
            ${tables.map(tb => html`<option key=${tb.id} value=${tb.id}>${tb.label} · ${tb.seats}</option>`)}</select>` : null}
          <div style=${{ flex: 1, minWidth: 200 }}><${UI.SearchInput} value=${q} onChange=${setQ} placeholder=${t('search_products')} /></div>
        </div>
        <div className="row" style=${{ gap: 7, overflowX: 'auto', paddingBottom: 6, marginBottom: 14 }}>
          <button className=${'cat-chip ' + (cat === 'all' ? 'on' : '')} onClick=${() => setCat('all')}>${t('all')}</button>
          ${cats.map(c => html`<button key=${c.id} className=${'cat-chip ' + (cat === c.id ? 'on' : '')} onClick=${() => setCat(c.id)}>${lang === 'ar' ? c.name_ar : c.name_en}</button>`)}
        </div>
        ${filtered.length ? html`<div className="pos-grid">
          ${filtered.map(p => html`<button key=${p.id} className="prod-card" onClick=${() => onProduct(p)}>
            <img className="prod-img" src=${p.image_url || ''} alt=${p.name_en} loading="lazy" />
            <div className="prod-body">
              <div className="prod-name">${lang === 'ar' ? p.name_ar : p.name_en}</div>
              <div className="between"><span className="prod-price">${money(p.base_price, lang)}</span>
                ${p.has_sizes ? html`<span className="tiny muted">S/M/L</span>` : null}</div>
            </div></button>`)}
        </div>` : html`<div className="card"><${EmptyState} icon="SearchX" title=${t('no_results')} sub=${t('search_products')} /></div>`}
      </div>

      <div className="card cart">
        <div className="card-head" style=${{ padding: '14px 16px' }}>
          <div style=${{ flex: 1 }}><div className="card-title">${t('cart')}</div>
            <div className="card-sub">${cart.reduce((s, l) => s + l.qty, 0)} ${t('items_count')}</div></div>
          ${cart.length ? html`<button className="btn btn-ghost btn-sm" onClick=${() => setCart([])}><${Icon} name="Trash2" size=${14} />${t('clear')}</button>` : null}
        </div>
        <div className="cart-items">
          ${cart.length ? cart.map(l => html`<div key=${l.key} className="cart-item">
            <div style=${{ flex: 1, minWidth: 0 }}>
              <div className="cell-main small">${lang === 'ar' ? l.name : (l.name_en || l.name)} ${l.size ? html`<span className="tiny muted">· ${l.size}</span>` : null}</div>
              ${(l.extras || []).length ? html`<div className="tiny muted">+ ${l.extras.map(e => lang === 'ar' ? e.name_ar : e.name_en).join('، ')}</div>` : null}
              <div className="tiny num muted">${money(l.unit_price, lang)}</div>
            </div>
            <div style=${{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
              <div className="qty"><button onClick=${() => setQty(l.key, -1)}><${Icon} name="Minus" size=${13} /></button><span>${l.qty}</span><button onClick=${() => setQty(l.key, 1)}><${Icon} name="Plus" size=${13} /></button></div>
              <div className="num bold small">${money((l.unit_price + (l.extras || []).reduce((a, e) => a + e.price, 0)) * l.qty, lang)}</div>
            </div>
          </div>`) : html`<${EmptyState} icon="ShoppingBag" title=${t('empty_cart')} sub=${t('empty_cart_sub')} />`}
        </div>
        <div className="cart-sum">
          <div className="sum-row"><span>${t('subtotal')}</span><span className="num">${money(subtotal, lang)}</span></div>
          <div className="row" style=${{ gap: 8 }}>
            <select className="select" style=${{ width: 92, padding: '6px 8px' }} value=${discountType} onChange=${e => setDiscountType(e.target.value)}>
              <option value="percent">%</option><option value="amount">${lang === 'ar' ? 'ج.م' : 'EGP'}</option></select>
            <input className="input" type="number" min="0" style=${{ padding: '6px 8px' }} value=${discountValue} onChange=${e => setDiscountValue(e.target.value)} placeholder="0" />
            <span className="small muted">${t('discount')}</span>
            <span className="num small bold" style=${{ marginInlineStart: 'auto' }}>-${money(discountTotal, lang)}</span>
          </div>
          <div className="sum-row"><span>${t('tax')} (${taxRate}%)</span><span className="num">${money(taxTotal, lang)}</span></div>
          <div className="sum-row total"><span>${t('total')}</span><span className="num">${money(total, lang)}</span></div>
          <${Button} size="lg" icon="CreditCard" disabled=${!cart.length} onClick=${() => setCheckout(true)}>${t('checkout')}<//>
        </div>
      </div>

      ${pick ? html`<${PickModal} product=${pick} onClose=${() => setPick(null)} onAdd=${(size, extras, note) => { addLine(pick, size, extras, note); setPick(null); }} />` : null}
      ${checkout ? html`<${CheckoutModal} total=${total} lang=${lang} t=${t} busy=${busy} onClose=${() => setCheckout(false)} onPay=${placeOrder} type=${type} customer=${customer} setCustomer=${setCustomer} phone=${phone} setPhone=${setPhone} address=${address} setAddress=${setAddress} notes=${notes} setNotes=${setNotes} />` : null}
      ${receipt ? html`<${ReceiptModal} data=${receipt} settings=${settings} onClose=${() => setReceipt(null)} />` : null}
    </div>`;
  }

  function PickModal({ product, onClose, onAdd }) {
    const { t, lang } = useLang();
    const sizes = product.product_sizes || [];
    const extras = product.product_extras || [];
    const [size, setSize] = useState(sizes.find(s => s.is_default) || sizes[0] || null);
    const [sel, setSel] = useState([]);
    const [note, setNote] = useState('');
    const toggle = (e) => setSel(s => s.find(x => x.id === e.id) ? s.filter(x => x.id !== e.id) : [...s, e]);
    return html`<${Modal} open=${true} onClose=${onClose} title=${lang === 'ar' ? product.name_ar : product.name_en}
      footer=${html`<${Button} variant="ghost" onClick=${onClose}>${t('cancel')}<//><${Button} icon="Plus" onClick=${() => onAdd(size, sel, note)}>${t('add_to_cart')}<//>`}>
      <div className="grid" style=${{ gap: 16 }}>
        <img src=${product.image_url} alt="" style=${{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 14 }} />
        ${sizes.length ? html`<div><div className="label" style=${{ marginBottom: 8 }}>${t('size')}</div>
          <div className="row" style=${{ gap: 8 }}>${sizes.map(s => html`<button key=${s.id} onClick=${() => setSize(s)}
            className=${'cat-chip ' + (size?.id === s.id ? 'on' : '')}>${s.name} · ${money(s.price, lang)}</button>`)}</div></div>` : null}
        ${extras.length ? html`<div><div className="label" style=${{ marginBottom: 8 }}>${t('extras')}</div>
          <div className="row wrap" style=${{ gap: 8 }}>${extras.map(e => html`<button key=${e.id} onClick=${() => toggle(e)}
            className=${'cat-chip ' + (sel.find(x => x.id === e.id) ? 'on' : '')}>${lang === 'ar' ? e.name_ar : e.name_en} · ${money(e.price, lang)}</button>`)}</div></div>` : null}
        <${Field} label=${t('notes')}><${Input} value=${note} onInput=${e => setNote(e.target.value)} placeholder="—" /><//>
      </div>
    <//>`;
  }

  function CheckoutModal({ total, lang, t, busy, onClose, onPay, type, customer, setCustomer, phone, setPhone, address, setAddress, notes, setNotes }) {
    const [method, setMethod] = useState('cash');
    const [paid, setPaid] = useState(Math.ceil(total / 50) * 50);
    useEffect(() => { setPaid(method === 'cash' ? Math.ceil(total / 50) * 50 : +total.toFixed(2)); }, [method, total]);
    const change = Math.max(0, (Number(paid) || 0) - total);
    return html`<${Modal} open=${true} onClose=${onClose} title=${t('checkout')} size="lg"
      footer=${html`<${Button} variant="ghost" onClick=${onClose}>${t('cancel')}<//>
        <${Button} icon="Check" disabled=${busy} onClick=${() => onPay(method, Number(paid))}>${busy ? t('saving') : t('charge')} ${money(total, lang)}<//>`}>
      <div className="grid" style=${{ gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="grid" style=${{ gap: 12 }}>
          <div><div className="label" style=${{ marginBottom: 8 }}>${t('payment')}</div>
            <div className="row" style=${{ gap: 8 }}>${['cash', 'card', 'wallet'].map(m => html`<button key=${m} onClick=${() => setMethod(m)} className=${'cat-chip ' + (method === m ? 'on' : '')}>
              <${Icon} name=${m === 'cash' ? 'Banknote' : m === 'card' ? 'CreditCard' : 'Smartphone'} size=${14} /> ${t(m)}</button>`)}</div></div>
          <${Field} label=${t('paid')}><${Input} type="number" value=${paid} onInput=${e => setPaid(e.target.value)} /><//>
          <div className="card" style=${{ padding: 14, background: 'var(--cream-2)', border: 0 }}>
            <div className="between small"><span>${t('total')}</span><span className="num bold">${money(total, lang)}</span></div>
            <div className="between" style=${{ marginTop: 6 }}><span className="small">${t('change')}</span><span className="num bold" style=${{ fontSize: 19, color: 'var(--green)' }}>${money(change, lang)}</span></div>
          </div>
        </div>
        <div className="grid" style=${{ gap: 12 }}>
          ${type !== 'dine_in' ? html`<${Field} label=${t('customer')}><${Input} value=${customer} onInput=${e => setCustomer(e.target.value)} /><//>` : null}
          ${type !== 'dine_in' ? html`<${Field} label=${t('phone')}><${Input} value=${phone} onInput=${e => setPhone(e.target.value)} /><//>` : null}
          ${type === 'delivery' ? html`<${Field} label=${t('address')}><${Input} value=${address} onInput=${e => setAddress(e.target.value)} /><//>` : null}
          <${Field} label=${t('order_notes')}><${Textarea} value=${notes} onInput=${e => setNotes(e.target.value)} /><//>
        </div>
      </div>
    <//>`;
  }

  function ReceiptModal({ data, settings, onClose }) {
    const { t, lang } = useLang();
    return html`<${Modal} open=${true} onClose=${onClose} title=${t('receipt')}
      footer=${html`<${Button} variant="ghost" onClick=${onClose}>${t('close')}<//><${Button} icon="Printer" onClick=${() => window.print()}>${t('print')}<//>`}>
      <div className="receipt" id="receipt">
        <div className="r-title">${settings.cafe_name}</div>
        <div style=${{ textAlign: 'center', fontSize: 11 }}>${settings.address || ''}<br />${settings.phone || ''}</div>
        <hr />
        <div className="r-line"><span>${t('order_no')} #${data.order_number || data.id}</span><span>${fmtTime(data.created_at || new Date())}</span></div>
        <div className="r-line"><span>${t(data.type)}</span><span>${data.payment_method ? t(data.payment_method) : ''}</span></div>
        <hr />
        ${data.items.map((it, i) => html`<div key=${i} className="r-line"><span>${it.qty}× ${it.name}${it.size ? ' (' + it.size + ')' : ''}</span><span>${Number(it.line_total).toFixed(2)}</span></div>`)}
        <hr />
        <div className="r-line"><span>${t('subtotal')}</span><span>${Number(data.subtotal).toFixed(2)}</span></div>
        ${Number(data.discount_total) ? html`<div className="r-line"><span>${t('discount')}</span><span>-${Number(data.discount_total).toFixed(2)}</span></div>` : null}
        <div className="r-line"><span>${t('tax')} ${data.tax_rate}%</span><span>${Number(data.tax_total).toFixed(2)}</span></div>
        <div className="r-line" style=${{ fontWeight: 800, fontSize: 14 }}><span>${t('total')}</span><span>${Number(data.total).toFixed(2)}</span></div>
        <div className="r-line"><span>${t('paid')}</span><span>${Number(data.paid_amount || data.total).toFixed(2)}</span></div>
        <div className="r-line"><span>${t('change')}</span><span>${Number(data.change_amount || 0).toFixed(2)}</span></div>
        <hr />
        <div style=${{ textAlign: 'center', fontSize: 11 }}>${settings.receipt_footer || ''}</div>
      </div>
    <//>`;
  }

  /* ---- lightweight stubs replaced in later build steps ---- */
  function makeStub(titleKey, icon) {
    return function Stub() {
      const { t } = useLang();
      return html`<div className="page"><div className="card"><${EmptyState} icon=${icon} title=${t(titleKey)} sub=${t('loading')} /></div></div>`;
    };
  }

  window.Pages = window.Pages || {};
  window.Pages.POS = POS;
  window.Pages.Orders = makeStub('orders', 'ReceiptText');
  window.Pages.Tables = makeStub('tables', 'Armchair');
  window.Pages.Menu = makeStub('menu', 'CupSoda');
  window.Pages.Inventory = makeStub('inventory', 'Boxes');
  window.Pages.Staff = makeStub('staff', 'Users');
  window.Pages.Reports = makeStub('reports', 'ChartLine');
  window.Pages.Settings = makeStub('settings', 'Settings');
})();
/* admin pages loaded in later step */
/* CafeOS app shell + router */
(function () {
  const html = window.html;
  const { useState, useEffect, useMemo, useCallback, createContext } = React;
  const { Icon, Toasts, toast, Badge } = UI;
  const { money, cls, fmtNum } = APP;
  const useLang = APP.useLang;

  const AuthCtx = createContext(null);
  window.AuthCtx = AuthCtx;

  function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
      let alive = true;
      sb.auth.getSession().then(async ({ data }) => {
        if (!alive) return;
        setSession(data.session || null);
        if (data.session?.user) {
          try { setProfile(await db.profile(data.session.user.id)); } catch (e) { console.error(e); }
        }
        setLoading(false);
      });
      const { data: sub } = sb.auth.onAuthStateChange(async (_e, s) => {
        setSession(s || null);
        if (s?.user) { try { setProfile(await db.profile(s.user.id)); } catch (e) { console.error(e); } }
        else setProfile(null);
      });
      return () => { alive = false; sub.subscription.unsubscribe(); };
    }, []);
    const signIn = async (email, password) => sb.auth.signInWithPassword({ email, password });
    const signOut = async () => { await sb.auth.signOut(); setProfile(null); setSession(null); };
    const value = { session, profile, loading, signIn, signOut, can: (roles) => roles.includes(profile?.role) };
    return html`<${AuthCtx.Provider} value=${value}>${children}<//>`;
  }

  const NAV = [
    { group: 'nav_main', items: [{ id: 'dashboard', icon: 'LayoutDashboard', roles: ['admin', 'manager', 'cashier', 'barista'] }] },
    { group: 'nav_ops', items: [
      { id: 'pos', icon: 'ScanLine', roles: ['admin', 'manager', 'cashier'] },
      { id: 'orders', icon: 'ReceiptText', roles: ['admin', 'manager', 'cashier', 'barista'] },
      { id: 'tables', icon: 'Armchair', roles: ['admin', 'manager', 'cashier'] },
      { id: 'menu', icon: 'CupSoda', roles: ['admin', 'manager'] }
    ] },
    { group: 'nav_admin', items: [
      { id: 'inventory', icon: 'Boxes', roles: ['admin', 'manager'] },
      { id: 'staff', icon: 'Users', roles: ['admin', 'manager'] },
      { id: 'reports', icon: 'ChartLine', roles: ['admin', 'manager'] },
      { id: 'settings', icon: 'Settings', roles: ['admin', 'manager'] }
    ] }
  ];

  function useHashRoute() {
    const parse = () => {
      const raw = location.hash.replace(/^#\/?/, '') || 'dashboard';
      const [path, qs] = raw.split('?');
      const params = new URLSearchParams(qs || '');
      return { path: path || 'dashboard', params };
    };
    const [route, setRoute] = useState(parse);
    useEffect(() => {
      const h = () => setRoute(parse());
      window.addEventListener('hashchange', h);
      return () => window.removeEventListener('hashchange', h);
    }, []);
    return route;
  }

  function Sidebar({ open, onClose, active }) {
    const { t } = useLang();
    const { profile, signOut } = useAuthInternal();
    const role = profile?.role || 'cashier';
    return html`<aside className=${'sidebar ' + (open ? 'open' : '')}>
      <div className="brand">
        <div className="brand-mark"><${Icon} name="Coffee" size=${21} /></div>
        <div><div className="brand-name">CafeOS</div><div className="brand-sub">${t('app_tag')}</div></div>
      </div>
      <nav className="nav">
        ${NAV.map((g, gi) => {
          const items = g.items.filter(i => i.roles.includes(role));
          if (!items.length) return null;
          return html`<div key=${gi}>
            <div className="nav-group">${t(g.group)}</div>
            ${items.map(i => html`<a key=${i.id} href=${'#/' + i.id} className=${'nav-item ' + (active === i.id ? 'active' : '')} onClick=${onClose}>
              <${Icon} name=${i.icon} /><span>${t(i.id)}</span></a>`)}
          </div>`;
        })}
      </nav>
      <div className="sidebar-foot">
        <div className="sb-user">
          <div className="avatar">${(profile?.email || profile?.full_name || 'U').slice(0, 1).toUpperCase()}</div>
          <div style=${{ flex: 1, minWidth: 0 }}>
            <div className="sb-user-name">${profile?.full_name || '—'}</div>
            <div className="sb-user-role">${t(role)}</div>
          </div>
          <button className="icon-btn" style=${{ width: 32, height: 32, background: 'rgba(255,255,255,.06)', border: 0, color: '#C9B49C' }} onClick=${signOut} title=${t('logout')}>
            <${Icon} name="LogOut" size=${15} /></button>
        </div>
      </div>
    </aside>`;
  }

  function useAuthInternal() { return React.useContext(AuthCtx); }

  function Topbar({ title, sub, onMenu }) {
    const { t, lang, setLang } = useLang();
    const { profile } = useAuthInternal();
    const [theme, setTheme] = useState(localStorage.getItem('cafeos_theme') || 'light');
    useEffect(() => {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem('cafeos_theme', theme);
    }, [theme]);
    return html`<header className="topbar">
      <button className="icon-btn mobile-only" onClick=${onMenu}><${Icon} name="Menu" /></button>
      <div style=${{ minWidth: 0 }}>
        <div className="page-title">${title}</div>
        ${sub ? html`<div className="page-sub">${sub}</div>` : null}
      </div>
      <div className="topbar-spacer" />
      <div className="pill-toggle">
        <button className=${lang === 'ar' ? 'on' : ''} onClick=${() => setLang('ar')}>ع</button>
        <button className=${lang === 'en' ? 'on' : ''} onClick=${() => setLang('en')}>EN</button>
      </div>
      <button className="icon-btn" onClick=${() => setTheme(theme === 'light' ? 'dark' : 'light')} title=${t('theme')}>
        <${Icon} name=${theme === 'light' ? 'Moon' : 'Sun'} /></button>
      <a className="icon-btn" href="#/orders" title=${t('orders')}><${Icon} name="Bell" /></a>
      <div className="row" style=${{ gap: 8, paddingInlineStart: 6 }}>
        <div className="avatar" style=${{ width: 36, height: 36, background: 'linear-gradient(145deg,#C07A3A,#A8652B)', color: '#fff' }}>${(profile?.email || profile?.full_name || 'U').slice(0, 1).toUpperCase()}</div>
      </div>
    </header>`;
  }

  const PAGES = {
    dashboard: { title: 'dashboard', sub: 'dashboard_welcome', comp: () => window.Pages.Dashboard },
    pos: { title: 'pos', sub: 'pos_sub', comp: () => window.Pages.POS },
    orders: { title: 'orders', sub: 'orders_sub', comp: () => window.Pages.Orders },
    tables: { title: 'tables', sub: 'tables_sub', comp: () => window.Pages.Tables },
    menu: { title: 'menu', sub: 'menu_sub', comp: () => window.Pages.Menu },
    inventory: { title: 'inventory', sub: 'inventory_sub', comp: () => window.Pages.Inventory },
    staff: { title: 'staff', sub: 'staff_sub', comp: () => window.Pages.Staff },
    reports: { title: 'reports', sub: 'reports_sub', comp: () => window.Pages.Reports },
    settings: { title: 'settings', sub: 'settings_sub', comp: () => window.Pages.Settings }
  };
  const MANAGER_ONLY = ['menu', 'inventory', 'staff', 'reports', 'settings'];

  function Shell() {
    const { t } = useLang();
    const { profile } = useAuthInternal();
    const route = useHashRoute();
    const [open, setOpen] = useState(false);
    const page = PAGES[route.path] || PAGES.dashboard;
    const Comp = page.comp();
    const denied = MANAGER_ONLY.includes(route.path) && !['admin', 'manager'].includes(profile?.role);
    return html`<div className="shell">
      <${Sidebar} open=${open} onClose=${() => setOpen(false)} active=${route.path} />
      <div className="main">
        <${Topbar} title=${t(page.title)} sub=${t(page.sub)} onMenu=${() => setOpen(true)} />
        <main className="content">
          ${denied ? html`<div className="card"><${UI.EmptyState} icon="Lock" title=${t('manager_only')} sub=${t('manager_only_sub')} /></div>`
            : Comp ? html`<${Comp} params=${route.params} />` : html`<div className="card"><${UI.EmptyState} icon="Construction" title=${t('no_data')} /></div>`}
        </main>
      </div>
    </div>`;
  }

  function Root() {
    const { session, loading } = useAuthInternal();
    const { t } = useLang();
    if (loading) return html`<div style=${{ display: 'grid', placeItems: 'center', height: '100vh' }}>
      <div style=${{ textAlign: 'center' }}>
        <div className="brand-mark" style=${{ margin: '0 auto 14px', width: 46, height: 46 }}><${Icon} name="Coffee" size=${24} /></div>
        <div className="muted small">${t('loading')}</div>
      </div></div>`;
    return session ? html`<${Shell} />` : html`<${window.Pages.Login} />`;
  }

  function App() {
    return html`<${APP.LangProvider}><${AuthProvider}><${Root} /><${Toasts} /><//><//>`;
  }
  ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);
})();
