
import React, { useState, useContext, useCallback } from 'react';
import { LanguageContext } from '../App';
import { API } from '../api';

const AdminPage: React.FC = () => {
  const context = useContext(LanguageContext);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ user: '', pass: '' });
  const [activeTab, setActiveTab] = useState<'overview' | 'hero' | 'about' | 'services' | 'treatments' | 'equipment' | 'team' | 'pricing' | 'blog' | 'footer' | 'leads'>('overview');
  const [isSaving, setIsSaving] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');

  if (!context) return null;
  const { siteData, setSiteData, team, setTeam, leads, setLeads } = context;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.user === 'smile' && loginData.pass === 'smile2026') {
      setIsLoggedIn(true);
    } else {
      alert('წვდომა უარყოფილია!');
    }
  };

  const publishToCloud = async () => {
    setIsSaving(true);
    setSyncStatus('idle');
    try {
      await Promise.all([API.updateContent(siteData), API.updateTeam(team)]);
      setSyncStatus('success');
      setTimeout(() => setSyncStatus('idle'), 3000);
    } catch (e) {
      setSyncStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const editField = useCallback((path: string, value: any) => {
    setSiteData((prev: any) => {
      const next = JSON.parse(JSON.stringify(prev));
      const keys = path.split('.');
      let current = next;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return next;
    });
  }, [setSiteData]);

  const addTeamMember = () => {
    const newMember = {
      id: `tea-${Date.now()}`,
      name: { ka: 'ახალი ექიმი', en: 'New Doctor' },
      role: { ka: 'სპეციალისტი', en: 'Specialist' },
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800'
    };
    setTeam([...team, newMember]);
  };

  const deleteTeamMember = (id: string) => {
    if (window.confirm('დარწმუნებული ხართ?')) {
      setTeam(team.filter(m => m.id !== id));
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl w-full max-w-md text-center">
          <img src="https://framerusercontent.com/images/0RLn6DL4qHZwAL47gzRU28dnWk.png" className="h-10 mx-auto mb-10" alt="Logo" />
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="text" className="w-full p-5 bg-gray-50 rounded-2xl font-bold outline-none border border-transparent focus:border-[#005a5a] transition-all" placeholder="Username" onChange={e => setLoginData({...loginData, user: e.target.value})} />
            <input type="password" className="w-full p-5 bg-gray-50 rounded-2xl font-bold outline-none border border-transparent focus:border-[#005a5a] transition-all" placeholder="Password" onChange={e => setLoginData({...loginData, pass: e.target.value})} />
            <button className="w-full py-5 bg-[#005a5a] text-white font-black rounded-2xl uppercase tracking-widest hover:bg-black transition-all shadow-xl">Unlock CMS Console</button>
          </form>
          <p className="mt-8 text-gray-300 font-bold text-[10px] uppercase tracking-widest">Authorized Access Only • v2.0</p>
        </div>
      </div>
    );
  }

  const LangInput = ({ label, path, isTextArea = false }: { label: string, path: string, isTextArea?: boolean }) => {
    const getValue = (p: string) => {
      const keys = p.split('.');
      let current = siteData;
      for (const key of keys) {
        if (!current || current[key] === undefined) return "";
        current = current[key];
      }
      return current;
    };

    return (
      <div className="grid md:grid-cols-2 gap-8 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-all">
        <div className="space-y-3">
          <label className="text-[10px] font-black uppercase text-teal-600 tracking-[0.2em] ml-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" /> {label} (KA)
          </label>
          {isTextArea ? (
            <textarea value={getValue(`ka.${path}`)} onChange={e => editField(`ka.${path}`, e.target.value)} rows={4} className="w-full p-5 bg-gray-50 rounded-2xl font-medium border border-transparent focus:border-teal-500 outline-none transition-all resize-none" />
          ) : (
            <input value={getValue(`ka.${path}`)} onChange={e => editField(`ka.${path}`, e.target.value)} className="w-full p-5 bg-gray-50 rounded-2xl font-bold border border-transparent focus:border-teal-500 outline-none transition-all" />
          )}
        </div>
        <div className="space-y-3">
          <label className="text-[10px] font-black uppercase text-orange-600 tracking-[0.2em] ml-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" /> {label} (EN)
          </label>
          {isTextArea ? (
            <textarea value={getValue(`en.${path}`)} onChange={e => editField(`en.${path}`, e.target.value)} rows={4} className="w-full p-5 bg-gray-50 rounded-2xl font-medium border border-transparent focus:border-orange-500 outline-none transition-all resize-none" />
          ) : (
            <input value={getValue(`en.${path}`)} onChange={e => editField(`en.${path}`, e.target.value)} className="w-full p-5 bg-gray-50 rounded-2xl font-bold border border-transparent focus:border-orange-500 outline-none transition-all" />
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex font-sans">
      {/* SIDEBAR CMS */}
      <div className="w-72 bg-[#0a0a0a] flex flex-col fixed h-full z-[100] shadow-2xl">
        <div className="p-10 border-b border-white/5">
          <img src="https://framerusercontent.com/images/0RLn6DL4qHZwAL47gzRU28dnWk.png" className="h-6 brightness-0 invert" alt="Logo" />
          <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] mt-4">Enterprise Edition</p>
        </div>
        <nav className="flex-1 p-6 space-y-1 overflow-y-auto hide-scrollbar">
          {['overview', 'hero', 'about', 'services', 'treatments', 'equipment', 'team', 'pricing', 'blog', 'footer', 'leads'].map(id => (
            <button key={id} onClick={() => setActiveTab(id as any)} className={`w-full flex items-center gap-4 p-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all ${activeTab === id ? 'bg-[#005a5a] text-white shadow-lg' : 'text-white/30 hover:text-white hover:bg-white/5'}`}>
              <span className="w-1 h-1 rounded-full bg-current" />
              {id.toUpperCase()}
            </button>
          ))}
        </nav>
        <div className="p-8 border-t border-white/5 space-y-4">
          <button onClick={publishToCloud} disabled={isSaving} className={`w-full py-5 bg-orange-500 text-white font-black rounded-2xl uppercase tracking-widest text-[10px] shadow-xl hover:bg-orange-600 active:scale-95 transition-all flex items-center justify-center gap-3 ${isSaving ? 'animate-pulse' : ''}`}>
             {isSaving ? 'SYNCING...' : '🚀 PUBLISH GLOBAL'}
          </button>
          <button onClick={() => setIsLoggedIn(false)} className="w-full text-white/20 font-black uppercase text-[9px] hover:text-red-400 py-2 tracking-widest transition-colors">TERMINATE SESSION</button>
        </div>
      </div>

      {/* CMS CANVAS */}
      <div className="flex-1 ml-72 p-12 lg:p-24">
        <div className="max-w-5xl mx-auto space-y-16">
          
          <header className="flex justify-between items-end border-b border-gray-100 pb-12">
            <div className="space-y-4">
              <h2 className="text-7xl font-black text-gray-900 uppercase tracking-tighter leading-none">{activeTab}</h2>
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${syncStatus === 'success' ? 'bg-green-500' : 'bg-blue-500 animate-pulse'}`} />
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">CMS LIVE EDITOR MODE</span>
              </div>
            </div>
            {syncStatus === 'success' && <div className="bg-green-50 text-green-600 px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest animate-bounce">Data Synchronized!</div>}
          </header>

          <div className="space-y-12 pb-32">
            {activeTab === 'overview' && (
              <div className="grid md:grid-cols-3 gap-8 animate-in fade-in duration-700">
                <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 group hover:border-teal-500 transition-all">
                  <p className="text-[10px] font-black uppercase text-gray-400 mb-4 tracking-widest">Active Leads</p>
                  <p className="text-8xl font-black text-teal-600 tracking-tighter">{leads.length}</p>
                </div>
                <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 group hover:border-teal-500 transition-all">
                  <p className="text-[10px] font-black uppercase text-gray-400 mb-4 tracking-widest">Clinic Team</p>
                  <p className="text-8xl font-black text-gray-900 tracking-tighter">{team.length}</p>
                </div>
                <div className="bg-[#005a5a] p-12 rounded-[3.5rem] shadow-2xl text-white">
                  <p className="text-[10px] font-black uppercase text-white/40 mb-4 tracking-widest">System Health</p>
                  <p className="text-3xl font-black uppercase leading-tight">Optimized &<br/>Synchronized</p>
                </div>
              </div>
            )}

            {activeTab === 'hero' && (
              <div className="space-y-8 animate-in slide-in-from-bottom-5">
                <LangInput label="Hero Welcome" path="hero.welcome" />
                <LangInput label="Agency Brand Name" path="hero.agency" />
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-8 animate-in slide-in-from-bottom-5">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-widest ml-4">About Component (Home)</h4>
                <LangInput label="Short Title" path="aboutComp.title" />
                <LangInput label="Home Description" path="aboutComp.desc" isTextArea />
                
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-widest ml-4 mt-12">About Full Page</h4>
                <LangInput label="Page Main Title" path="aboutPage.heroTitle" />
                <LangInput label="Heritage Main Heading" path="aboutPage.historyMain" />
                <LangInput label="Director's Quote" path="aboutPage.historyQuote" isTextArea />
                <LangInput label="Detailed History Text" path="aboutPage.historyDesc" isTextArea />
              </div>
            )}

            {activeTab === 'services' && (
              <div className="space-y-12 animate-in slide-in-from-bottom-5">
                <LangInput label="Services Hero Title" path="servicesPage.heroTitle" />
                <LangInput label="Services Subtitle" path="servicesPage.heroSub" isTextArea />
                
                <div className="grid gap-12 mt-20">
                  {Object.keys(siteData.ka.servicesPage.items).map(key => (
                    <div key={key} className="bg-gray-50/50 p-10 rounded-[3.5rem] border border-gray-100 space-y-8">
                       <h5 className="text-2xl font-black uppercase text-teal-600 ml-4">{key} Section</h5>
                       <LangInput label="Service Heading" path={`servicesPage.items.${key}.title`} />
                       <LangInput label="Service Body" path={`servicesPage.items.${key}.desc`} isTextArea />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'treatments' && (
              <div className="space-y-8 animate-in slide-in-from-bottom-5">
                <LangInput label="Section Title" path="treatmentsComp.title" />
                <LangInput label="Description" path="treatmentsComp.desc" isTextArea />
              </div>
            )}

            {activeTab === 'equipment' && (
              <div className="space-y-8 animate-in slide-in-from-bottom-5">
                <LangInput label="Equipment Main Title" path="equipmentComp.title" />
                <LangInput label="Unit Label" path="equipmentComp.unit" />
              </div>
            )}

            {activeTab === 'team' && (
              <div className="space-y-10 animate-in slide-in-from-bottom-5">
                <div className="flex justify-between items-center px-4">
                  <h4 className="text-xs font-black uppercase text-gray-400 tracking-widest">Specialists Management</h4>
                  <button onClick={addTeamMember} className="px-8 py-3 bg-teal-600 text-white rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all">+ Add Member</button>
                </div>
                <div className="grid md:grid-cols-2 gap-10">
                  {team.map((member, idx) => (
                    <div key={member.id} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative group">
                      <button onClick={() => deleteTeamMember(member.id)} className="absolute top-6 right-6 w-10 h-10 bg-red-50 text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white">🗑️</button>
                      <div className="w-full aspect-square rounded-2xl overflow-hidden mb-8 bg-gray-50">
                        <img src={member.image} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div className="space-y-4">
                         <div className="grid grid-cols-2 gap-4">
                           <input value={member.name.ka} onChange={e => {
                             const nt = [...team]; nt[idx].name.ka = e.target.value; setTeam(nt);
                           }} className="p-4 bg-gray-50 rounded-xl font-black text-xs" placeholder="NAME KA" />
                           <input value={member.name.en} onChange={e => {
                             const nt = [...team]; nt[idx].name.en = e.target.value; setTeam(nt);
                           }} className="p-4 bg-gray-50 rounded-xl font-black text-xs" placeholder="NAME EN" />
                         </div>
                         <div className="grid grid-cols-2 gap-4">
                           <input value={member.role.ka} onChange={e => {
                             const nt = [...team]; nt[idx].role.ka = e.target.value; setTeam(nt);
                           }} className="p-4 bg-gray-50 rounded-xl font-bold text-[10px] uppercase text-teal-600" placeholder="ROLE KA" />
                           <input value={member.role.en} onChange={e => {
                             const nt = [...team]; nt[idx].role.en = e.target.value; setTeam(nt);
                           }} className="p-4 bg-gray-50 rounded-xl font-bold text-[10px] uppercase text-teal-600" placeholder="ROLE EN" />
                         </div>
                         <input value={member.image} onChange={e => {
                           const nt = [...team]; nt[idx].image = e.target.value; setTeam(nt);
                         }} className="w-full p-4 bg-gray-50 rounded-xl font-mono text-[9px] text-gray-400" placeholder="IMAGE URL" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="space-y-12 animate-in slide-in-from-bottom-5">
                <LangInput label="Pricing Hero Title" path="pricePage.heroTitle" />
                <LangInput label="Pricing Subtitle" path="pricePage.heroSub" />
                
                <div className="grid gap-12">
                   {siteData.ka.pricePage.categories.map((cat: any, cIdx: number) => (
                     <div key={cIdx} className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm space-y-8">
                        <div className="grid grid-cols-2 gap-6">
                           <input value={cat.name} onChange={e => {
                             const ns = JSON.parse(JSON.stringify(siteData)); ns.ka.pricePage.categories[cIdx].name = e.target.value; setSiteData(ns);
                           }} className="p-5 bg-teal-50 rounded-2xl font-black text-teal-600 uppercase" />
                           <input value={siteData.en.pricePage.categories[cIdx].name} onChange={e => {
                             const ns = JSON.parse(JSON.stringify(siteData)); ns.en.pricePage.categories[cIdx].name = e.target.value; setSiteData(ns);
                           }} className="p-5 bg-orange-50 rounded-2xl font-black text-orange-600 uppercase" />
                        </div>
                        <div className="space-y-3">
                           {cat.items.map((item: any, iIdx: number) => (
                             <div key={iIdx} className="grid grid-cols-3 gap-4 border-b border-gray-50 pb-2">
                               <input value={item.n} onChange={e => {
                                 const ns = JSON.parse(JSON.stringify(siteData)); ns.ka.pricePage.categories[cIdx].items[iIdx].n = e.target.value; setSiteData(ns);
                               }} className="p-3 bg-gray-50 rounded-xl font-bold text-xs" placeholder="SERVICE KA" />
                               <input value={siteData.en.pricePage.categories[cIdx].items[iIdx].n} onChange={e => {
                                 const ns = JSON.parse(JSON.stringify(siteData)); ns.en.pricePage.categories[cIdx].items[iIdx].n = e.target.value; setSiteData(ns);
                               }} className="p-3 bg-gray-50 rounded-xl font-bold text-xs" placeholder="SERVICE EN" />
                               <input value={item.p} onChange={e => {
                                 const ns = JSON.parse(JSON.stringify(siteData)); ns.ka.pricePage.categories[cIdx].items[iIdx].p = e.target.value; setSiteData(ns);
                               }} className="p-3 bg-teal-100 rounded-xl font-black text-xs text-center" placeholder="PRICE" />
                             </div>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>
              </div>
            )}

            {activeTab === 'blog' && (
              <div className="space-y-12 animate-in slide-in-from-bottom-5">
                <LangInput label="Blog Page Title" path="blogPage.title" />
                <LangInput label="Blog Subtitle" path="blogPage.subtitle" isTextArea />
                {Object.keys(siteData.ka.blogPage.posts).map(pid => (
                  <div key={pid} className="bg-white p-12 rounded-[3.5rem] border border-gray-100 space-y-8">
                     <p className="text-[10px] font-black text-teal-600 uppercase tracking-widest">ENTRY ID: {pid}</p>
                     <LangInput label="Article Heading" path={`blogPage.posts.${pid}.title`} />
                     <LangInput label="Summary Excerpt" path={`blogPage.posts.${pid}.excerpt`} isTextArea />
                     <div className="grid grid-cols-2 gap-8">
                       <input value={siteData.ka.blogPage.posts[pid].category} onChange={e => editField(`ka.blogPage.posts.${pid}.category`, e.target.value)} className="p-5 bg-gray-50 rounded-2xl font-black text-xs" placeholder="CATEGORY KA" />
                       <input value={siteData.en.blogPage.posts[pid].category} onChange={e => editField(`en.blogPage.posts.${pid}.category`, e.target.value)} className="p-5 bg-gray-50 rounded-2xl font-black text-xs" placeholder="CATEGORY EN" />
                     </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'footer' && (
              <div className="space-y-8 animate-in slide-in-from-bottom-5">
                <LangInput label="Clinic Address" path="common.address" />
                <LangInput label="Footer Brand Text" path="footer.desc" isTextArea />
                <LangInput label="Footer CTA Button" path="footer.btn" />
              </div>
            )}

            {activeTab === 'leads' && (
              <div className="bg-white rounded-[4rem] border border-gray-100 shadow-2xl overflow-hidden animate-in fade-in duration-700">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="p-10 text-[10px] font-black uppercase text-gray-400 tracking-widest">Patient Details</th>
                      <th className="p-10 text-[10px] font-black uppercase text-gray-400 tracking-widest">Medical Case</th>
                      <th className="p-10 text-[10px] font-black uppercase text-gray-400 tracking-widest text-center">Operation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {leads.length === 0 ? (
                      <tr><td colSpan={3} className="p-32 text-center text-gray-300 font-black uppercase text-xs tracking-widest">Vault is empty</td></tr>
                    ) : leads.map(l => (
                      <tr key={l.id} className="hover:bg-teal-50/20 transition-all">
                        <td className="p-10">
                          <p className="text-xl font-black text-gray-900">{l.name}</p>
                          <p className="text-sm font-bold text-teal-600 mt-1">{l.phone}</p>
                          <p className="text-[10px] text-gray-300 font-bold mt-2">{l.date}</p>
                        </td>
                        <td className="p-10">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Target: Dr. {l.doctor}</p>
                          <p className="text-sm font-medium text-gray-600 leading-relaxed">{l.concern}</p>
                        </td>
                        <td className="p-10 text-center">
                          <button onClick={() => API.deleteLead(l.id).then(() => setLeads(leads.filter(x => x.id !== l.id)))} className="px-6 py-3 bg-red-50 text-red-500 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all">Destroy</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
