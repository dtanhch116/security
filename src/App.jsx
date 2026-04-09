import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Search,
  User,
  ShoppingCart,
  Phone,
  Video,
  Bell,
  Lock,
  Tv,
  Star,
  ShoppingCart as CartPlus,
  Flame,
  Tags,
  Truck,
  Settings,
  Headset,
  CheckCircle,
  MapPin,
  Mail,
  Menu,
  X,
  ChevronRight,
  Quote,
  Eye,
  EyeOff
} from 'lucide-react';

// --- Icons mạng xã hội SVG ---
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.11 1 12 1 12s0 3.89.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.89 23 12 23 12s0-3.89-.46-5.58z" /><polyline points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" /></svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
);

// --- Mock Data ---
const CATEGORIES = [
  { id: 1, name: "Camera Giám Sát", icon: <Video size={24} /> },
  { id: 2, name: "Báo Động Chống Trộm", icon: <Bell size={24} /> },
  { id: 3, name: "Khóa Cửa Thông Minh", icon: <Lock size={24} /> },
  { id: 4, name: "Chuông Cửa Có Hình", icon: <Tv size={24} /> },
];

const BEST_SELLERS = [
  {
    id: 1,
    name: "Camera ProVision 360 Full HD Siêu Nét Ban Đêm Có Màu",
    price: "1.250.000₫",
    rating: 5,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=500&q=60",
    badge: "Bán chạy"
  },
  {
    id: 2,
    name: "Khóa Vân Tay SmartLock X9 Cao Cấp Cho Cửa Gỗ",
    price: "4.500.000₫",
    rating: 5,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=500&q=60",
    badge: "Bán chạy"
  },
  {
    id: 3,
    name: "Chuông Cửa Video AI Gen 2 Tích Hợp Đàm Thoại",
    price: "2.100.000₫",
    rating: 4,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=500&q=60",
    badge: "Bán chạy"
  },
  {
    id: 4,
    name: "Bộ Cảm Biến Cửa Chống Trộm Wifi App",
    price: "890.000₫",
    rating: 5,
    reviews: 76,
    image: "https://images.unsplash.com/photo-1585332959449-3351d1887019?auto=format&fit=crop&w=500&q=60",
    badge: "Bán chạy"
  }
];

const SALE_PRODUCTS = [
  {
    id: 101,
    name: "Camera Wifi Ngoài Trời X-Seri Chống Nước",
    price: "950.000₫",
    oldPrice: "1.450.000₫",
    image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=500&q=60",
    badge: "Giảm sốc"
  },
  {
    id: 102,
    name: "Ổ Khóa Thông Minh Bluetooth Chống Cắt",
    price: "1.100.000₫",
    oldPrice: "1.800.000₫",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=500&q=60",
    badge: "Giảm sốc"
  },
  {
    id: 103,
    name: "Cảm Biến Hồng Ngoại Độc Lập Sân Vườn",
    price: "450.000₫",
    oldPrice: "690.000₫",
    image: "https://images.unsplash.com/photo-1585332959449-3351d1887019?auto=format&fit=crop&w=500&q=60",
    badge: "Giảm sốc"
  },
  {
    id: 104,
    name: "Màn Hình Chuông Cửa 7 Inch HD",
    price: "1.550.000₫",
    oldPrice: "2.300.000₫",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=500&q=60",
    badge: "Giảm sốc"
  }
];

const REVIEWS = [
  {
    id: 1,
    name: "Nguyễn Văn Nam",
    role: "Chủ căn hộ Vinhome",
    content: "Dịch vụ lắp đặt rất chuyên nghiệp. Camera nét ngay cả trong điều kiện thiếu sáng. Tôi rất yên tâm khi đi công tác xa nhà.",
    avatar: "https://i.pravatar.cc/150?u=nam"
  },
  {
    id: 2,
    name: "Trần Thị Lan",
    role: "Nội trợ",
    content: "Khóa vân tay dùng rất thích, không còn nỗi lo quên chìa khóa. Nhân viên tư vấn nhiệt tình, lắp đặt nhanh gọn sạch sẽ.",
    avatar: "https://i.pravatar.cc/150?u=lan"
  },
  {
    id: 3,
    name: "Lê Minh Tuấn",
    role: "Quản lý cửa hàng",
    content: "Hệ thống báo động cực nhạy, App thông báo tức thì trên điện thoại. Giá cả hoàn toàn xứng đáng với chất lượng sản phẩm.",
    avatar: "https://i.pravatar.cc/150?u=tuan"
  }
];

// --- Framer Motion Variants ---
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } }
};

const ProductCard = ({ product, isSale = false }) => (
  <motion.div
    variants={fadeInUp}
    whileHover={{ y: -8 }}
    viewport={{ amount: 0.2 }}
    className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-xl transition-all flex flex-col h-full"
  >
    <div className="relative aspect-square bg-slate-100 overflow-hidden">
      {product.badge && (
        <span className={`absolute top-3 left-3 ${isSale ? 'bg-red-600' : 'bg-orange-600'} text-white text-[10px] font-bold px-2 py-1 rounded-full z-10 flex items-center gap-1 uppercase`}>
          {!isSale && <Star size={10} fill="currentColor" />} {product.badge}
        </span>
      )}
      {isSale && (
        <span className="absolute top-3 right-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full z-10 uppercase">
          -35%
        </span>
      )}
      <motion.img
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.4 }}
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover"
      />
    </div>
    <div className="p-4 md:p-5 flex flex-col flex-grow">
      {!isSale && (
        <div className="flex items-center gap-1 text-[10px] text-amber-500 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={10} fill={i < product.rating ? "currentColor" : "none"} />
          ))}
          <span className="text-slate-400 ml-1">({product.reviews})</span>
        </div>
      )}
      <h3 className="text-sm md:text-base font-bold text-slate-900 mb-3 line-clamp-2 min-h-[2.5rem]">
        {product.name}
      </h3>
      <div className="mt-auto flex justify-between items-center">
        <div className="flex flex-col">
          {isSale && <span className="text-xs text-slate-400 line-through">{product.oldPrice}</span>}
          <span className={`text-base md:text-lg font-bold ${isSale ? 'text-red-600' : 'text-blue-600'}`}>
            {product.price}
          </span>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          className={`hover:opacity-90 text-white w-9 h-9 md:w-10 md:h-10 rounded-full transition-colors flex items-center justify-center ${isSale ? 'bg-red-600' : 'bg-slate-900'}`}
        >
          <CartPlus size={16} />
        </motion.button>
      </div>
    </div>
  </motion.div>
);

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Header Modal */}
          <div className="bg-slate-900 p-8 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            <Shield className="text-blue-500 mb-4" size={32} strokeWidth={2.5} />
            <h2 className="text-3xl font-black italic uppercase tracking-tighter">
              {isLogin ? "Đăng Nhập" : "Đăng Ký"}
            </h2>
            <p className="text-slate-400 text-sm font-medium mt-2">
              {isLogin ? "Chào mừng bạn quay trở lại với SafeHome." : "Bắt đầu bảo vệ ngôi nhà của bạn ngay hôm nay."}
            </p>
          </div>

          {/* Form */}
          <div className="p-8">
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              {!isLogin && (
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Họ và tên</label>
                  <input
                    type="text"
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-600 transition-colors"
                  />
                </div>
              )}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Email / Số điện thoại</label>
                <input
                  type="text"
                  placeholder="example@mail.com"
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-600 transition-colors"
                />
              </div>
              <div className="relative">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Mật khẩu</label>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-600 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute bottom-3 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <button className="text-[10px] font-bold text-blue-600 uppercase hover:underline">Quên mật khẩu?</button>
                </div>
              )}

              <button className="w-full bg-blue-600 text-white font-black uppercase py-4 rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all tracking-widest text-sm italic">
                {isLogin ? "Vào Tài Khoản" : "Tạo Tài Khoản"}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-100 text-center">
              <p className="text-slate-500 text-sm font-medium">
                {isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"}{" "}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-blue-600 font-black uppercase italic hover:underline ml-1"
                >
                  {isLogin ? "Đăng ký ngay" : "Đăng nhập ngay"}
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

function App() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Cập nhật trạng thái scrolled khi cuộn quá 50px
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans overflow-x-hidden">

        {/* Container cho Header để giữ vị trí cố định */}
        <div className="fixed top-0 left-0 right-0 z-[60]">

          {/* Top Bar - Sẽ biến mất hoặc nhỏ lại khi cuộn */}
          <AnimatePresence>
            {!scrolled && (
              <motion.div
                initial={{ height: "auto", opacity: 1 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-slate-900 text-white text-[10px] md:text-xs py-2 overflow-hidden"
              >
                <div className="container mx-auto px-4 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1"><Phone size={12} /> Hotline: 1900 1234</span>
                  </div>
                  <span className="hidden md:inline font-medium italic opacity-70">Giao hàng toàn quốc - Lắp đặt tận nơi miễn phí</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Header Main - Đảm bảo luôn dính (sticky/fixed) */}
          <header className={`transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-2' : 'bg-white py-4'}`}>
            <div className="container mx-auto px-4 flex justify-between items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-xl md:text-2xl font-black text-slate-900 tracking-tighter cursor-pointer"
              >
                <Shield className="text-blue-600" size={28} strokeWidth={2.5} /> SAFEHOME
              </motion.div>

              <nav className="hidden lg:flex space-x-10 font-bold text-sm text-slate-600 uppercase tracking-widest">
                {['Trang Chủ', 'Sản Phẩm', 'Dịch Vụ', 'Giải Pháp', 'Liên Hệ'].map((item) => (
                  <a key={item} href="#" className="hover:text-blue-600 transition-colors relative group">
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-4 md:gap-5">
                <div className="hidden sm:flex items-center bg-slate-100 rounded-full px-4 py-1.5">
                  <input type="text" placeholder="Tìm kiếm..." className="bg-transparent text-xs outline-none w-32 focus:w-48 transition-all" />
                  <Search size={16} className="text-slate-400" />
                </div>

                {/* Account Trigger */}
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors group flex items-center gap-2"
                >
                  <User className="w-6 h-6 text-slate-800 group-hover:text-blue-600" />
                  <span className="hidden md:block text-[10px] font-black uppercase tracking-widest text-slate-500">Tài khoản</span>
                </button>

                <div className="relative cursor-pointer group p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <ShoppingCart className="w-6 h-6 text-slate-800 group-hover:text-blue-600" />
                  <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">2</span>
                </div>

                <button className="lg:hidden text-slate-800 p-2" onClick={() => setIsMenuOpen(true)}>
                  <Menu size={28} />
                </button>
              </div>
            </div>
          </header>
        </div>

        {/* Spacer để nội dung không bị Header Fixed che khuất */}
        <div className="h-[76px] md:h-[110px]"></div>

        {/* Auth Modal */}
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[70]"
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-[80] shadow-2xl p-8 flex flex-col"
              >
                <div className="flex justify-between items-center mb-12 border-b border-slate-100 pb-6">
                  <span className="font-black text-xl tracking-tighter italic">MENU</span>
                  <button onClick={() => setIsMenuOpen(false)} className="p-3 bg-slate-100 rounded-full"><X size={24} /></button>
                </div>
                <nav className="flex flex-col gap-8 text-2xl font-black text-slate-900 uppercase italic mb-auto">
                  {['Trang Chủ', 'Sản Phẩm', 'Dịch Vụ', 'Giải Pháp', 'Liên Hệ'].map((item, idx) => (
                    <motion.a
                      key={item}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * idx }}
                      href="#"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
                    </motion.a>
                  ))}
                </nav>

                <div className="pt-8 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsAuthOpen(true);
                    }}
                    className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase italic tracking-widest text-sm flex items-center justify-center gap-3"
                  >
                    <User size={20} /> Đăng nhập / Đăng ký
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Hero Section */}
        <section className="relative h-[600px] lg:h-[750px] flex items-center overflow-hidden">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent z-10"></div>
            <img src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1920&q=80" className="w-full h-full object-cover" alt="Hero" />
          </motion.div>

          <div className="container mx-auto px-4 relative z-20 text-white">
            <div className="max-w-3xl">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block bg-blue-600 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] px-3 py-1 mb-6 rounded"
              >
                CÔNG NGHỆ AN NINH AI 2024
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl font-black leading-[0.9] mb-8 tracking-tighter italic uppercase"
              >
                GIỮ AN TOÀN <br /><span className="text-blue-500">MỌI LÚC MỌI NƠI.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl opacity-80 mb-10 max-w-xl font-medium leading-relaxed italic"
              >
                SafeHome mang đến hệ thống giám sát và bảo mật thông minh giúp bạn kiểm soát ngôi nhà chỉ bằng một cú chạm.
              </motion.p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-slate-900 px-8 py-4 rounded-full font-black uppercase tracking-widest text-sm hover:bg-blue-600 hover:text-white transition-all shadow-xl">
                  Khám Phá Ngay
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative z-30 -mt-16 container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.3 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              { label: "KHÁCH HÀNG", val: "10K+" },
              { label: "DỰ ÁN", val: "500+" },
              { label: "ĐẠI LÝ", val: "50+" },
              { label: "NĂM KINH NGHIỆM", val: "12" },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center border border-slate-100">
                <span className="text-3xl font-black text-blue-600 mb-1">{stat.val}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* Categories */}
        <section className="pt-32 pb-16 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center text-center mb-20"
            >
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Danh Mục Chủ Chốt</h2>
              <div className="w-20 h-2 bg-blue-600 mt-4 rounded-full"></div>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ amount: 0.1 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {CATEGORIES.map(cat => (
                <motion.div
                  key={cat.id}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05 }}
                  className="group cursor-pointer p-10 bg-slate-50 rounded-[40px] hover:bg-blue-600 transition-all duration-500 text-center"
                >
                  <div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:rotate-12 transition-all text-blue-600">
                    {cat.icon}
                  </div>
                  <h3 className="font-black text-slate-900 group-hover:text-white transition-colors text-lg italic uppercase">{cat.name}</h3>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Best Sellers Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
            >
              <div>
                <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-xs mb-3 block">Được tin dùng nhất</span>
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Sản Phẩm Bán Chạy</h2>
              </div>
              <a href="#" className="flex items-center gap-2 text-blue-600 font-black uppercase text-sm group italic underline underline-offset-4">
                Xem toàn bộ cửa hàng <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ amount: 0.1 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10"
            >
              {BEST_SELLERS.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Flash Sale */}
        <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 skew-x-12 translate-x-32 pointer-events-none"></div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
            >
              <div className="flex items-center gap-6">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/40 rotate-3"
                >
                  <Tags size={36} />
                </motion.div>
                <div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter italic">Flash Sale</h2>
                  <p className="text-slate-400 font-medium italic">Giá cực sốc trong thời gian giới hạn</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 text-red-500 font-black italic">
                02h : 45p : 12s
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ amount: 0.1 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10"
            >
              {SALE_PRODUCTS.map(product => (
                <ProductCard key={product.id} product={product} isSale={true} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative rounded-[60px] overflow-hidden shadow-2xl"
              >
                <img src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80" className="w-full h-[500px] object-cover" alt="Service" />
                <div className="absolute inset-0 bg-blue-600/10"></div>
              </motion.div>
              <div>
                <motion.span
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="text-blue-600 font-black tracking-[0.4em] uppercase text-xs mb-4 block"
                >
                  Dịch vụ hoàn hảo
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tighter uppercase italic"
                >
                  Tại sao nên chọn SafeHome?
                </motion.h2>
                <div className="space-y-8">
                  {[
                    { title: "Hệ thống AI tiên tiến", desc: "Nhận diện người lạ chính xác 99%." },
                    { title: "Bảo mật đa lớp", desc: "Mã hóa dữ liệu chuẩn quân đội." },
                    { title: "Hỗ trợ lắp đặt 2h", desc: "Đội ngũ kỹ thuật chuyên nghiệp có mặt tức thì." },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-5"
                    >
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0 text-blue-600">
                        <CheckCircle size={24} />
                      </div>
                      <div>
                        <h4 className="font-black text-xl text-slate-900 italic uppercase">{item.title}</h4>
                        <p className="text-slate-500 font-medium italic">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-blue-600 font-black tracking-[0.4em] uppercase text-xs mb-4 block"
              >
                Đánh giá thực tế
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase italic"
              >
                Khách hàng nói gì về chúng tôi
              </motion.h2>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {REVIEWS.map((review) => (
                <motion.div
                  key={review.id}
                  variants={fadeInUp}
                  className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 relative group hover:shadow-xl transition-all"
                >
                  <Quote className="absolute top-8 right-8 text-blue-100 group-hover:text-blue-200 transition-colors" size={60} />
                  <div className="flex items-center gap-1 text-amber-500 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-slate-600 font-medium italic mb-10 relative z-10 leading-relaxed">"{review.content}"</p>
                  <div className="flex items-center gap-4 border-t pt-8">
                    <img src={review.avatar} alt={review.name} className="w-14 h-14 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all" />
                    <div>
                      <h4 className="font-black text-slate-900 uppercase italic text-sm">{review.name}</h4>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{review.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
              <div className="lg:col-span-1">
                <div className="flex items-center gap-2 text-3xl font-black text-white mb-10 tracking-tighter italic">
                  <Shield className="text-blue-600" size={32} /> SAFEHOME
                </div>
                <p className="mb-10 font-medium italic leading-relaxed">Bảo vệ những gì quý giá nhất của bạn bằng trái tim và công nghệ AI hàng đầu.</p>
                <div className="flex gap-6">
                  <FacebookIcon /> <YoutubeIcon /> <InstagramIcon />
                </div>
              </div>

              <div>
                <h3 className="text-white font-black text-sm uppercase tracking-[0.3em] mb-10 italic">Liên kết</h3>
                <ul className="space-y-5 font-bold text-sm">
                  <li><a href="#" className="hover:text-blue-500 transition-colors italic">Sản phẩm mới</a></li>
                  <li><a href="#" className="hover:text-blue-500 transition-colors italic">Dịch vụ bảo trì</a></li>
                  <li><a href="#" className="hover:text-blue-500 transition-colors italic">Chính sách bảo mật</a></li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-black text-sm uppercase tracking-[0.3em] mb-10 italic">Hỗ trợ</h3>
                <ul className="space-y-5 font-bold text-sm">
                  <li><a href="#" className="hover:text-blue-500 transition-colors italic">Hướng dẫn sử dụng</a></li>
                  <li><a href="#" className="hover:text-blue-500 transition-colors italic">Câu hỏi thường gặp</a></li>
                  <li><a href="#" className="hover:text-blue-500 transition-colors italic">Hệ thống đại lý</a></li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-black text-sm uppercase tracking-[0.3em] mb-10 italic">Liên hệ</h3>
                <div className="space-y-8 font-bold">
                  <p className="text-sm italic">123 Đại Lộ An Ninh, Phường Bến Nghé, Quận 1, TP.HCM</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                      <Phone className="text-white" size={24} />
                    </div>
                    <div>
                      <span className="block text-white text-3xl font-black italic">1900 1234</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-10 border-t border-white/5 text-[10px] font-black uppercase tracking-[0.3em] opacity-30 text-center">
              &copy; 2024 SAFEHOME SECURITY SOLUTIONS. ALL RIGHTS RESERVED.
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
