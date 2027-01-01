/* CafeOS pages: staff, reports, settings */
(function () {
  const html = window.html;
  const { useState, useEffect, useMemo } = React;
  const { Icon, Button, Field, Input, Textarea, Select, Badge, Modal, EmptyState, PageSkeleton, toast, StatCard, AreaChart, BarChart, DonutChart, Progress, Tabs, StatusBadge, DateField } = UI;
  const { money, fmtNum, fmtDate, fmtTime, fmtDateTime, pct, cls, todayISO, daysAgoISO, startOfDay, shortMoney } = APP;
  const useLang = APP.useLang;
  const useAuth = () => React.useContext(window.AuthCtx);

  /* ---------------- STAFF ---------------- */
  function Staff() {
    const { t, lang } = useLang();
    const { profile } = useAuth();
    const [tab, setTab] = useState('employees');
    const [staff, setStaff] = useState(null);
    const [att, setAtt] = useState([]);
    const [shifts, setShifts] = useState([]);
    const [logs, setLogs] = useState([]);
    const [add, setAdd] = useState(null);
    const [shiftModal, setShiftModal] = useState(null);

    const load = async () => {
      const [s, a, sh, l] = await Promise.all([db.staff(), db.attendance(), db.shifts(), db.logs(30)]);
      setStaff(s); setAtt(a); setShifts(sh); setLogs(l);
    };
    useEffect(() => { load().catch(e => { console.error(e); setStaff([]); }); }, []);
    if (!staff) return html`<div className="page"><${PageSkeleton} /></div>`;

    const isManager = ['admin', 'manager'].includes(profile?.role);
    const todayRec = (id) => att.find(a => a.profile_id === id && a.work_date === todayISO());

    async function setRole(p, role) {
      try { const { error } = await sb.from('profiles').update({ role }).eq('id', p.id); if (error) throw error; toast(t('saved')); load(); }
      catch (e) { toast(e.message, 'error'); }
    }
    async function clock(p, type) {
      try {
        const rec = todayRec(p.id);
        if (type === 'in') {
          if (rec) return toast(t('saved'));
          const { error } = await sb.from('attendance').insert({ profile_id: p.id, work_date: todayISO(), clock_in: new Date().toISOString() });
          if (error) throw error;
        } else {
          if (!rec) return toast(t('no_data'), 'error');
          const { error } = await sb.from('attendance').update({ clock_out: new Date().toISOString() }).eq('id', rec.id);
          if (error) throw error;
        }
        toast(t('saved')); load();
      } catch (e) { toast(e.message, 'error'); }
    }

    const TABS = [
      { id: 'employees', label: t('employees') },
      { id: 'attendance', label: t('attendance') },
      { id: 'shifts', label: t('shifts') },
      { id: 'activity', label: t('activity') }
    ];

    return html`<div className="page">
      <div className="row wrap" style=${{ gap: 10, marginBottom: 14 }}>
        <div style=${{ flex: 1 }} />
        ${isManager ? html`<${Button} icon="UserPlus" onClick=${() => setAdd({ full_name: '', role: 'cashier', phone: '', email: '' })}>${t('add_employee')}<//>` : null}
      </div>
      <${Tabs} tabs=${TABS} active=${tab} onChange=${setTab} />

      ${tab === 'employees' ? html`<div className="grid" style=${{ gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))' }}>
        ${staff.map(p => html`<div key=${p.id} className="card card-pad">
          <div className="row" style=${{ gap: 12 }}>
            <div className="avatar" style=${{ width: 44, height: 44, background: 'linear-gradient(145deg,#C07A3A,#A8652B)', color: '#fff', fontSize: 16 }}>${(p.email || p.full_name).slice(0, 1).toUpperCase()}</div>
            <div style=${{ flex: 1, minWidth: 0 }}>
              <div className="cell-main">${p.full_name}</div>
              <div className="cell-sub">${p.email || '—'}</div>
            </div>
            <${Badge} tone=${p.active ? 'green' : 'gray'} dot>${p.active ? t('active') : t('inactive')}<//>
          </div>
          <div className="row" style=${{ gap: 8, marginTop: 14 }}>
            <select className="select" style=${{ flex: 1, padding: '7px 10px' }} value=${p.role} onChange=${e => setRole(p, e.target.value)} disabled=${!isManager}>
              ${['admin', 'manager', 'cashier', 'barista'].map(r => html`<option key=${r} value=${r}>${t(r)}</option>`)}
            </select>
            <span className="tiny muted num">${p.phone || ''}</span>
          </div>
          <div className="row" style=${{ gap: 8, marginTop: 10 }}>
            ${todayRec(p.id) ? html`<${Badge} tone="green">${t('clock_in')} ${fmtTime(todayRec(p.id).clock_in)}<//>` : html`<${Badge} tone="gray">${t('no_data')}<//>`}
            <div style=${{ flex: 1 }} />
            <button className="btn btn-ghost btn-sm" onClick=${() => clock(p, 'in')}>${t('clock_in')}</button>
            <button className="btn btn-ghost btn-sm" onClick=${() => clock(p, 'out')}>${t('clock_out')}</button>
          </div>
        </div>`)}
      </div>` : null}

      ${tab === 'attendance' ? html`<div className="card">
        <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('attendance')}</div></div></div>
        <div className="table-wrap"><table className="tbl">
          <thead><tr><th>${t('employees')}</th><th>${t('role')}</th><th>${t('clock_in')}</th><th>${t('clock_out')}</th><th>${t('time')}</th></tr></thead>
          <tbody>${att.map(a => html`<tr key=${a.id}>
            <td className="cell-main">${a.profiles?.full_name || '—'}</td>
            <td className="small muted">${a.profiles ? t(a.profiles.role) : '—'}</td>
            <td className="num small">${a.clock_in ? fmtTime(a.clock_in) : '—'}</td>
            <td className="num small">${a.clock_out ? fmtTime(a.clock_out) : html`<span className="muted">—</span>`}</td>
            <td className="small muted num">${fmtDate(a.work_date + 'T12:00:00', lang)}</td></tr>`)}</tbody>
        </table></div>
      </div>` : null}

      ${tab === 'shifts' ? html`<div className="card">
        <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('shifts')}</div></div>
          ${isManager ? html`<${Button} icon="Plus" onClick=${() => setShiftModal({ profile_id: staff[0]?.id, day: todayISO(), start: '08:00', end: '16:00', role: 'shift' })}>${t('add')}<//>` : null}</div>
        <div className="table-wrap"><table className="tbl">
          <thead><tr><th>${t('employees')}</th><th>${t('from')}</th><th>${t('to')}</th><th>${t('role')}</th></tr></thead>
          <tbody>${shifts.map(s => html`<tr key=${s.id}>
            <td className="cell-main">${s.profiles?.full_name || '—'}</td>
            <td className="small num">${fmtDateTime(s.starts_at, lang)}</td>
            <td className="small num">${fmtDateTime(s.ends_at, lang)}</td>
            <td className="small muted">${s.role || '—'}</td></tr>`)}</tbody>
        </table></div>
      </div>` : null}

      ${tab === 'activity' ? html`<div className="card">
        <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('activity')}</div></div></div>
        <div className="table-wrap"><table className="tbl">
          <thead><tr><th>${t('employees')}</th><th>${t('type')}</th><th>${t('order_no')}</th><th>${t('time')}</th></tr></thead>
          <tbody>${logs.map(l => html`<tr key=${l.id}>
            <td className="cell-main">${l.profiles?.full_name || '—'}</td>
            <td><${Badge} tone="gray">${l.action}<//></td>
            <td className="num small">${l.entity_id || '—'}</td>
            <td className="small muted num">${fmtDateTime(l.created_at, lang)}</td></tr>`)}</tbody>
        </table></div>
      </div>` : null}

      ${add ? html`<${AddEmployee} data=${add} onClose=${() => setAdd(null)} onSaved=${async () => { setAdd(null); await load(); }} />` : null}
      ${shiftModal ? html`<${ShiftModal} data=${shiftModal} staff=${staff} onClose=${() => setShiftModal(null)} onSaved=${async () => { setShiftModal(null); await load(); }} />` : null}
    </div>`;
  }

  function AddEmployee({ data, onClose, onSaved }) {
    const { t } = useLang();
    const [f, setF] = useState(data);
    const [busy, setBusy] = useState(false);
    async function save() {
      if (!f.full_name) return toast(t('required'), 'error');
      setBusy(true);
      try {
        const { error } = await sb.from('profiles').insert({ full_name: f.full_name, role: f.role, phone: f.phone, email: f.email, active: true });
        if (error) throw error;
        toast(t('saved')); onSaved();
      } catch (e) { toast(e.message, 'error'); }
      setBusy(false);
    }
    return html`<${Modal} open=${true} onClose=${onClose} title=${t('add_employee')}
      footer=${html`<${Button} variant="ghost" onClick=${onClose}>${t('cancel')}<//><${Button} disabled=${busy} onClick=${save}>${t('save')}<//>`}>
      <div className="grid" style=${{ gap: 12 }}>
        <${Field} label=${t('employees')}><${Input} value=${f.full_name} onInput=${e => setF({ ...f, full_name: e.target.value })} /><//>
        <${Field} label=${t('role')}><${Select} value=${f.role} onChange=${e => setF({ ...f, role: e.target.value })}>
          ${['admin', 'manager', 'cashier', 'barista'].map(r => html`<option key=${r} value=${r}>${t(r)}</option>`)}<//></>
        <${Field} label=${t('phone')}><${Input} value=${f.phone} onInput=${e => setF({ ...f, phone: e.target.value })} /><//>
        <${Field} label=${t('email')} hint=${'login is created by the owner'}><${Input} value=${f.email} onInput=${e => setF({ ...f, email: e.target.value })} /><//>
      </div>
    <//>`;
  }

  function ShiftModal({ data, staff, onClose, onSaved }) {
    const { t } = useLang();
    const [f, setF] = useState(data);
    const [busy, setBusy] = useState(false);
    async function save() {
      setBusy(true);
      try {
        const starts = new Date(f.day + 'T' + f.start + ':00');
        const ends = new Date(f.day + 'T' + f.end + ':00');
        const { error } = await sb.from('shifts').insert({ profile_id: f.profile_id, starts_at: starts.toISOString(), ends_at: ends.toISOString(), role: f.role });
        if (error) throw error;
        toast(t('saved')); onSaved();
      } catch (e) { toast(e.message, 'error'); }
      setBusy(false);
    }
    return html`<${Modal} open=${true} onClose=${onClose} title=${t('shifts')}
      footer=${html`<${Button} variant="ghost" onClick=${onClose}>${t('cancel')}<//><${Button} disabled=${busy} onClick=${save}>${t('save')}<//>`}>
      <div className="grid" style=${{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style=${{ gridColumn: '1 / -1' }}><${Field} label=${t('employees')}><${Select} value=${f.profile_id} onChange=${e => setF({ ...f, profile_id: e.target.value })}>
          ${staff.map(p => html`<option key=${p.id} value=${p.id}>${p.full_name}</option>`)}<//></></div>
        <${Field} label=${t('from')}><${Input} type="date" value=${f.day} onInput=${e => setF({ ...f, day: e.target.value })} /><//>
        <${Field} label=${t('role')}><${Input} value=${f.role} onInput=${e => setF({ ...f, role: e.target.value })} /><//>
        <${Field} label=${t('clock_in')}><${Input} type="time" value=${f.start} onInput=${e => setF({ ...f, start: e.target.value })} /><//>
        <${Field} label=${t('clock_out')}><${Input} type="time" value=${f.end} onInput=${e => setF({ ...f, end: e.target.value })} /><//>
      </div>
    <//>`;
  }

  /* ---------------- REPORTS ---------------- */
  function Reports() {
    const { t, lang } = useLang();
    const [orders, setOrders] = useState(null);
    const [products, setProducts] = useState([]);
    const [cats, setCats] = useState([]);
    const [preset, setPreset] = useState('30');
    const [from, setFrom] = useState(daysAgoISO(29));
    const [to, setTo] = useState(todayISO());

    useEffect(() => {
      (async () => {
        const [p, c] = await Promise.all([db.products(), db.categories()]);
        setProducts(p); setCats(c);
      })().catch(console.error);
    }, []);
    useEffect(() => {
      const s = startOfDay(from); const e = startOfDay(to); e.setDate(e.getDate() + 1);
      db.orderRange(s.toISOString(), e.toISOString()).then(setOrders).catch(e => { console.error(e); setOrders([]); });
    }, [from, to]);

    function applyPreset(p) {
      setPreset(p);
      if (p === 'today') { setFrom(todayISO()); setTo(todayISO()); }
      else if (p === '7') { setFrom(daysAgoISO(6)); setTo(todayISO()); }
      else if (p === '30') { setFrom(daysAgoISO(29)); setTo(todayISO()); }
      else if (p === '90') { setFrom(daysAgoISO(89)); setTo(todayISO()); }
    }

    const valid = (orders || []).filter(o => o.status !== 'cancelled');
    const revenue = valid.reduce((s, o) => s + Number(o.total || 0), 0);
    const net = valid.reduce((s, o) => s + Number(o.subtotal || 0) - Number(o.discount_total || 0), 0);
    const costOf = (o) => (o.order_items || []).reduce((s, it) => {
      const p = products.find(x => x.id === it.product_id);
      return s + (p ? Number(p.cost || 0) * Number(it.qty || 0) : 0);
    }, 0);
    const cost = valid.reduce((s, o) => s + costOf(o), 0);
    const profit = net - cost;
    const aov = valid.length ? revenue / valid.length : 0;

    const byDay = useMemo(() => {
      if (!orders) return [];
      const map = new Map();
      valid.forEach(o => { const k = new Date(o.created_at).toISOString().slice(0, 10); map.set(k, (map.get(k) || 0) + Number(o.total || 0)); });
      const out = [];
      const d = startOfDay(from); const end = startOfDay(to);
      while (d <= end) { const k = d.toISOString().slice(0, 10); out.push({ label: fmtDate(k + 'T12:00:00', lang), value: Math.round(map.get(k) || 0) }); d.setDate(d.getDate() + 1); }
      return out;
    }, [orders, from, to, lang]);

    const topProducts = useMemo(() => {
      if (!orders) return [];
      const m = new Map();
      valid.forEach(o => (o.order_items || []).forEach(it => {
        const cur = m.get(it.name) || { qty: 0, revenue: 0 };
        m.set(it.name, { qty: cur.qty + Number(it.qty || 0), revenue: cur.revenue + Number(it.line_total || 0) });
      }));
      return [...m.entries()].map(([name, v]) => ({ name, ...v })).sort((a, b) => b.revenue - a.revenue).slice(0, 8);
    }, [orders]);

    const paySplit = useMemo(() => {
      if (!orders) return [];
      const m = { cash: 0, card: 0, wallet: 0 };
      valid.forEach(o => { if (o.payment_method) m[o.payment_method] += Number(o.total || 0); });
      const colors = { cash: '#2F7D5D', card: '#C07A3A', wallet: '#3B5C8A' };
      return Object.entries(m).map(([k, v]) => ({ label: t(k), value: v, color: colors[k] }));
    }, [orders, lang]);

    if (!orders) return html`<div className="page"><${PageSkeleton} /></div>`;

    function exportCSV() {
      const rows = [['Order', 'Date', 'Type', 'Status', 'Payment', 'Subtotal', 'Discount', 'Tax', 'Total']];
      valid.forEach(o => rows.push([o.order_number || o.id, o.created_at, o.type, o.status, o.payment_method || '', o.subtotal, o.discount_total, o.tax_total, o.total]));
      const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `cafeos-report-${from}-to-${to}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast(t('done'));
    }

    return html`<div className="page">
      <div className="row wrap" style=${{ gap: 10, marginBottom: 16 }}>
        <div className="pill-toggle">
          ${[['today', t('today')], ['7', t('last_7')], ['30', t('last_30')], ['90', t('monthly')]].map(([k, l]) => html`<button key=${k} className=${preset === k ? 'on' : ''} onClick=${() => applyPreset(k)}>${l}</button>`)}
        </div>
        <${DateField} value=${from} onChange=${v => { setFrom(v); setPreset('custom'); }} lang=${lang} />
        <${DateField} value=${to} onChange=${v => { setTo(v); setPreset('custom'); }} lang=${lang} />
        <div style=${{ flex: 1 }} />
        <${Button} variant="ghost" icon="FileSpreadsheet" onClick=${exportCSV}>${t('export_csv')}<//>
        <${Button} variant="dark" icon="Printer" onClick=${() => window.print()}>${t('export_pdf')}<//>
      </div>

      <div className="grid" style=${{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: 16 }}>
        <${StatCard} label=${t('revenue')} value=${money(revenue, lang)} icon="Wallet" foot=${`${valid.length} ${t('orders_count')}`} />
        <${StatCard} label=${t('net')} value=${money(net, lang)} icon="Receipt" foot=${t('per_period')} />
        <${StatCard} label=${t('profit')} value=${money(profit, lang)} icon="TrendingUp" foot=${`${revenue ? ((profit / revenue) * 100).toFixed(0) : 0}%`} accent="#2F7D5D" />
        <${StatCard} label=${t('avg_order')} value=${money(aov, lang)} icon="ChartPie" foot=${t('per_period')} />
      </div>

      <div className="grid" style=${{ gridTemplateColumns: '1.6fr 1fr', marginBottom: 16 }}>
        <div className="card"><div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('revenue')}</div>
          <div className="card-sub">${fmtDate(from + 'T12:00:00', lang)} — ${fmtDate(to + 'T12:00:00', lang)}</div></div></div>
          <div className="card-pad"><${AreaChart} data=${byDay} height=${230} valueFmt=${(v) => money(v, lang)} /></div></div>
        <div className="card"><div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('payment_split')}</div></div></div>
          <div className="card-pad" style=${{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <${DonutChart} data=${paySplit} centerLabel=${t('total')} centerValue=${shortMoney(revenue)} />
            ${paySplit.map(p => html`<div key=${p.label} className="between small" style=${{ width: '100%' }}>
              <span className="row" style=${{ gap: 7 }}><span className="legend-dot" style=${{ background: p.color }} />${p.label}</span>
              <span className="num bold">${money(p.value, lang)}</span></div>`)}
          </div></div>
      </div>

      <div className="card">
        <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('top_products')}</div></div></div>
        <div className="table-wrap"><table className="tbl">
          <thead><tr><th>${t('products')}</th><th>${t('qty')}</th><th>${t('revenue')}</th><th></th></tr></thead>
          <tbody>${topProducts.map((p, i) => html`<tr key=${p.name}>
            <td className="cell-main">${p.name}</td><td className="num">${p.qty}</td><td className="num bold">${money(p.revenue, lang)}</td>
            <td style=${{ width: 160 }}><${Progress} value=${p.revenue} max=${topProducts[0].revenue} color=${i === 0 ? 'var(--caramel)' : 'color-mix(in srgb, var(--caramel) 50%, var(--cream-2))'} /></td></tr>`)}</tbody>
        </table></div>
      </div>
    </div>`;
  }

  /* ---------------- SETTINGS ---------------- */
  function Settings() {
    const { t, lang, setLang } = useLang();
    const { profile } = useAuth();
    const [s, setS] = useState(null);
    const [busy, setBusy] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('cafeos_theme') || 'light');

    useEffect(() => { db.settings().then(setS).catch(console.error); }, []);
    if (!s) return html`<div className="page"><${PageSkeleton} /></div>`;

    async function save() {
      setBusy(true);
      try {
        await db.saveSettings({
          cafe_name: s.cafe_name, currency: s.currency, tax_rate: Number(s.tax_rate || 0),
          address: s.address, phone: s.phone, receipt_footer: s.receipt_footer, theme, language: lang,
          open_time: s.open_time || null, close_time: s.close_time || null
        });
        toast(t('saved'));
      } catch (e) { toast(e.message, 'error'); }
      setBusy(false);
    }
    function applyTheme(v) { setTheme(v); document.documentElement.dataset.theme = v; localStorage.setItem('cafeos_theme', v); }

    return html`<div className="page">
      <div className="grid" style=${{ gridTemplateColumns: '1.3fr 1fr', alignItems: 'start' }}>
        <div className="card">
          <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('general')}</div><div className="card-sub">${t('settings_sub')}</div></div></div>
          <div className="card-pad grid" style=${{ gap: 14 }}>
            <${Field} label=${t('cafe_name')}><${Input} value=${s.cafe_name || ''} onInput=${e => setS({ ...s, cafe_name: e.target.value })} /><//>
            <div className="grid" style=${{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <${Field} label=${t('currency')}><${Input} value=${s.currency || ''} onInput=${e => setS({ ...s, currency: e.target.value })} /><//>
              <${Field} label=${t('tax_rate')}><${Input} type="number" value=${s.tax_rate} onInput=${e => setS({ ...s, tax_rate: e.target.value })} /><//>
            </div>
            <${Field} label=${t('address')}><${Input} value=${s.address || ''} onInput=${e => setS({ ...s, address: e.target.value })} /><//>
            <${Field} label=${t('phone')}><${Input} value=${s.phone || ''} onInput=${e => setS({ ...s, phone: e.target.value })} /><//>
            <div className="grid" style=${{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <${Field} label=${t('open_time')} hint=${t('hours_hint')}><${Input} type="time" value=${s.open_time ? String(s.open_time).slice(0, 5) : ''} onInput=${e => setS({ ...s, open_time: e.target.value || null })} /><//>
              <${Field} label=${t('close_time')}><${Input} type="time" value=${s.close_time ? String(s.close_time).slice(0, 5) : ''} onInput=${e => setS({ ...s, close_time: e.target.value || null })} /><//>
            </div>
            <${Field} label=${t('receipt_footer')}><${Textarea} value=${s.receipt_footer || ''} onInput=${e => setS({ ...s, receipt_footer: e.target.value })} /><//>
            <div className="grid" style=${{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <${Field} label=${t('theme')}><div className="pill-toggle">
                <button className=${theme === 'light' ? 'on' : ''} onClick=${() => applyTheme('light')}>${t('light')}</button>
                <button className=${theme === 'dark' ? 'on' : ''} onClick=${() => applyTheme('dark')}>${t('dark')}</button></div><//>
              <${Field} label=${t('language')}><div className="pill-toggle">
                <button className=${lang === 'ar' ? 'on' : ''} onClick=${() => setLang('ar')}>عربي</button>
                <button className=${lang === 'en' ? 'on' : ''} onClick=${() => setLang('en')}>English</button></div><//>
            </div>
            <${Button} icon="Check" disabled=${busy} onClick=${save}>${busy ? t('saving') : t('save')}<//>
          </div>
        </div>

        <div className="grid" style=${{ gap: 16 }}>
          <div className="card">
            <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('account')}</div></div></div>
            <div className="card-pad">
              <div className="row" style=${{ gap: 12 }}>
                <div className="avatar" style=${{ width: 44, height: 44, background: 'linear-gradient(145deg,#C07A3A,#A8652B)', color: '#fff' }}>${(profile?.email || profile?.full_name || 'U').slice(0, 1).toUpperCase()}</div>
                <div><div className="cell-main">${profile?.full_name}</div><div className="cell-sub">${profile?.email}</div></div>
              </div>
              <div className="row" style=${{ gap: 8, marginTop: 14 }}><${Badge} tone="caramel">${t(profile?.role || 'cashier')}<//>
                <span className="tiny muted">${profile?.phone || ''}</span></div>
            </div>
          </div>
          <div className="card">
            <div className="card-head"><div style=${{ flex: 1 }}><div className="card-title">${t('receipt')}</div></div></div>
            <div className="card-pad">
              <div className="receipt">
                <div className="r-title">${s.cafe_name}</div>
                <div style=${{ textAlign: 'center', fontSize: 11 }}>${s.address || ''}<br />${s.phone || ''}</div>
                <hr /><div className="r-line"><span>${t('order_no')} #1024</span><span>12:30</span></div><hr />
                <div className="r-line"><span>2× ${lang === 'ar' ? 'كابتشينو' : 'Cappuccino'}</span><span>130.00</span></div>
                <div className="r-line"><span>1× ${lang === 'ar' ? 'كرواسون' : 'Croissant'}</span><span>45.00</span></div><hr />
                <div className="r-line"><span>${t('tax')} ${s.tax_rate}%</span><span>24.50</span></div>
                <div className="r-line" style=${{ fontWeight: 800 }}><span>${t('total')}</span><span>199.50</span></div><hr />
                <div style=${{ textAlign: 'center', fontSize: 11 }}>${s.receipt_footer || ''}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  window.Pages = window.Pages || {};
  window.Pages.Staff = Staff;
  window.Pages.Reports = Reports;
  window.Pages.Settings = Settings;
})();
