import React from 'react';
import { MousePointer, Sliders, Download, Smartphone } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Choose Icon Geometry',
      desc: 'Select shapes independently for Back, Home, Recents, and Keyboard buttons or load a preset theme (Stock Android 15, Cyberpunk, Material You, Retro Arcade).',
      icon: MousePointer,
    },
    {
      number: '02',
      title: 'Tune Dimensions & Styling',
      desc: 'Adjust stroke weight, icon gap, rotation, color gradients, ambient glow blur, and frosted glass bar backgrounds in real time.',
      icon: Sliders,
    },
    {
      number: '03',
      title: 'Test Live Phone Interactions',
      desc: 'Click navigation buttons inside the interactive phone frame to test tactile feedback, screen transitions, and recents switcher logic.',
      icon: Smartphone,
    },
    {
      number: '04',
      title: 'Export SVG, React & Prompts',
      desc: 'Download high-precision vector SVG bundles, Jetpack Compose XML, or copy prompt blocks for AI Studio generator workflows.',
      icon: Download,
    },
  ];

  return (
    <section id="how-it-works" className="w-full my-12 p-6 lg:p-10 rounded-3xl bg-[#141417] border border-white/10 space-y-6 lg:space-y-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2effff]/30 pb-4 lg:pb-6">
        <div>
          <span className="inline-block px-3 py-1 lg:px-4 lg:py-1.5 bg-[#0a0a0c] border border-[#2effff]/40 text-[#2effff] text-xs lg:text-sm font-mono-code font-bold uppercase tracking-wider mb-2 lg:mb-3">
            [ PROTOCOL_DOCS ]
          </span>
          <h2 className="font-syne text-2xl md:text-3xl lg:text-4xl font-extrabold text-white uppercase">
            HOW NAVFORGE WORKS
          </h2>
        </div>
        <p className="text-xs sm:text-sm lg:text-base text-[#e0e0e6]/60 max-w-md lg:max-w-lg">
          A full-featured design workbench for creating custom Android 4-button navigation bars for modern mobile apps, custom ROMs, and AI Studio prototypes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {steps.map(s => (
          <div
            key={s.number}
            className="p-5 lg:p-6 rounded-2xl bg-[#0a0a0c] border border-white/10 flex flex-col justify-between space-y-3 lg:space-y-4 relative overflow-hidden group hover:border-[#bc13fe] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-2xl lg:text-3xl font-black text-[#e0e0e6]/20 group-hover:text-[#bc13fe] transition-colors">
                {s.number}
              </span>
              <div className="p-2 lg:p-2.5 rounded-xl bg-[#141417] border border-white/10 text-[#2effff] group-hover:scale-110 transition-transform">
                <s.icon className="w-4 h-4 lg:w-5 lg:h-5" />
              </div>
            </div>
            <div>
              <h3 className="font-syne text-sm lg:text-base font-bold text-white mb-1 lg:mb-1.5 uppercase">{s.title}</h3>
              <p className="text-xs lg:text-sm text-[#e0e0e6]/60 leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

