import { useEffect, useRef, useState } from 'react';
import {
  ShoppingBag, Menu, X, Plus, Minus, MapPin, Phone, Star,
  ChevronLeft, Trash2, Search, Settings, Home, Utensils,
  ClipboardList, UserRound, Pencil, ImagePlus, Save
} from 'lucide-react';
import './index.css';

const starterFoods = [
  {id:1,name:'چلو کباب سلطانی',desc:'یک سیخ کوبیده و یک سیخ برگ ممتاز',price:480000,cat:'کباب‌ها',img:'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85',tag:'محبوب‌ترین'},
  {id:2,name:'چلو جوجه زعفرانی',desc:'جوجه تازه با زعفران و کره محلی',price:320000,cat:'کباب‌ها',img:'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=85',tag:'پرفروش'},
  {id:3,name:'چلو کباب کوبیده',desc:'دو سیخ کوبیده مخصوص با برنج ایرانی',price:350000,cat:'کباب‌ها',img:'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85',tag:''},
  {id:4,name:'بختیاری مخصوص',desc:'ترکیب لذیذ گوشت و جوجه زعفرانی',price:430000,cat:'کباب‌ها',img:'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=85',tag:'ویژه'},
  {id:5,name:'زرشک پلو با مرغ',desc:'مرغ مجلسی با زرشک و برنج ایرانی',price:290000,cat:'غذاهای ایرانی',img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85',tag:''},
  {id:6,name:'باقالی پلو با گوشت',desc:'باقالی پلوی معطر با گوشت تازه',price:520000,cat:'غذاهای ایرانی',img:'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=700&q=85',tag:'پیشنهاد سرآشپز'},
  {id:7,name:'سالاد مخصوص',desc:'سبزیجات تازه با سس مخصوص',price:140000,cat:'پیش‌غذا',img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85',tag:''},
  {id:8,name:'سیب زمینی ویژه',desc:'سیب زمینی ترد با ادویه مخصوص',price:110000,cat:'پیش‌غذا',img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85',tag:''}
];

const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch { return fallback; }
};
const money = n => Number(n || 0).toLocaleString('fa-IR') + ' تومان';

export default function App() {
  const [foods,setFoods] = useState(() => readStore('khoban_foods', starterFoods));
  const [cart,setCart] = useState(() => readStore('khoban_cart', []));
  const [orders,setOrders] = useState(() => readStore('khoban_orders', []));
  const [category,setCategory] = useState('همه');
  const [search,setSearch] = useState('');
  const [page,setPage] = useState('home');
  const [cartOpen,setCartOpen] = useState(false);
  const [adminOpen,setAdminOpen] = useState(false);
  const [admin,setAdmin] = useState(false);
  const [password,setPassword] = useState('');
  const [toast,setToast] = useState('');
  const [mobile,setMobile] = useState(false);
  const [editing,setEditing] = useState(null);
  const [form,setForm] = useState({name:'',desc:'',price:'',cat:'کباب‌ها',tag:'',img:''});
  const fileRef = useRef(null);

  useEffect(() => localStorage.setItem('khoban_foods', JSON.stringify(foods)), [foods]);
  useEffect(() => localStorage.setItem('khoban_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('khoban_orders', JSON.stringify(orders)), [orders]);

  const categories = ['همه','کباب‌ها','غذاهای ایرانی','پیش‌غذا','نوشیدنی','دسر'];
  const filtered = foods.filter(f => (category === 'همه' || f.cat === category) && (f.name + ' ' + f.desc).includes(search.trim()));
  const count = cart.reduce((s,f)=>s+f.qty,0);
  const total = cart.reduce((s,f)=>s+f.price*f.qty,0);

  function notify(message) {
    setToast(message);
    setTimeout(()=>setToast(''),2500);
  }
  function add(food) {
    setCart(old=>old.some(x=>x.id===food.id)?old.map(x=>x.id===food.id?{...x,qty:x.qty+1}:x):[...old,{...food,qty:1}]);
    notify(food.name+' به سبد خرید اضافه شد');
  }
  function change(id,amount) {
    setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+amount}:x).filter(x=>x.qty>0));
  }
  function startNew() {
    setEditing(null);
    setForm({name:'',desc:'',price:'',cat:'کباب‌ها',tag:'',img:''});
    setAdminOpen(true);
  }
  function startEdit(food) {
    setEditing(food.id);
    setForm({name:food.name,desc:food.desc,price:String(food.price),cat:food.cat,tag:food.tag || '',img:food.img});
    setAdminOpen(true);
  }
  function saveFood(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.price || Number(form.price) <= 0) {
      notify('نام و قیمت معتبر غذا را وارد کن');
      return;
    }
    const item = {...form,id:editing || Date.now(),price:Number(form.price),img:form.img || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85'};
    setFoods(old=>editing?old.map(f=>f.id===editing?item:f):[item,...old]);
    setAdminOpen(false);
    notify(editing?'اطلاعات غذا ویرایش شد':'غذای جدید اضافه شد');
  }
  function pickImage(e) {
    const file=e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return notify('لطفاً یک عکس انتخاب کن');
    if (file.size > 2*1024*1024) return notify('حجم عکس باید کمتر از ۲ مگابایت باشد');
    const reader=new FileReader();
    reader.onload=()=>setForm(old=>({...old,img:reader.result}));
    reader.readAsDataURL(file);
  }
  function login(e) {
    e.preventDefault();
    if (false) {
      setAdmin(true);
      setPassword('');
      setPage('admin');
      setAdminOpen(false);
      notify('وارد پنل مدیریت شدی');
    } else notify('رمز ورود اشتباه است');
  }
  function checkout() {
    if (!cart.length) return;
    const order={id:Date.now(),date:new Date().toLocaleString('fa-IR'),items:cart,total,status:'ثبت‌شده'};
    setOrders(old=>[order,...old]);
    setCart([]);
    setCartOpen(false);
    setPage('orders');
    notify('سفارش در این دستگاه ثبت شد');
  }
  function go(target) {
    setPage(target);
    setMobile(false);
    setCartOpen(false);
    if (target==='cart') setCartOpen(true);
    if (target==='admin' && !admin) setAdminOpen(true);
    window.scrollTo({top:0,behavior:'smooth'});
  }

  return <div className="site" dir="rtl">
    <div className="topline">✦ تجربه طعم واقعی و اصیل ایرانی در کبابخانه خوبان ✦</div>
    <header className="header">
      <a className="brand" href="#home" onClick={()=>go('home')}><span className="brand-mark">خ</span><span><b>کبابخانه خوبان</b><small>طعم ماندگار، خاطره همیشگی</small></span></a>
      <nav className={mobile?'nav show':'nav'}>
        <a href="#home" onClick={()=>go('home')}>صفحه اصلی</a>
        <a href="#menu" onClick={()=>go('menu')}>منوی غذا</a>
        <a href="#about" onClick={()=>go('home')}>درباره ما</a>
        <a href="#contact" onClick={()=>go('home')}>تماس با ما</a>
      </nav>
      <div className="header-actions">
        <button className="cart-btn" onClick={()=>setCartOpen(true)}><ShoppingBag size={19}/> سبد خرید <span>{count}</span></button>
        <button className="mobile-menu" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button>
      </div>
    </header>

    {page==='home' || page==='menu' ? <main>
      {page==='home' && <>
        <section className="hero" id="home">
          <div className="hero-shade"/>
          <div className="hero-content">
            <div className="eyebrow"><span/> طعم اصالت، هنر آشپزی <span/></div>
            <h1>یک طعم خاص،<br/><em>یک خاطره ماندگار</em></h1>
            <p>با بهترین مواد اولیه و هنر آشپزی ایرانی، لحظه‌هایی خوشمزه و فراموش‌نشدنی را تجربه کنید.</p>
            <div className="hero-buttons"><button className="gold-btn" onClick={()=>go('menu')}>مشاهده منوی غذا <ChevronLeft size={18}/></button><a className="outline-btn" href="#about">داستان خوبان</a></div>
            <div className="hero-note"><Star size={16} fill="currentColor"/> کیفیت، تازگی و رضایت شما افتخار ماست</div>
          </div>
          <div className="hero-label">طعم اصیل ایرانی</div>
        </section>
        <section className="features">
          <div><span>✦</span><b>مواد اولیه تازه</b><small>انتخاب روزانه و باکیفیت</small></div>
          <div><span>♨</span><b>پخت تازه و روز</b><small>با عشق و مهارت سرآشپز</small></div>
          <div><span>❖</span><b>طعم اصیل ایرانی</b><small>کیفیتی که حس می‌کنید</small></div>
          <div><span>★</span><b>میزبانی گرم</b><small>برای لحظه‌های به‌یادماندنی</small></div>
        </section>
      </>}
      <section className="menu-section" id="menu">
        <div className="section-heading"><span>انتخابی از بهترین‌ها</span><h2>منوی <em>خوشمزه خوبان</em></h2><p>با عشق آماده می‌کنیم، با لذت نوش جان کنید.</p><i/></div>
        <div className="menu-tools">
          <div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="جست‌وجوی غذای دلخواه..."/></div>
          {admin && <button className="gold-btn" onClick={startNew}><Plus size={17}/> افزودن غذا</button>}
        </div>
        <div className="categories">{categories.map(c=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div>
        <div className="food-grid">{filtered.map(food=><article className="food-card" key={food.id}>
          <div className="food-image"><img src={food.img} alt={food.name}/>{food.tag&&<span className="food-tag">{food.tag}</span>}<button className="quick-add" onClick={()=>add(food)}><Plus size={19}/></button></div>
          <div className="food-info"><div className="food-title"><h3>{food.name}</h3><span>★★★★★</span></div><p>{food.desc}</p><div className="food-bottom"><b>{money(food.price)}</b><button onClick={()=>add(food)}>افزودن به سبد <Plus size={15}/></button></div>
          {admin&&<div className="admin-food-actions"><button onClick={()=>startEdit(food)}><Pencil size={14}/> ویرایش</button><button onClick={()=>{if(confirm('این غذا حذف شود؟'))setFoods(old=>old.filter(f=>f.id!==food.id))}}><Trash2 size={14}/> حذف</button></div>}</div>
        </article>)}</div>
        {!filtered.length&&<p className="empty-cart">غذایی با این مشخصات پیدا نشد.</p>}
      </section>
      {page==='home'&&<>
        <section className="special" id="about"><div className="special-image"><img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85" alt="غذای مخصوص رستوران"/></div><div className="special-content"><span className="eyebrow">پیشنهاد ویژه خوبان</span><h2>کیفیت را در هر<br/><em>لقمه احساس کنید</em></h2><p>در کبابخانه خوبان، هر غذا با دقت انتخاب مواد اولیه، هنر آشپزی و عشق به میزبانی آماده می‌شود.</p><button className="gold-btn" onClick={()=>go('menu')}>دیدن غذاهای ما <ChevronLeft size={18}/></button></div></section>
        <section className="contact" id="contact"><div><span>مشتاق دیدار شما هستیم</span><h2>خوبان، میزبان لحظه‌های خوش شما</h2><p>تهران، میدان انقلاب، خیابان کارگر شمالی، نرسیده به بلوار کشاورز، نبش کوچه احمدی</p></div><div className="contact-links"><a href="tel:"><Phone size={18}/> تماس با رستوران</a><a href="https://www.google.com/maps/search/?api=1&query=تهران+میدان+انقلاب+خیابان+کارگر+شمالی+کوچه+احمدی" target="_blank" rel="noreferrer"><MapPin size={18}/> مشاهده موقعیت رستوران</a></div></section>
      </>}
    </main> : page==='orders' ? <section className="menu-section page-panel"><div className="section-heading"><span>پیگیری خرید</span><h2>سفارش‌های <em>من</em></h2><p>سفارش‌های ثبت‌شده روی همین دستگاه</p></div>{orders.length===0?<p className="empty-cart">هنوز سفارشی ثبت نشده است.</p>:orders.map(o=><article className="order-card" key={o.id}><b>سفارش شماره {String(o.id).slice(-6)}</b><span>{o.date}</span>{o.items.map(i=><p key={i.id}>{i.name} × {i.qty}</p>)}<strong>{money(o.total)}</strong><small>وضعیت: {o.status}</small></article>)}</section> : page==='profile' ? <section className="menu-section page-panel"><div className="section-heading"><span>خوش آمدید</span><h2>حساب <em>کاربری</em></h2><p>برای مدیریت رستوران وارد پنل مدیریت شو.</p></div><button className="gold-btn" onClick={()=>setAdminOpen(true)}><Settings size={17}/> ورود مدیریت</button></section> : page==='admin' ? <section className="menu-section page-panel"><div className="section-heading"><span>مدیریت رستوران</span><h2>پنل <em>مدیریت خوبان</em></h2><p>تعداد غذاها: {foods.length} | سفارش‌های این دستگاه: {orders.length}</p></div><div className="admin-dashboard"><button className="gold-btn" onClick={startNew}><Plus/> افزودن غذای جدید</button><button className="outline-btn" onClick={()=>{setAdmin(false);setPage('home');notify('از پنل مدیریت خارج شدی')}}>خروج از مدیریت</button></div>{orders.map(o=><article className="order-card" key={o.id}><b>سفارش {String(o.id).slice(-6)}</b><p>{o.items.map(i=>i.name+' × '+i.qty).join('، ')}</p><strong>{money(o.total)}</strong></article>)}</section>:null}

    <footer><div className="brand"><span className="brand-mark">خ</span><span><b>کبابخانه خوبان</b><small>طعم ماندگار، خاطره همیشگی</small></span></div><p>تمامی حقوق برای کبابخانه خوبان محفوظ است.</p><a href="#home" onClick={()=>go('home')}>بازگشت به بالا ↑</a></footer>

    <nav className="bottom-nav">
      <button className={page==='home'?'selected':''} onClick={()=>go('home')}><Home/><small>خانه</small></button>
      <button className={page==='menu'?'selected':''} onClick={()=>go('menu')}><Utensils/><small>منو</small></button>
      <button onClick={()=>setCartOpen(true)} className="bottom-cart"><ShoppingBag/><small>سبد خرید</small>{count>0&&<i>{count}</i>}</button>
      <button className={page==='orders'?'selected':''} onClick={()=>go('orders')}><ClipboardList/><small>سفارش‌ها</small></button>
      <button className={page==='profile'?'selected':''} onClick={()=>go('profile')}><UserRound/><small>حساب من</small></button>
    </nav>

    {toast&&<div className="toast">{toast}</div>}

    {cartOpen&&<div className="modal-back" onClick={()=>setCartOpen(false)}><div className="cart-panel" onClick={e=>e.stopPropagation()}>
      <div className="cart-head"><h2>سبد خرید شما</h2><button onClick={()=>setCartOpen(false)}><X/></button></div>
      {cart.length===0?<div className="empty-cart"><ShoppingBag size={45}/><h3>سبد خرید شما خالی است</h3><p>از منوی خوبان غذای دلخواهتان را انتخاب کنید.</p><button className="gold-btn" onClick={()=>setCartOpen(false)}>مشاهده منو</button></div>:<>
        {cart.map(f=><div className="cart-item" key={f.id}><img src={f.img} alt=""/><div><b>{f.name}</b><small>{money(f.price)}</small><div className="quantity"><button onClick={()=>change(f.id,-1)}><Minus size={14}/></button>{f.qty}<button onClick={()=>change(f.id,1)}><Plus size={14}/></button></div></div><button className="remove" onClick={()=>change(f.id,-f.qty)}><Trash2 size={17}/></button></div>)}
        <div className="cart-total"><span>مبلغ کل</span><b>{money(total)}</b></div>
        <button className="checkout" onClick={checkout}>ثبت سفارش روی این دستگاه</button>
        <p className="note-small">این ثبت سفارش آزمایشی و محلی است و هنوز به رستوران ارسال نمی‌شود.</p>
      </>}
    </div></div>}

    {adminOpen&&<div className="modal-back" onClick={()=>setAdminOpen(false)}><div className="admin-modal" onClick={e=>e.stopPropagation()}>
      <div className="cart-head"><h2>{admin?'مدیریت غذا':'ورود به پنل مدیریت'}</h2><button onClick={()=>setAdminOpen(false)}><X/></button></div>
      {!admin?<form onSubmit={login} className="admin-form"><label>رمز مدیریت</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="رمز ورود را وارد کن" autoFocus/><button className="checkout">ورود به مدیریت</button></form>:<form onSubmit={saveFood} className="admin-form">
        <label>نام غذا</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="مثلاً چلو کباب"/>
        <label>توضیحات</label><textarea value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder="توضیح کوتاه غذا"/>
        <label>قیمت به تومان</label><input type="number" min="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="مثلاً ۳۵۰۰۰۰"/>
        <label>دسته‌بندی</label><select value={form.cat} onChange={e=>setForm({...form,cat:e.target.value})}>{categories.filter(c=>c!=='همه').map(c=><option key={c}>{c}</option>)}</select>
        <label>برچسب اختیاری</label><input value={form.tag} onChange={e=>setForm({...form,tag:e.target.value})} placeholder="مثلاً پرفروش"/>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickImage}/>
        <button type="button" className="image-picker" onClick={()=>fileRef.current?.click()}><ImagePlus/> انتخاب عکس از گالری</button>
        {form.img&&<img className="image-preview" src={form.img} alt="پیش‌نمایش عکس غذا"/>}
        <button className="checkout" type="submit"><Save size={17}/> ذخیره غذا</button>
      </form>}
    </div></div>}
  </div>;
}
