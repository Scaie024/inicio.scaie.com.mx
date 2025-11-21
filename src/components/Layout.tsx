import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-beige dark:bg-black text-black dark:text-beige font-sans selection:bg-black selection:text-white dark:selection:bg-beige dark:selection:text-black">
      <main className="pt-16 md:pt-0 min-h-[100dvh] flex flex-col">
        {children}
      </main>
    </div>
  );
};