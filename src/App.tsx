/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star, 
  ArrowRight,
  Stethoscope,
  Activity,
  HeartPulse,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Team', href: '#team' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-accent p-1.5 rounded-lg">
            <HeartPulse className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-serif font-bold tracking-tight text-accent">Zenith Chiropractic</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-600 hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-accent text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all shadow-sm">
            Schedule Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-accent" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden border-t border-slate-100"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-slate-700 hover:text-accent"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-accent text-white px-6 py-3 rounded-xl text-center font-semibold mt-2">
                Schedule Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 leading-[1.1] mb-6">
            Get personalized <br />
            <span className="italic text-accent">chiropractic care</span> <br />
            for better health.
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Zenith Chiropractic offers expert treatments to alleviate pain, improve mobility, and support a healthy lifestyle. Schedule a consultation today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-accent text-white px-8 py-4 rounded-full font-bold hover:opacity-90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
              Schedule <ArrowRight className="w-4 h-4" />
            </button>
            <button className="bg-white text-accent border border-slate-200 px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-all flex items-center justify-center">
              Learn More
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000" 
              alt="Serene landscape" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden lg:block">
            <div className="flex items-center gap-4">
              <div className="bg-emerald-100 p-3 rounded-full">
                <Users className="text-emerald-600 w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-accent">5,000+</p>
                <p className="text-xs text-slate-500">Patients Treated</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Spinal Adjustment",
      desc: "Precise manual adjustments to restore proper alignment and improve nervous system function.",
      image: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=600",
      icon: <Activity className="w-6 h-6" />
    },
    {
      title: "Sports Therapy",
      desc: "Specialized care for athletes to enhance performance, prevent injury, and speed up recovery.",
      image: "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&q=80&w=600",
      icon: <Stethoscope className="w-6 h-6" />
    },
    {
      title: "Wellness Care",
      desc: "Comprehensive solutions for optimal wellness through regular maintenance and lifestyle advice.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600",
      icon: <HeartPulse className="w-6 h-6" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Customized Chiropractic Care for <br />
            <span className="text-accent italic">Improved Spinal Well-being</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We provide a range of specialized services tailored to your unique needs, ensuring you receive the highest standard of care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={service.title}
              whileHover={{ y: -10 }}
              className="bg-accent-light rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm text-accent">
                  {service.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
                <button className="text-accent font-bold flex items-center gap-2 group">
                  Learn More <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const doctors = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Lead Chiropractor",
      creds: "D.C., CCSP",
      image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Dr. James Wilson",
      role: "Chiropractic Specialist",
      creds: "D.C., MS",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Dr. Elena Rodriguez",
      role: "Rehabilitation Specialist",
      creds: "D.C., PT",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="team" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Meet Our Team</h2>
            <p className="text-slate-600">Our expert chiropractors are dedicated to providing personalized care and helping you achieve your health goals.</p>
          </div>
          <button className="bg-white text-accent px-8 py-3 rounded-full font-bold border border-slate-200 hover:bg-slate-50 transition-all">
            View All Staff
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {doctors.map((doc) => (
            <div key={doc.name} className="group">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 shadow-lg">
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{doc.name}</h3>
              <p className="text-slate-500 font-medium mb-1">{doc.role}</p>
              <p className="text-xs font-bold text-accent/60 uppercase tracking-widest">{doc.creds}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "John Doe",
      title: "Marketing Manager, ABC Corp",
      text: "I had been suffering from chronic back pain for years, but thanks to Zenith Chiropractic, I finally found relief. Their personalized care and treatments have greatly improved my spine health and overall well-being. I highly recommend them!",
      rating: 5
    },
    {
      name: "Emily Chen",
      title: "Professional Athlete",
      text: "As an athlete, mobility is everything. The sports therapy here is top-notch. Dr. Mitchell really understands the mechanics of the body. I feel stronger and more flexible than ever.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-accent text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="100" cy="0" r="80" fill="white" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">What Our Patients Say</h2>
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/10"
            >
              <p className="text-xl italic mb-8 leading-relaxed text-slate-100">"{review.text}"</p>
              <div>
                <p className="font-bold text-lg">{review.name}</p>
                <p className="text-slate-400 text-sm">{review.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Get in Touch</h2>
            <p className="text-slate-600 mb-10 text-lg">
              Have questions or ready to book your first appointment? Fill out the form or reach us through our contact details.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm">
                  <MapPin className="text-accent w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Our Location</p>
                  <p className="text-slate-500">123 Wellness Way, Suite 100<br />Health City, HC 54321</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm">
                  <Phone className="text-accent w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Call Us</p>
                  <p className="text-slate-500">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm">
                  <Clock className="text-accent w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Working Hours</p>
                  <p className="text-slate-500">Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900">First Name</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl bg-accent-light border-none focus:ring-2 focus:ring-accent transition-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900">Last Name</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl bg-accent-light border-none focus:ring-2 focus:ring-accent transition-all" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900">Email Address</label>
                <input type="email" className="w-full px-5 py-4 rounded-2xl bg-accent-light border-none focus:ring-2 focus:ring-accent transition-all" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900">Message</label>
                <textarea rows={4} className="w-full px-5 py-4 rounded-2xl bg-accent-light border-none focus:ring-2 focus:ring-accent transition-all" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-accent text-white py-5 rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 py-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-accent p-1.5 rounded-lg">
                <HeartPulse className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tight text-accent">Zenith Chiropractic</span>
            </div>
            <p className="text-slate-500 max-w-sm mb-6">
              Providing professional, medical-grade chiropractic care to help our community live pain-free and healthy lives.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-accent mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-accent mb-6">Legal</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">HIPAA Compliance</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">© 2024 Zenith Chiropractic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-accent"><Phone className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-accent"><Mail className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-accent"><MapPin className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
