/**
 * Skyline Studio — Personal Portfolio & Daily Diary Data
 * You can freely edit your profile, works, and daily journal entries here.
 */
window.SKYLINE_DATA = {
  profile: {
    eyebrow: "ECE ENGINEER & VISUAL CREATOR",
    title: "ECE & Visual Diary",
    bio: "记录电路与光影的日常，在理性工程与感性视觉之间寻找平衡。从硬件实验台到街角画布，每一件作品都是一段独特的笔记。",
    avatar: "assets/avatar.jpg",
    ctaLabel: "Browse Works",
    footerQuote: "Slow down, breathe deeply, and notice the signals.",
    artistName: "ECE Studio",
    artistRole: "Hardware & Visual Artist",
    badges: [
      { id: "ece", label: "ECE", title: "ECE Hardware Works", type: "text", filter: "ECE HARDWARE" },
      { id: "vd", label: "VD", title: "Visual Design", type: "text", filter: "VISUAL DESIGN" },
      { id: "photo", label: "Photography", title: "Photography", type: "icon", icon: "camera", filter: "PHOTOGRAPHY" },
      { id: "paint", label: "Painting", title: "Painting", type: "icon", icon: "palette", filter: "PAINTING" }
    ]
  },

  collections: [
    "ALL WORKS",
    "ECE HARDWARE",
    "VISUAL DESIGN",
    "PHOTOGRAPHY",
    "PAINTING"
  ],

  works: [
    {
      id: "summer-pier",
      title: "Coastal Horizon",
      caption: "Summer Pier — Coastal Photography & Gouache Study",
      subtitle: "Gouache & Coastal Study",
      collection: "PAINTING",
      date: "2026-08-14",
      medium: "Gouache on 300gsm cold-press paper",
      image: "assets/works/summer-pier.svg",
      diary: "午后海风把遮阳伞吹得微微倾斜，木栈道在阳光下泛着暖橙色。试着用大块钴蓝和天青铺开海天交界，保留笔触的呼吸感，像把夏天的静止时间折进画纸里。"
    },
    {
      id: "embedded-pcb-lab",
      title: "Embedded PCB Lab",
      caption: "Custom Embedded PCB — STM32 Prototype v1.1",
      subtitle: "ECE Hardware",
      collection: "ECE HARDWARE",
      date: "2026-10-03",
      medium: "4-Layer Sky-Blue Matte PCB · STM32G071 · USB-C",
      image: "assets/works/embedded-pcb-lab.jpg",
      diary: "第一版天蓝色阻焊层 PCB 到货了！把电源去耦电容和 8MHz 晶振排布在主控两侧，走线尽量保持了对称的几何美感。工程板也可以像首饰一样安静耐看。"
    },
    {
      id: "mediterranean-steps",
      title: "Sunlit Alleyway Painting",
      caption: "Mediterranean Steps — Gouache Painting",
      subtitle: "Gouache Painting",
      collection: "PAINTING",
      date: "2026-09-19",
      medium: "Gouache & Ink Line Study",
      image: "assets/works/mediterranean-steps.jpg",
      diary: "白色石灰墙在正午阳光下几乎晃眼，只有门廊和台阶边缘留下一抹深沉的群青阴影。画完陶土花盆里的九重葛时，窗外正好有风吹过。"
    },
    {
      id: "signal-geometry",
      title: "Signal Waveform Poster",
      caption: "Signal Geometry — Fourier Harmonics Visual Design",
      subtitle: "Visual Design",
      collection: "VISUAL DESIGN",
      date: "2026-11-08",
      medium: "Vector System & Algorithmic Grid",
      image: "assets/works/signal-geometry.svg",
      diary: "把示波器上叠加的基波与三次谐波抽象成海报构图，底下的频谱柱状图保留了实验室记录表的节奏感——信号处理其实也是一种视觉韵律。"
    },
    {
      id: "dusk-boulevard",
      title: "Dusk Boulevard",
      caption: "Dusk Boulevard — 35mm Twilight Street Photography",
      subtitle: "Street Photography",
      collection: "PHOTOGRAPHY",
      date: "2026-11-24",
      medium: "35mm Film Scan · f/2.8 · 1/60s",
      image: "assets/works/dusk-boulevard.svg",
      diary: "傍晚六点半的海滨大道，天空从深靛蓝过渡到淡紫和珊瑚粉。路灯刚刚亮起的那五分钟，整条街像被柔焦滤镜轻轻包裹住。"
    }
  ]
};
