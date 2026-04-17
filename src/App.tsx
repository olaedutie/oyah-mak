import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link,
  useNavigate
} from 'react-router-dom';
import { 
  Rocket, 
  CheckCircle2, 
  Activity, 
  Users, 
  Calendar, 
  ChevronRight, 
  Menu, 
  X, 
  LayoutDashboard,
  Zap,
  Target,
  BarChart3,
  MousePointerClick,
  Mail,
  Smartphone,
  MessageSquare,
  ArrowRight,
  LogOut,
  Settings as SettingsIcon,
  FileText,
  UserPlus
} from 'lucide-react';
import { cn } from './lib/utils';
import { useAuth } from './lib/AuthContext';
import { collection, addDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './lib/firebase';

// --- Shared Components ---

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost', size?: 'sm' | 'md' | 'lg' }>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'btn-primary-glass',
      secondary: 'bg-accent text-white hover:bg-accent/90',
      outline: 'btn-outline-glass',
      ghost: 'hover:bg-white/5 text-text-muted hover:text-text-main',
    };
    const sizes = {
      sm: 'px-4 py-1.5 text-sm',
      md: 'px-6 py-2.5',
      lg: 'px-8 py-3.5 text-lg',
    };
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-xl font-bold transition-all active:scale-[0.98] disabled:opacity-50',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signIn, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-glass-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black text-xl">
            O
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-text-main">OYAH <span className="text-primary italic">MARKETING</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-text-muted">
          <a href="#how-it-works" className="hover:text-text-main transition-colors">How it Works</a>
          <a href="#features" className="hover:text-text-main transition-colors">Features</a>
          <a href="#pricing" className="hover:text-text-main transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-text-main transition-colors">FAQ</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              {isAdmin && (
                <Button variant="outline" size="sm" onClick={() => navigate('/admin')}>
                  <LayoutDashboard className="mr-2 w-4 h-4" /> Admin
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => logout()}>Logout</Button>
              <Button size="sm">Dashboard</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => signIn()}>Login</Button>
              <Button size="sm" onClick={() => signIn()}>Start Free Trial</Button>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-xl"
          >
            <a href="#how-it-works" onClick={() => setIsOpen(false)}>How it Works</a>
            <a href="#features" onClick={() => setIsOpen(false)}>Features</a>
            <a href="#pricing" onClick={() => setIsOpen(false)}>Pricing</a>
            <a href="#faq" onClick={() => setIsOpen(false)}>FAQ</a>
            <hr />
            <Button onClick={() => signIn()}>Start Free Trial</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Landing Page Sections ---

const Hero = () => {
  const { signIn } = useAuth();
  return (
    <section className="pt-40 pb-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        <div className="flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest"
          >
            <Zap className="w-4 h-4" />
            <span>AI-Powered Automation for Creators</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl lg:text-8xl font-black leading-[1.05] tracking-tighter"
          >
            Automate Your <br />
            <span className="text-primary italic">Marketing.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-muted max-w-lg font-medium"
          >
            All-in-one platform to capture leads, run campaigns, and scale your business effortlessly without the technical overhead.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto" onClick={() => signIn()}>
              Start Free Trial <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Watch Demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center gap-10 text-xs font-bold uppercase tracking-widest text-text-muted/60"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Used by 1,000+ businesses
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 w-full max-w-2xl"
        >
          <div className="glass rounded-[2rem] p-6 shadow-2xl relative overflow-hidden">
             <div className="flex items-center justify-between mb-8 opacity-40">
               <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500/50" />
                 <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                 <div className="w-3 h-3 rounded-full bg-green-500/50" />
               </div>
               <div className="text-[10px] font-bold tracking-widest">OYAH-DASHBOARD-V2.AI</div>
             </div>
             
             <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-text-muted">New Leads Today</span>
                  <div className="text-3xl font-black">+142</div>
                  <div className="h-1 bg-white/10 rounded-full mt-4"><div className="h-full bg-primary w-[82%] rounded-full" /></div>
               </div>
               <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-text-muted">AI ROI</span>
                  <div className="text-3xl font-black">3.8x</div>
                  <div className="h-1 bg-white/10 rounded-full mt-4"><div className="h-full bg-accent w-[94%] rounded-full" /></div>
               </div>
             </div>

             <div className="p-6 rounded-2xl bg-gradient-to-r from-accent/20 to-transparent border-l-4 border-accent">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold">Campaign Active</span>
                  <span className="bg-accent text-[8px] font-black px-2 py-0.5 rounded uppercase">AI Optimized</span>
                </div>
                <p className="text-xs text-text-muted">Auto-adjusting bids for maximum lead conversion across 3 channels.</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: "01", title: "Connect Business", desc: "One-click sync with your existing data platforms.", icon: Smartphone },
    { num: "02", title: "Automate Flow", desc: "AI builds your custom high-converting funnels.", icon: Zap },
    { num: "03", title: "Track & Scale", desc: "Watch your revenue multiply with real-time analytics.", icon: Activity },
  ];

  return (
    <section id="how-it-works" className="py-32 px-6 border-t border-white/5 bg-black/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-white/10">
        {steps.map((step, i) => (
          <div key={i} className="flex-1 flex items-center gap-8 p-12 lg:p-16 group">
            <div className="w-16 h-16 rounded-full glass flex items-center justify-center font-black text-2xl text-primary shrink-0 group-hover:scale-110 transition-transform">
              {step.num}
            </div>
            <div className="space-y-2">
              <h4 className="text-xl font-bold">{step.title}</h4>
              <p className="text-text-muted text-sm leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { title: "AI Campaign Builder", desc: "Generate high-converting email and ad copy with our custom-trained models.", icon: Zap, img: "marketing" },
    { title: "Lead Capture Funnels", desc: "Build specialized landing pages and popups designed for maximum lead growth.", icon: Target, img: "funnel" },
    { title: "Email & SMS Automation", desc: "Connect with your audience exactly when they need to hear from you.", icon: Mail, img: "automation" },
    { title: "Analytics Dashboard", desc: "Crystal clear visibility into your conversion rates and ROI.", icon: BarChart3, img: "data" },
  ];

  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-7xl mx-auto space-y-32">
        <div className="text-center mb-10">
          <h2 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4">Core Platform</h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium">Everything you need to automate your marketing engine and scale with precision.</p>
        </div>
        {features.map((feature, i) => (
          <div key={i} className={cn("flex flex-col gap-20 items-center", i % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row")}>
            <div className="flex-1 space-y-8">
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center shadow-xl">
                <feature.icon className="text-primary w-7 h-7" />
              </div>
              <h2 className="text-5xl font-black leading-tight tracking-tighter">{feature.title}</h2>
              <p className="text-xl text-text-muted leading-relaxed font-medium">{feature.desc}</p>
              <Button variant="outline" size="md">
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 w-full flex items-center justify-center">
               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 className="w-full aspect-video glass rounded-[3rem] p-4 shadow-2xl overflow-hidden"
               >
                 <img 
                    src={`https://picsum.photos/seed/${feature.img}/1200/800`} 
                    alt={feature.title} 
                    className="w-full h-full object-cover rounded-[2rem]" 
                    referrerPolicy="no-referrer"
                 />
               </motion.div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const PlatformCapabilities = () => {
  const capabilities = [
    { 
      title: "Omnichannel Orchestration", 
      desc: "Reach customers precisely where they are. From WhatsApp to LinkedIn, our AI synchronizes your brand voice across every touchpoint seamlessly.", 
      icon: MessageSquare, 
      img: "omnichannel",
      color: "bg-blue-500/20"
    },
    { 
      title: "Predictive Lead Scoring", 
      desc: "Stop chasing dead leads. Our machine learning algorithms identify high-intent prospects before they even click 'Buy'.", 
      icon: MousePointerClick, 
      img: "prediction",
      color: "bg-purple-500/20"
    },
    { 
      title: "Dynamic Content Injection", 
      desc: "Personalize every interaction. Our engine adjusts your website and email content in real-time based on visitor behavior and industry.", 
      icon: Users, 
      img: "segments",
      color: "bg-pink-500/20"
    }
  ];

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[160px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto space-y-40">
        <div className="text-center space-y-4">
          <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">Advanced Engine</span>
          <h2 className="text-5xl lg:text-7xl font-black tracking-tighter">Engineered for Growth</h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto font-medium">Beyond simple automation. We provide the intelligence your business needs to outperform the competition.</p>
        </div>

        <div className="space-y-32">
          {capabilities.map((item, i) => (
            <div key={i} className={cn("flex flex-col gap-20 items-center", i % 2 === 0 ? "lg:flex-row-reverse" : "lg:flex-row")}>
              <div className="flex-1 space-y-10">
                <div className={cn("w-16 h-16 rounded-[2rem] flex items-center justify-center shadow-inner", item.color)}>
                  <item.icon className="text-white w-8 h-8" />
                </div>
                <div className="space-y-6">
                  <h3 className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-none">{item.title}</h3>
                  <p className="text-xl text-text-muted leading-relaxed font-medium">{item.desc}</p>
                </div>
                <div className="pt-4 border-t border-glass-border flex items-center gap-10">
                  <div>
                    <p className="text-2xl font-black text-primary">99.9%</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Reliability</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-accent">24/7</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Monitoring</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[4rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative glass-card !p-3">
                    <img 
                      src={`https://picsum.photos/seed/${item.img}/1200/900`} 
                      alt={item.title} 
                      className="w-full h-auto rounded-[2.5rem] shadow-lg"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const tiers = [
    { name: "Starter", price: 0, features: ["500 Leads/mo", "Basic AI Automation", "Email Support", "1 Workspace"], cta: "Start Free Trial", popular: false },
    { name: "Pro", price: 49, features: ["Unlimited Leads", "Advanced AI Builder", "Priority Support", "5 Workspaces", "Custom Branding"], cta: "Get Started Pro", popular: true },
    { name: "Enterprise", price: "Custom", features: ["SSO & Security", "Dedicated Account Manager", "White-label API", "Unlimited Workspaces"], cta: "Contact Sales", popular: false },
  ];

  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <h2 className="text-5xl font-black tracking-tighter">Pricing for every stage</h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">Scale your automation as you grow with high-converting glassmorphism tech.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {tiers.map((tier, i) => (
            <div 
              key={i} 
              className={cn(
                "p-10 rounded-[2.5rem] flex flex-col gap-10 transition-all relative overflow-hidden",
                tier.popular ? "bg-white/10 glass border-primary scale-105 shadow-2x-primary" : "glass border-white/10"
              )}
            >
              {tier.popular && (
                <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-black px-6 py-2 uppercase tracking-[0.2em] rounded-bl-3xl">
                  Popular
                </div>
              )}
              <div className="space-y-4">
                <h3 className="text-2xl font-black uppercase tracking-widest text-text-muted">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black">{typeof tier.price === 'number' ? `$${tier.price}` : tier.price}</span>
                  {typeof tier.price === 'number' && <span className="text-lg opacity-40 font-bold">/mo</span>}
                </div>
              </div>
              <ul className="space-y-5 flex-1">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-4 text-sm font-medium text-text-muted">
                    <CheckCircle2 className={cn("w-5 h-5", tier.popular ? "text-primary" : "text-white/20")} /> {f}
                  </li>
                ))}
              </ul>
              <Button variant={tier.popular ? 'primary' : 'outline'} className="w-full h-14 rounded-2xl">
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadCapture = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'leads'), {
        email,
        status: 'new',
        created_at: new Date().toISOString(),
        source: 'final_cta'
      });
      setSuccess(true);
      setEmail('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'leads');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto glass rounded-[4rem] p-16 lg:p-24 text-center relative overflow-hidden shadow-2x-primary/10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="space-y-10 relative z-10">
          <h2 className="text-5xl lg:text-7xl font-black tracking-tighter">Ready to grow faster?</h2>
          <p className="text-2xl text-text-muted max-w-2xl mx-auto font-medium">
            Join thousands of founders who are automating their way to the top. No risk, no credit card required.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-6 max-w-xl mx-auto">
            {success ? (
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex items-center gap-4 glass bg-primary/10 px-8 py-4 rounded-3xl border border-primary/20">
                <CheckCircle2 className="text-primary w-6 h-6" /> <span className="font-bold">Check your inbox! You're in.</span>
              </motion.div>
            ) : (
              <>
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  className="w-full sm:flex-1 h-16 px-8 rounded-2xl bg-white/5 border border-white/10 text-text-main outline-none focus:ring-4 focus:ring-primary/20 transition-all font-bold"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Button variant="primary" size="lg" className="w-full sm:w-auto h-16 px-10 text-lg" disabled={loading}>
                  {loading ? 'Processing...' : 'Start Free Trial Now'}
                </Button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-glass-border bg-black/20">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12">
        <div className="col-span-2 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">O</div>
            <span className="text-xl font-black tracking-tighter">OYAH <span className="text-primary italic">MARKETING</span></span>
          </div>
          <p className="text-text-muted max-w-xs text-sm leading-relaxed">
            The next-generation automation platform for modern marketing teams. 
            Scale smarter, not harder.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-widest text-text-main">Product</h4>
          <ul className="space-y-2 text-sm text-text-muted">
            <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Demo</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Changelog</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-widest text-text-main">Company</h4>
          <ul className="space-y-2 text-sm text-text-muted">
            <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-widest text-text-main">Legal</h4>
          <ul className="space-y-2 text-sm text-text-muted">
            <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-glass-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-muted/40">
        <p>© 2026 Oyah Marketing. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-colors">Webflow</a>
        </div>
      </div>
    </footer>
  );
};

const AdminDashboard = () => {
  const { profile, isAdmin, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (!isAdmin) return <div className="p-20 text-center">Unauthorized</div>;

  const sidebarItems = [
    { id: 'overview', label: 'Analytics', icon: BarChart3 },
    { id: 'leads', label: 'Leads', icon: UserPlus },
    { id: 'cms', label: 'Content (CMS)', icon: FileText },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Sidebar */}
      <div className="w-64 bg-black/20 backdrop-blur-3xl border-r border-glass-border text-white flex flex-col pt-24">
        <div className="px-6 mb-8">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted/60">Main Menu</p>
        </div>
        <nav className="flex-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-6 py-4 text-xs font-bold uppercase tracking-widest transition-all",
                activeTab === item.id ? "bg-primary text-white" : "hover:bg-white/5 text-text-muted"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 pt-24 p-10 relative overflow-y-auto">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 -z-10" />
        
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tighter capitalize">{activeTab}</h1>
          <p className="text-text-muted font-medium">Manage your marketing system and insights.</p>
        </header>

        <div className="glass rounded-[2.5rem] p-10 min-h-[500px] shadow-2xl">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: 'Total Leads', val: '1,284', inc: '+12%', icon: UserPlus },
                { label: 'Conv. Rate', val: '4.2%', inc: '+0.5%', icon: Target },
                { label: 'Trial Stats', val: 'active', inc: '84%', icon: Zap },
                { label: 'Traffic', val: '48.2k', inc: '+22%', icon: Activity },
              ].map((stat, i) => (
                <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 space-y-4 group hover:bg-white/10 transition-colors">
                   <div className="flex items-center justify-between">
                     <div className="w-12 h-12 glass rounded-xl flex items-center justify-center">
                       <stat.icon className="w-6 h-6 text-primary" />
                     </div>
                     <span className="text-[10px] font-black text-green-400 bg-green-400/10 px-2 py-1 rounded tracking-widest">{stat.inc}</span>
                   </div>
                   <div>
                     <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-1">{stat.label}</p>
                     <p className="text-3xl font-black">{stat.val}</p>
                   </div>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'leads' && <LeadsManagement />}
          {activeTab === 'cms' && <div className="text-text-muted font-bold text-center py-20 uppercase tracking-widest text-xs">CMS Editor coming soon...</div>}
          {activeTab === 'settings' && <div className="text-text-muted font-bold text-center py-20 uppercase tracking-widest text-xs">Settings Manager coming soon...</div>}
        </div>
      </div>
    </div>
  );
};

const LeadsManagement = () => {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const q = query(collection(db, 'leads'), orderBy('created_at', 'desc'), limit(50));
        const snap = await getDocs(q).catch(err => {
            console.error(err);
            return { docs: [] };
        });
        setLeads(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-black tracking-tighter">Recent Leads</h3>
        <Button size="sm" variant="outline">Export CSV</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-text-muted">
              <th className="pb-6">Email Address</th>
              <th className="pb-6">Marketing Source</th>
              <th className="pb-6">Timestamp</th>
              <th className="pb-6">Lead Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading ? (
              <tr><td colSpan={4} className="py-20 text-center text-text-muted font-bold uppercase tracking-widest text-xs">Synchronizing database...</td></tr>
            ) : leads.length === 0 ? (
              <tr><td colSpan={4} className="py-20 text-center text-text-muted font-bold uppercase tracking-widest text-xs">No entries found.</td></tr>
            ) : leads.map((lead) => (
              <tr key={lead.id} className="text-sm group hover:bg-white/5 transition-colors">
                <td className="py-6 font-black">{lead.email}</td>
                <td className="py-6 text-text-muted font-medium">{lead.source || '-'}</td>
                <td className="py-6 text-text-muted font-medium">{new Date(lead.created_at).toLocaleDateString()}</td>
                <td className="py-6">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] uppercase font-black tracking-widest border border-primary/20">
                    {lead.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const LandingPage = () => (
  <>
    <Hero />
    <HowItWorks />
    <Features />
    <PlatformCapabilities />
    <Pricing />
    <LeadCapture />
  </>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

