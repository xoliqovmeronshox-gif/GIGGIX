import React from 'react';

export const Logo: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const dim = size === 'lg' ? 'w-32 h-32 text-6xl' : 'w-10 h-10 text-xl';
  
  return (
    <div className={`${dim} bg-yellow-400 rounded-full flex items-center justify-center border-4 border-black shadow-[0_0_15px_rgba(250,204,21,0.6)]`}>
      <span className="font-black text-black select-none">G</span>
    </div>
  );
};