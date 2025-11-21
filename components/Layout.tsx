import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-beige text-black font-sans selection:bg-black selection:text-white">
      <main className="pt-16 md:pt-0 min-h-[100dvh] flex flex-col">
        {children}
      </main>
    </div>
  );
};