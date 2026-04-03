import React, { useState, useEffect } from 'react';
import { SiteData } from '../types';
import { Save, LogOut, Layout, Heart, Image as ImageIcon, Calendar, Info, Globe, Trash2, Plus, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';

interface Wish {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}

interface DashboardProps {
  data: SiteData;
  onSave: (section: keyof SiteData, newData: any) => void;
  onLogout: () => void;
  onViewSite: () => void;
}

export default function Dashboard({ data, onSave, onLogout, onViewSite }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<keyof SiteData | 'guestbook'>('couple');
  const [localData, setLocalData] = useState<SiteData>(data);
  const [wishes, setWishes] = useState<Wish[]>([]);

  useEffect(() => {
    const savedWishes = localStorage.getItem('wedding_wishes');
    if (savedWishes) {
      setWishes(JSON.parse(savedWishes));
    }
  }, []);

  const saveWishes = (updatedWishes: Wish[]) => {
    setWishes(updatedWishes);
    localStorage.setItem('wedding_wishes', JSON.stringify(updatedWishes));
  };

  const handleDeleteWish = (id: string) => {
    if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบข้อความนี้?')) {
      const updatedWishes = wishes.filter(w => w.id !== id);
      saveWishes(updatedWishes);
    }
  };

  const handleEditWish = (id: string, field: 'name' | 'message', value: string) => {
    const updatedWishes = wishes.map(w => w.id === id ? { ...w, [field]: value } : w);
    saveWishes(updatedWishes);
  };

  const handleChange = (section: keyof SiteData, key: string, value: any) => {
    setLocalData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [key]: value
      }
    }));
  };

  const handleArrayChange = (section: keyof SiteData, key: string, index: number, value: string) => {
    const currentSection = localData[section] as any;
    const newArray = [...currentSection[key]];
    newArray[index] = value;
    handleChange(section, key, newArray);
  };

  const handleSaveClick = () => {
    if (activeTab === 'guestbook') {
      alert('ข้อมูล Guestbook ถูกบันทึกอัตโนมัติเมื่อมีการแก้ไข');
      return;
    }
    onSave(activeTab as keyof SiteData, localData[activeTab as keyof SiteData]);
    alert('บันทึกข้อมูลเรียบร้อยแล้ว!');
  };

  const tabs = [
    { id: 'couple', label: 'Hero Section', icon: Heart },
    { id: 'story', label: 'Our Story', icon: Info },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'details', label: 'Wedding Details', icon: Calendar },
    { id: 'guestbook', label: 'Guestbook', icon: MessageSquare },
  ];

  const renderFields = () => {
    switch (activeTab) {
      case 'couple':
        return (
          <div className="space-y-6">
            <Field label="Groom Name" value={localData.couple.groom} onChange={(v) => handleChange('couple', 'groom', v)} />
            <Field label="Bride Name" value={localData.couple.bride} onChange={(v) => handleChange('couple', 'bride', v)} />
            <Field label="Wedding Date (Text)" value={localData.couple.date} onChange={(v) => handleChange('couple', 'date', v)} />
            <Field label="Tagline" value={localData.couple.tagline} onChange={(v) => handleChange('couple', 'tagline', v)} />
            <Field label="Hero Image URL" value={localData.couple.heroImageUrl} onChange={(v) => handleChange('couple', 'heroImageUrl', v)} type="url" />
          </div>
        );
      case 'story':
        return (
          <div className="space-y-6">
            <Field label="Section Title" value={localData.story.title} onChange={(v) => handleChange('story', 'title', v)} />
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-gray-700">Story Paragraphs</label>
                <button
                  onClick={() => {
                    const newContent = [...localData.story.content, ''];
                    handleChange('story', 'content', newContent);
                  }}
                  className="text-sm bg-[#d4a373] text-white px-4 py-2 rounded-lg hover:bg-[#c39262] transition-all flex items-center gap-2"
                >
                  <Plus size={16} /> Add Paragraph
                </button>
              </div>
              {localData.story.content.map((p, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <textarea
                    value={p}
                    onChange={(e) => handleArrayChange('story', 'content', i, e.target.value)}
                    className="flex-1 px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#d4a373] outline-none min-h-[100px]"
                  />
                  <button
                    onClick={() => {
                      const newContent = localData.story.content.filter((_, idx) => idx !== i);
                      handleChange('story', 'content', newContent);
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    title="Remove Paragraph"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
            <Field label="Story Image URL" value={localData.story.imageUrl} onChange={(v) => handleChange('story', 'imageUrl', v)} type="url" />
            <Field label="Love Quote" value={localData.story.quote} onChange={(v) => handleChange('story', 'quote', v)} />
          </div>
        );
      case 'gallery':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-medium text-gray-700">Gallery Image URLs</label>
              <button
                onClick={() => {
                  const newImages = [...localData.gallery.images, ''];
                  handleChange('gallery', 'images', newImages);
                }}
                className="text-sm bg-[#d4a373] text-white px-4 py-2 rounded-lg hover:bg-[#c39262] transition-all flex items-center gap-2"
              >
                <Plus size={16} /> Add Image
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {localData.gallery.images.map((img, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    {img ? (
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <ImageIcon size={24} />
                      </div>
                    )}
                  </div>
                  <input
                    type="url"
                    value={img}
                    placeholder="https://example.com/image.jpg"
                    onChange={(e) => handleArrayChange('gallery', 'images', i, e.target.value)}
                    className="flex-1 px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#d4a373] outline-none"
                  />
                  <button
                    onClick={() => {
                      const newImages = localData.gallery.images.filter((_, idx) => idx !== i);
                      handleChange('gallery', 'images', newImages);
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    title="Remove Image"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'details':
        return (
          <div className="space-y-6">
            <Field label="Wedding Date" value={localData.details.date} onChange={(v) => handleChange('details', 'date', v)} />
            <Field label="Wedding Time" value={localData.details.time} onChange={(v) => handleChange('details', 'time', v)} />
            <Field label="Venue Name" value={localData.details.venue} onChange={(v) => handleChange('details', 'venue', v)} />
            <Field label="Address" value={localData.details.address} onChange={(v) => handleChange('details', 'address', v)} />
            <Field label="Google Maps Embed URL/Code" value={localData.details.mapUrl} onChange={(v) => handleChange('details', 'mapUrl', v)} type="textarea" />
            <Field label="Dress Style" value={localData.details.dressStyle} onChange={(v) => handleChange('details', 'dressStyle', v)} />
            <Field label="Dress Theme" value={localData.details.dressTheme} onChange={(v) => handleChange('details', 'dressTheme', v)} />
          </div>
        );
      case 'guestbook':
        return (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-medium text-gray-700">Manage Guestbook Messages</label>
              <span className="text-sm text-gray-400">{wishes.length} messages</span>
            </div>
            <div className="space-y-6">
              {wishes.map((wish) => (
                <div key={wish.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-400 uppercase mb-1">Name</label>
                        <input
                          type="text"
                          value={wish.name}
                          onChange={(e) => handleEditWish(wish.id, 'name', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-100 focus:ring-2 focus:ring-[#d4a373] outline-none font-serif text-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-400 uppercase mb-1">Message</label>
                        <textarea
                          value={wish.message}
                          onChange={(e) => handleEditWish(wish.id, 'message', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-100 focus:ring-2 focus:ring-[#d4a373] outline-none min-h-[80px]"
                        />
                      </div>
                    </div>
                    <div className="ml-4 flex flex-col items-end gap-2">
                      <span className="text-[10px] text-gray-400 whitespace-nowrap">
                        {format(wish.timestamp, 'MMM d, yyyy HH:mm')}
                      </span>
                      <button
                        onClick={() => handleDeleteWish(wish.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete Message"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {wishes.length === 0 && (
                <div className="text-center py-12 text-gray-400 italic">
                  No messages found in the guestbook.
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-serif text-[#5c4033] flex items-center gap-2">
            <Layout className="text-[#d4a373]" /> Admin Panel
          </h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-[#fdf8f5] text-[#d4a373] font-medium' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 space-y-2">
          <button
            onClick={onViewSite}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 transition-all"
          >
            <Globe size={20} /> View Site
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-serif text-[#5c4033] mb-2">
                {tabs.find(t => t.id === activeTab)?.label}
              </h2>
              <p className="text-gray-500">แก้ไขข้อมูลในส่วนนี้ และกดบันทึกเพื่ออัปเดตหน้าเว็บ</p>
            </div>
            <button
              onClick={handleSaveClick}
              className="flex items-center gap-2 bg-[#d4a373] text-white px-8 py-3 rounded-xl font-medium hover:bg-[#c39262] transition-all shadow-lg hover:shadow-xl"
            >
              <Save size={20} /> Save Changes
            </button>
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
          >
            {renderFields()}
          </motion.div>
        </div>
      </main>
    </div>
  );
}

function Field({ label, value, onChange, type = 'text' }: { label: string, value: string, onChange: (v: string) => void, type?: 'text' | 'url' | 'textarea' }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#d4a373] outline-none min-h-[100px]"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#d4a373] outline-none"
        />
      )}
    </div>
  );
}
