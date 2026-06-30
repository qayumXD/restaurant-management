import { ReactNode } from "react";
import Image from "next/image";
import { ChefHat } from "lucide-react";
import Link from "next/link";

const foodImages = [
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1481070555726-e2fe83477d4c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800"
];

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Side - Form Area */}
      <div className="w-full lg:w-[45%] flex flex-col px-8 py-8 md:px-16">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight mb-auto">
          <ChefHat className="w-7 h-7" />
          <span>RestoOS</span>
        </Link>
        
        <div className="flex-1 flex flex-col justify-center max-w-md w-full mx-auto py-12">
          {children}
        </div>
        
        <div className="mt-auto text-sm text-muted-foreground text-center lg:text-left">
          &copy; {new Date().getFullYear()} RestoOS Inc. All rights reserved.
        </div>
      </div>

      {/* Right Side - Masonry Grid */}
      <div className="hidden lg:flex w-[55%] bg-secondary p-8 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-primary/5 z-0" />
        <div className="grid grid-cols-3 gap-6 relative z-10 w-full max-w-3xl transform rotate-[-4deg] scale-110">
          {foodImages.map((src, i) => (
            <div 
              key={i} 
              className={`relative rounded-2xl overflow-hidden shadow-xl ${
                i % 3 === 0 ? "top-8" : i % 3 === 1 ? "-top-8" : "top-12"
              }`}
              style={{ aspectRatio: "3/4" }}
            >
              <Image 
                src={src} 
                alt="Delicious food" 
                fill 
                className="object-cover"
                sizes="(max-width: 1200px) 33vw, 25vw"
                priority={i < 4}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
