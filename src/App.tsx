import React from 'react';
import { 
  MapPin, 
  CreditCard, 
  Languages, 
  Droplets, 
  Zap, 
  ShieldCheck, 
  Clock, 
  ChevronRight,
  Star,
  CheckCircle2,
  Info
} from 'lucide-react';

export default function App() {
  const LOGO_URL = "https://lh3.googleusercontent.com/d/1WX6pYFFZnW2r2qrNnnN5zgFZ9jVxszhj";
  const TRUCK_URL = "https://lh3.googleusercontent.com/d/126aTA-B0Gj_zB8BB_tEdYuX95BgOvEQm";
  const BRUSH_URL = "https://lh3.googleusercontent.com/d/1iXmt7aW_WYF1gktkIJFzYIfb9KLpXXyK";

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Top Banner */}
      <div className="bg-blue-600 text-white py-2 px-4 text-center text-sm font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-x-8 gap-y-1">
          <span className="flex items-center gap-1.5">
            <CreditCard className="w-4 h-4" /> We accept all credit cards
          </span>
          <span className="flex items-center gap-1.5">
            <Languages className="w-4 h-4" /> ¡Se habla español!
          </span>
          <span className="hidden sm:inline opacity-75">|</span>
          <span className="flex items-center gap-1.5">
            <Zap className="w-4 h-4" /> Upgraded Equipment = Improved Wash Quality
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={LOGO_URL} 
              alt="Infinity Car Wash Logo" 
              className="h-12 w-12 rounded-lg object-contain bg-white" 
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-slate-900 uppercase leading-none">Infinity</span>
              <span className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase leading-none mt-1">Car Wash</span>
              <div className="flex flex-col mt-1 text-[10px] font-bold text-slate-500 leading-tight">
                <span>1050 S Cherry St, Glendale, CO</span>
                <span>Located next to Infinity Park</span>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <span>Features</span>
            <span>Why DIY?</span>
            <span>Pro-Tips</span>
            <div className="flex items-center gap-1.5 text-blue-600">
              <MapPin className="w-4 h-4" /> Glendale, CO
            </div>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-32 min-h-[80vh] flex items-center">
          <div className="absolute inset-0 z-0 opacity-70">
            <img 
              src={TRUCK_URL} 
              alt="Truck in wash bay" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg">
                  Rugby Town USA's Premier Wash
                </span>
                <h1 className="text-4xl sm:text-7xl font-black text-white tracking-tight leading-[1.1] mb-8 drop-shadow-md">
                  THE ULTIMATE <br />
                  <span className="text-blue-400">DIY DETAIL</span>
                </h1>
                <p className="text-lg sm:text-xl text-white leading-relaxed mb-10 max-w-2xl font-medium drop-shadow-sm">
                  Experience the perfect blend of professional-grade cleaning power and the personal touch that only you can provide. Our self-serve bays are designed for the enthusiast who believes that if you want it done right, you do it yourself.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid with Integrated Image */}
        <section id="features" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16 items-center mb-20">
              <div className="lg:w-1/2">
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
                  HIGH-PERFORMANCE <br />
                  <span className="text-blue-600">CLEANING POWER</span>
                </h2>
                <p className="text-slate-800 text-lg sm:text-xl leading-relaxed font-medium">
                  Our bays aren't just a hose and a bucket. We’ve engineered a multi-stage cleaning system to tackle everything from road grime to brake dust.
                </p>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="relative aspect-[16/10] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
                  <img 
                    src={TRUCK_URL} 
                    alt="Truck Wash Detail" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-slate-100 shadow-lg hidden sm:block">
                    <p className="text-slate-900 font-bold text-sm flex items-center gap-2">
                      <Zap className="w-4 h-4 text-blue-600" /> Commercial-grade pressure for every bay
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                { title: "High-Pressure Rinse", desc: "Commercial-grade pressure to strip away loose dirt and debris without breaking a sweat.", icon: Zap },
                { title: "Active Pre-Soak", desc: "A specialized formula that penetrates and lifts stubborn grime before you even touch the paint.", icon: Droplets },
                { title: "Foaming Bubble Brush", desc: "Thick, lubricating suds paired with soft-tipped bristles to safely scrub away road film.", icon: Star },
                { title: "Engine & Tire Degreaser", desc: "Extra-strength cleaning power specifically for your rims and wheel wells.", icon: ShieldCheck },
                { title: "Triple-Foam Conditioner", desc: "A vibrant, pH-balanced wax treatment that enhances shine and adds a layer of protection.", icon: CheckCircle2 },
                { title: "Spot-Free Finish", desc: "A final rinse using deionized, filtered water to ensure your car dries perfectly clear.", icon: Star },
              ].map((feature, idx) => (
                <div 
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-100">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                  <p className="text-slate-800 leading-relaxed font-medium">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose DIY with Enhanced Image */}
        <section id="why-diy" className="py-20 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <div className="flex-1 order-2 lg:order-1">
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-8 leading-tight">
                  WHY CHOOSE <br />
                  <span className="text-blue-600">DIY BAYS?</span>
                </h2>
                <blockquote className="border-l-8 border-blue-600 pl-6 mb-12 italic text-xl sm:text-2xl text-slate-900 font-serif font-medium">
                  "There is a unique satisfaction in seeing your reflection in a hood you polished yourself."
                </blockquote>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { title: "Precision Control", desc: "Spend extra time on the wheels or the roof—you decide where the focus goes.", icon: CheckCircle2 },
                    { title: "Safe & Gentle", desc: "You control the pressure and the contact, ensuring your paint stays pristine.", icon: ShieldCheck },
                    { title: "Oversize Access", desc: "Our bays are tall and wide enough for lifted trucks, sprinters, and boats.", icon: ChevronRight },
                    { title: "24/7 Availability", desc: "Rain or shine, day or night, we’re open when your schedule allows.", icon: Clock },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="shrink-0 text-blue-600">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg">{item.title}</h4>
                        <p className="text-slate-800 font-medium leading-snug">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 order-1 lg:order-2 w-full">
                <div className="relative aspect-video rounded-[40px] overflow-hidden shadow-2xl border-8 border-slate-50">
                  <img 
                    src={BRUSH_URL} 
                    alt="Foaming brush in action" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5-Step Shine Guide with Background Image */}
        <section id="pro-tips" className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <img 
              src={BRUSH_URL} 
              alt="Background texture" 
              className="w-full h-full object-cover blur-sm" 
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <span className="text-blue-400 font-black tracking-[0.3em] uppercase text-xs mb-4 block">Expert Advice</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-6">
                PRO-TIP: THE 5-STEP SHINE
              </h2>
              <p className="text-blue-50 max-w-2xl mx-auto text-lg sm:text-xl font-medium">
                Follow our engineered process for a showroom-ready finish in minutes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { step: "01", title: "Start Low", desc: "Apply Tire & Engine cleaner to the wheels while they are cool." },
                { step: "02", title: "Top-Down", desc: "Always rinse from the roof down to ensure dirt flows off the vehicle." },
                { step: "03", title: "Soap Cycle", desc: "Use the High-Pressure Soap to loosen surface contaminants." },
                { step: "04", title: "Protect", desc: "Apply the Wax or Conditioner to bead water and repel future dust." },
                { step: "05", title: "Secret Sauce", desc: "Finish with the Spot-Free Rinse for a flawless, streak-free exit." },
              ].map((step, idx) => (
                <div key={idx} className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center text-center hover:bg-white/20 transition-colors">
                  <span className="text-5xl font-black text-blue-400/30 mb-4">{step.step}</span>
                  <h3 className="text-xl font-bold mb-3">{step.step === "05" ? "Secret Sauce" : step.title}</h3>
                  <p className="text-blue-50 text-sm leading-relaxed font-medium">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-8 leading-tight">
                  FIND US NEAR <br />
                  <span className="text-blue-600">RUGBY TOWN USA</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="text-center">
                      <h4 className="font-bold text-slate-900 text-xl">Our Location</h4>
                      <p className="text-slate-900 text-lg font-medium">1050 S Cherry St, Glendale, CO 80246</p>
                      <p className="text-blue-700 font-bold mt-1">Located next to Infinity Park</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div className="text-center">
                      <h4 className="font-bold text-slate-900 text-xl">Open 24/7</h4>
                      <p className="text-slate-900 text-lg font-medium">Day or night, rain or shine.</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-6">
                  <div className="p-6 rounded-3xl bg-blue-600 text-white shadow-xl flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                      <Languages className="w-5 h-5" />
                    </div>
                    <p className="font-black text-lg uppercase tracking-wider">¡Se habla español!</p>
                  </div>
                </div>
              </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-3 mb-6">
                <img 
                  src={LOGO_URL} 
                  alt="Logo" 
                  className="h-12 w-12 rounded-xl object-contain bg-white p-1 shadow-lg" 
                  referrerPolicy="no-referrer"
                />
                <span className="text-3xl font-black tracking-tighter uppercase">Infinity</span>
              </div>
              <p className="text-slate-300 leading-relaxed mb-8 font-medium">
                The ultimate DIY detailing experience in Glendale. Professional tools, personal precision.
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 shadow-inner">
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 shadow-inner">
                  <Info className="w-6 h-6" />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-16">
              <div>
                <h5 className="font-black mb-6 text-blue-400 uppercase tracking-[0.2em] text-[10px]">Sections</h5>
                <ul className="space-y-4 text-slate-300 text-sm font-bold">
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">Features</li>
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">Why DIY?</li>
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">Pro-Tips</li>
                </ul>
              </div>
              <div>
                <h5 className="font-black mb-6 text-blue-400 uppercase tracking-[0.2em] text-[10px]">Location</h5>
                <p className="text-slate-300 text-sm leading-relaxed font-bold">
                  1050 S Cherry St<br />
                  Glendale, CO 80246<br />
                  <span className="text-blue-400/80">Next to Infinity Park</span>
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h5 className="font-black mb-6 text-blue-400 uppercase tracking-[0.2em] text-[10px]">Payments</h5>
                <div className="flex items-center gap-3 text-slate-300 mb-4 font-bold">
                  <CreditCard className="w-5 h-5 text-blue-400" />
                  <span className="text-sm">All Cards Accepted</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 font-bold">
                  <Languages className="w-5 h-5 text-blue-400" />
                  <span className="text-sm">¡Se habla español!</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-6 text-slate-500 text-[10px] font-black uppercase tracking-widest">
            <p>© 2026 Infinity Car Wash. All rights reserved.</p>
            <div className="flex gap-8">
              <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
