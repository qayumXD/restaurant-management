import { ReactNode } from "react";

export default function POSLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-secondary/30">
      <main className="flex-1 overflow-hidden h-full">
        {children}
      </main>
    </div>
  );
}
