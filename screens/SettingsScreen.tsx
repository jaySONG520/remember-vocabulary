import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { THEMES } from '../constants';

const Toggle = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
  <div 
      onClick={onChange}
      className={`w-12 h-7 rounded-full flex items-center p-1 cursor-pointer transition-colors duration-300 ${checked ? 'bg-primary' : 'bg-gray-200'}`}
  >
      <div className={`size-5 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${checked ? 'translate-x-5' : 'translate-x-0'}`}></div>
  </div>
);

const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { currentTheme, setTheme } = useAppContext();
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  return (
    <div className="min-h-screen bg-background pt-8 px-6 pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="size-10 rounded-full bg-white shadow-sm flex items-center justify-center">
             <span className="material-symbols-rounded">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold text-text-main">Settings</h1>
      </div>

      <div className="flex flex-col gap-6">
        
        {/* Background Theme Selector */}
        <section>
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 ml-2">Appearance</h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 px-1">
                {THEMES.map(theme => (
                    <button 
                        key={theme.id}
                        onClick={() => setTheme(theme.id)}
                        className={`relative flex-shrink-0 w-24 h-32 rounded-2xl overflow-hidden border-2 transition-all ${currentTheme.id === theme.id ? 'border-primary ring-2 ring-primary/20 scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    >
                        {theme.type === 'image' ? (
                            <img src={theme.value} alt={theme.name} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full" style={{ backgroundColor: theme.value }}></div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-2">
                            <span className="text-[10px] font-bold text-white leading-tight">{theme.name}</span>
                        </div>
                        {currentTheme.id === theme.id && (
                            <div className="absolute top-2 right-2 size-5 bg-primary rounded-full flex items-center justify-center">
                                <span className="material-symbols-rounded text-white text-xs">check</span>
                            </div>
                        )}
                    </button>
                ))}
            </div>
        </section>

        <section>
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 ml-2">General</h3>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="p-4 flex justify-between items-center border-b border-gray-50">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-rounded text-text-muted">notifications</span>
                        <span className="text-text-main font-medium">Daily Reminders</span>
                    </div>
                    <Toggle checked={notifications} onChange={() => setNotifications(!notifications)} />
                </div>
                <div className="p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-rounded text-text-muted">volume_up</span>
                        <span className="text-text-main font-medium">Sound Effects</span>
                    </div>
                    <Toggle checked={sound} onChange={() => setSound(!sound)} />
                </div>
            </div>
        </section>

        <section>
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 ml-2">Account</h3>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <button className="w-full p-4 flex justify-between items-center border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-rounded text-text-muted">person</span>
                        <span className="text-text-main font-medium">Edit Profile</span>
                    </div>
                    <span className="material-symbols-rounded text-gray-300">chevron_right</span>
                </button>
                <button className="w-full p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-rounded text-text-muted">translate</span>
                        <span className="text-text-main font-medium">Language</span>
                    </div>
                    <span className="text-sm text-text-muted flex items-center gap-1">
                        English <span className="material-symbols-rounded text-gray-300">chevron_right</span>
                    </span>
                </button>
            </div>
        </section>

        <div className="mt-4 text-center">
            <p className="text-xs text-text-muted opacity-50">Healing Vocab v1.0.1</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
