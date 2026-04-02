import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Thermometer, 
  ShieldCheck, 
  Zap, 
  Wind, 
  ChevronRight, 
  Phone, 
  Menu, 
  X, 
  Star,
  CheckCircle2,
  ArrowRight,
  Home,
  Bug,
  Leaf,
  Clock,
  Award,
  Shield
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Process', href: '#process' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-100 selection:text-brand-900">
      {/* Top Bar - Sticky with Phone */}
      <div className="bg-brand-900 text-white py-2 px-4 text-center text-sm font-medium sticky top-0 z-[60] flex justify-center items-center gap-4">
        <span className="hidden sm:inline">Serving Ottawa & Surrounding Areas</span>
        <a href="tel:6136064877" className="flex items-center gap-2 hover:text-brand-300 transition-colors">
          <Phone className="w-4 h-4" />
          <span className="font-bold">Call Now: (613) 606-4877</span>
        </a>
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-3 top-9' : 'bg-transparent py-5 top-9'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="bg-brand-600 p-2 rounded-xl group-hover:bg-brand-500 transition-colors">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold text-brand-950">
                Insulation<span className="text-brand-600">Services</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-semibold text-slate-700 hover:text-brand-600 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:6136064877" 
                className="bg-brand-600 text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Call Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-slate-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-white border-t border-slate-100 shadow-xl"
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="block text-lg font-bold text-slate-900 hover:text-brand-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="tel:6136064877" 
                  className="block w-full bg-brand-600 text-white text-center py-4 rounded-xl font-bold text-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Call (613) 606-4877
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-16 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-50 rounded-l-[120px] hidden lg:block" />
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-100 rounded-full blur-[100px] opacity-40" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-widest mb-4 border border-brand-200">
                  <Leaf className="w-3.5 h-3.5" />
                  Eco-Friendly Solutions in Ottawa
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-slate-900 leading-[1.1] mb-6">
                  Reduce Energy Bills with <span className="text-brand-600 underline decoration-brand-400 decoration-8 underline-offset-4">Professional Attic Insulation</span>
                </h1>
                <p className="text-xl text-slate-600 mb-6 max-w-xl leading-relaxed">
                  Improve your home's comfort, maximize energy efficiency, and enjoy long-term savings. Ottawa's trusted specialists for a cozier, more valuable home.
                </p>
                <div className="flex flex-col sm:flex-row gap-5">
                  <a 
                    href="tel:6136064877" 
                    className="flex items-center justify-center gap-3 bg-brand-600 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-brand-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                  >
                    <Phone className="w-6 h-6" />
                    Call Now
                  </a>
                </div>
                
                <div className="mt-6 flex flex-wrap items-center gap-8">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      {[1,2,3].map(i => (
                        <img 
                          key={i}
                          src={`https://picsum.photos/seed/customer${i}/100/100`} 
                          alt="Customer" 
                          className="w-12 h-12 rounded-full border-4 border-white shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                      ))}
                    </div>
                    <div>
                      <div className="flex items-center gap-0.5 text-orange-400">
                        {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                      </div>
                      <p className="text-sm text-slate-600 font-bold">4.9/5 Rating in Ottawa</p>
                    </div>
                  </div>
                  <div className="h-10 w-px bg-slate-200 hidden sm:block" />
                  <div className="flex items-center gap-3">
                    <Shield className="w-8 h-8 text-brand-600" />
                    <p className="text-sm text-slate-600 font-bold">Licensed & Fully Insured</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src="https://res.cloudinary.com/didqgwmqb/image/upload/f_auto,q_auto/attic-cleaning-1_gthzk8" 
                    alt="Attic Insulation Installation Ottawa" 
                    className="w-full h-full object-cover aspect-[4/5] lg:aspect-square"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/50">
                    <div className="flex items-center gap-4">
                      <div className="bg-brand-100 p-3 rounded-2xl">
                        <Zap className="text-brand-600 w-8 h-8" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Estimated Savings</p>
                        <p className="text-2xl font-extrabold text-slate-900">Up to 20% Off Bills</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-100 rounded-full -z-10 blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-eco-100 rounded-full -z-10 blur-3xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-slate-950 text-white overflow-hidden relative">
          {/* Background Glows */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-[120px] -z-0" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-eco-600/10 rounded-full blur-[120px] -z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="max-w-2xl">
                <h2 className="text-brand-400 font-technical font-bold uppercase tracking-[0.3em] text-xs mb-4">Industrial Grade Expertise</h2>
                <h3 className="text-4xl md:text-6xl font-technical font-bold leading-tight">Professional <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-orange-200">Attic Solutions</span></h3>
              </div>
              <p className="text-lg text-slate-400 max-w-md leading-relaxed font-light">
                Engineered for Ottawa's extreme thermal shifts. We don't just insulate; we optimize your home's entire ecosystem.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                {
                  title: 'Attic Insulation Installation',
                  desc: 'High-performance thermal barriers engineered for maximum R-value and longevity.',
                  icon: <Home className="w-10 h-10" />,
                  span: 'md:col-span-2 lg:col-span-3',
                  accent: 'from-brand-500/20 to-transparent'
                },
                {
                  title: 'Insulation Removal',
                  desc: 'Safe, HEPA-filtered extraction of contaminated or degraded materials.',
                  icon: <Bug className="w-10 h-10" />,
                  span: 'md:col-span-2 lg:col-span-3',
                  accent: 'from-eco-500/10 to-transparent'
                },
                {
                  title: 'Blown-In Solutions',
                  desc: 'Seamless coverage for complex attic geometries.',
                  icon: <Wind className="w-10 h-10" />,
                  span: 'md:col-span-2 lg:col-span-2',
                  accent: 'from-blue-500/10 to-transparent'
                },
                {
                  title: 'Spray Foam Seal',
                  desc: 'Premium air-tight moisture control.',
                  icon: <ShieldCheck className="w-10 h-10" />,
                  span: 'md:col-span-2 lg:col-span-2',
                  accent: 'from-purple-500/10 to-transparent'
                },
                {
                  title: 'Energy Upgrades',
                  desc: 'Precision thermal leak detection.',
                  icon: <Zap className="w-10 h-10" />,
                  span: 'md:col-span-2 lg:col-span-2',
                  accent: 'from-yellow-500/10 to-transparent'
                },
                {
                  title: 'Venting & Airflow',
                  desc: 'Advanced passive cooling and moisture management systems.',
                  icon: <Thermometer className="w-10 h-10" />,
                  span: 'md:col-span-4 lg:col-span-6',
                  accent: 'from-brand-500/10 via-brand-500/5 to-transparent'
                }
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className={`${service.span} group relative bg-white/5 border border-white/10 p-8 rounded-[32px] backdrop-blur-sm overflow-hidden flex flex-col justify-between min-h-[280px] hover:border-brand-500/50 transition-all duration-500`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <div className="text-brand-400 mb-6 group-hover:scale-110 group-hover:text-white transition-all duration-500">
                      {service.icon}
                    </div>
                    <h4 className="text-2xl font-technical font-bold mb-3 leading-tight">{service.title}</h4>
                    <p className="text-slate-400 group-hover:text-slate-200 transition-colors duration-300 font-light leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 flex items-center gap-2 text-brand-400 font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why-us" className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-brand-600 font-extrabold uppercase tracking-[0.2em] text-sm mb-4">The InsulationServices Difference</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Why Ottawa Homeowners Trust Us</h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { 
                  title: 'Licensed & Insured', 
                  desc: 'Full liability and WSIB coverage for your peace of mind.', 
                  icon: <Shield className="w-8 h-8" /> 
                },
                { 
                  title: 'Experienced Professionals', 
                  desc: 'Our technicians are certified experts in building science.', 
                  icon: <Award className="w-8 h-8" /> 
                },
                { 
                  title: 'Reliable & Efficient Service', 
                  desc: 'We treat your home like our own. No mess left behind.', 
                  icon: <Clock className="w-8 h-8" /> 
                },
                { 
                  title: 'Competitive Pricing', 
                  desc: 'Transparent quotes with no hidden fees or surprises.', 
                  icon: <Zap className="w-8 h-8" /> 
                },
                { 
                  title: 'Quality Workmanship Guaranteed', 
                  desc: 'We stand behind our work with a comprehensive warranty.', 
                  icon: <ShieldCheck className="w-8 h-8" /> 
                },
                { 
                  title: 'Local Ottawa Experts', 
                  desc: 'Proudly serving the National Capital Region for over 15 years.', 
                  icon: <Home className="w-8 h-8" /> 
                },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-slate-50 p-10 rounded-[40px] border border-slate-100 hover:bg-white hover:shadow-2xl hover:border-brand-100 transition-all duration-300 group"
                >
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-600 mb-8 shadow-sm group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h4>
                  <p className="text-slate-600 leading-relaxed text-lg">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="process" className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-brand-600 font-extrabold uppercase tracking-[0.2em] text-sm mb-4">Our Process</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Simple 3-Step Transformation</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0" />
              
              {[
                { step: '01', title: 'Contact Us', desc: 'Call us or fill out our online form to schedule your free, no-obligation attic inspection.' },
                { step: '02', title: 'Home Assessment', desc: 'Our experts assess your current insulation levels and identify air leaks using thermal imaging.' },
                { step: '03', title: 'Professional Installation', desc: 'We upgrade your insulation with precision and care, leaving your home cleaner than we found it.' }
              ].map((item, i) => (
                <div key={i} className="relative z-10 bg-white p-10 rounded-[40px] text-center shadow-xl border border-slate-50">
                  <div className="w-20 h-20 bg-brand-600 text-white rounded-3xl flex items-center justify-center font-black text-3xl mx-auto mb-8 shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform">
                    {item.step}
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h4>
                  <p className="text-slate-600 leading-relaxed text-lg">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-10 text-center">
              <a 
                href="tel:6136064877" 
                className="inline-flex items-center gap-3 bg-brand-600 text-white px-12 py-6 rounded-2xl font-bold text-2xl hover:bg-brand-700 transition-all shadow-xl hover:shadow-2xl"
              >
                Call for a Quote
                <ArrowRight className="w-7 h-7" />
              </a>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-brand-600 font-extrabold uppercase tracking-[0.2em] text-sm mb-4">Success Stories</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900">What Ottawa Homeowners Say</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: 'James Wilson',
                  location: 'Kanata, ON',
                  content: 'The team was incredibly professional. They showed me thermal photos of where my attic was leaking heat. After the upgrade, our heating bills dropped by 25%!',
                  image: 'https://picsum.photos/seed/james/100/100'
                },
                {
                  name: 'Linda Chen',
                  location: 'Orleans, ON',
                  content: 'I was worried about the mess, but they were spotless. They used drop cloths everywhere and even vacuumed the hallway. My house is finally warm in the winter.',
                  image: 'https://picsum.photos/seed/linda/100/100'
                },
                {
                  name: 'Robert Miller',
                  location: 'Nepean, ON',
                  content: 'Fast, efficient, and affordable. The blown-in insulation has made a huge difference in our home comfort. Best investment we\'ve made this year.',
                  image: 'https://picsum.photos/seed/robert/100/100'
                }
              ].map((review, i) => (
                <div key={i} className="bg-white p-10 rounded-[40px] shadow-lg border border-slate-100 flex flex-col">
                  <div className="flex items-center gap-1 text-orange-400 mb-8">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-slate-700 text-lg italic leading-relaxed mb-10 flex-grow">"{review.content}"</p>
                  <div className="flex items-center gap-5 pt-8 border-t border-slate-50">
                    <img src={review.image} alt={review.name} className="w-16 h-16 rounded-2xl shadow-md" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-extrabold text-slate-900 text-lg">{review.name}</p>
                      <p className="text-sm text-brand-600 font-bold">{review.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
