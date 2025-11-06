import React, { useState, useEffect } from 'react';
import { X, ChevronDown, ExternalLink } from 'lucide-react';

const Navigation = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'What I Do', 'My Work', 'About Me', 'Resources', 'Get in Touch'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-blue-50/95 backdrop-blur-md text-gray-900 border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-light tracking-tight text-green-700">Portfolio</div>
        <div className="flex gap-8">
          {navItems.map(item => (
            <button key={item} onClick={() => onNavigate(item)} className={`text-sm font-normal transition-colors ${currentPage === item ? 'text-green-700 font-medium' : 'text-gray-700 hover:text-green-600'}`}>
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-6">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-center text-sm">
        <p className="text-blue-200 font-light">© 2025 All rights reserved</p>
        <div className="flex gap-6">
          <a href="#" className="text-blue-200 hover:text-white transition-colors font-light">Cookie Policy</a>
          <a href="#" className="text-blue-200 hover:text-white transition-colors font-light">Privacy Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

const HomePage = ({ onNavigate }) => {
  return (
    <div className="pt-0 min-h-screen" style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #93c5fd 100%)' }}>
      <section className="min-h-screen relative overflow-hidden flex items-center">
        <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] rounded-full blur-3xl opacity-20" style={{ background: 'radial-gradient(circle, #10b981, transparent)' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-15" style={{ background: 'radial-gradient(circle, #fbbf24, transparent)' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 py-32 relative z-10 w-full">
          <h1 className="text-7xl font-light leading-[1.1] mb-8 text-gray-900">Digital products that matter,<br />crafted by people who care.</h1>
          <p className="text-xl text-gray-700 leading-relaxed max-w-lg font-light mb-8">Since 2014, building Web and Mobile experiences with industry leaders and next-gen disruptors.</p>
          
          <div className="absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-6">
            {['vodafone', 'rubrik', 'OneSignal', 'glean', 'salesforce', 'vmware'].map((logo, i) => (
              <div key={i} className="bg-white/60 backdrop-blur-sm px-6 py-3 rounded-lg border border-green-200 hover:bg-white hover:border-green-500 hover:shadow-lg transition-all">
                <span className="text-gray-900 font-normal text-lg">{logo}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-white/70 backdrop-blur-md border border-green-200 rounded-2xl p-4 flex gap-4 items-center hover:bg-white hover:border-green-500 hover:shadow-xl transition-all cursor-pointer max-w-md">
            <div className="w-24 h-24 rounded-xl flex-shrink-0 bg-gradient-to-br from-green-100 to-yellow-100"></div>
            <div>
              <p className="text-xs text-green-700 uppercase tracking-wider mb-1 font-medium">AMIGO CASE STUDY</p>
              <p className="text-gray-900 font-normal">Designing a brand-new Telecom operator</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const WhatIDoPage = ({ onNavigate }) => {
  const [activeWord, setActiveWord] = useState(0);
  const words = ['Product', 'Design', 'Engineering'];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-0 min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100">
      <section className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100 relative overflow-hidden flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-32 relative z-10 w-full">
          <h1 className="text-7xl font-light leading-[1.1] text-gray-900">More than a decade<br />crafting future-proof<br />digital experiences</h1>
        </div>
      </section>

      <section className="py-8 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-16 mb-32">
            {[
              { title: 'Build from Scratch', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.' },
              { title: 'Transform What Exists', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
              { title: 'Scale What Works', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col h-full group cursor-pointer">
                <div className="mb-6">
                  <div className="w-12 h-1 bg-gradient-to-r from-green-500 to-green-600 mb-4 group-hover:w-20 transition-all duration-300"></div>
                  <h3 className="text-3xl font-light text-gray-900 mb-4 group-hover:text-green-700 transition-colors duration-300">{item.title}</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed font-light flex-grow">{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-6xl font-light text-gray-900 mb-4">The impact you can expect</h2>
          <div className="w-16 h-1 rounded-full mt-4 mb-20 bg-gradient-to-r from-green-500 to-green-600"></div>
          
          <div className="space-y-8">
            {[
              { title: 'Smooth integration', desc: 'We blend into your team workflows and processes, with full flexibility and shared goals. Constant collaboration and communication are the default.', icon: '→' },
              { title: 'Bias towards action', desc: 'We think critically and speak our minds, without playing internal politics. We don\'t just flag issues, we take action and solve them, whether we\'re asked to or not.', icon: '→' },
              { title: 'World-class quality', desc: 'We take our motto "good is not good enough" seriously. We craft products we\'re proud of, always aiming to have meaningful business impact.', icon: '→' },
              { title: 'AI-driven', desc: 'We use AI as a craft accelerator, amplifying our human creativity, and helping us build world-class products, faster.', icon: '→' }
            ].map((item, i) => (
              <div key={i} className="border-b border-gray-300 pb-8 last:border-b-0 hover:bg-white/30 p-6 -mx-6 rounded-xl transition-all duration-300">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center flex-shrink-0 text-2xl text-green-700 font-light">
                    {item.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-normal text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-lg text-gray-700 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-green-100 via-blue-100 to-yellow-100 border-y border-green-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="h-20 flex items-center justify-center">
            <span className="text-5xl font-light text-gray-900 transition-opacity duration-500">{words[activeWord]}</span>
          </div>
        </div>
      </section>

      <section className="py-32 bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-6xl font-light text-gray-900 mb-4">Expertise at every step</h2>
          <div className="w-16 h-1 rounded-full mt-4 mb-24 bg-gradient-to-r from-yellow-500 to-yellow-600"></div>
          <div className="grid grid-cols-3 gap-20">
            <div>
              <h3 className="text-sm uppercase tracking-wider text-green-700 mb-8 font-medium">STRATEGY & PRODUCT</h3>
              <div className="space-y-4">
                <p className="text-2xl font-light text-gray-900">Product Vision & Roadmap</p>
                <p className="text-2xl font-light text-gray-900">Delivery Management</p>
              </div>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-green-700 mb-8 font-medium">DESIGN & RESEARCH</h3>
              <div className="space-y-4">
                <p className="text-2xl font-light text-gray-900">UX Design</p>
                <p className="text-2xl font-light text-gray-900">UI Design</p>
                <p className="text-2xl font-light text-gray-900">Research & Audits</p>
              </div>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-green-700 mb-8 font-medium">ENGINEERING</h3>
              <div className="space-y-4">
                <p className="text-2xl font-light text-gray-900">Web Development</p>
                <p className="text-2xl font-light text-gray-900">Mobile Development</p>
                <p className="text-2xl font-light text-gray-900">AI Engineering</p>
                <p className="text-2xl font-light text-gray-900">DevOps & Cloud</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-blue-50 via-blue-100 to-green-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <button onClick={() => onNavigate('My Work')} className="bg-gradient-to-r from-green-600 to-green-700 text-white px-12 py-5 rounded-full text-xl font-normal hover:from-green-500 hover:to-green-600 transition-all hover:scale-105 shadow-lg">
            View My Work
          </button>
        </div>
      </section>
    </div>
  );
};

const MyWorkPage = () => {
  const [filterCategory, setFilterCategory] = useState('All Industries');
  const [selectedOption, setSelectedOption] = useState('All');
  const [selectedWork, setSelectedWork] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const filterOptions = {
    'All Industries': ['All', 'AI', 'Cybersecurity', 'Fintech', 'HR Tech', 'Healthcare', 'Identity Management'],
    'All Collaterals': ['All', 'Blog Posts', 'Case Studies', 'Landing Pages', 'Email Campaigns', 'Social Media', 'Whitepapers'],
    'Executive': ['All', 'CEO Decks', 'Board Reports', 'Strategy Docs', 'Investor Pitches', 'Quarterly Reviews', 'Vision Statements']
  };

  const workItems = [
    { type: 'Blog', industry: 'Tech', category: 'AI' },
    { type: 'Deck', industry: 'Finance', category: 'Fintech' },
    { type: 'Landing Page', industry: 'Retail', category: 'Healthcare' },
    { type: 'Case Study', industry: 'Healthcare', category: 'Healthcare' },
    { type: 'Email Campaign', industry: 'Tech', category: 'AI' },
    { type: 'Whitepaper', industry: 'Finance', category: 'Fintech' },
    { type: 'Social Media', industry: 'Retail', category: 'HR Tech' },
    { type: 'Video Script', industry: 'Healthcare', category: 'Healthcare' },
    { type: 'Infographic', industry: 'Tech', category: 'Cybersecurity' },
  ];

  const filteredItems = selectedOption === 'All' ? workItems : workItems.filter(item => item.category === selectedOption);

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100">
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-7xl font-light leading-[1.1] mb-8 text-gray-900">My Work</h1>
        <div className="w-16 h-1 rounded-full mt-4 mb-12 bg-gradient-to-r from-green-500 to-green-600"></div>
        
        <div className="mb-12">
          <div className="relative inline-block mb-6">
            <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-3 px-8 py-4 rounded-full font-normal text-lg transition-all bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-500 hover:to-green-600 shadow-md">
              {filterCategory}
              <ChevronDown size={20} className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
            </button>
            {showDropdown && (
              <div className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-xl border border-green-100 py-2 min-w-[250px] z-10">
                {Object.keys(filterOptions).map((category) => (
                  <button key={category} onClick={() => { setFilterCategory(category); setSelectedOption('All'); setShowDropdown(false); }} className={`w-full text-left px-6 py-3 hover:bg-green-50 transition-colors font-normal text-gray-900 ${filterCategory === category ? 'bg-green-50 font-medium text-green-700' : ''}`}>
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex gap-3 flex-wrap">
            {filterOptions[filterCategory].map((option) => (
              <button key={option} onClick={() => setSelectedOption(option)} className={`px-5 py-2 rounded-full text-sm font-normal transition-all ${selectedOption === option ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-yellow-50 border border-yellow-200'}`}>
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-20">
          {filteredItems.map((item, i) => (
            <button key={i} onClick={() => setSelectedWork(item)} className="group">
              <div className="bg-white aspect-[4/3] rounded-xl p-8 flex flex-col justify-between transition-all group-hover:bg-gradient-to-br group-hover:from-green-50 group-hover:to-yellow-50 group-hover:shadow-xl border border-green-100 group-hover:border-green-300">
                <div className="text-sm font-medium text-green-700">{item.industry}</div>
                <div>
                  <h3 className="text-2xl font-normal text-gray-900 mb-2">{item.type}</h3>
                  <div className="flex items-center gap-2 text-gray-700">
                    <span className="text-sm font-light">View Project</span>
                    <ExternalLink size={16} />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedWork && (
        <div className="fixed inset-0 bg-blue-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-8">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto relative border border-green-200 shadow-2xl">
            <button onClick={() => setSelectedWork(null)} className="absolute top-6 right-6 p-2 hover:bg-green-50 rounded-full transition-colors">
              <X size={24} className="text-gray-900" />
            </button>
            <div className="p-12">
              <div className="text-sm font-medium text-green-700 mb-2">{selectedWork.industry}</div>
              <h2 className="text-4xl font-light text-gray-900 mb-8">{selectedWork.type}</h2>
              <div className="bg-gradient-to-br from-blue-50 to-green-50 aspect-video rounded-xl mb-8 flex items-center justify-center border border-green-200">
                <div className="text-center text-gray-700">
                  <div className="text-6xl mb-4">📄</div>
                  <p className="font-normal">{selectedWork.type} Preview</p>
                </div>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed font-light">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AboutMePage = () => (
  <div className="pt-20 min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100">
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-7xl font-light leading-[1.1] text-gray-900">About Me</h1>
      <div className="w-16 h-1 rounded-full mb-6 bg-gradient-to-r from-yellow-500 to-yellow-600"></div>
      <div className="grid grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-lg text-gray-700 leading-relaxed mb-6 font-light">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6 font-light">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
          <p className="text-lg text-gray-700 leading-relaxed font-light">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>
        </div>
        <div className="aspect-square rounded-2xl bg-gradient-to-br from-green-100 to-yellow-100 border border-green-200"></div>
      </div>
    </section>
  </div>
);

const ResourcesPage = () => {
  const [visibleItems, setVisibleItems] = useState(6);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [showDropdown, setShowDropdown] = useState(false);

  const filterOptions = ['All', 'One Pager', 'Assessment', 'Guides', 'Templates', 'Playbooks'];
  const resources = [
    { title: 'Lorem Ipsum Guide', type: 'Guides' },
    { title: 'Dolor Sit Amet', type: 'Templates' },
    { title: 'Consectetur Adipiscing', type: 'One Pager' },
    { title: 'Sed Do Eiusmod', type: 'Assessment' },
    { title: 'Tempor Incididunt', type: 'Playbooks' },
    { title: 'Ut Labore Dolore', type: 'Guides' },
    { title: 'Magna Aliqua', type: 'Templates' },
    { title: 'Enim Ad Minim', type: 'One Pager' },
  ];

  const filteredResources = selectedFilter === 'All' ? resources : resources.filter(item => item.type === selectedFilter);
  const visibleResources = filteredResources.slice(0, visibleItems + 2);

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100">
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-7xl font-light leading-[1.1] mb-8 text-gray-900">Resources</h1>
        <div className="w-16 h-1 rounded-full mt-4 mb-12 bg-gradient-to-r from-green-500 to-yellow-500"></div>
        <div className="mb-12">
          <div className="relative inline-block">
            <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-3 px-8 py-4 rounded-full font-normal text-lg transition-all bg-gradient-to-r from-yellow-500 to-yellow-600 text-white hover:from-yellow-400 hover:to-yellow-500 shadow-md">
              {selectedFilter}
              <ChevronDown size={20} className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
            </button>
            {showDropdown && (
              <div className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-xl border border-yellow-100 py-2 min-w-[200px] z-10">
                {filterOptions.map((option) => (
                  <button key={option} onClick={() => { setSelectedFilter(option); setShowDropdown(false); setVisibleItems(6); }} className={`w-full text-left px-6 py-3 hover:bg-yellow-50 transition-colors font-normal text-gray-900 ${selectedFilter === option ? 'bg-yellow-50 font-medium text-yellow-700' : ''}`}>
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {selectedFilter === 'All' && (
          <div className="grid grid-cols-2 gap-6 mb-16">
            {filteredResources.slice(0, 2).map((item, i) => (
              <div key={i} className="bg-white border border-green-200 rounded-2xl p-12 cursor-pointer hover:bg-gradient-to-br hover:from-green-50 hover:to-yellow-50 hover:shadow-xl hover:border-green-300 transition-all">
                <div className="text-sm font-medium text-green-700 mb-2">{item.type}</div>
                <h2 className="text-3xl font-light text-gray-900 mb-4">{item.title}</h2>
                <p className="text-gray-700 font-light">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-3 gap-6 mb-12">
          {visibleResources.slice(selectedFilter === 'All' ? 2 : 0).map((item, i) => (
            <div key={i} className="bg-white border border-green-200 rounded-xl p-8 cursor-pointer hover:bg-gradient-to-br hover:from-green-50 hover:to-yellow-50 hover:shadow-lg hover:border-green-300 transition-all">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-green-100 rounded-lg mb-4 border border-green-200"></div>
              <div className="text-sm font-medium text-green-700 mb-2">{item.type}</div>
              <h3 className="text-xl font-normal text-gray-900">{item.title}</h3>
            </div>
          ))}
        </div>

        {visibleItems < filteredResources.length - 2 && (
          <div className="text-center mb-20">
            <button onClick={() => setVisibleItems(prev => prev + 3)} className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-8 py-3 rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition-all shadow-md font-normal">
              Load More
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

const GetInTouchPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', howFound: '', challenge: '', engagement: '', timeline: '', investment: '' });
  const handleSubmit = (e) => { e.preventDefault(); console.log('Form submitted:', formData); };

  return (
    <div className="pt-0 min-h-screen" style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #93c5fd 100%)' }}>
      <div className="fixed top-1/4 right-1/4 w-[800px] h-[800px] rounded-full blur-3xl opacity-20 pointer-events-none" style={{ background: 'radial-gradient(circle, #10b981, transparent)' }}></div>
      <div className="fixed bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: 'radial-gradient(circle, #fbbf24, transparent)' }}></div>
      
      <section className="min-h-screen relative flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-32 relative z-10 w-full">
          <div className="grid grid-cols-2 gap-20">
            <div>
              <h1 className="text-7xl font-light mb-8 leading-[1.1] text-gray-900">Ready to chat?</h1>
              <p className="text-xl text-gray-700 mb-2 leading-relaxed font-light">Tell us a bit about your company, your goals, and how we can help.</p>
              <p className="text-xl text-gray-700 mb-12 leading-relaxed font-light">We will take care of the rest.</p>
              <div className="mb-16">
                <p className="text-gray-600 font-normal mb-1">Average response time</p>
                <p className="text-gray-900 text-lg font-light">2 to 8 business hours</p>
              </div>
              <div className="border-t border-gray-900/10 pt-8">
                <p className="text-gray-700 mb-2 font-light">Know someone who needs our help? <span className="underline cursor-pointer text-green-700 hover:text-green-600">Refer a client</span>, get rewarded.</p>
                <p className="text-gray-700 font-light">Are you looking for a job? <span className="underline cursor-pointer text-green-700 hover:text-green-600">Join our team</span>.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Name *" className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-green-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 focus:bg-white font-light" />
                <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Email *" className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-green-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 focus:bg-white font-light" />
              </div>
              <select value={formData.howFound} onChange={(e) => setFormData({ ...formData, howFound: e.target.value })} className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-green-200 rounded-xl text-gray-600 focus:outline-none focus:border-green-500 focus:bg-white font-light">
                <option value="">How did you get to know us? *</option>
                <option value="linkedin">LinkedIn</option>
                <option value="resume">Resume/Portfolio</option>
                <option value="referral">Referral</option>
                <option value="search">Search Engine</option>
                <option value="social">Social Media</option>
                <option value="other">Other</option>
              </select>
              <div>
                <textarea rows={5} value={formData.challenge} onChange={(e) => setFormData({ ...formData, challenge: e.target.value })} placeholder="How can we help? *" className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-green-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 focus:bg-white resize-none font-light" />
                <p className="text-xs text-gray-600 mt-2 text-right font-light">Upload is optional. Must be PDF, PNG or JPEG (max 4MB)</p>
              </div>
              <select value={formData.engagement} onChange={(e) => setFormData({ ...formData, engagement: e.target.value })} className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-green-200 rounded-xl text-gray-600 focus:outline-none focus:border-green-500 focus:bg-white font-light">
                <option value="">What type of engagement do you look for? *</option>
                <option value="quick-task">Quick Task/Consultation</option>
                <option value="project">Single Project</option>
                <option value="retainer">Monthly Retainer</option>
                <option value="strategic">Strategic Partnership</option>
              </select>
              <input type="text" value={formData.timeline} onChange={(e) => setFormData({ ...formData, timeline: e.target.value })} placeholder="Any key milestones or ideal start date? *" className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-green-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 focus:bg-white font-light" />
              <select value={formData.investment} onChange={(e) => setFormData({ ...formData, investment: e.target.value })} className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-green-200 rounded-xl text-gray-600 focus:outline-none focus:border-green-500 focus:bg-white font-light">
                <option value="">What is the expected investment range? *</option>
                <option value="under-5k">Under $5,000</option>
                <option value="5k-15k">$5,000 - $15,000</option>
                <option value="15k-50k">$15,000 - $50,000</option>
                <option value="50k-100k">$50,000 - $100,000</option>
                <option value="over-100k">$100,000+</option>
              </select>
              <button onClick={handleSubmit} className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl font-normal hover:from-green-500 hover:to-green-600 transition-all text-lg mt-4 shadow-lg">
                Submit My Project Brief →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case 'Home': return <HomePage onNavigate={setCurrentPage} />;
      case 'What I Do': return <WhatIDoPage onNavigate={setCurrentPage} />;
      case 'My Work': return <MyWorkPage />;
      case 'About Me': return <AboutMePage />;
      case 'Resources': return <ResourcesPage />;
      case 'Get in Touch': return <GetInTouchPage />;
      default: return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
      <Footer />
    </div>
  );
}