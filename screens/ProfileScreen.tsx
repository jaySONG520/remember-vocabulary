import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../App';

const ProfileScreen: React.FC = () => {
  const { userStats } = useAppContext();

  // Consistent tactile interaction class
  const cardInteract = "transition-all duration-200 cursor-pointer select-none active:shadow-none active:translate-y-[2px]";
  const itemInteract = "transition-all duration-200 cursor-pointer select-none active:bg-gray-100 active:translate-y-[1px]";

  return (
    // Full screen solid background, animate-enter for interaction
    <div className="min-h-screen bg-[#FDFCF8] pt-12 px-6 pb-32 animate-enter">
      
      {/* Header with Settings */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-text-main">Profile</h1>
        <Link 
            to="/settings" 
            className="size-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-text-main hover:bg-gray-50 transition-all duration-200 active:shadow-none active:translate-y-[1px]"
        >
            <span className="material-symbols-rounded">settings</span>
        </Link>
      </div>

      <div className="pt-4 pb-8 bg-white rounded-[32px] shadow-sm mb-6 border border-gray-50">
         <div className="flex flex-col items-center">
            <div className="relative mb-4 group cursor-pointer active:scale-95 transition-transform duration-200">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl group-hover:blur-2xl transition-all"></div>
                <img src="https://picsum.photos/id/64/200/200" alt="Profile" className="relative size-24 rounded-full border-4 border-white shadow-lg object-cover"/>
                <div className="absolute bottom-0 right-0 bg-primary border-2 border-white rounded-full p-1">
                    <span className="material-symbols-rounded text-white text-xs">edit</span>
                </div>
            </div>
            <h2 className="text-2xl font-bold text-text-main mb-1">Alex Chen</h2>
            <p className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wide">Level 3 Scholar</p>
         </div>

         {/* Stats Grid - Now Tactile */}
         <div className="grid grid-cols-3 gap-4 mt-8 px-4">
            <div className={`flex flex-col items-center p-3 rounded-2xl hover:bg-gray-50 ${itemInteract}`}>
                <span className="text-2xl font-bold text-text-main">{userStats.daysActive}</span>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">Streak</span>
            </div>
            <div className={`flex flex-col items-center p-3 rounded-2xl hover:bg-gray-50 relative ${itemInteract}`}>
                {/* Dividers (Visual only, pointer events none to not block click) */}
                <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gray-100 pointer-events-none"></div>
                <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-gray-100 pointer-events-none"></div>
                
                <span className="text-2xl font-bold text-text-main">{userStats.wordsLearned}</span>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">Learned</span>
            </div>
            <div className={`flex flex-col items-center p-3 rounded-2xl hover:bg-gray-50 ${itemInteract}`}>
                <span className="text-2xl font-bold text-text-main">98%</span>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">Accuracy</span>
            </div>
         </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-text-main mb-4">Achievements</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
            <div className={`min-w-[150px] bg-gradient-to-br from-[#FFF8E1] to-white p-5 rounded-3xl border border-yellow-100 shadow-sm flex flex-col items-start ${cardInteract}`}>
                <span className="text-3xl mb-3 bg-white size-10 rounded-full flex items-center justify-center shadow-sm">🔥</span>
                <h4 className="font-bold text-gray-800 text-sm">7 Day Streak</h4>
                <p className="text-[10px] text-gray-500 mt-1">Consistency is key</p>
            </div>
            <div className={`min-w-[150px] bg-gradient-to-br from-[#E3F2FD] to-white p-5 rounded-3xl border border-blue-100 shadow-sm flex flex-col items-start ${cardInteract}`}>
                <span className="text-3xl mb-3 bg-white size-10 rounded-full flex items-center justify-center shadow-sm">📚</span>
                <h4 className="font-bold text-gray-800 text-sm">Word Master</h4>
                <p className="text-[10px] text-gray-500 mt-1">100 words learned</p>
            </div>
             <div className={`min-w-[150px] bg-gray-50 p-5 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-start opacity-70 grayscale ${cardInteract}`}>
                <span className="text-3xl mb-3 bg-white size-10 rounded-full flex items-center justify-center shadow-sm">🏆</span>
                <h4 className="font-bold text-gray-800 text-sm">Expert</h4>
                <p className="text-[10px] text-gray-500 mt-1">Coming soon</p>
            </div>
        </div>

        <h3 className="text-lg font-bold text-text-main mb-4 mt-6">Weekly Activity</h3>
        <div className={`bg-white p-6 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-50 ${cardInteract}`}>
            <div className="flex justify-between items-end h-32 gap-3">
                {[40, 60, 30, 80, 50, 90, 45].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end items-center gap-2 group">
                        <div 
                            className={`w-full rounded-lg transition-all duration-500 group-hover:scale-y-105 ${i === 5 ? 'bg-primary shadow-lg shadow-primary/30' : 'bg-gray-100'}`} 
                            style={{height: `${h}%`}}
                        ></div>
                        <span className={`text-[10px] font-bold ${i === 5 ? 'text-primary' : 'text-gray-300'}`}>
                            {['M','T','W','T','F','S','S'][i]}
                        </span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;