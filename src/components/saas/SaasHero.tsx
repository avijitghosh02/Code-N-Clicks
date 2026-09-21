import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";

export default function SaasHero() {
  return (
    <section className="relative py-20 lg:py-32 bg-brand-graphite border-b-2 border-brand-graphite overflow-hidden">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
              <Terminal className="w-4 h-4 text-brand-lime" />
              <span className="text-xs font-mono text-white/80 uppercase tracking-wider">SAAS DEVELOPMENT COMPANY</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
              SaaS Development Company Building SaaS Products That <span className="text-brand-lime">Scale.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/70 font-sans leading-relaxed max-w-2xl">
              You have the product idea. We help turn it into software customers can actually use, pay for and grow with. <br/><br/>
              Code N Clicks builds custom SaaS products with multi-tenant architecture, secure authentication, subscription billing, APIs and cloud infrastructure — from focused MVPs to full-scale SaaS platforms.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-lime text-brand-graphite font-extrabold rounded-full hover:bg-brand-lime/90 hover:scale-105 transition-all text-sm shadow-flat-lime"
              >
                Discuss Your SaaS Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-bold rounded-full hover:bg-white hover:text-brand-graphite transition-all text-sm"
              >
                View SaaS Work
              </Link>
            </div>
            <div className="pt-2">
              <p className="text-xs font-mono text-white/50 tracking-wider">
                SaaS MVPs • B2B SaaS • Multi-Tenant Platforms • SaaS Modernization
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-float">
            <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square bg-[#1e1e1e] border-2 border-white/10 rounded-2xl shadow-2xl overflow-hidden transform lg:rotate-2 hover:rotate-0 transition-transform duration-500 flex flex-col">
              {/* Fake Window Header */}
              <div className="h-10 bg-[#2d2d2d] border-b border-white/10 flex items-center px-4 gap-2 shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                <div className="ml-4 text-xs font-mono text-white/40">app.codenclicks.com</div>
              </div>
              
              {/* Fake SaaS Interface */}
              <div className="flex-1 p-4 flex gap-4 bg-brand-graphite/50 relative">
                {/* Sidebar */}
                <div className="w-1/4 h-full border-r border-white/5 space-y-3 pt-2">
                  <div className="h-4 w-3/4 bg-white/10 rounded"></div>
                  <div className="h-4 w-1/2 bg-white/5 rounded"></div>
                  <div className="h-4 w-2/3 bg-white/5 rounded"></div>
                  <div className="h-4 w-1/2 bg-white/5 rounded"></div>
                </div>
                
                {/* Main Content */}
                <div className="flex-1 space-y-4 pt-2">
                  <div className="flex justify-between items-center">
                    <div className="h-6 w-1/3 bg-brand-lime/80 rounded"></div>
                    <div className="h-6 w-16 bg-white/10 rounded-full"></div>
                  </div>
                  
                  {/* Metrics Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-20 bg-brand-blue/20 border border-brand-blue/30 rounded-lg p-3 flex flex-col justify-between">
                      <div className="h-3 w-1/2 bg-white/40 rounded"></div>
                      <div className="h-6 w-3/4 bg-white rounded"></div>
                    </div>
                    <div className="h-20 bg-brand-coral/20 border border-brand-coral/30 rounded-lg p-3 flex flex-col justify-between">
                      <div className="h-3 w-1/2 bg-white/40 rounded"></div>
                      <div className="h-6 w-3/4 bg-white rounded"></div>
                    </div>
                  </div>
                  
                  {/* Chart Area */}
                  <div className="h-32 bg-white/5 border border-white/10 rounded-lg relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand-lime/20 to-transparent"></div>
                    {/* Simulated chart bars */}
                    <div className="absolute bottom-0 left-0 w-full h-full flex items-end justify-between px-2 pb-2 opacity-50">
                      {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                        <div key={i} className="w-1/12 bg-brand-lime rounded-t-sm" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
