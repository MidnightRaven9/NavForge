import React from 'react';
import { HelpCircle, Code, Cpu, FileDown, Save } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const faqs = [
    {
      number: '01',
      title: 'What is NavForge?',
      desc: 'NavForge is a custom Android 4-button navigation icon studio. It allows developers, designers, and prompt engineers to design, customize, test, and export navigation bar icons with real-time interactive previews and AI generator prompt blocks.',
      icon: HelpCircle,
    },
    {
      number: '02',
      title: 'How do I use exported icons?',
      desc: 'You can download the raw SVG or copy the Jetpack Compose VectorDrawable XML snippet directly into your Android Studio project under `res/drawable/`. The generated XML uses standard Android vector attributes compatible with all Android API levels.',
      icon: Code,
    },
    {
      number: '03',
      title: 'Generate theme styles using AI?',
      desc: 'Yes! Click the "AI Theme Generator" button. Describe the aesthetic you want (e.g. "Cyberpunk neon synthwave"), and Gemini AI will generate a complete theme configuration with matching icon shapes and color palettes.',
      icon: Cpu,
    },
    {
      number: '04',
      title: 'What formats can I export?',
      desc: 'NavForge supports raw SVG bundles, PNG raster images, React JSX components, Android VectorDrawable XML, CSS stylesheets, and prompt blocks formatted for Midjourney, Vector AI, or AI Studio.',
      icon: FileDown,
    },
    {
      number: '05',
      title: 'Can I save my custom themes?',
      desc: 'Yes, your custom themes can be saved with one click under "Preset Theme Studio". Saved configurations persist in your browser local storage so you can load or delete them at any time.',
      icon: Save,
    },
  ];

  return (
    <section id="faq" className="w-full my-12 p-6 lg:p-10 rounded-3xl bg-[#141417] border border-white/10 space-y-6 lg:space-y-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2effff]/30 pb-4 lg:pb-6">
        <div>
          <span className="inline-block px-3 py-1 lg:px-4 lg:py-1.5 bg-[#0a0a0c] border border-[#2effff]/40 text-[#2effff] text-xs lg:text-sm font-mono-code font-bold uppercase tracking-wider mb-2 lg:mb-3">
            [ TERMINAL_INFO ]
          </span>
          <h2 className="font-syne text-2xl md:text-3xl lg:text-4xl font-extrabold text-white uppercase">
            FAQ // TERMINAL
          </h2>
        </div>
        <p className="text-xs sm:text-sm lg:text-base text-[#e0e0e6]/60 max-w-md lg:max-w-lg">
          Everything you need to know about NavForge icon generation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {faqs.map(faq => (
          <div
            key={faq.number}
            className="p-5 lg:p-6 rounded-2xl bg-[#0a0a0c] border border-white/10 flex flex-col justify-between space-y-3 lg:space-y-4 relative overflow-hidden group hover:border-[#bc13fe] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-2xl lg:text-3xl font-black text-[#e0e0e6]/20 group-hover:text-[#bc13fe] transition-colors">
                {faq.number}
              </span>
              <div className="p-2 lg:p-2.5 rounded-xl bg-[#141417] border border-white/10 text-[#2effff] group-hover:scale-110 transition-transform">
                <faq.icon className="w-4 h-4 lg:w-5 lg:h-5" />
              </div>
            </div>
            <div>
              <h3 className="font-syne text-sm lg:text-base font-bold text-white mb-1 lg:mb-1.5 uppercase">{faq.title}</h3>
              <p className="text-xs lg:text-sm text-[#e0e0e6]/60 leading-relaxed">{faq.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

