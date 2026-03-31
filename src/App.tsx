/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform, 
  useSpring,
  useInView
} from 'motion/react';
import { 
  Cpu, 
  Zap, 
  Shield, 
  Globe, 
  ArrowRight, 
  ChevronRight, 
  Menu, 
  X, 
  Github, 
  Twitter, 
  Linkedin, 
  ArrowUp,
  Moon,
  Sun,
  Layers,
  Rocket,
  Users,
  MessageSquare,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const LoadingBar = ({ isVisible }: { isVisible: boolean }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        initial={{ width: 0, opacity: 1 }}
        animate={{ width: '100%', opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed top-0 left-0 h-1 z-[100] bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
      />
    )}
  </AnimatePresence>
);

const Navbar = ({ isDark, toggleTheme, onNavigate }: { isDark: boolean, toggleTheme: () => void, onNavigate: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate();
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'py-4 glass-dark shadow-2xl' : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Cpu className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter font-display">NOVA<span className="text-purple-500">STREAM</span></span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-purple-400" />}
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            Get Started
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-dark border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-lg font-medium text-gray-300"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full py-4 bg-white text-black rounded-2xl font-bold">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  
  // Scroll-linked background transforms
  const blob1Scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.8]);
  const blob1Y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const blob1Opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.1]);
  
  const blob2Scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 2]);
  const blob2Y = useTransform(scrollYProgress, [0, 0.5], [0, 150]);
  const blob2Opacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 0.05]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          style={{ 
            scale: blob1Scale, 
            y: blob1Y, 
            opacity: blob1Opacity 
          }}
          animate={{ 
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          style={{ 
            scale: blob2Scale, 
            y: blob2Y, 
            opacity: blob2Opacity 
          }}
          animate={{ 
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[100px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 rounded-full glass border border-white/10 text-xs font-bold tracking-widest uppercase text-purple-400">
            Next Generation Platform
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1] font-display">
            Scale Your Vision <br />
            <span className="text-gradient">Beyond Limits.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            NovaStream provides the infrastructure and tools needed to build, deploy, and scale high-performance applications in the cloud.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-full font-bold flex items-center justify-center gap-2 shadow-xl shadow-white/10"
            >
              Start Building Free <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 glass text-white rounded-full font-bold hover:bg-white/10 transition-colors"
            >
              View Documentation
            </motion.button>
          </div>
        </motion.div>

        {/* Hero Image/Dashboard Mockup */}
        <motion.div
          style={{ y }}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-20 relative"
        >
          <div className="relative mx-auto max-w-5xl glass rounded-3xl p-2 shadow-2xl border border-white/10 overflow-hidden">
            <div className="bg-[#0a0a0a] rounded-2xl aspect-video flex items-center justify-center overflow-hidden">
              <img 
                src="https://picsum.photos/seed/tech-dashboard/1200/800" 
                alt="Dashboard" 
                className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-10 left-10 p-4 glass rounded-2xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold">System Status</div>
                    <div className="text-xs font-bold">99.9% Uptime</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-20 right-10 p-4 glass rounded-2xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold">Security</div>
                    <div className="text-xs font-bold">Enterprise Grade</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Edge Computing",
      description: "Deploy your code closer to your users for lightning-fast performance and low latency.",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Advanced Security",
      description: "Built-in DDoS protection, SSL management, and automated security patches.",
      color: "from-purple-500 to-pink-400"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Instant Scaling",
      description: "Automatically scale your infrastructure based on traffic demands without manual intervention.",
      color: "from-orange-500 to-yellow-400"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Network",
      description: "A massive multi-cloud network spanning 100+ regions worldwide for maximum availability.",
      color: "from-green-500 to-emerald-400"
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 font-display"
          >
            Engineered for <span className="text-purple-500">Performance</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our platform is built on the latest technology stack to ensure your applications run smoothly, securely, and at scale.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.9 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                  }
                }
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="p-8 rounded-3xl glass border border-white/5 hover:border-white/20 transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} p-4 mb-6 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl" />
            <div className="relative glass rounded-3xl p-4 border border-white/10">
              <img 
                src="https://picsum.photos/seed/startup-team/800/1000" 
                alt="Our Team" 
                className="rounded-2xl w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border border-white/10 shadow-2xl">
              <div className="text-4xl font-bold text-purple-500">10+</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Years Experience</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1"
        >
          <span className="text-purple-500 font-bold text-sm tracking-widest uppercase mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 font-display leading-tight">
            We're building the <br />
            <span className="text-gradient">future of the web.</span>
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed text-lg">
            NovaStream started with a simple mission: to make cloud infrastructure accessible and powerful for everyone. We believe that technology should empower creativity, not hinder it.
          </p>
          
          <ul className="space-y-4 mb-10">
            {[
              "Customer-centric approach to development",
              "Open source at our core",
              "Sustainability in every server rack",
              "Global team of innovators"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-purple-500" />
                {item}
              </li>
            ))}
          </ul>

          <button className="px-8 py-4 glass rounded-full font-bold hover:bg-white/10 transition-all flex items-center gap-2">
            Learn More About Us <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: "Cloud Hosting", icon: <Layers />, desc: "High-performance VPS and dedicated servers." },
    { title: "App Deployment", icon: <Rocket />, desc: "One-click deployment for all major frameworks." },
    { title: "Team Collaboration", icon: <Users />, desc: "Built-in tools for seamless team workflows." },
    { title: "AI Integration", icon: <Cpu />, desc: "Ready-to-use AI models and API endpoints." },
    { title: "Real-time Analytics", icon: <Zap />, desc: "Deep insights into your app's performance." },
    { title: "Expert Support", icon: <MessageSquare />, desc: "24/7 priority support from our engineers." },
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold mb-4 font-display">Specialized <span className="text-purple-500">Solutions</span></h2>
            <p className="text-gray-400">Tailored services designed to meet the unique needs of modern digital businesses.</p>
          </div>
          <button className="text-purple-500 font-bold flex items-center gap-2 hover:gap-4 transition-all">
            Explore All Services <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial="initial"
              whileHover="hover"
              variants={{
                initial: { opacity: 0, scale: 0.9 },
                hover: { y: -5 }
              }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl glass border border-white/5 hover:bg-white/5 transition-all cursor-pointer group"
            >
              <motion.div 
                variants={{
                  hover: { 
                    scale: 1.1, 
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.5 }
                  }
                }}
                className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 mb-6 group-hover:bg-purple-500 group-hover:text-white transition-all shadow-lg shadow-transparent group-hover:shadow-purple-500/20"
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO at TechFlow",
      text: "NovaStream has completely transformed how we handle our infrastructure. The scaling is seamless and the performance is unmatched.",
      avatar: "https://i.pravatar.cc/150?u=sarah"
    },
    {
      name: "Marcus Chen",
      role: "Lead Developer at Innovate",
      text: "The developer experience is incredible. We were able to migrate our entire stack in less than a weekend. Highly recommended!",
      avatar: "https://i.pravatar.cc/150?u=marcus"
    },
    {
      name: "Elena Rodriguez",
      role: "Founder of GreenScale",
      text: "Finally a platform that cares about sustainability as much as performance. Their green data centers are a game changer for us.",
      avatar: "https://i.pravatar.cc/150?u=elena"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-12">
          <MessageSquare className="w-12 h-12 text-purple-500 mx-auto mb-6 opacity-50" />
          <h2 className="text-3xl md:text-4xl font-bold font-display">Trusted by <span className="text-gradient">Industry Leaders</span></h2>
        </div>

        <div className="relative h-[300px] md:h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0"
            >
              <p className="text-xl md:text-2xl italic text-gray-300 mb-10 leading-relaxed">
                "{testimonials[active].text}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img 
                  src={testimonials[active].avatar} 
                  alt={testimonials[active].name} 
                  className="w-12 h-12 rounded-full border-2 border-purple-500"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <div className="font-bold">{testimonials[active].name}</div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">{testimonials[active].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-3 h-3 rounded-full transition-all ${active === i ? 'bg-purple-500 w-8' : 'bg-gray-700'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 font-display">Ready to <br /><span className="text-purple-500">get started?</span></h2>
          <p className="text-gray-400 mb-12 text-lg">
            Have questions about our platform or need a custom solution? Our team is here to help you scale your vision.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-purple-500 shrink-0">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold mb-1">Global Headquarters</div>
                <div className="text-gray-400 text-sm">123 Tech Plaza, San Francisco, CA 94107</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-purple-500 shrink-0">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold mb-1">Email Us</div>
                <div className="text-gray-400 text-sm">hello@novastream.io</div>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-10 rounded-[2rem] border border-white/10 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Message</label>
              <textarea 
                rows={4} 
                required
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                placeholder="How can we help you?"
              />
            </div>
            
            <button 
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl font-bold transition-all relative overflow-hidden flex items-center justify-center gap-2 ${
                isSuccess ? 'bg-green-500 text-white' : 'bg-purple-600 hover:bg-purple-500 text-white'
              }`}
            >
              {isSubmitting && (
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
              )}
              {isSubmitting ? 'Sending...' : isSuccess ? 'Message Sent!' : 'Send Message'}
              {!isSubmitting && !isSuccess && <ArrowRight className="w-5 h-5" />}
              {isSuccess && <CheckCircle2 className="w-5 h-5" />}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="relative py-20 bg-[#030303] overflow-hidden">
      {/* Animated Wave Effect */}
      <div className="absolute top-0 left-0 w-full h-24 -translate-y-1/2 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <motion.path
            animate={{
              d: [
                "M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,186.7C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,181.3C672,192,768,160,864,138.7C960,117,1056,107,1152,122.7C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,186.7C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            fill="#030303"
          />
          <motion.path
            animate={{
              d: [
                "M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              ]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            fill="rgba(168, 85, 247, 0.05)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
                <Cpu className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter">NOVASTREAM</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              The next generation cloud platform for modern developers. Build, deploy, and scale with ease.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-purple-500 hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Product", links: ["Features", "Pricing", "Security", "Roadmap"] },
            { title: "Company", links: ["About Us", "Careers", "Blog", "Contact"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] }
          ].map((col, i) => (
            <div key={i}>
              <h4 className="font-bold mb-6">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
          <p>© 2026 NovaStream Inc. All rights reserved.</p>
          <p>Built with Passion for the Future.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const handleNavigation = () => {
    setIsNavigating(true);
    setTimeout(() => setIsNavigating(false), 800);
  };

  return (
    <div className={`min-h-screen ${isDark ? 'dark' : ''}`}>
      <LoadingBar isVisible={isNavigating} />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} onNavigate={handleNavigation} />
      
      <main>
        <Hero />
        <Features />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 glass rounded-full flex items-center justify-center shadow-2xl hover:bg-purple-500 transition-all group"
          >
            <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Page Load Animation Overlay */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-[100] bg-purple-600 pointer-events-none"
      />
    </div>
  );
}
