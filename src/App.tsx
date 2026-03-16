/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Github, 
  Mail, 
  ExternalLink, 
  GraduationCap, 
  BookOpen, 
  Users, 
  Award, 
  Calendar,
  MapPin,
  FileText,
  ChevronRight,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';

// --- Types ---

interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  link?: string;
  type: 'Journal' | 'Conference' | 'Preprint';
  tags: string[];
}

interface Conference {
  id: string;
  name: string;
  role: 'Presenter' | 'Attendee' | 'Organizer' | 'Program Committee';
  location: string;
  date: string;
  link?: string;
}

interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

// --- Mock Data ---

const PUBLICATIONS: Publication[] = [
  {
    id: '1',
    title: 'Deep Learning for Scalable Quantum Systems',
    authors: ['Zhang San', 'Li Si', 'Wang Wu'],
    venue: 'Nature Communications',
    year: 2024,
    link: '#',
    type: 'Journal',
    tags: ['Quantum Computing', 'Deep Learning']
  },
  {
    id: '2',
    title: 'Efficient Neural Architecture Search via Reinforcement Learning',
    authors: ['Zhang San', 'Zhao Liu'],
    venue: 'ICML 2023',
    year: 2023,
    link: '#',
    type: 'Conference',
    tags: ['NAS', 'RL']
  },
  {
    id: '3',
    title: 'A Survey on Large Language Model Safety',
    authors: ['Zhang San', 'Chen Qi'],
    venue: 'arXiv preprint',
    year: 2023,
    link: '#',
    type: 'Preprint',
    tags: ['LLM', 'Safety']
  }
];

const CONFERENCES: Conference[] = [
  {
    id: '1',
    name: 'NeurIPS 2024',
    role: 'Program Committee',
    location: 'Vancouver, Canada',
    date: 'Dec 2024',
    link: 'https://neurips.cc'
  },
  {
    id: '2',
    name: 'ICML 2023',
    role: 'Presenter',
    location: 'Honolulu, USA',
    date: 'July 2023',
    link: 'https://icml.cc'
  },
  {
    id: '3',
    name: 'CVPR 2022',
    role: 'Attendee',
    location: 'New Orleans, USA',
    date: 'June 2022',
    link: 'https://cvpr.thecvf.com'
  }
];

const EXPERIENCES: Experience[] = [
  {
    id: '1',
    role: 'Research Intern',
    organization: 'Google DeepMind',
    period: '2023 - Present',
    description: 'Working on efficient training techniques for large-scale multimodal models.'
  },
  {
    id: '2',
    role: 'Graduate Research Assistant',
    organization: 'Tsinghua University',
    period: '2021 - 2023',
    description: 'Developed novel algorithms for graph neural networks and their applications in drug discovery.'
  }
];

// --- Components ---

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode; icon: any }) => (
  <div className="flex items-center gap-3 mb-8 border-b border-zinc-200 pb-2">
    <Icon className="w-5 h-5 text-zinc-500" />
    <h2 className="text-xl font-semibold tracking-tight text-zinc-800 uppercase text-sm tracking-widest">{children}</h2>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'Journal' | 'Conference'>('all');

  const filteredPubs = PUBLICATIONS.filter(p => activeTab === 'all' || p.type === activeTab);

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-zinc-900 font-sans selection:bg-zinc-200">
      {/* Navigation / Header */}
      <header className="sticky top-0 z-50 bg-[#F9F9F8]/80 backdrop-blur-md border-b border-zinc-100">
        <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-lg tracking-tighter">ZHANG SAN</div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500">
            <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
            <a href="#publications" className="hover:text-zinc-900 transition-colors">Publications</a>
            <a href="#conferences" className="hover:text-zinc-900 transition-colors">Conferences</a>
            <a href="#experience" className="hover:text-zinc-900 transition-colors">Experience</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:contact@example.com" className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
              <Mail className="w-4 h-4" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-24">
        
        {/* Hero Section */}
        <section id="about" className="grid md:grid-cols-[1fr_300px] gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold tracking-tight mb-6 leading-tight">
              PhD Student in <span className="text-zinc-400 italic font-serif">Artificial Intelligence</span>
            </h1>
            <p className="text-lg text-zinc-600 leading-relaxed mb-8 max-w-2xl">
              I am a final-year PhD student at Tsinghua University, advised by Prof. Li Si. 
              My research focuses on the intersection of <span className="text-zinc-900 font-medium">Quantum Computing</span> and 
              <span className="text-zinc-900 font-medium"> Deep Learning</span>. I am particularly interested in 
              developing scalable neural architectures that can leverage quantum advantages for complex optimization tasks.
            </p>
            
            <div className="flex flex-wrap gap-3 mb-10">
              {['Machine Learning', 'Quantum Algorithms', 'Neural Architecture Search', 'Optimization'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-white border border-zinc-200 rounded-full text-xs font-medium text-zinc-500">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-6">
              <button className="bg-zinc-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Download CV
              </button>
              <div className="flex items-center gap-4 text-zinc-400">
                <a href="#" className="hover:text-zinc-900 transition-colors flex items-center gap-1 text-sm">
                  <Globe className="w-4 h-4" /> Google Scholar
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-zinc-200 border-4 border-white shadow-xl">
              <img 
                src="https://picsum.photos/seed/academic/600/600" 
                alt="Zhang San" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg border border-zinc-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">Education</p>
                <p className="text-sm font-semibold">Tsinghua University</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Publications Section */}
        <section id="publications">
          <SectionTitle icon={BookOpen}>Selected Publications</SectionTitle>
          
          <div className="flex gap-4 mb-8">
            {(['all', 'Journal', 'Conference'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab 
                    ? 'bg-zinc-900 text-white shadow-md' 
                    : 'text-zinc-500 hover:bg-zinc-100'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {filteredPubs.map((pub, idx) => (
              <motion.div 
                key={pub.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-6 bg-white rounded-2xl border border-zinc-100 hover:border-zinc-300 hover:shadow-sm transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded ${
                        pub.type === 'Journal' ? 'bg-emerald-50 text-emerald-600' : 
                        pub.type === 'Conference' ? 'bg-blue-50 text-blue-600' : 'bg-zinc-50 text-zinc-600'
                      }`}>
                        {pub.type}
                      </span>
                      <span className="text-xs font-medium text-zinc-400">{pub.year}</span>
                    </div>
                    <h3 className="text-lg font-bold group-hover:text-zinc-600 transition-colors leading-snug">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-zinc-500">
                      {pub.authors.map((author, i) => (
                        <span key={author} className={author === 'Zhang San' ? 'text-zinc-900 font-bold underline decoration-zinc-300 underline-offset-4' : ''}>
                          {author}{i < pub.authors.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </p>
                    <p className="text-sm font-medium italic text-zinc-400">{pub.venue}</p>
                  </div>
                  <a 
                    href={pub.link} 
                    className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-zinc-900 transition-colors"
                  >
                    Paper <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Conferences Section */}
        <section id="conferences">
          <SectionTitle icon={Users}>Conference Participation</SectionTitle>
          <div className="grid md:grid-cols-3 gap-6">
            {CONFERENCES.map((conf, idx) => (
              <motion.div 
                key={conf.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-white rounded-2xl border border-zinc-100 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Calendar className="w-12 h-12" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">{conf.role}</p>
                <h3 className="font-bold text-lg mb-2">{conf.name}</h3>
                <div className="space-y-1 text-sm text-zinc-500">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3" /> {conf.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> {conf.date}
                  </div>
                </div>
                {conf.link && (
                  <a href={conf.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-zinc-900 hover:underline">
                    Website <ChevronRight className="w-3 h-3" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <SectionTitle icon={Award}>Experience & Honors</SectionTitle>
          <div className="space-y-12">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="grid md:grid-cols-[200px_1fr] gap-8">
                <div className="text-sm font-bold text-zinc-400 uppercase tracking-widest pt-1">
                  {exp.period}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <p className="text-zinc-500 font-medium">{exp.organization}</p>
                  <p className="text-zinc-600 leading-relaxed max-w-2xl">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-24 pb-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm text-zinc-400">
            © 2024 Zhang San. Built with React & Tailwind.
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-zinc-900 transition-colors">Twitter</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">GitHub</a>
          </div>
        </footer>

      </main>
    </div>
  );
}
