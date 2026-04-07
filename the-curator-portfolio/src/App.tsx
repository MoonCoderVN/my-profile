import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layout, 
  Palette, 
  Code, 
  Zap, 
  Mail, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X,
  Dribbble,
  Linkedin,
  Instagram,
  Github
} from 'lucide-react';
import { PROJECTS, COMPETENCIES } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-on-surface/5">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-xl font-extrabold tracking-tighter font-headline">
          The Curator
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">
          {['Work', 'About', 'Journal'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-bold text-on-surface-variant hover:text-on-surface transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="px-6 py-2 bg-on-surface text-surface rounded-full text-sm font-bold hover:opacity-90 transition-opacity">
            Contact
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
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
            className="absolute top-full left-0 w-full bg-surface border-b border-on-surface/5 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Work', 'About', 'Journal', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-lg font-bold"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="pt-40 pb-24 px-6 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row items-center gap-16">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-64 h-64 md:w-96 md:h-96 shrink-0"
      >
        <div className="absolute inset-0 bg-accent/20 rounded-[2.5rem] rotate-6 -z-10" />
        <img 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
          alt="The Curator"
          className="w-full h-full object-cover rounded-[2.5rem] grayscale shadow-2xl"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-4 block">
            Digital Product Designer
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Crafting digital <br />
            <span className="opacity-30">silence through form.</span>
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl text-on-surface-variant max-w-xl leading-relaxed"
        >
          I am a multidisciplinary curator of digital experiences, focusing on high-end minimalist interfaces that prioritize human intent over technological noise.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex gap-4"
        >
          <button className="px-8 py-4 bg-on-surface text-surface rounded-full font-bold hover:scale-105 transition-transform">
            View Portfolio
          </button>
          <button className="px-8 py-4 bg-on-surface/5 text-on-surface rounded-full font-bold hover:bg-on-surface/10 transition-colors">
            Read Journal
          </button>
        </motion.div>
      </div>
    </div>
  </section>
);

const Philosophy = () => (
  <section id="about" className="py-32 bg-on-surface/[0.02]">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-20">
      <div className="md:w-1/3">
        <h2 className="text-3xl font-bold sticky top-32">The Philosophy</h2>
      </div>
      <div className="md:w-2/3 space-y-12">
        <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed italic border-l-4 border-accent pl-8 py-2">
          "Design is not the addition of features, but the careful removal of friction until only the essence remains."
        </blockquote>
        
        <div className="grid md:grid-cols-2 gap-12 text-on-surface-variant leading-loose">
          <p>
            With over a decade of experience in the luxury digital sector, I have learned that the most powerful interactions are the ones that feel invisible. My process begins with deep architectural research, understanding the structural logic before a single pixel is placed.
          </p>
          <p>
            I believe in Editorial Asymmetry—the idea that balance doesn't require symmetry. By utilizing negative space as a primary design element, I create breathing room for content, allowing the brand's true voice to resonate without distraction.
          </p>
          <p className="md:col-span-2">
            Every project is treated as a gallery exhibition. The interface is the frame, and the user's content is the masterpiece. My goal is to ensure the frame never outshines the art.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Competencies = () => {
  const getIcon = (name: string) => {
    switch(name) {
      case 'Layout': return <Layout className="w-6 h-6" />;
      case 'Palette': return <Palette className="w-6 h-6" />;
      case 'Code': return <Code className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      default: return <Layout className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-2 block">Capabilities</span>
        <h2 className="text-4xl font-bold">Core Competencies</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {COMPETENCIES.map((skill, idx) => (
          <motion.div
            key={skill.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`
              p-10 rounded-[2rem] flex flex-col justify-between transition-all hover:shadow-xl
              ${skill.size === 'large' ? 'md:col-span-2 md:row-span-2 bg-white border border-on-surface/5' : ''}
              ${skill.size === 'medium' ? 'md:col-span-2 bg-on-surface/[0.03]' : ''}
              ${skill.size === 'small' && !skill.highlight ? 'bg-on-surface/[0.06]' : ''}
              ${skill.highlight ? 'bg-accent text-on-surface' : ''}
            `}
          >
            <div className={`
              w-12 h-12 rounded-2xl flex items-center justify-center mb-8
              ${skill.highlight ? 'bg-on-surface/10' : 'bg-on-surface/5'}
            `}>
              {getIcon(skill.icon)}
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">{skill.title}</h3>
              <p className={`text-sm leading-relaxed ${skill.highlight ? 'opacity-80' : 'text-on-surface-variant'}`}>
                {skill.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const SelectedWorks = () => (
  <section id="work" className="py-32 bg-on-surface/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-end mb-16">
        <h2 className="text-4xl font-bold">Selected Works</h2>
        <a href="#" className="font-bold border-b-2 border-on-surface pb-1 hover:opacity-60 transition-opacity">
          All Projects
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {PROJECTS.map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className={`group cursor-pointer ${idx % 2 !== 0 ? 'md:mt-24' : ''}`}
          >
            <div className="overflow-hidden rounded-[2.5rem] mb-8 aspect-[4/3] bg-on-surface/10">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-bold tracking-widest uppercase text-accent">
              {project.category} • {project.year}
            </span>
            <h3 className="text-3xl font-bold mt-3 group-hover:translate-x-2 transition-transform duration-300">
              {project.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section className="py-40 px-6 max-w-7xl mx-auto">
    <div className="bg-white rounded-[3.5rem] p-12 md:p-24 flex flex-col md:flex-row gap-16 shadow-2xl shadow-on-surface/5">
      <div className="md:w-1/2 space-y-8">
        <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Let's build <br />
          <span className="text-accent">something quiet.</span>
        </h2>
        <p className="text-xl text-on-surface-variant leading-relaxed">
          Currently accepting new projects for Q3 2024. Reach out if you value intentionality and precision.
        </p>
        
        <div className="space-y-6 pt-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-on-surface/5 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <span className="font-bold">hello@thecurator.studio</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-on-surface/5 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="font-bold">Based in Copenhagen, Remote Worldwide</span>
          </div>
        </div>
      </div>
      
      <div className="md:w-1/2">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              placeholder="Name" 
              className="w-full bg-on-surface/5 border-none rounded-2xl p-5 focus:ring-2 focus:ring-accent transition-all"
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full bg-on-surface/5 border-none rounded-2xl p-5 focus:ring-2 focus:ring-accent transition-all"
            />
          </div>
          <textarea 
            placeholder="Tell me about your project..." 
            rows={4}
            className="w-full bg-on-surface/5 border-none rounded-2xl p-5 focus:ring-2 focus:ring-accent transition-all"
          />
          <button className="w-full py-5 bg-on-surface text-surface rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all">
            Send Inquiry
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-20 px-6 border-t border-on-surface/5">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
        <div className="text-xl font-extrabold tracking-tighter">The Curator</div>
        
        <div className="flex gap-10">
          {['Work', 'About', 'Services', 'Journal'].map((item) => (
            <a key={item} href="#" className="text-sm font-bold text-on-surface-variant hover:text-on-surface transition-colors">
              {item}
            </a>
          ))}
        </div>
        
        <div className="text-sm text-on-surface-variant">
          © 2024 The Curated Gallery. All rights reserved.
        </div>
      </div>
      
      <div className="flex justify-center gap-8 text-on-surface-variant">
        {[
          { icon: <Dribbble className="w-5 h-5" />, label: 'Dribbble' },
          { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn' },
          { icon: <Instagram className="w-5 h-5" />, label: 'Instagram' },
          { icon: <Github className="w-5 h-5" />, label: 'Github' }
        ].map((social) => (
          <a key={social.label} href="#" className="hover:text-on-surface transition-colors flex items-center gap-2 text-sm font-medium">
            {social.icon}
            <span className="hidden md:inline">{social.label}</span>
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-accent selection:text-on-surface">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Competencies />
        <SelectedWorks />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
