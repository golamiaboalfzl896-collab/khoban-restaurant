import { useState } from 'react';
import { ShoppingBag, Menu, X, Plus, Minus, MapPin, Phone, Star, ChevronLeft, Trash2 } from "lucide-react";
import './index.css';

const foods = [
  {id:1,name:'چلو کباب سلطانی',desc:'یک سیخ کوبیده و یک سیخ برگ ممتاز',price:480000,cat:'کباب ها',img:'photo-1544025162-d76694265947',tag:'محبوب ترین'},
  {id:2,name:'چلو جوجه زعفرانی',desc:'جوجه تازه با زعفران و کره محلی',price:320000,cat:'کباب ها',img:'photo-1532550907401-a500c9a57435',tag:'پرفروش'},
  {id:3,name:'چلو کباب کوبیده',desc:'دو سیخ کوبیده مخصوص با برنج ایرانی',price:350000,cat:'کباب ها',img:'photo-1544025162-d76694265947',tag:''},
  {id:4,name:'بختیاری مخصوص',desc:'ترکیب لذیذ گوشت و جوجه زعفرانی',price:430000,cat:'کباب ها',img:'photo-1558030006-450675393462',tag:'ویژه'},
  {id:5,name:'زرشک پلو با مرغ',desc:'مرغ مجلسی با زرشک و برنج ایرانی',price:290000,cat:'غذاهای ایرانی',img:'photo-1512058564366-18510be2db19',tag:''},
  {id:6,name:'باقالی پلو با گوشت',desc:'باقالی پلوی معطر با گوشت تازه',price:520000,cat:'غذاهای ایرانی',img:'photo-1515003197210-e0cd7184f8b5',tag:'پیشنهاد سرآشپز'},
  {id:7,name:'سالاد مخصوص',desc:'سبزیجات تازه با سس مخصوص',price:140000,cat:'پیش غذا',img:'photo-1512621776951-a57141f2eefd',tag:''},
  {id:8,name:'سیب زمینی ویژه',desc:'سیب زمینی ترد با ادویه مخصوص',price:110000,cat:'پیش غذا',img:'photo-1573080496219-bb080dd4f877',tag:''}
];

const money = n => n.toLocaleString('fa-IR') + ' تومان';
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`;

export default function App() {
  const [category,setCategory] = useState('همه');
  const [cart,setCart] = useState([]);
  const [open,setOpen] = useState(false);
  const [mobile,setMobile] = useState(false);
  const [toast,setToast] = useState('');
  const categories = ['همه','کباب ها','غذاهای ایرانی','پیش غذا'];
  const filtered = category === 'همه' ? foods : foods.filter(f=>f.cat===category);
  const count = cart.reduce((s,f)=>s+f.qty,0);
  const total = cart.reduce((s,f)=>s+f.price*f.qty,0);

  function add(food) {
    setCart(old=>old.some(x=>x.id===food.id)?old.map(x=>x.id===food.id?{...x,qty:x.qty+1}:x):[...old,{...food,qty:1}]);
    setToast(food.name+' به سبد خرید اضافه شد');
    setTimeout(()=>setToast(''),2200);
  }
  function change(id,amount) {
    setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+amount}:x).filter(x=>x.qty>0));
  }

  return <div className="site" dir="rtl">
    <div className="topline">✦ تجربه طعم واقعی و اصیل ایرانی در کبابخانه خوبان ✦</div>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark">خ</span><span><b>کبابخانه خوبان</b><small>طعم ماندگار، خاطره همیشگی</small></span></a>
      <nav className={mobile?'nav show':'nav'}>
        <a href="#home" onClick={()=>setMobile(false)}>صفحه اصلی</a>
        <a href="#menu" onClick={()=>setMobile(false)}>منوی غذا</a>
        <a href="#about" onClick={()=>setMobile(false)}>درباره ما</a>
        <a href="#contact" onClick={()=>setMobile(false)}>تماس با ما</a>
      </nav>
      <div className="header-actions">
        <button className="cart-btn" onClick={()=>setOpen(true)}><ShoppingBag size={19}/> سبد خرید <span>{count}</span></button>
        <button className="mobile-menu" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-shade"/>
        <div className="hero-content">
          <div className="eyebrow"><span/> طعم اصالت، هنر آشپزی <span/></div>
          <h1>یک طعم خاص،<br/><em>یک خاطره ماندگار</em></h1>
          <p>با بهترین مواد اولیه و هنر آشپزی ایرانی، لحظه‌هایی خوشمزه و فراموش‌نشدنی را تجربه کنید.</p>
          <div className="hero-buttons"><a className="gold-btn" href="#menu">مشاهده منوی غذا <ChevronLeft size={18}/></a><a className="outline-btn" href="#about">داستان خوبان</a></div>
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

      <section className="menu-section" id="menu">
        <div className="section-heading"><span>انتخابی از بهترین ها</span><h2>منوی <em>خوشمزه خوبان</em></h2><p>با عشق آماده می‌کنیم، با لذت نوش جان کنید.</p><i/></div>
        <div className="categories">{categories.map(c=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div>
        <div className="food-grid">{filtered.map(food=><article className="food-card" key={food.id}>
          <div className="food-image"><img src={photo(food.img)} alt={food.name}/>{food.tag&&<span className="food-tag">{food.tag}</span>}<button className="quick-add" onClick={()=>add(food)}><Plus size={19}/></button></div>
          <div className="food-info"><div className="food-title"><h3>{food.name}</h3><span>★★★★★</span></div><p>{food.desc}</p><div className="food-bottom"><b>{money(food.price)}</b><button onClick={()=>add(food)}>افزودن به سبد <Plus size={15}/></button></div></div>
        </article>)}</div>
      </section>

      <section className="special" id="about">
        <div className="special-image"><img src={photo('photo-1555939594-58d7cb561ad1')} alt="غذای مخصوص رستوران"/></div>
        <div className="special-content"><span className="eyebrow">پیشنهاد ویژه خوبان</span><h2>کیفیت را در هر<br/><em>لقمه احساس کنید</em></h2><p>در کبابخانه خوبان، هر غذا با دقت انتخاب مواد اولیه، هنر آشپزی و عشق به میزبانی آماده می‌شود تا تجربه‌ای متفاوت داشته باشید.</p><a className="gold-btn" href="#menu">دیدن غذاهای ما <ChevronLeft size={18}/></a></div>
      </section>

      <section className="contact" id="contact"><div><span>مشتاق دیدار شما هستیم</span><h2>خوبان، میزبان لحظه‌های خوش شما</h2><p>برای سفارش یا دریافت اطلاعات با ما در ارتباط باشید.</p></div><div className="contact-links"><a href="tel:"><Phone size={18}/> تماس با رستوران</a><a href="#"><MapPin size={18}/> مشاهده موقعیت رستوران</a></div></section>
    </main>

    <footer><div className="brand"><span className="brand-mark">خ</span><span><b>کبابخانه خوبان</b><small>طعم ماندگار، خاطره همیشگی</small></span></div><p>تمامی حقوق برای کبابخانه خوبان محفوظ است.</p><a href="#home">بازگشت به بالا ↑</a></footer>

    {toast&&<div className="toast">✓ {toast}</div>}
    {open&&<div className="modal-back" onClick={()=>setOpen(false)}><div className="cart-panel" onClick={e=>e.stopPropagation()}>
      <div className="cart-head"><h2>سبد خرید شما</h2><button onClick={()=>setOpen(false)}><X/></button></div>
      {cart.length===0?<div className="empty-cart"><ShoppingBag size={45}/><h3>سبد خرید شما خالی است</h3><p>از منوی خوبان غذای دلخواهتان را انتخاب کنید.</p><button className="gold-btn" onClick={()=>setOpen(false)}>مشاهده منو</button></div>:<>
        {cart.map(f=><div className="cart-item" key={f.id}><img src={photo(f.img)} alt=""/><div><b>{f.name}</b><small>{money(f.price)}</small><div className="quantity"><button onClick={()=>change(f.id,-1)}><Minus size={14}/></button>{f.qty}<button onClick={()=>change(f.id,1)}><Plus size={14}/></button></div></div><button className="remove" onClick={()=>change(f.id,-f.qty)}><Trash2 size={17}/></button></div>)}
        <div className="cart-total"><span>مبلغ کل</span><b>{money(total)}</b></div>
        <button className="checkout" onClick={()=>setToast('مرحله اتصال سفارش‌گیری را در ادامه راه‌اندازی می‌کنیم')}>ادامه و ثبت سفارش</button>
      </>}
    </div></div>}
  </div>;
}
