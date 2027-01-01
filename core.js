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
  open_time: ['وقت الفتح', 'Opens at'],
  close_time: ['وقت القفل', 'Closes at'],
  hours_hint: ['المواعيد دي هي اللي بتظهر للعميل وبتحدد امتى يقدر يطلب', 'These hours drive the customer page and when ordering is open'],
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
  clear_filters: ['مسح الفلاتر', 'Clear filters'],
  refresh: ['تحديث', 'Refresh'],
  in_stock: ['متوفر', 'In stock'],
  sold_out: ['خلصان', 'Sold out'],
  paused: ['موقوف', 'Paused'],
  visible_in_menu: ['ظاهر في المنيو', 'Shown on menu'],
  sort: ['الترتيب', 'Sort'],
  on_shift: ['على الوردية', 'On shift'],
  view: ['عرض', 'View']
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
const localISO = (d) => { const off = d.getTimezoneOffset(); return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10); };
const todayISO = () => localISO(new Date());
const daysAgoISO = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return localISO(d); };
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
