import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Leaf, Search, ShoppingBag, Utensils, RefreshCw, BriefcaseBusiness,
  UserRound, Menu, X, Heart, Star, MapPin, ArrowRight, Plus,
  LayoutDashboard, ShieldCheck, Store, Package, LogOut, Sprout,
  ChevronRight, CheckCircle2, Clock3, Phone, Mail, Filter, Trash2
} from 'lucide-react'
import './style.css'

const seedItems = [
  { id: 1, name: 'Vở Campus 200 trang', category: 'shop', price: 18000, shop: 'Nhà sách Minh Anh', area: 'Gần cổng trường', rating: 4.8, description: 'Vở học sinh giấy đẹp, phù hợp ghi chép hằng ngày.', approved: true, tag: 'Đồ dùng học tập', emoji: '📓' },
  { id: 2, name: 'Bút bi Thiên Long', category: 'shop', price: 5000, shop: 'Nhà sách Minh Anh', area: 'Gần cổng trường', rating: 4.7, description: 'Bút viết êm, nhiều màu mực.', approved: true, tag: 'Văn phòng phẩm', emoji: '🖊️' },
  { id: 3, name: 'Trà đào', category: 'food', price: 15000, shop: 'Tiệm nước Góc Nhỏ', area: 'Cách trường khoảng 300 m', rating: 4.9, description: 'Trà đào mát, có thể hỏi cửa hàng về giờ phục vụ.', approved: true, tag: 'Đồ uống', emoji: '🧋' },
  { id: 4, name: 'Bánh tráng trộn', category: 'food', price: 20000, shop: 'Ăn vặt Nhà Gạo', area: 'Khu dân cư gần trường', rating: 4.6, description: 'Món ăn vặt được nhiều học sinh yêu thích.', approved: true, tag: 'Ăn vặt', emoji: '🥗' },
  { id: 5, name: 'Máy tính cầm tay cũ', category: 'exchange', price: 120000, shop: 'Góc trao đổi học sinh', area: 'Liên hệ người đăng', rating: 4.5, description: 'Máy đã qua sử dụng, người mua nên kiểm tra trực tiếp.', approved: true, tag: 'Đồ dùng học tập', emoji: '🧮' },
  { id: 6, name: 'Thiết kế slide thuyết trình', category: 'service', price: 30000, shop: 'Nhóm sáng tạo học sinh', area: 'Hỗ trợ trực tuyến', rating: 5.0, description: 'Hỗ trợ bố cục và thiết kế slide; không làm thay bài kiểm tra.', approved: true, tag: 'Thiết kế', emoji: '🎨' },
]

const categories = [
  { id: 'shop', title: 'Tree Shop', subtitle: 'Đồ dùng thiết yếu', icon: ShoppingBag, color: 'mint', count: 'Mua sắm' },
  { id: 'food', title: 'Tree Food', subtitle: 'Quán ăn & đồ uống', icon: Utensils, color: 'peach', count: 'Ẩm thực' },
  { id: 'exchange', title: 'Tree Exchange', subtitle: 'Trao đổi đồ dùng', icon: RefreshCw, color: 'blue', count: 'Trao đổi' },
  { id: 'service', title: 'Tree Service', subtitle: 'Dịch vụ tiện ích', icon: BriefcaseBusiness, color: 'lilac', count: 'Dịch vụ' },
]

const money = n => new Intl.NumberFormat('vi-VN').format(n) + 'đ'
const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

function App() {
  const [page, setPage] = useState('home')
  const [items, setItems] = useState(() => readStore('tg_items', seedItems))
  const [user, setUser] = useState(() => readStore('tg_user', null))
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [showLogin, setShowLogin] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [toast, setToast] = useState('')
  const [favorites, setFavorites] = useState(() => readStore('tg_favorites', []))
  const [reviews, setReviews] = useState(() => readStore('tg_reviews', []))

  useEffect(() => localStorage.setItem('tg_items', JSON.stringify(items)), [items])
  useEffect(() => localStorage.setItem('tg_user', JSON.stringify(user)), [user])
  useEffect(() => localStorage.setItem('tg_favorites', JSON.stringify(favorites)), [favorites])
  useEffect(() => localStorage.setItem('tg_reviews', JSON.stringify(reviews)), [reviews])

  const notify = (message) => {
    setToast(message)
    window.clearTimeout(window.__tgToast)
    window.__tgToast = window.setTimeout(() => setToast(''), 2600)
  }

  const go = (target) => {
    setPage(target)
    setMobileNav(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const visibleItems = useMemo(() => items.filter(item => {
    const matchCategory = category === 'all' || item.category === category
    const matchPage = ['shop','food','exchange','service'].includes(page) ? item.category === page : true
    const matchQuery = `${item.name} ${item.shop} ${item.tag} ${item.description}`.toLowerCase().includes(query.toLowerCase())
    return item.approved && matchCategory && matchPage && matchQuery
  }), [items, category, page, query])

  const toggleFavorite = (id) => {
    if (!user) { setShowLogin(true); return }
    setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id])
    notify(favorites.includes(id) ? 'Đã bỏ khỏi mục yêu thích.' : 'Đã lưu vào mục yêu thích.')
  }

  const addItem = (data) => {
    setItems(old => [{ ...data, id: Date.now(), shop: user?.storeName || user?.name || 'Gian hàng mới', rating: 0, approved: user?.role === 'admin', area: data.area || 'Chưa cập nhật', emoji: data.emoji || '🌱' }, ...old])
    setShowAdd(false)
    notify(user?.role === 'admin' ? 'Đã thêm nội dung.' : 'Đã gửi nội dung. Quản trị viên cần duyệt trước khi hiển thị.')
  }

  const login = (name, role, storeName) => {
    setUser({ name, role, storeName: storeName || '' })
    setShowLogin(false)
    go(role === 'admin' ? 'admin' : role === 'vendor' ? 'vendor' : 'home')
    notify(`Xin chào ${name}!`)
  }

  const logout = () => {
    setUser(null)
    go('home')
    notify('Bạn đã đăng xuất.')
  }

  const approveItem = (id, approved) => {
    setItems(old => old.map(item => item.id === id ? { ...item, approved } : item))
    notify(approved ? 'Đã duyệt nội dung.' : 'Đã ẩn nội dung.')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="nav-wrap">
          <button className="brand" onClick={() => go('home')} aria-label="TREE GREEN trang chủ">
            <span className="brand-mark"><Sprout size={25} strokeWidth={2.5}/></span>
            <span className="brand-text">TREE <b>GREEN</b><small>KẾT NỐI XANH</small></span>
          </button>
          <nav className={mobileNav ? 'nav-links open' : 'nav-links'}>
            <button className={page === 'home' ? 'nav-active' : ''} onClick={() => go('home')}>Trang chủ</button>
            {categories.map(c => <button key={c.id} className={page === c.id ? 'nav-active' : ''} onClick={() => { setCategory('all'); go(c.id) }}>{c.title}</button>)}
          </nav>
          <div className="nav-actions">
            {user ? (
              <div className="user-menu">
                <button className="user-chip" onClick={() => go(user.role === 'admin' ? 'admin' : user.role === 'vendor' ? 'vendor' : 'account')}>
                  <span className="avatar">{user.name?.[0]?.toUpperCase() || 'T'}</span><span>{user.name}</span>
                </button>
                <button className="icon-btn" title="Đăng xuất" onClick={logout}><LogOut size={18}/></button>
              </div>
            ) : <button className="login-btn" onClick={() => setShowLogin(true)}><UserRound size={17}/> Đăng nhập</button>}
            <button className="mobile-toggle" onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>

      <main>
        {page === 'home' && <Home go={go} items={items} query={query} setQuery={setQuery} visibleItems={visibleItems} toggleFavorite={toggleFavorite} favorites={favorites} user={user} setShowAdd={setShowAdd} setShowLogin={setShowLogin}/>}
        {['shop','food','exchange','service'].includes(page) && <Catalog page={page} items={visibleItems} query={query} setQuery={setQuery} favorites={favorites} toggleFavorite={toggleFavorite} user={user} setShowAdd={setShowAdd}/>}
        {page === 'vendor' && <VendorDashboard items={items} user={user} setShowAdd={setShowAdd} go={go}/>}
        {page === 'admin' && <AdminDashboard items={items} approveItem={approveItem} go={go}/>}
        {page === 'account' && <Account user={user} favorites={items.filter(i => favorites.includes(i.id))} go={go} logout={logout}/>}
      </main>

      <Footer go={go}/>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={login}/>}
      {showAdd && <AddModal onClose={() => setShowAdd(false)} onAdd={addItem}/>}
      {toast && <div className="toast"><CheckCircle2 size={18}/>{toast}</div>}
    </div>
  )
}

function Home({ go, items, query, setQuery, visibleItems, toggleFavorite, favorites, user, setShowAdd, setShowLogin }) {
  const featured = items.filter(i => i.approved).slice(0, 3)
  return <>
    <section className="hero">
      <div className="hero-bg-leaf leaf-one"></div><div className="hero-bg-leaf leaf-two"></div>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot"></span> NỀN TẢNG TIỆN ÍCH HỌC ĐƯỜNG</div>
          <h1>Kết nối xanh.<br/><span>Phát triển cùng nhau.</span></h1>
          <p>Một điểm đến để học sinh tìm kiếm đồ dùng, món ăn, trao đổi vật dụng và khám phá những dịch vụ hữu ích quanh trường.</p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => go('shop')}>Khám phá ngay <ArrowRight size={18}/></button>
            <button className="outline-btn" onClick={() => user ? setShowAdd(true) : setShowLogin(true)}>Đăng nội dung <Plus size={18}/></button>
          </div>
          <div className="hero-proof"><span><CheckCircle2 size={16}/> Tiện ích trong một nơi</span><span><CheckCircle2 size={16}/> Kết nối cộng đồng</span></div>
        </div>
        <div className="hero-art">
          <div className="art-circle circle-back"></div>
          <div className="art-circle circle-front"></div>
          <div className="tree-illustration"><div className="tree-crown crown-a"></div><div className="tree-crown crown-b"></div><div className="tree-crown crown-c"></div><div className="tree-trunk"></div><div className="tree-roots"></div></div>
          <div className="floating-card card-top"><span className="float-icon">🌿</span><div><b>Cùng nhau kết nối</b><small>Cộng đồng học đường</small></div></div>
          <div className="floating-card card-bottom"><span className="float-icon">🛍️</span><div><b>Tiện ích mỗi ngày</b><small>Mua sắm · Ẩm thực · Dịch vụ</small></div></div>
          <div className="art-spark spark-one">✦</div><div className="art-spark spark-two">✧</div>
        </div>
      </div>
      <div className="hero-wave"></div>
    </section>

    <section className="quick-stats section-wrap">
      <div><strong>{items.filter(i => i.approved).length.toString().padStart(2,'0')}+</strong><span>Nội dung tiện ích</span></div>
      <div><strong>04</strong><span>Danh mục dịch vụ</span></div>
      <div><strong>01</strong><span>Cộng đồng kết nối</span></div>
      <div className="stats-note"><Leaf size={20}/> Mỗi kết nối tạo nên giá trị xanh.</div>
    </section>

    <section className="section-wrap category-section">
      <div className="section-heading"><div><span className="section-kicker">KHÁM PHÁ TREE GREEN</span><h2>Mọi tiện ích, <em>ngay trong tầm tay</em></h2></div><button className="text-link" onClick={() => go('shop')}>Xem tất cả <ArrowRight size={17}/></button></div>
      <div className="category-grid">
        {categories.map(c => <button className="category-card" key={c.id} onClick={() => go(c.id)}><span className={`category-icon ${c.color}`}><c.icon size={25}/></span><span className="category-title">{c.title}</span><span className="category-sub">{c.subtitle}</span><span className="category-arrow"><ArrowRight size={17}/></span></button>)}
      </div>
    </section>

    <section className="section-wrap discover-section">
      <div className="section-heading"><div><span className="section-kicker">GỢI Ý DÀNH CHO BẠN</span><h2>Khám phá nổi bật</h2></div><button className="text-link" onClick={() => go('shop')}>Khám phá thêm <ArrowRight size={17}/></button></div>
      <div className="search-bar"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm món ăn, đồ dùng hoặc dịch vụ..."/><button onClick={() => go('shop')}>Tìm kiếm</button></div>
      <div className="product-grid">
        {(query ? visibleItems : featured).slice(0,3).map(item => <ProductCard key={item.id} item={item} favorite={favorites.includes(item.id)} onFavorite={toggleFavorite}/>)}
        {query && visibleItems.length === 0 && <div className="empty-state">Chưa tìm thấy nội dung phù hợp. Thử từ khóa khác nhé.</div>}
      </div>
    </section>

    <section className="section-wrap join-banner">
      <div className="join-icon"><Sprout size={35}/></div><div><span className="section-kicker">CÙNG GÓP SỨC PHÁT TRIỂN</span><h2>Hãy trở thành một phần của TREE GREEN</h2><p>Kết nối cửa hàng, chia sẻ tiện ích và lan tỏa những giá trị tích cực.</p></div><button className="primary-btn" onClick={() => user ? go('vendor') : setShowLogin(true)}>Tham gia ngay <ArrowRight size={18}/></button>
    </section>
  </>
}

function Catalog({ page, items, query, setQuery, favorites, toggleFavorite, user, setShowAdd }) {
  const meta = categories.find(c => c.id === page)
  const descriptions = {
    shop: 'Tìm đồ dùng học tập và những vật dụng cần thiết cho cuộc sống nội trú.',
    food: 'Khám phá quán ăn, đồ uống quanh trường và chủ động liên hệ cửa hàng để hỏi thông tin.',
    exchange: 'Trao đổi, tìm chủ mới cho những món đồ còn sử dụng tốt.',
    service: 'Khám phá các dịch vụ tiện ích và hỗ trợ học tập trong cộng đồng.'
  }
  return <section className="catalog-page section-wrap">
    <div className="breadcrumb"><button onClick={() => window.dispatchEvent(new CustomEvent('tg-home'))}>Trang chủ</button><ChevronRight size={14}/><span>{meta.title}</span></div>
    <div className="catalog-heading"><div><span className="section-kicker">KHÔNG GIAN TIỆN ÍCH</span><h1>{meta.title}</h1><p>{descriptions[page]}</p></div><button className="primary-btn" onClick={() => user ? setShowAdd(true) : window.dispatchEvent(new CustomEvent('tg-login'))}><Plus size={18}/> Đăng nội dung</button></div>
    <div className="catalog-tools"><div className="search-bar"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={`Tìm kiếm trong ${meta.title}...`}/></div><div className="result-count"><Filter size={16}/> {items.length} kết quả</div></div>
    <div className="product-grid catalog-grid">{items.map(item => <ProductCard key={item.id} item={item} favorite={favorites.includes(item.id)} onFavorite={toggleFavorite}/>)}</div>
    {items.length === 0 && <div className="empty-panel"><span>🌱</span><h3>Chưa có nội dung phù hợp</h3><p>Hãy thử tìm kiếm bằng từ khóa khác hoặc quay lại sau.</p></div>}
    <div className="notice-box"><ShieldCheck size={20}/><p><b>Lưu ý an toàn:</b> Hãy kiểm tra thông tin cửa hàng và trao đổi rõ ràng trước khi giao dịch. Việc giao nhận tại trường cần tuân thủ quy định của nhà trường.</p></div>
  </section>
}

function ProductCard({ item, favorite, onFavorite }) {
  return <article className="product-card">
    <div className={`product-visual visual-${item.category}`}><span className="product-emoji">{item.emoji || '🌱'}</span><span className="product-tag">{item.tag}</span><button className={`favorite-btn ${favorite ? 'is-fav' : ''}`} onClick={() => onFavorite(item.id)} aria-label="Lưu yêu thích"><Heart size={17} fill={favorite ? 'currentColor' : 'none'}/></button></div>
    <div className="product-info"><div className="product-title-row"><h3>{item.name}</h3><b>{money(item.price)}</b></div><p className="product-desc">{item.description}</p><div className="product-meta"><span><Store size={14}/>{item.shop}</span><span><MapPin size={14}/>{item.area}</span></div><div className="product-bottom"><span className="rating"><Star size={14} fill="currentColor"/> {item.rating ? item.rating.toFixed(1) : 'Mới'}</span><button className="detail-btn" onClick={() => alert(`Thông tin: ${item.name}\nĐơn vị đăng: ${item.shop}\nKhu vực: ${item.area}\n\nĐây là bản thử nghiệm. Vui lòng liên hệ trực tiếp cửa hàng/người đăng qua kênh được nhà trường cho phép.`)}>Xem chi tiết <ArrowRight size={15}/></button></div></div>
  </article>
}

function VendorDashboard({ items, user, setShowAdd, go }) {
  const own = items.filter(i => i.shop === (user?.storeName || user?.name))
  const pending = own.filter(i => !i.approved).length
  return <section className="section-wrap dashboard-page"><div className="dashboard-title"><div><span className="section-kicker">KHÔNG GIAN ĐỐI TÁC</span><h1>Quản lý gian hàng</h1><p>Xin chào {user?.name}, quản lý nội dung và thông tin gian hàng của bạn.</p></div><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={18}/> Thêm sản phẩm</button></div>
    <div className="dashboard-stats"><div><Package/><b>{own.length}</b><span>Tổng nội dung</span></div><div><Clock3/><b>{pending}</b><span>Chờ duyệt</span></div><div><CheckCircle2/><b>{own.length-pending}</b><span>Đang hiển thị</span></div></div>
    <div className="panel"><h2>Nội dung của gian hàng</h2>{own.length ? own.map(i => <div className="manage-row" key={i.id}><span className="manage-emoji">{i.emoji}</span><div className="manage-main"><b>{i.name}</b><small>{i.category} · {money(i.price)}</small></div><span className={i.approved ? 'status approved' : 'status pending'}>{i.approved ? 'Đang hiển thị' : 'Chờ duyệt'}</span></div>) : <div className="empty-state">Bạn chưa đăng nội dung nào. Hãy thêm sản phẩm hoặc dịch vụ đầu tiên.</div>}</div>
    <div className="notice-box"><ShieldCheck size={20}/><p>Nội dung mới sẽ được quản trị viên xem xét trước khi công khai. Không đăng số điện thoại cá nhân, địa chỉ riêng hoặc thông tin nhạy cảm của học sinh.</p></div>
  </section>
}

function AdminDashboard({ items, approveItem, go }) {
  const pending = items.filter(i => !i.approved)
  return <section className="section-wrap dashboard-page"><div className="dashboard-title"><div><span className="section-kicker">QUẢN TRỊ HỆ THỐNG</span><h1>Bảng điều khiển</h1><p>Kiểm duyệt nội dung và theo dõi hoạt động TREE GREEN.</p></div><span className="admin-badge"><ShieldCheck size={17}/> ADMIN</span></div>
    <div className="dashboard-stats"><div><Package/><b>{items.length}</b><span>Tổng nội dung</span></div><div><Clock3/><b>{pending.length}</b><span>Chờ duyệt</span></div><div><CheckCircle2/><b>{items.filter(i => i.approved).length}</b><span>Đã duyệt</span></div></div>
    <div className="panel"><h2>Kiểm duyệt nội dung {pending.length > 0 && <span className="count-pill">{pending.length}</span>}</h2>{pending.length ? pending.map(i => <div className="manage-row" key={i.id}><span className="manage-emoji">{i.emoji}</span><div className="manage-main"><b>{i.name}</b><small>{i.shop} · {money(i.price)}</small></div><div className="row-actions"><button className="approve-btn" onClick={() => approveItem(i.id, true)}>Duyệt</button><button className="reject-btn" onClick={() => approveItem(i.id, false)}>Ẩn</button></div></div>) : <div className="empty-state">Không có nội dung đang chờ duyệt.</div>}</div>
    <div className="notice-box"><ShieldCheck size={20}/><p>Chỉ phê duyệt nội dung phù hợp quy định nhà trường. Bản hiện tại dùng dữ liệu thử nghiệm trên thiết bị, chưa phải hệ thống quản trị trực tuyến.</p></div>
  </section>
}

function Account({ user, favorites, go, logout }) {
  return <section className="section-wrap account-page"><div className="account-card"><div className="account-avatar">{user?.name?.[0]?.toUpperCase()}</div><span className="section-kicker">TÀI KHOẢN CỦA BẠN</span><h1>{user?.name}</h1><p>{user?.role === 'vendor' ? 'Đối tác / Người bán' : 'Thành viên TREE GREEN'}</p><div className="account-actions">{user?.role === 'vendor' && <button className="primary-btn" onClick={() => go('vendor')}>Quản lý gian hàng</button>}<button className="outline-btn" onClick={logout}>Đăng xuất</button></div></div><div className="panel favorites-panel"><h2><Heart size={19}/> Nội dung đã yêu thích</h2>{favorites.length ? favorites.map(i => <div className="manage-row" key={i.id}><span className="manage-emoji">{i.emoji}</span><div className="manage-main"><b>{i.name}</b><small>{i.shop}</small></div><b>{money(i.price)}</b></div>) : <div className="empty-state">Bạn chưa lưu nội dung nào.</div>}</div></section>
}

function LoginModal({ onClose, onLogin }) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('student')
  const [store, setStore] = useState('')
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><button className="modal-close" onClick={onClose}><X/></button><div className="modal-icon"><Leaf size={25}/></div><span className="section-kicker">CHÀO MỪNG BẠN ĐẾN VỚI</span><h2>TREE GREEN</h2><p className="modal-sub">Đăng nhập bản trải nghiệm để khám phá các tính năng.</p><label>Họ tên hiển thị</label><input className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="Nhập tên của bạn"/><label>Vai trò trải nghiệm</label><select className="form-input" value={role} onChange={e => setRole(e.target.value)}><option value="student">Học sinh</option><option value="vendor">Đối tác / Người bán</option><option value="admin">Quản trị viên (demo)</option></select>{role === 'vendor' && <><label>Tên gian hàng</label><input className="form-input" value={store} onChange={e => setStore(e.target.value)} placeholder="Ví dụ: Tiệm tạp hóa xanh"/></>}<div className="demo-warning">Đây là đăng nhập mô phỏng, chưa xác thực danh tính hoặc lưu tài khoản trên máy chủ.</div><button className="primary-btn full-btn" disabled={!name.trim() || (role === 'vendor' && !store.trim())} onClick={() => onLogin(name.trim(), role, store.trim())}>Tiếp tục <ArrowRight size={17}/></button></div></div>
}

function AddModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', category: 'shop', price: '', tag: '', description: '', area: '', emoji: '🌱' })
  const update = (key, value) => setForm(old => ({ ...old, [key]: value }))
  const submit = e => {
    e.preventDefault()
    if (!form.name.trim() || Number(form.price) < 0 || !form.price) return
    onAdd({ ...form, price: Number(form.price) })
  }
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><form className="modal add-modal" onSubmit={submit}><button type="button" className="modal-close" onClick={onClose}><X/></button><div className="modal-icon"><Plus size={24}/></div><span className="section-kicker">CHIA SẺ TIỆN ÍCH</span><h2>Đăng nội dung mới</h2><p className="modal-sub">Thông tin sẽ được gửi để quản trị viên xem xét.</p><label>Tên sản phẩm / dịch vụ</label><input className="form-input" value={form.name} onChange={e => update('name',e.target.value)} required placeholder="Nhập tên nội dung"/><div className="form-two"><div><label>Danh mục</label><select className="form-input" value={form.category} onChange={e => update('category',e.target.value)}>{categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></div><div><label>Giá (VNĐ)</label><input className="form-input" type="number" min="0" value={form.price} onChange={e => update('price',e.target.value)} required placeholder="Ví dụ: 15000"/></div></div><label>Nhóm nội dung</label><input className="form-input" value={form.tag} onChange={e => update('tag',e.target.value)} placeholder="Ví dụ: Đồ uống, văn phòng phẩm"/><label>Mô tả</label><textarea className="form-input" rows="3" value={form.description} onChange={e => update('description',e.target.value)} placeholder="Mô tả ngắn gọn, chính xác..."/><label>Khu vực (không ghi địa chỉ nhà riêng)</label><input className="form-input" value={form.area} onChange={e => update('area',e.target.value)} placeholder="Ví dụ: Gần cổng trường"/><button className="primary-btn full-btn" type="submit">Gửi xét duyệt <ArrowRight size={17}/></button></form></div>
}

function Footer({ go }) {
  return <footer className="footer"><div className="footer-main"><div className="footer-brand"><div className="brand"><span className="brand-mark"><Sprout size={24}/></span><span className="brand-text">TREE <b>GREEN</b><small>KẾT NỐI XANH</small></span></div><p>Nền tảng kết nối tiện ích học đường, hướng đến cộng đồng năng động và phát triển bền vững.</p></div><div><h4>Khám phá</h4>{categories.map(c => <button key={c.id} onClick={() => go(c.id)}>{c.title}</button>)}</div><div><h4>Thông tin</h4><span>Phiên bản thử nghiệm</span><span>Đang hoàn thiện</span><span>Vì cộng đồng học đường</span></div></div><div className="footer-bottom"><span>© 2026 TREE GREEN. Dự án khởi nghiệp học sinh.</span><span><Leaf size={14}/> Kết nối xanh – Phát triển cùng nhau.</span></div></footer>
}

function Root() {
  const [force, setForce] = useState(0)
  useEffect(() => {
    const home = () => { window.dispatchEvent(new CustomEvent('tg-nav-home')); setForce(x => x+1) }
    return () => {}
  }, [])
  return <App />
}

createRoot(document.getElementById('root')).render(<App />)